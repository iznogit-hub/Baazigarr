import { UniversalGameState } from "@/lib/engine-types";
import { CardData } from "@/components/ui/playing-card";

/**
 * Creates a masked card placeholder that hides rank and suit from raw client payloads.
 */
export function createMaskedCard(): CardData {
  return {
    suit: "spades",
    value: "A",
  } as any;
}

/**
 * Sanitizes game state before returning it to the client.
 * Strips opponent/agent cards and deck cards when round is active to prevent Fog of War network leaks.
 */
export function sanitizeGameState(
  state: UniversalGameState,
  requestingPlayerRole: "PLAYER" | "AGENT" | "SPECTATOR" = "PLAYER"
): UniversalGameState {
  const sanitized = JSON.parse(JSON.stringify(state)) as UniversalGameState;

  const isTerminalState = [
    "SHOWDOWN",
    "PLAYER_WIN",
    "AGENT_WIN",
    "DRAW",
    "PLAYER_BUST",
    "AGENT_BUST",
  ].includes(sanitized.status);

  // If in active play, mask agent/opponent cards
  if (!isTerminalState && sanitized.agentState?.cards) {
    sanitized.agentState.cards = sanitized.agentState.cards.map((card) => {
      if ((card as any).isRevealed) {
        return card;
      }
      return createMaskedCard();
    });
  }

  // Mask remaining deck card values so players cannot peek at deck order,
  // but keep remainingDeck array intact so deck length and pop() work reliably!
  if (sanitized.remainingDeck && Array.isArray(sanitized.remainingDeck)) {
    sanitized.remainingDeck = sanitized.remainingDeck.map(() => createMaskedCard());
  }

  return sanitized;
}
