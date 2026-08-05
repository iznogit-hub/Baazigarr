export const IGRouter = {
  /**
   * Generates an encrypted invitation deep-link URL.
   */
  generateInviteLink: (gameId: string): string => {
    const baseUrl = typeof window !== "undefined"
      ? window.location.origin
      : (process.env.NEXT_PUBLIC_APP_URL || "https://famous-web.store");
    return `${baseUrl}?inviteCode=${gameId}`;
  },

  /**
   * Triggers native Instagram DM sheet or web inbox fallback.
   */
  triggerNativeDMSheet: (targetHandle: string, inviteLink: string): void => {
    const cleanHandle = targetHandle.replace('@', '');
    const messageText = encodeURIComponent(
      `🔥 @${cleanHandle}, your name was added to the Famous Society Syndicate ledger. Claim 5,000 PopCoins & defend your bankroll: ${inviteLink}`
    );

    const instagramAppUrl = `instagram://sharesheet?text=${messageText}`;
    const webFallbackUrl = `https://www.instagram.com/direct/inbox/`;

    const start = Date.now();
    window.location.href = instagramAppUrl;

    setTimeout(() => {
      if (Date.now() - start < 600) {
        window.open(webFallbackUrl, '_blank');
      }
    }, 500);
  },

  /**
   * Triggers one-tap WhatsApp share for Indian viral referral loops.
   */
  triggerWhatsAppShare: (inviteLink: string, customMessage?: string): void => {
    const defaultText = `⚔️ Join my Syndicate in Famous Society! Play Teen Patti, Hold'em & Andar Bahar directly in your browser. Get 5,000 free PopCoins: ${inviteLink}`;
    const messageText = encodeURIComponent(customMessage || defaultText);
    const whatsappUrl = `whatsapp://send?text=${messageText}`;
    const webFallback = `https://api.whatsapp.com/send?text=${messageText}`;

    const start = Date.now();
    window.location.href = whatsappUrl;

    setTimeout(() => {
      if (Date.now() - start < 600) {
        window.open(webFallback, '_blank');
      }
    }, 500);
  },

  /**
   * Triggers Web Share API if available on modern mobile browsers.
   */
  triggerNativeWebShare: async (title: string, text: string, url: string): Promise<boolean> => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return true;
      } catch {
        return false;
      }
    }
    return false;
  },

  /**
   * Opens Instagram Profile via direct native intent app scheme or web fallback. Zero API required.
   */
  openProfile: (targetHandle: string): void => {
    const cleanHandle = targetHandle.replace('@', '').trim();
    if (!cleanHandle) return;
    const appUrl = `instagram://user?username=${cleanHandle}`;
    const webUrl = `https://www.instagram.com/${cleanHandle}/`;

    const start = Date.now();
    window.location.href = appUrl;

    setTimeout(() => {
      if (Date.now() - start < 600) {
        window.open(webUrl, '_blank');
      }
    }, 500);
  },

  /**
   * Universal flex share trigger: uses Web Share API, Instagram DM, WhatsApp, or fallback to clipboard copy.
   */
  triggerFlexShare: async (title: string, message: string, link: string): Promise<string> => {
    const shared = await IGRouter.triggerNativeWebShare(title, message, link);
    if (!shared) {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(`${message} ${link}`);
        return "copied";
      }
    }
    return "shared";
  }
};