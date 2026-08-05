"use client";

import { useState, useEffect } from "react";
import { doc, onSnapshot, setDoc, updateDoc, runTransaction } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useGameStore } from "@/store/gameStore";
import { toast } from "sonner";

export interface PvPTableState {
  id: string;
  gameType: string;
  status: "WAITING" | "ACTIVE" | "SHOWDOWN" | "GAME_OVER";
  potTotal: number;
  currentTurn: string; // Uid of player whose turn it is
  host: { uid: string; username: string; cards: any[]; stake: number; isBlind?: boolean; hasPacked?: boolean };
  guest: { uid: string; username: string; cards: any[]; stake: number; isBlind?: boolean; hasPacked?: boolean } | null;
  message: string;
  updatedAt: string;
}

export const useFirestoreGame = (tableId?: string) => {
  const [tableState, setTableState] = useState<PvPTableState | null>(null);
  const [loading, setLoading] = useState(false);

  // === 1. REAL-TIME MULTIPLAYER SNAPSHOT LISTENER ===
  useEffect(() => {
    if (!tableId) return;

    setLoading(true);
    const tableRef = doc(db, "tables", tableId);

    const unsubscribe = onSnapshot(
      tableRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as PvPTableState;
          setTableState(data);

          // Update Zustand Store if current match is this PvP table
          const currentMatch = useGameStore.getState().currentMatch;
          if (currentMatch && currentMatch.id === tableId) {
            useGameStore.setState({
              currentMatch: {
                ...currentMatch,
                potTotal: data.potTotal,
                opponentName: data.guest?.username || "Awaiting Rival...",
                gameState: {
                  ...currentMatch.gameState,
                  gameType: data.gameType,
                  status: data.status,
                  potTotal: data.potTotal,
                  message: data.message,
                  playerState: data.host,
                  agentState: data.guest || { cards: [], stake: 0 },
                },
              },
            });
          }
        }
        setLoading(false);
      },
      (err) => {
        console.log("PvP Table sync notice:", err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [tableId]);

  // === 2. CREATE REAL-TIME PVP TABLE ===
  const createPvPTable = async (
    id: string,
    gameType: string,
    potTotal: number,
    hostUid: string,
    hostName: string
  ) => {
    setLoading(true);
    const tableRef = doc(db, "tables", id);
    const newTable: PvPTableState = {
      id,
      gameType,
      status: "WAITING",
      potTotal,
      currentTurn: hostUid,
      host: { uid: hostUid, username: hostName, cards: [], stake: potTotal / 2 },
      guest: null,
      message: `PvP Table ${id.slice(-6)} created. Waiting for rival to join...`,
      updatedAt: new Date().toISOString(),
    };

    await setDoc(tableRef, newTable);
    setLoading(false);
    toast.success("REAL-TIME PVP TABLE CREATED", {
      description: "Room ready for live multi-device play.",
    });
    return newTable;
  };

  // === 3. JOIN REAL-TIME PVP TABLE ===
  const joinPvPTable = async (id: string, guestUid: string, guestName: string) => {
    const tableRef = doc(db, "tables", id);
    await updateDoc(tableRef, {
      status: "ACTIVE",
      guest: { uid: guestUid, username: guestName, cards: [], stake: 5000 },
      message: `Operative @${guestName} joined the table! Game is live.`,
      updatedAt: new Date().toISOString(),
    });
    toast.success("JOINED PVP TABLE", {
      description: `Synchronized with room ${id.slice(-6)}.`,
    });
  };

  // === 4. TRANSMIT REAL-TIME PVP ACTION ===
  const sendPvPAction = async (id: string, action: string, payload?: any) => {
    const tableRef = doc(db, "tables", id);
    await updateDoc(tableRef, {
      message: `Action executed: ${action}`,
      updatedAt: new Date().toISOString(),
    });
  };

  return {
    tableState,
    loading,
    createPvPTable,
    joinPvPTable,
    sendPvPAction,
  };
};