import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";

// Ensure data directory exists
const dbDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, "players.sqlite");
let dbInstance: DatabaseSync | null = null;

export function getSqlDb(): DatabaseSync {
  if (!dbInstance) {
    dbInstance = new DatabaseSync(dbPath);
    // Initialize schema with WAL mode for performance
    dbInstance.exec(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS players (
        id TEXT PRIMARY KEY,
        auth_user_id TEXT NOT NULL UNIQUE,
        username TEXT NOT NULL,
        created_at TEXT NOT NULL,
        level INTEGER NOT NULL DEFAULT 1,
        exp INTEGER NOT NULL DEFAULT 0,
        stamina INTEGER NOT NULL DEFAULT 100,
        gold INTEGER NOT NULL DEFAULT 500,
        diamonds INTEGER NOT NULL DEFAULT 50,
        starter_character TEXT NOT NULL DEFAULT 'Kai',
        updated_at TEXT NOT NULL
      );
    `);
  }
  return dbInstance;
}

export interface PlayerRecord {
  id: string;
  auth_user_id: string;
  username: string;
  created_at: string;
  level: number;
  exp: number;
  stamina: number;
  gold: number;
  diamonds: number;
  starter_character: string;
  updated_at: string;
}

export function createOrGetPlayer(authUserId: string, preferredName?: string): PlayerRecord {
  const db = getSqlDb();

  // Check if player already exists
  const existingStmt = db.prepare("SELECT * FROM players WHERE auth_user_id = ?");
  const existing = existingStmt.get(authUserId) as unknown as PlayerRecord | undefined;
  if (existing) {
    return existing;
  }

  // Create new player record with starter defaults
  const playerId = `plr_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  const now = new Date().toISOString();
  const username = preferredName || `Hunter_${playerId.slice(-4).toUpperCase()}`;

  const insertStmt = db.prepare(`
    INSERT INTO players (
      id, auth_user_id, username, created_at, level, exp, stamina, gold, diamonds, starter_character, updated_at
    ) VALUES (?, ?, ?, ?, 1, 0, 100, 500, 50, 'Kai', ?)
  `);

  insertStmt.run(playerId, authUserId, username, now, now);

  const newPlayerStmt = db.prepare("SELECT * FROM players WHERE id = ?");
  return newPlayerStmt.get(playerId) as unknown as PlayerRecord;
}
