import { db } from "./firebase";
import { 
  collection, doc, setDoc, getDoc, updateDoc, onSnapshot, query, where, getDocs 
} from "firebase/firestore";

export interface PvPRoomData {
  id: string;
  code: string;
  gameType: string;
  tier: string;
  status: "WAITING" | "ACTIVE" | "COMPLETED";
  host: {
    uid: string;
    username: string;
    avatar: string;
  };
  guest?: {
    uid: string;
    username: string;
    avatar: string;
  };
  gameState: any;
  lastEmote?: {
    senderUid: string;
    senderName?: string;
    emoji: string;
    timestamp: number;
  };
  createdAt: number;
  updatedAt: number;
}

export function generateRoomCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export const RoomService = {
  createRoom: async (
    hostUser: { uid?: string; username?: string; avatar?: string }, 
    gameType: string = "TEEN_PATTI", 
    tier: string = "beach",
    initialGameState: any = {}
  ): Promise<PvPRoomData> => {
    const roomId = `room_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    const code = generateRoomCode();

    const roomData: PvPRoomData = {
      id: roomId,
      code,
      gameType,
      tier,
      status: "WAITING",
      host: {
        uid: hostUser.uid || "HOST_OPERATIVE",
        username: hostUser.username || "HOST_OPERATIVE",
        avatar: hostUser.avatar || "/avatars/tourist.jpg"
      },
      gameState: initialGameState,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    try {
      await setDoc(doc(db, "rooms", roomId), roomData);
    } catch (e) {
      console.warn("Firestore offline fallback for room creation:", e);
    }

    return roomData;
  },

  joinRoom: async (
    code: string,
    guestUser: { uid?: string; username?: string; avatar?: string }
  ): Promise<PvPRoomData | null> => {
    try {
      const q = query(collection(db, "rooms"), where("code", "==", code.trim()), where("status", "==", "WAITING"));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        return null;
      }

      const roomDoc = querySnapshot.docs[0];
      const roomData = roomDoc.data() as PvPRoomData;

      const updatedGuest = {
        uid: guestUser.uid || "GUEST_RIVAL",
        username: guestUser.username || "RIVAL_OPERATIVE",
        avatar: guestUser.avatar || "/agents/agent (1).jpg"
      };

      const updatedRoom: PvPRoomData = {
        ...roomData,
        guest: updatedGuest,
        status: "ACTIVE",
        updatedAt: Date.now()
      };

      await updateDoc(doc(db, "rooms", roomDoc.id), {
        guest: updatedGuest,
        status: "ACTIVE",
        updatedAt: Date.now()
      });

      return updatedRoom;
    } catch (e) {
      console.error("Error joining room:", e);
      return null;
    }
  },

  getRoom: async (roomId: string): Promise<PvPRoomData | null> => {
    try {
      const docSnap = await getDoc(doc(db, "rooms", roomId));
      if (docSnap.exists()) {
        return docSnap.data() as PvPRoomData;
      }
      return null;
    } catch (e) {
      console.warn("Error fetching room by ID:", e);
      return null;
    }
  },

  getRoomByCode: async (code: string): Promise<PvPRoomData | null> => {
    try {
      const q = query(collection(db, "rooms"), where("code", "==", code.trim()));
      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty) return null;
      return querySnapshot.docs[0].data() as PvPRoomData;
    } catch (e) {
      console.warn("Error fetching room by code:", e);
      return null;
    }
  },

  updateRoomState: async (roomId: string, gameState: any): Promise<void> => {
    try {
      await updateDoc(doc(db, "rooms", roomId), {
        gameState,
        updatedAt: Date.now()
      });
    } catch (e) {
      console.warn("Error updating room state in Firestore:", e);
    }
  },

  sendRoomEmote: async (roomId: string, senderUid: string, emoji: string, senderName: string = "Operative"): Promise<void> => {
    try {
      await updateDoc(doc(db, "rooms", roomId), {
        lastEmote: {
          senderUid,
          senderName,
          emoji,
          timestamp: Date.now()
        },
        updatedAt: Date.now()
      });
    } catch (e) {
      console.warn("Error transmitting room emote to Firestore:", e);
    }
  },

  subscribeToRoom: (roomId: string, callback: (room: PvPRoomData) => void): (() => void) => {
    return onSnapshot(
      doc(db, "rooms", roomId),
      (docSnap) => {
        if (docSnap.exists()) {
          callback(docSnap.data() as PvPRoomData);
        }
      },
      (err) => {
        console.warn("Firestore room subscription error:", err);
      }
    );
  }
};
