"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { onAuthStateChanged, User, signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { 
  doc, onSnapshot, updateDoc, serverTimestamp, Timestamp, setDoc, getDoc, 
  increment, collection, addDoc, arrayUnion
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { toast } from "sonner";
import { 
  logAuthEvent, 
  setUserAnalyticsId, 
  setUserAnalyticsProperties, 
  logAnalyticsEvent, 
  logItemEquipped 
} from "@/lib/analytics";

export interface UserWallet {
  credits: number;
  popCoins: number;
  bubblePoints: number;
}

export interface UserMembership {
  tier: "recruit" | "hustler" | "boss" | "kingpin" | "sovereign" | "partner";
  joinedAt?: string;
  paymentId?: string;
  isVIP?: boolean;
}

export interface UserReputation {
  trustScore: number;
  intelSubmitted: number;
  successfulDeployments: number;
  status: "active" | "banned" | "review";
}

export interface UserDailyTracker {
  date: string;
  bountiesClaimed: number;
  audiosViewed: number;
  imagesGenerated: number;
}

export interface UserBrandData {
  name: string;
  mission: string;
  colors: string;
  email: string;
  paymentStatus: string;
}

export interface UserData {
  uid: string;
  email: string | null;
  username: string; 
  avatar?: string;
  instagramHandle?: string; 
  linkedinHandle?: string;
  youtubeHandle?: string;
  wallet: UserWallet;
  membership: UserMembership;
  reputation: UserReputation;
  dailyTracker?: UserDailyTracker;
  brandData?: UserBrandData;
  guildId?: string;
  guildName?: string;
  guildBankContribution?: number;
  unlockedNiches?: string[];
  completedTasks?: string[];
  followedCreators?: string[];
  inventory?: string[];
  defeatedAgents?: number[];
  createdAt: string;
  lastActive?: Timestamp;
}

