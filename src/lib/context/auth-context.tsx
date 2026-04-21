"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, onSnapshot, updateDoc, serverTimestamp, Timestamp, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { toast } from "sonner";

// --- 1. LOYALTIES DATA STRUCTURES ---

export interface UserWallet {
  credits: number;
}

export interface UserMembership {
  tier: "member" | "verified" | "partner" | "sovereign";
  joinedAt?: string;
  paymentId?: string;
}

export interface UserReputation {
  trustScore: number;
  successfulDeployments?: number;
}

export interface ActiveUpgrade {
  upgradeId: string;
  name: string;
  status: string; 
  purchasedAt: string;
}

export interface InventoryItem {
  itemId: string;
  name: string;
  purchasedAt: string;
}

// 🛡️ UPDATED: Deployment State Interface (Academy Playbook Spec)
export interface DeploymentState {
  step?: number;
  brandData?: {
    name: string;
    mission: string;
    colors: string;
    domain: string; 
  };
  
  // ✅ NEW: Array to hold multiple owned playbooks
  ownedPlaybooks?: string[]; 
  
  // ✅ NEW: Track progress within playbooks (e.g., { "ig-blueprint": ["mod1", "mod2"] })
  playbookProgress?: Record<string, string[]>;

  // Legacy field (Kept for backward compatibility)
  selectedTemplate?: string | null; 
  
  selectedAddons?: string[];        
  selectedUpgrades?: string[];
  selectedMarketing?: string[];
  
  paymentStatus?: "idle" | "pending_verification" | "verified";
  status?: string; 
  vercelUrl?: string; 
  totalCredits?: number;
  txnRef?: string;
  deployedAt?: string;
  startTime?: number;
}

export interface UserData {
  uid: string;
  email: string | null;
  username: string; 
  brandName?: string; 
  mission?: string;
  aesthetic?: string;
  preferredFoundation?: string; 
  avatar?: string;
  
  instagramHandle?: string; 
  inventory?: InventoryItem[]; 
  websiteStatus?: string;
  prDistributions?: any[];
  
  deployment?: DeploymentState;

  wallet: UserWallet;
  membership: UserMembership;
  reputation: UserReputation;

  activeUpgrades: ActiveUpgrade[]; 
  status: "active" | "banned" | "review";
  createdAt: string;
  lastActive?: Timestamp;
}

const DEFAULT_USER_DATA: Partial<UserData> = {
  wallet: { credits: 0 },
  membership: { tier: "member" },
  reputation: { trustScore: 100, successfulDeployments: 0 },
  activeUpgrades: [],
  status: "active",
};

// --- 2. CONTEXT SETUP ---

interface AuthContextType {
  user: User | null;
  userData: UserData | null;
  loading: boolean;
  isAdmin: boolean;
  isVIP: boolean;
  updateDeployment: (data: Partial<DeploymentState>) => Promise<void>;
  commitFeedback: (message: string) => Promise<void>;
  addPoints: (points: number) => Promise<void>; // ✅ NEW: Gamification helper
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userData: null,
  loading: true,
  isAdmin: false,
  isVIP: false,
  updateDeployment: async () => {},
  commitFeedback: async () => {},
  addPoints: async () => {},
});

export const useAuth = () => useContext(AuthContext);

// --- 3. PROVIDER ---

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        const userDocRef = doc(db, "users", currentUser.uid);
        
        const docSnap = await getDoc(userDocRef);
        if (!docSnap.exists()) {
          await setDoc(userDocRef, {
            uid: currentUser.uid,
            email: currentUser.email,
            username: currentUser.displayName || "New operative",
            createdAt: new Date().toISOString(),
            ...DEFAULT_USER_DATA
          });
        } else {
          updateDoc(userDocRef, { lastActive: serverTimestamp() }).catch(() => null);
        }

        const unsubscribeSnapshot = onSnapshot(
          userDocRef, 
          (snap) => {
            if (snap.exists()) {
              const data = snap.data() as UserData;
              
              // 🛡️ DATA MIGRATION: If they have a legacy `selectedTemplate`, move it to the new `ownedPlaybooks` array silently.
              if (data.deployment?.selectedTemplate && (!data.deployment.ownedPlaybooks || !data.deployment.ownedPlaybooks.includes(data.deployment.selectedTemplate))) {
                 const currentPlaybooks = data.deployment.ownedPlaybooks || [];
                 if (data.deployment.paymentStatus === "verified") {
                    updateDoc(userDocRef, {
                       "deployment.ownedPlaybooks": [...currentPlaybooks, data.deployment.selectedTemplate]
                    }).catch(console.error);
                 }
              }

              setUserData(data);
            }
            setLoading(false);
          },
          (error) => {
            if (error.code === 'permission-denied') return; 
            console.error("Auth Sync Error:", error);
          }
        );

        return () => unsubscribeSnapshot();
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const updateDeployment = async (data: Partial<DeploymentState>) => {
    if (!user) return;
    const userDocRef = doc(db, "users", user.uid);
    try {
      const updatePayload: Record<string, any> = {};
      Object.keys(data).forEach((key) => {
        updatePayload[`deployment.${key}`] = data[key as keyof DeploymentState];
      });
      await updateDoc(userDocRef, updatePayload);
    } catch (error) {
      console.error("FAILED_TO_SYNC_DEPLOYMENT:", error);
      toast.error("SYSTEM SYNC FAILED"); 
    }
  };

  const commitFeedback = async (message: string) => {
    if (!user) return;
    const feedbackRef = doc(db, "feedback", `${user.uid}_${Date.now()}`);
    await setDoc(feedbackRef, {
      uid: user.uid,
      username: userData?.username || "Unknown",
      brandName: userData?.deployment?.brandData?.name || "N/A",
      message,
      timestamp: serverTimestamp(),
      status: "unread"
    });
  };

  // ✅ NEW: Helper function to award points for completing modules
  const addPoints = async (pointsToAdd: number) => {
     if (!user || !userData) return;
     const userDocRef = doc(db, "users", user.uid);
     try {
        const currentCredits = userData.wallet?.credits || 0;
        await updateDoc(userDocRef, {
           "wallet.credits": currentCredits + pointsToAdd
        });
     } catch (e) {
        console.error("Failed to add points", e);
     }
  };

  const isAdmin = userData?.email === "iznoatwork@gmail.com";
  const isVIP = userData?.membership?.tier === "partner" || userData?.membership?.tier === "sovereign";

  return (
    <AuthContext.Provider value={{ 
      user, 
      userData, 
      loading, 
      isAdmin, 
      isVIP, 
      updateDeployment,
      commitFeedback,
      addPoints
    }}>
      {children}
    </AuthContext.Provider>
  );
};