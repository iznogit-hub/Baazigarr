import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export function useHeartbeat() {
  const { currentMatch, user } = useGameStore();
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    // Only run if the match is active, and it is strictly THIS user's turn
    if (!currentMatch || currentMatch.status !== 'active' || currentMatch.turn !== user?.uid) {
      setTimeLeft(30);
      return;
    }

    const lastActionTime = currentMatch.lastActionTimestamp || Date.now();
    
    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - lastActionTime) / 1000);
      const remaining = Math.max(30 - elapsed, 0);
      
      setTimeLeft(remaining);

      // Trigger the Auto-Forfeit via Firestore
      if (remaining === 0) {
        clearInterval(interval);
        
        // Push a 'pack' action to the database to end their turn automatically
        const gameRef = doc(db, 'games', currentMatch.id);
        updateDoc(gameRef, {
          'playerState.hasPacked': true,
          turn: currentMatch.opponentId, // Pass turn to opponent
          lastAction: 'pack',
          lastActionBy: user?.uid,
          lastActionTimestamp: Date.now(),
          status: 'finished', // Packing auto-finishes a 2-player match
          winner: currentMatch.opponentId
        }).catch(err => console.error("Auto-forfeit failed:", err));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [currentMatch, user]);

  return { timeLeft };
}