const DEFAULT_USER_DATA: UserData = {
  uid: "guest_local",
  email: null,
  username: "Operative_Guest",
  avatar: "/avatars/2.jpg",
  instagramHandle: "",
  linkedinHandle: "",
  youtubeHandle: "",
  wallet: { credits: 2500, popCoins: 2500, bubblePoints: 0 },
  membership: { tier: "recruit", isVIP: false },
  reputation: { trustScore: 100, intelSubmitted: 0, successfulDeployments: 0, status: "active" },
  dailyTracker: { date: new Date().toISOString().split("T")[0], bountiesClaimed: 0, audiosViewed: 0, imagesGenerated: 0 },
  brandData: { name: "Famous Society", mission: "Decentralised Card Syndicate", colors: "#06b6d4", email: "", paymentStatus: "idle" },
  guildId: "6pYrtwsKhWdGZleEHzEY8DS6lPV2",
  guildName: "SHADOW_SYNDICATE",
  guildBankContribution: 0,
  unlockedNiches: ["general"],
  completedTasks: [],
  followedCreators: [],
  inventory: [],
  defeatedAgents: [],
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
  purchaseItem: (itemId: string, itemName: string, price: number, equipKey?: string) => Promise<boolean>;
  recordDeploymentWin: (potAmount: number, agentId?: number) => Promise<void>;
  joinGuild: (guildId: string, guildName: string) => Promise<void>;
  contributeToGuild: (amount: number) => Promise<void>;
  createPaymentAttempt: (item: string, amount: number, type: string) => Promise<void>;
  sendNetworkMessage: (text: string) => Promise<void>;
  upgradeToSyndicate: () => Promise<void>;
  logout: () => Promise<void>;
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
  purchaseItem: async () => false,
  recordDeploymentWin: async () => {},
  joinGuild: async () => {},
  contributeToGuild: async () => {},
  createPaymentAttempt: async () => {},
  sendNetworkMessage: async () => {},
  upgradeToSyndicate: async () => {},
  logout: async () => {},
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
        setUserAnalyticsId(currentUser.uid);
        logAuthEvent("login", {
          method: "firebase_auth",
          email: currentUser.email,
        });

        const userDocRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(userDocRef);
        
        if (!docSnap.exists()) {
          // Detect Indian Location Sector based on user timezone / region
          const sectors = [
            "Mumbai Marine Drive Underworld",
            "Delhi Cannaught Cyber Hub",
            "Goa Mandovi Casino Turf",
            "Bangalore Electronic City Cartel",
            "Kolkata Park Street Night Hub"
          ];
          const assignedSector = sectors[Math.floor(Math.random() * sectors.length)];

          const freshData: UserData = {
            ...DEFAULT_USER_DATA,
            uid: currentUser.uid,
            email: currentUser.email,
            username: currentUser.displayName || "Operative_" + Math.floor(Math.random() * 9000 + 1000),
            avatar: currentUser.photoURL || "/avatars/2.jpg",
            brandData: {
              ...DEFAULT_USER_DATA.brandData!,
              email: currentUser.email || "",
              name: `Sector: ${assignedSector}`
            },
            createdAt: new Date().toISOString(),
          };
          await setDoc(userDocRef, freshData);
        } else {
          updateDoc(userDocRef, { lastActive: serverTimestamp() }).catch(() => null);
        }

        const unsubscribeSnapshot = onSnapshot(
          userDocRef, 
          (snap) => {
            if (snap.exists()) {
              const data = snap.data() as UserData;
              setUserData(data);
              setUserAnalyticsProperties({
                tier: data.membership?.tier || "recruit",
                isVIP: !!data.membership?.isVIP,
                popCoins: data.wallet?.popCoins || 0,
              });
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
        setUser(null);
        logAuthEvent("guest_start");
        const storedGhost = localStorage.getItem("famous_society_ghost");
        
        if (storedGhost) {
          setUserData(JSON.parse(storedGhost));
        } else {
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
      brandName: userData.brandData?.name || "Famous Society",
      message,
      timestamp: serverTimestamp(),
      status: "unread"
    });
  };

  const addPoints = async (pointsToAdd: number) => {
    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      try {
        await updateDoc(userDocRef, {
          "wallet.credits": increment(pointsToAdd),
          "wallet.popCoins": increment(pointsToAdd)
        });
      } catch (e) {
        console.error("Cloud Transaction Failed:", e);
      }
    } else {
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

  const purchaseItem = async (itemId: string, itemName: string, price: number, equipKey?: string): Promise<boolean> => {
    const currentCoins = userData?.wallet?.popCoins ?? 0;
    if (currentCoins < price) return false;
    
    logAnalyticsEvent("coin_spend", {
      item_id: itemId,
      item_name: itemName,
      price,
      equip_key: equipKey || "none",
    });

    if (equipKey) {
      logItemEquipped(equipKey === "equippedDeck" ? "deck" : "avatar", itemId);
    }

    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      const updates: Record<string, any> = {
        "wallet.popCoins": increment(-price),
        "wallet.credits": increment(-price),
        inventory: arrayUnion(itemId),
      };
      if (equipKey) updates[equipKey] = itemId;
      try { await updateDoc(userDocRef, updates); } catch(e) { console.error(e); return false; }
    } else {
      setUserData(prev => {
        const updated = {
          ...prev,
          wallet: { ...prev.wallet, popCoins: (prev.wallet.popCoins||0) - price, credits: (prev.wallet.credits||0) - price },
          inventory: [...(prev.inventory||[]), itemId],
          ...(equipKey ? { [equipKey]: itemId } : {}),
        };
        localStorage.setItem("famous_society_ghost", JSON.stringify(updated));
        return updated;
      });
    }
    return true;
  };

  const recordDeploymentWin = async (potAmount: number, agentId?: number) => {
    const currentDeployments = (userData.reputation?.successfulDeployments || 0) + 1;
    let newTier: UserMembership["tier"] = "recruit";
    if (currentDeployments >= 46) newTier = "sovereign";
    else if (currentDeployments >= 31) newTier = "kingpin";
    else if (currentDeployments >= 16) newTier = "boss";
    else if (currentDeployments >= 6) newTier = "hustler";

    logAnalyticsEvent("deployment_win", {
      pot_amount: potAmount,
      agent_id: agentId || 0,
      deployments_count: currentDeployments,
      new_tier: newTier,
    });

    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      const updates: any = {
        "reputation.successfulDeployments": increment(1),
        "wallet.popCoins": increment(potAmount),
        "reputation.trustScore": increment(2),
        "membership.tier": newTier
      };
      if (agentId) {
        updates.defeatedAgents = arrayUnion(agentId);
      }
      await updateDoc(userDocRef, updates);
    } else {
      setUserData(prev => {
        const updatedAgents = [...(prev.defeatedAgents || [])];
        if (agentId && !updatedAgents.includes(agentId)) {
          updatedAgents.push(agentId);
        }
        const updated = {
          ...prev,
          membership: { ...prev.membership, tier: newTier },
          wallet: { ...prev.wallet, popCoins: (prev.wallet.popCoins || 0) + potAmount },
          reputation: { 
            ...prev.reputation, 
            successfulDeployments: currentDeployments,
            trustScore: (prev.reputation?.trustScore || 100) + 2
          },
          defeatedAgents: updatedAgents
        };
        localStorage.setItem("famous_society_ghost", JSON.stringify(updated));
        return updated;
      });
    }
  };

  const joinGuild = async (guildId: string, guildName: string) => {
    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      await updateDoc(userDocRef, { guildId, guildName });
    } else {
      setUserData(prev => {
        const updated = { ...prev, guildId, guildName };
        localStorage.setItem("famous_society_ghost", JSON.stringify(updated));
        return updated;
      });
    }
  };

  const contributeToGuild = async (amount: number) => {
    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      await updateDoc(userDocRef, {
        "wallet.popCoins": increment(-amount),
        "guildBankContribution": increment(amount)
      });
      if (userData.guildId) {
        const guildRef = doc(db, "guilds", userData.guildId);
        await updateDoc(guildRef, { totalBankroll: increment(amount) }).catch(() => null);
      }
    } else {
      setUserData(prev => {
        const updated = {
          ...prev,
          wallet: { ...prev.wallet, popCoins: Math.max(0, (prev.wallet.popCoins || 0) - amount) },
          guildBankContribution: (prev.guildBankContribution || 0) + amount
        };
        localStorage.setItem("famous_society_ghost", JSON.stringify(updated));
        return updated;
      });
    }
  };

  const createPaymentAttempt = async (item: string, amount: number, type: string) => {
    const attemptId = `${userData.uid}_${Date.now()}`;
    const txnRef = `txn_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const paymentRef = doc(db, "payment_attempts", attemptId);
    
    await setDoc(paymentRef, {
      uid: user?.uid || userData.uid,
      username: userData.username,
      amount,
      item,
      status: "pending",
      timestamp: new Date().toISOString(),
      txnRef,
      type
    });
  };

  const sendNetworkMessage = async (text: string) => {
    const messagesColl = collection(db, "network_messages");
    await addDoc(messagesColl, {
      senderId: user?.uid || userData.uid,
      senderName: userData.username,
      text,
      timestamp: serverTimestamp()
    });
  };

  const upgradeToSyndicate = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      logAuthEvent("login", { method: "google_popup" });
      toast.success("Identity Verified", { description: "Welcome to Famous Society." });
    } catch (error) {
      console.error("Authentication Failed", error);
      logAnalyticsEvent("auth_failure", { error: String(error) });
      toast.error("Authentication Failed", { description: "The grid rejected your signature." });
    }
  };

  const logout = async () => {
    try {
      logAuthEvent("logout");
      await signOut(auth);
      setUser(null);
      setUserData(DEFAULT_USER_DATA);
      localStorage.removeItem("famous_society_ghost");
      toast.success("CONNECTION SEVERED", { description: "Logged out of Syndicate Network." });
      if (typeof window !== "undefined") {
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Sign Out Error:", error);
      toast.error("Logout Failed", { description: "Handshake refused." });
    }
  };

  const isGuest = !user;
  const isAdmin = userData?.email === "iznoatwork@gmail.com"; 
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
      purchaseItem,
      recordDeploymentWin,
      joinGuild,
      contributeToGuild,
      createPaymentAttempt,
      sendNetworkMessage,
      upgradeToSyndicate,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};