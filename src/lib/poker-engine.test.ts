import { describe, it, expect } from "vitest";
import { PokerEngine } from "./poker-engine";

describe("PokerEngine", () => {
  it("initializes a valid Texas Holdem poker match state", () => {
    const state = PokerEngine.generateInitialState("USER_1", "beach");
    expect(state.gameType).toBe("POKER");
    expect(state.phase).toBe("PRE_FLOP");
    expect(state.playerState.cards).toHaveLength(2);
    expect(state.agentState.cards).toHaveLength(2);
    expect(state.status).toBe("ACTIVE");
    expect(state.currentTurn).toBe("PLAYER");
  });

  it("handles player CHECK and transfers turn to AGENT", () => {
    const initial = PokerEngine.generateInitialState("USER_1", "beach");
    const next = PokerEngine.processAction(initial, "CHECK");
    
    expect(next.currentTurn).toBe("AGENT");
  });

  it("handles AGENT_AUTO_RESOLVE to advance phase to FLOP", () => {
    const initial = PokerEngine.generateInitialState("USER_1", "beach");
    const checked = PokerEngine.processAction(initial, "CHECK");
    const resolved = PokerEngine.processAction(checked, "AGENT_AUTO_RESOLVE");

    expect(resolved.phase).toBe("FLOP");
    expect(resolved.communityCards).toHaveLength(3);
    expect(resolved.currentTurn).toBe("PLAYER");
  });

  it("handles FOLD action", () => {
    const initial = PokerEngine.generateInitialState("USER_1", "beach");
    const next = PokerEngine.processAction(initial, "FOLD");
    expect(next.status).toBe("AGENT_WIN");
  });

  it("advances through full hand loop to SHOWDOWN", () => {
    let state = PokerEngine.generateInitialState("USER_1", "beach");
    state = PokerEngine.processAction(state, "CALL");
    state = PokerEngine.processAction(state, "AGENT_AUTO_RESOLVE"); // FLOP
    state = PokerEngine.processAction(state, "CHECK");
    state = PokerEngine.processAction(state, "AGENT_AUTO_RESOLVE"); // TURN
    state = PokerEngine.processAction(state, "CHECK");
    state = PokerEngine.processAction(state, "AGENT_AUTO_RESOLVE"); // RIVER
    state = PokerEngine.processAction(state, "CHECK");
    state = PokerEngine.processAction(state, "AGENT_AUTO_RESOLVE"); // SHOWDOWN

    expect(state.phase).toBe("SHOWDOWN");
    expect(["PLAYER_WIN", "AGENT_WIN", "DRAW"]).includes(state.status);
  });
});
