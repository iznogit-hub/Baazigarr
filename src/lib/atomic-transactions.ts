import { db } from "@/lib/firebase";
import { doc, runTransaction } from "firebase/firestore";
import { redis } from "@/lib/redis";

export interface TransactionResult {
  success: boolean;
  newBalance: number;
  error?: string;
}

/**
 * Atomically debits user balance for bets/stakes using server transactions.
 * Prevents double-spending race conditions.
 */
export async function atomicDebitBalance(
  userId: string,
  amount: number
): Promise<TransactionResult> {
  if (amount <= 0) {
    return { success: false, newBalance: 0, error: "Invalid debit amount" };
  }

  // Guest or Ghost Operatives bypass database transaction
  if (!userId || userId === "GHOST_OPERATIVE" || userId.startsWith("GHOST_") || userId.startsWith("guest")) {
    return { success: true, newBalance: 100000 };
  }

  try {
    const userRef = doc(db, "users", userId);
    
    const newBalance = await runTransaction(db, async (transaction) => {
      const userDoc = await transaction.get(userRef);
      if (!userDoc.exists()) {
        throw new Error("User profile not found");
      }

      const currentBalance = userDoc.data().popCoins ?? userDoc.data().tokens ?? 0;
      if (currentBalance < amount) {
        throw new Error("Insufficient PopCoin balance");
      }

      const updatedBalance = currentBalance - amount;
      transaction.update(userRef, { popCoins: updatedBalance });
      return updatedBalance;
    });

    // Mirror in Redis cache if available
    try {
      if (process.env.UPSTASH_REDIS_REST_URL) {
        await redis.set(`user:balance:${userId}`, newBalance);
      }
    } catch {
      // Non-critical cache mirror failure
    }

    return { success: true, newBalance };
  } catch (error: any) {
    return { success: false, newBalance: 0, error: error.message || "Transaction failed" };
  }
}

/**
 * Atomically credits user balance for payouts/winnings.
 */
export async function atomicCreditBalance(
  userId: string,
  amount: number
): Promise<TransactionResult> {
  if (amount <= 0) {
    return { success: false, newBalance: 0, error: "Invalid credit amount" };
  }

  // Guest or Ghost Operatives bypass database transaction
  if (!userId || userId === "GHOST_OPERATIVE" || userId.startsWith("GHOST_") || userId.startsWith("guest")) {
    return { success: true, newBalance: 100000 };
  }

  try {
    const userRef = doc(db, "users", userId);

    const newBalance = await runTransaction(db, async (transaction) => {
      const userDoc = await transaction.get(userRef);
      if (!userDoc.exists()) {
        throw new Error("User profile not found");
      }

      const currentBalance = userDoc.data().popCoins ?? userDoc.data().tokens ?? 0;
      const updatedBalance = currentBalance + amount;

      transaction.update(userRef, { 
        popCoins: updatedBalance,
        totalEarnings: (userDoc.data().totalEarnings || 0) + amount
      });
      return updatedBalance;
    });

    // Mirror in Redis cache if available
    try {
      if (process.env.UPSTASH_REDIS_REST_URL) {
        await redis.set(`user:balance:${userId}`, newBalance);
      }
    } catch {
      // Non-critical cache mirror failure
    }

    return { success: true, newBalance };
  } catch (error: any) {
    return { success: false, newBalance: 0, error: error.message || "Payout failed" };
  }
}
