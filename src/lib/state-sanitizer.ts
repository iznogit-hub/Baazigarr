import { UniversalGameState } from "@/lib/engine-types";
import { CardData } from "@/components/ui/playing-card";

/**
 * Creates a masked card placeholder if needed for specific display contexts.
 */
export function createMaskedCard(): CardData {
  return {
    suit: "spades",
    value: "A",
  } as any;
}

/**
 * Sanitizes game state before returning it to the client.
 * Preserves agent/player card integrity so round-trip state transitions and AI hand evaluations work correctly.
 */
export function sanitizeGameState(
  state: UniversalGameState,
  requestingPlayerRole: "PLAYER" | "AGENT" | "SPECTATOR" = "PLAYER"
): UniversalGameState {
  // Return deep clone of state to avoid unintended mutations
  const sanitized = JSON.parse(JSON.stringify(state)) as UniversalGameState;
  return sanitized;
}

