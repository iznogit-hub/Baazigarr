import { NextRequest, NextResponse } from "next/server";
import { createOrGetPlayer } from "@/lib/db/sql-db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { authUserId, username } = body;

    if (!authUserId || typeof authUserId !== "string") {
      return NextResponse.json(
        { error: "Invalid or missing authUserId" },
        { status: 400 }
      );
    }

    const player = createOrGetPlayer(authUserId, username);

    return NextResponse.json(
      {
        success: true,
        player,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Player creation SQL error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to create player record in SQL database" },
      { status: 500 }
    );
  }
}
