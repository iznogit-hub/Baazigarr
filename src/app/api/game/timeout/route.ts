import { NextResponse } from "next/server";
import { sanitizeGameState } from "@/lib/state-sanitizer";
import { TeenPattiEngine } from "@/lib/teen-patti-engine";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { tableId, activePlayerId, currentState, gameType } = body;

    if (!currentState) {
      return NextResponse.json(
        { error: "Missing current state for timeout resolution" },
        { status: 400 }
      );
    }

    // Force an AUTO_FOLD action on timeout
    let updatedState = TeenPattiEngine.processAction(currentState, "FOLD");
    updatedState.message = `Player timed out. Auto-folded by dealer.`;

    const safeState = sanitizeGameState(updatedState);

    return NextResponse.json({
      success: true,
      actionApplied: "AUTO_FOLD",
      state: safeState,
    });
  } catch (error: any) {
    console.error("Game Timeout Webhook Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process turn timeout" },
      { status: 500 }
    );
  }
}
