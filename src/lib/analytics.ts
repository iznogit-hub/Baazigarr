"use client";

import { Analytics, getAnalytics, isSupported, logEvent, setUserProperties, setUserId } from "firebase/analytics";
import { app } from "@/lib/firebase";

let analyticsInstance: Analytics | null = null;
let initPromise: Promise<Analytics | null> | null = null;

/**
 * Safely get or initialize client-side Firebase Analytics.
 * Completely free, zero cost, and tracks all app events and user engagement.
 */
export async function getAnalyticsSafe(): Promise<Analytics | null> {
  if (typeof window === "undefined") return null;
  if (analyticsInstance) return analyticsInstance;

  if (!initPromise) {
    initPromise = isSupported()
      .then((supported) => {
        if (supported) {
          analyticsInstance = getAnalytics(app);
          return analyticsInstance;
        }
        return null;
      })
      .catch((err) => {
        console.warn("[Analytics] Firebase Analytics not supported in this environment:", err);
        return null;
      });
  }

  return initPromise;
}

/**
 * Log custom or standard analytics event
 */
export async function logAnalyticsEvent(eventName: string, eventParams?: Record<string, any>) {
  try {
    const analytics = await getAnalyticsSafe();
    if (analytics) {
      logEvent(analytics, eventName, {
        timestamp: new Date().toISOString(),
        ...eventParams,
      });
      if (process.env.NODE_ENV === "development") {
        console.log(`[Firebase Analytics] ${eventName}:`, eventParams);
      }
    }
  } catch (err) {
    // Fail silently in unsupported/blocked environments (e.g. ad blockers)
    console.debug("[Analytics] Event log failed:", err);
  }
}

/**
 * Automatically log page views on route changes
 */
export async function logPageView(path: string, pageTitle?: string) {
  return logAnalyticsEvent("page_view", {
    page_path: path,
    page_location: typeof window !== "undefined" ? window.location.href : path,
    page_title: pageTitle || (typeof document !== "undefined" ? document.title : "Famous Society"),
  });
}

/**
 * Log match & game starts
 */
export async function logGameStart(gameType: string, betAmount: number, opponentType: string = "bot") {
  return logAnalyticsEvent("game_start", {
    game_type: gameType,
    bet_amount: betAmount,
    opponent_type: opponentType,
  });
}

/**
 * Log match & game outcomes
 */
export async function logGameEnd(
  gameType: string,
  outcome: "win" | "loss" | "fold",
  potWon: number,
  roundsCount: number = 1
) {
  return logAnalyticsEvent("game_end", {
    game_type: gameType,
    outcome,
    pot_won: potWon,
    rounds_count: roundsCount,
  });
}

/**
 * Log checkout intent initiated (subscription, lifetime pass, or popcoin vault pack)
 */
export async function logCheckoutInitiated(
  item: string,
  amountInr: number,
  pricingType: "monthly" | "subscription" | "lifetime" | "coins" | "pack" | string = "coins"
) {
  return logAnalyticsEvent("begin_checkout", {
    item_name: item,
    value: amountInr,
    currency: "INR",
    pricing_type: pricingType,
  });
}

/**
 * Log payment completion & points crediting
 */
export async function logCheckoutCompleted(
  item: string,
  amountInr: number,
  coinsCredited: number,
  pricingType: "monthly" | "subscription" | "lifetime" | "coins" | "pack" | string = "coins"
) {
  return logAnalyticsEvent("purchase", {
    item_name: item,
    value: amountInr,
    currency: "INR",
    coins_credited: coinsCredited,
    pricing_type: pricingType,
  });
}

/**
 * Log equipping of custom items (deck skin or avatar)
 */
export async function logItemEquipped(itemType: "deck" | "avatar", itemId: string) {
  return logAnalyticsEvent("item_equipped", {
    item_type: itemType,
    item_id: itemId,
  });
}

/**
 * Log VIP tier upgrades
 */
export async function logVipUpgrade(tier: string, isLifetime: boolean = false) {
  return logAnalyticsEvent("vip_upgrade", {
    vip_tier: tier,
    is_lifetime: isLifetime,
  });
}

/**
 * Log authentication lifecycle
 */
export async function logAuthEvent(action: "login" | "logout" | "guest_start", userDetails?: Record<string, any>) {
  return logAnalyticsEvent(`auth_${action}`, {
    ...userDetails,
  });
}

/**
 * Set user ID in Analytics
 */
export async function setUserAnalyticsId(userId: string) {
  try {
    const analytics = await getAnalyticsSafe();
    if (analytics) {
      setUserId(analytics, userId);
    }
  } catch {
    // Ignore error
  }
}

/**
 * Set user properties in Analytics
 */
export async function setUserAnalyticsProperties(properties: Record<string, any>) {
  try {
    const analytics = await getAnalyticsSafe();
    if (analytics) {
      setUserProperties(analytics, properties);
    }
  } catch {
    // Ignore error
  }
}
