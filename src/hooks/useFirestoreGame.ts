import { useState, useEffect } from 'react';
import { doc, onSnapshot, runTransaction, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase'; // Adjust to your Firebase config path
import { CardData, generateDeck } from "@/components/ui/playing-card";
import { evaluateHand, EvaluatedHand } from "@/lib/teen-patti-engine";

export type GamePhase = "IDLE" | "DEALING" | "PLAYER_TURN" | "BOSS_TURN" | "SHOWDOWN" | "GAME_OVER";

interface PlayerState {
  id: string;
  name: string;
  hand: CardData[];
  chips: number;
  hasPacked: boolean;
  isBlind: boolean;
  handEvaluation?: EvaluatedHand | null;
}

export interface GameState {
  phase: GamePhase;
  deck: CardData[];
  pot: number;
  currentStake: number;
  player: PlayerState;
  boss: PlayerState;
  winnerInfo: string | null;
}

export const useFirestoreGame = (tableId: string) => {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(true);

  const tableRef = doc(db, "tables", tableId);

  // === 1. REAL-TIME LISTENER ===
  useEffect(() => {
    const unsubscribe = onSnapshot(tableRef, (docSnap) => {
      if (docSnap.exists()) {
        setGameState(docSnap.data() as GameState);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [tableId]);

  // === 2. TRANSACTIONS (State Updates) ===
  
  const startGame = async () => {
    // Shuffle and deal (In production, a Cloud Function should do this to prevent cheating)
    const newDeck = generateDeck().sort(() => Math.random() - 0.5);
    const playerHand = [newDeck.pop()!, newDeck.pop()!, newDeck.pop()!];
    const bossHand = [newDeck.pop()!, newDeck.pop()!, newDeck.pop()!];
    const boot = 100;

    await updateDoc(tableRef, {
      phase: "DEALING",
      deck: newDeck,
      pot: boot * 2,
      currentStake: boot,
      winnerInfo: null,
      "player.hand": playerHand,
      "player.hasPacked": false,
      "player.isBlind": true,
      "boss.hand": bossHand,
      "boss.hasPacked": false,
      "boss.isBlind": true,
    });

    // Auto-advance to player turn
    setTimeout(() => {
      updateDoc(tableRef, { phase: "PLAYER_TURN" });
    }, 1500);
  };

  const playChaal = async () => {
    if (!gameState || gameState.phase !== "PLAYER_TURN") return;

    // Use a transaction to ensure chips and pot are mathematically accurate even with lag
    await runTransaction(db, async (transaction) => {
      const docSnap = await transaction.get(tableRef);
      if (!docSnap.exists()) return;

      const data = docSnap.data() as GameState;
      const betAmount = data.player.isBlind ? data.currentStake : data.currentStake * 2;

      transaction.update(tableRef, {
        phase: "BOSS_TURN",
        pot: data.pot + betAmount,
        "player.chips": data.player.chips - betAmount
      });
    });

    // Trigger Boss AI
    setTimeout(() => executeBossTurn(), 1500);
  };

  const playPack = async () => {
    if (!gameState || gameState.phase !== "PLAYER_TURN") return;
    
    await runTransaction(db, async (transaction) => {
      const docSnap = await transaction.get(tableRef);
      if (!docSnap.exists()) return;
      const data = docSnap.data() as GameState;

      transaction.update(tableRef, {
        phase: "GAME_OVER",
        winnerInfo: "You Packed. Boss wins the pot.",
        "player.hasPacked": true,
        "boss.chips": data.boss.chips + data.pot
      });
    });
  };

  const executeBossTurn = async () => {
    await runTransaction(db, async (transaction) => {
      const docSnap = await transaction.get(tableRef);
      if (!docSnap.exists()) return;
      
      const data = docSnap.data() as GameState;
      if (data.phase !== "BOSS_TURN") return;

      const betAmount = data.boss.isBlind ? data.currentStake : data.currentStake * 2;

      if (data.pot > 1000 || Math.random() > 0.8) {
        // Boss calls for a show
        transaction.update(tableRef, {
          pot: data.pot + betAmount,
          "boss.chips": data.boss.chips - betAmount
        });
        // We handle showdown after transaction to keep it clean
        setTimeout(() => triggerShowdown(), 500);
      } else {
        // Boss continues playing
        transaction.update(tableRef, {
          phase: "PLAYER_TURN",
          pot: data.pot + betAmount,
          "boss.chips": data.boss.chips - betAmount
        });
      }
    });
  };

  const triggerShowdown = async () => {
    const docSnap = await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(tableRef);
      return snap;
    });
    
    if (!docSnap.exists()) return;
    const data = docSnap.data() as GameState;

    const pEval = evaluateHand(data.player.hand);
    const bEval = evaluateHand(data.boss.hand);
    const playerWins = pEval.score > bEval.score;
    const tie = pEval.score === bEval.score;

    let resultMsg = tie ? `Tie! Both have ${pEval.name}` : 
                    playerWins ? `You win with ${pEval.name}! Boss had ${bEval.name}.` : 
                    `Boss wins with ${bEval.name}. You had ${pEval.name}.`;

    await updateDoc(tableRef, {
      phase: "SHOWDOWN",
      winnerInfo: resultMsg,
      "player.handEvaluation": pEval,
      "player.chips": playerWins ? data.player.chips + data.pot : data.player.chips,
      "player.isBlind": false,
      "boss.handEvaluation": bEval,
      "boss.chips": !playerWins && !tie ? data.boss.chips + data.pot : data.boss.chips,
      "boss.isBlind": false
    });
  };

  return {
    gameState,
    loading,
    startGame,
    playChaal,
    playPack
  };
};