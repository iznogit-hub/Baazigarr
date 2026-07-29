import { CardData } from "@/components/ui/playing-card";


export type Tier = 'beach' | 'cabana' | 'yacht';
export type WinCondition = 'LAST_MAN_STANDING' | 'BLITZ_10K' | 'TIMED_HEIST';

export interface UserData {
  username: string;
  uid: string;
  handle: string;
  avatar: string;
  instagramHandle: string;
  membership: { tier: Tier; isVIP: boolean };
  wallet: { popCoins: number };
  stats: { wins: number; losses: number; reputation: number };
}

export type ViewState = 
  | 'UNAUTHENTICATED'
  | 'LOBBY' 
  | 'MATCHMAKING' 
  | 'SPLASH' 
  | 'ARENA' 
  | 'POST_MATCH' 
  | 'STORE' 
  | 'PAYMENT'
  | 'BANKRUPT';

export interface SyndicateWarrant {
  id: string;
  issuerId: string;
  issuerHandle: string;
  targetHandle: string;
  targetId: string | null; // Null if user hasn't joined the app yet
  bounty: number;
  status: 'pending' | 'accepted' | 'declined' | 'forfeited';
  gameId: string | null;
  createdAt: number;
  expiresAt: number;
}

export interface CustomTournament {
  id: string;
  creatorId: string;
  creatorHandle: string;
  tier: Tier;
  winCondition: WinCondition;
  entryFee: number;
  potTotal: number;
  activePlayers: string[];
  maxPlayers: number;
  status: 'open' | 'active' | 'completed';
  createdAt: number;
}