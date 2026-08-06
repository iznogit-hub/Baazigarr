import crypto from "crypto";
import { CardData } from "@/components/ui/playing-card";

export interface ProvablyFairSeeds {
  serverSeed: string;
  serverSeedHash: string;
  clientSeed: string;
  nonce: number;
}

/**
 * Generates a secret server seed and its public SHA-256 hash.
 */
export function generateServerSeed(): { serverSeed: string; serverSeedHash: string } {
  const serverSeed = crypto.randomBytes(32).toString("hex");
  const serverSeedHash = crypto.createHash("sha256").update(serverSeed).digest("hex");
  return { serverSeed, serverSeedHash };
}

/**
 * Generates a HMAC-SHA256 provably fair shuffle for a deck of cards.
 * Uses Fisher-Yates shuffle seeded by HMAC_SHA256(serverSeed, clientSeed + nonce).
 */
export function provablyFairShuffle<T = any>(
  deck: T[],
  serverSeed: string,
  clientSeed: string = "baazi_client_seed",
  nonce: number = 0
): T[] {
  const shuffled = [...deck];
  const hash = crypto
    .createHmac("sha256", serverSeed)
    .update(`${clientSeed}:${nonce}`)
    .digest("hex");

  let hashIndex = 0;

  for (let i = shuffled.length - 1; i > 0; i--) {
    // Generate pseudo-random index using slices of hex hash
    const hexSlice = hash.substring((hashIndex % 8) * 4, ((hashIndex % 8) * 4) + 4);
    const randomInt = parseInt(hexSlice || "a1b2", 16);
    const j = randomInt % (i + 1);

    // Swap elements
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;

    hashIndex++;
  }

  return shuffled;
}

/**
 * Verifies that a revealed serverSeed produces the expected serverSeedHash.
 */
export function verifyServerSeed(serverSeed: string, expectedHash: string): boolean {
  const actualHash = crypto.createHash("sha256").update(serverSeed).digest("hex");
  return actualHash === expectedHash;
}
