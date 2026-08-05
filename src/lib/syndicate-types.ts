import { CardData } from "@/components/ui/playing-card";

export type Tier = 'recruit' | 'hustler' | 'boss' | 'kingpin' | 'sovereign' | 'partner' | 'beach' | 'cabana' | 'yacht';
export type WinCondition = 'LAST_MAN_STANDING' | 'BLITZ_10K' | 'TIMED_HEIST';

export interface UserWallet {
  popCoins: number;
  bubblePoints: number;
  credits: number;
}

export interface UserMembership {
  tier: Tier;
  isVIP: boolean;
  joinedAt?: string;
  paymentId?: string;
}

export interface UserReputation {
  trustScore: number;
  intelSubmitted: number;
  successfulDeployments: number;
  status: 'active' | 'banned' | 'review';
}

export interface UserDailyTracker {
  date: string;
  bountiesClaimed: number;
  audiosViewed: number;
  imagesGenerated: number;
}

export interface UserBrandData {
  name: string;
  mission: string;
  colors: string;
  email: string;
  paymentStatus: string;
}

export interface UserData {
  uid: string;
  username: string;
  handle?: string;
  avatar: string;
  instagramHandle?: string;
  linkedinHandle?: string;
  youtubeHandle?: string;
  wallet: UserWallet;
  membership: UserMembership;
  reputation: UserReputation;
  dailyTracker?: UserDailyTracker;
  brandData?: UserBrandData;
  guildId?: string;
  guildName?: string;
  guildBankContribution?: number;
  unlockedNiches?: string[];
  completedTasks?: string[];
  followedCreators?: string[];
  inventory?: string[];
  defeatedAgents?: number[];
  stats?: { wins: number; losses: number; reputation: number };
  createdAt?: string;
}

export type ViewState = 
  | 'ENTRY'
  | 'UNAUTHENTICATED'
  | 'LOBBY' 
  | 'MATCHMAKING' 
  | 'MATCH_SPLASH'
  | 'SPLASH' 
  | 'ARENA' 
  | 'POST_MATCH' 
  | 'TOURNAMENT_FORGE'
  | 'STORE' 
  | 'PAYMENT'
  | 'BANKRUPT';

export interface SyndicateWarrant {
  id: string;
  issuerId: string;
  issuerHandle: string;
  targetHandle: string;
  targetId: string | null;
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