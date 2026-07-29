"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { onAuthStateChanged, User, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { doc, onSnapshot, updateDoc, serverTimestamp, Timestamp, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { toast } from "sonner";

export interface UserWallet {
  credits: number;
  popCoins?: number;
}

export interface UserMembership {
  tier: "member" | "verified" | "partner" | "sovereign";
  joinedAt?: string;
  paymentId?: string;
  isVIP?: boolean; // False = Tourist, True = Syndicate
}

export interface UserReputation {
  trustScore: number;
  successfulDeployments?: number;
}

export interface UserData {
  uid: string;
  email: string | null;
  username: string; 
  avatar?: string;
  instagramHandle?: string; 
  wallet: UserWallet;
  membership: UserMembership;
  reputation: UserReputation;
  status: "active" | "banned" | "review";
  createdAt: string;
  lastActive?: Timestamp;
}

const DEFAULT_USER_DATA: UserData = {
  uid: "guest_local",
  email: null,
  username: "Operative_Guest",
  wallet: { credits: 500, popCoins: 500 }, // The Zero-Friction Drop starting bankroll
  membership: { tier: "member", isVIP: false },
  reputation: { trustScore: 100, successfulDeployments: 0 },
  status: "active",
  createdAt: new Date().toISOString(),
};

interface AuthContextType {
  user: User | null;
  userData: UserData; 
  isGuest: boolean;
  loading: boolean;
  isAdmin: boolean;
  isVIP: boolean;
  commitFeedback: (message: string) => Promise<void>;
  addPoints: (points: number) => Promise<void>;
  upgradeToSyndicate: () => Promise<void>; // The Google Auth Gateway
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userData: DEFAULT_USER_DATA,
  isGuest: true,
  loading: true,
  isAdmin: false,
  isVIP: false,
  commitFeedback: async () => {},
  addPoints: async () => {},
  upgradeToSyndicate: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData>(DEFAULT_USER_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        // SYNDICATE MEMBER: Cloud Sync & Real-Time Monitoring
        const userDocRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(userDocRef);
        
        if (!docSnap.exists()) {
          // If upgrading from Ghost, we could inject local storage balance here, 
          // but for security against client-side manipulation, we initialize fresh.
          await setDoc(userDocRef, {
            uid: currentUser.uid,
            email: currentUser.email,
            username: currentUser.displayName || "Operative_" + Math.floor(Math.random() * 9000 + 1000),
            createdAt: new Date().toISOString(),
            wallet: { credits: 500, popCoins: 500 },
            membership: { tier: "member", isVIP: false },
            reputation: { trustScore: 100, successfulDeployments: 0 },
            status: "active",
          });
        } else {
          updateDoc(userDocRef, { lastActive: serverTimestamp() }).catch(() => null);
        }

        const unsubscribeSnapshot = onSnapshot(
          userDocRef, 
          (snap) => {
            if (snap.exists()) {
              setUserData(snap.data() as UserData);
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
        // GHOST PROTOCOL: Zero-Friction Local Storage Drop
        setUser(null);
        const storedGhost = localStorage.getItem("famous_society_ghost");
        
        if (storedGhost) {
          // Resurrect existing guest session
          setUserData(JSON.parse(storedGhost));
        } else {
          // Initialize fresh recruit
          const newGhost: UserData = {
            ...DEFAULT_USER_DATA,
            username: "Operative_" + Math.floor(Math.random() * 9000 + 1000),
          };
          localStorage.setItem("famous_society_ghost", JSON.stringify(newGhost));
          setUserData(newGhost);
        }
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const commitFeedback = async (message: string) => {
    if (!user) {
      toast.error("Transmission Blocked", { description: "Only verified operatives can send feedback."});
      return;
    }
    const feedbackRef = doc(db, "feedback", `${user.uid}_${Date.now()}`);
    await setDoc(feedbackRef, {
      uid: user.uid,
      username: userData.username,
      message,
      timestamp: serverTimestamp(),
      status: "unread"
    });
  };

  const addPoints = async (pointsToAdd: number) => {
     if (user) {
       // Cloud Write for Authenticated Users
       const userDocRef = doc(db, "users", user.uid);
       try {
          const currentCredits = userData.wallet?.credits || 0;
          const currentCoins = userData.wallet?.popCoins || 0;
          await updateDoc(userDocRef, {
              "wallet.credits": currentCredits + pointsToAdd,
              "wallet.popCoins": currentCoins + pointsToAdd
          });
       } catch (e) {
          console.error("Cloud Transaction Failed:", e);
       }
     } else {
       // Ghost Mutation: Update React State AND Local Storage instantly
       setUserData(prev => {
         const updatedState = {
           ...prev,
           wallet: {
             ...prev.wallet,
             credits: (prev.wallet.credits || 0) + pointsToAdd,
             popCoins: (prev.wallet.popCoins || 0) + pointsToAdd,
           }
         };
         localStorage.setItem("famous_society_ghost", JSON.stringify(updatedState));
         return updatedState;
       });
     }
  };

  const upgradeToSyndicate = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success("Identity Verified", { description: "Welcome to the Famous Society." });
    } catch (error) {
      console.error("Authentication Failed", error);
      toast.error("Authentication Failed", { description: "The grid rejected your signature." });
    }
  };

  const isGuest = !user;
  const isAdmin = userData?.email === "iznoatwork@gmail.com"; // Maintain your admin override
  const isVIP = userData?.membership?.tier === "partner" || userData?.membership?.tier === "sovereign" || userData?.membership?.isVIP === true;

  return (
    <AuthContext.Provider value={{ 
      user, 
      userData, 
      isGuest,
      loading, 
      isAdmin, 
      isVIP, 
      commitFeedback,
      addPoints,
      upgradeToSyndicate
    }}>
      {children}
    </AuthContext.Provider>
  );
};