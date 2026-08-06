import { UniversalGameState } from "@/lib/engine-types";
import { CardData } from "@/components/ui/playing-card";

/**
 * Creates a masked card placeholder that hides rank and suit from raw client payloads.
 */
export function createMaskedCard(): CardData {
  return {
    id: `masked_${Math.random().toString(36).substr(2, 9)}`,
    suit: "♠",
    value: "?",
    isHidden: true,
  } as any;
}

/**
 * Sanitizes game state before returning it to the client.
 * Strips opponent/agent cards when round is active to prevent Fog of War network leaks.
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
      // If card is explicitly revealed or marked visible, keep it, otherwise mask
      if ((card as any).isRevealed) {
        return card;
      }
      return createMaskedCard();
    });
  }

  // Remove remaining deck details from client payload to prevent deck counting cheats
  if (sanitized.remainingDeck) {
    delete sanitized.remainingDeck;
  }

  return sanitized;
}
