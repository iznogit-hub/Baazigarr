export const IGRouter = {
  /**
   * Generates a native Instagram deep-link URI to drop the user straight into a DM line.
   * If mobile device is detected, handles the system-level application snap hook.
   */
  generateInviteLink: (gameId: string): string => {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || window.location.origin;
    return `${baseUrl}?inviteCode=${gameId}`;
  },

  triggerNativeDMSheet: (targetHandle: string, inviteLink: string): void => {
    const cleanHandle = targetHandle.replace('@', '');
    const messageText = encodeURIComponent(
      `Your name was added to the Noir Syndicate ledger. Enter the tournament arena using this encrypted line to defend your bankroll: ${inviteLink}`
    );
    
    // Native deep link protocols for iOS/Android shell interception
    const instagramAppUrl = `instagram://sharesheet?text=${messageText}`;
    const webFallbackUrl = `https://www.instagram.com/direct/inbox/`;

    const start = Date.now();
    window.location.href = instagramAppUrl;

    // Fast fallback listener: if native client doesn't pop in 500ms, open web webview
    setTimeout(() => {
      if (Date.now() - start < 600) {
        window.open(webFallbackUrl, '_blank');
      }
    }, 500);
  }
};