// --- 1. IMPORT ALL INDIVIDUAL PLAYBOOKS ---
import { igBlueprintModules } from "./playbooks/ig-blueprint";
import { mapsDominatorModules } from "./playbooks/google-maps-dominator";
import { telegramDealsModules } from "./playbooks/telegram-deals-empire";
import { microInfluencerModules } from "./playbooks/micro-influencer-blueprint";
import { ghostwriterModules } from "./playbooks/ghostwriter-for-founders";
import { resumeGlowupModules } from "./playbooks/resume-portfolio-glowup";
import { coldDMModules } from "./playbooks/cold-dm-lead-gen";
import { eventPromoModules } from "./playbooks/event-promo-agent";
import { discordLaunchModules } from "./playbooks/discord-launch-marketer";
import { youtubeShortsDominationModules } from "./playbooks/youtube-shorts-domination";
import { memeMarketingAgencyModules } from "./playbooks/meme-marketing-agency";
import { cafeLoyaltiesModules } from "./playbooks/local-cafe-loyalties";
import { swiggyZomatoOptimizerModules } from "./playbooks/swiggy-zomato-optimizer";
import { whatsappBroadcastMarketingModules } from "./playbooks/whatsapp-broadcast-marketing";
import { qrCodePromoHustleModules } from "./playbooks/qr-code-promo-hustle";
import { stealthAffiliateModules } from "./playbooks/stealth-affiliate-marketing";
import { themePageFlipperModules } from "./playbooks/theme-page-flipper";
import { appReviewHackerModules } from "./playbooks/app-review-hacker";
import { influencerDmCloserModules } from "./playbooks/influencer-dm-closer";
import { viralLinkedInStorytellingModules } from "./playbooks/viral-linkedin-storytelling";

// --- 2. DEFINE CORE TYPES ---
export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
  };
  correctAnswer: "A" | "B" | "C";
  points: number;
  reveal: string;
}

export interface PlaybookModule {
  id: string;
  title: string;
  level: number; // 1 = Free, 2+ = Premium
  questions: QuizQuestion[];
}

// --- 3. EXPORT CONSOLIDATED DATABASE ---
// Keys here must match the keys used in your NICHE_DATA Record
export const PLAYBOOK_DATA: Record<string, { modules: PlaybookModule[] }> = {
  // CONTENT & SOCIAL GROWTH
  "instagram-algorithm-hacker": { 
    modules: igBlueprintModules 
  },
  "youtube-shorts-domination": { 
    modules: youtubeShortsDominationModules 
  },
  "meme-marketing-agency": { 
    modules: memeMarketingAgencyModules 
  },
  "micro-influencer-blueprint": { 
    modules: microInfluencerModules 
  },

  // LOCAL BUSINESS B2B
  "local-cafe-loyalties": { 
    modules: cafeLoyaltiesModules 
  },
  "google-maps-dominator": { 
    modules: mapsDominatorModules 
  },
  "swiggy-zomato-optimizer": { 
    modules: swiggyZomatoOptimizerModules 
  },
  "whatsapp-broadcast-marketing": { 
    modules: whatsappBroadcastMarketingModules 
  },
  "qr-code-promo-hustle": { 
    modules: qrCodePromoHustleModules 
  },

  // AFFILIATE & ARBITRAGE
  "stealth-affiliate-marketing": { 
    modules: stealthAffiliateModules 
  },
  "telegram-deals-empire": { 
    modules: telegramDealsModules 
  },
  "theme-page-flipper": { 
    modules: themePageFlipperModules 
  },
  "app-review-hacker": { 
    modules: appReviewHackerModules 
  },

  // FREELANCE & COPYWRITING
  "influencer-dm-closer": { 
    modules: influencerDmCloserModules 
  },
  "viral-linkedin-storytelling": { 
    modules: viralLinkedInStorytellingModules 
  },
  "ghostwriter-for-founders": { 
    modules: ghostwriterModules 
  },
  "resume-portfolio-glowup": { 
    modules: resumeGlowupModules 
  },
  "cold-dm-lead-gen": { 
    modules: coldDMModules 
  },
  "event-promo-agent": { 
    modules: eventPromoModules 
  },
  "discord-launch-marketer": { 
    modules: discordLaunchModules 
  },
};