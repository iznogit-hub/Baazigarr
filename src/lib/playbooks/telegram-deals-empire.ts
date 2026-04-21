import { PlaybookModule } from "../playbook-data";

export const telegramDealsModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE LOOT LOGIC (FREE BAIT)
  // ==========================================
  {
    id: "m1",
    title: "Module 1: The Loot Logic (Channel Architecture)",
    level: 1, // Free Module
    questions: [
      {
        id: "tg_q1",
        question: "What is the primary psychological driver of a successful Telegram Deals channel?",
        options: { A: "Brand Loyalty.", B: "Extreme FOMO (Fear Of Missing Out).", C: "Detailed product reviews." },
        correctAnswer: "B",
        points: 100,
        reveal: "Telegram is a fast-paced environment. People don't read reviews there. They buy because a 'Price Glitch' might disappear in 5 minutes. Urgency and FOMO generate the clicks."
      },
      {
        id: "tg_q2",
        question: "How do you bypass the 'Mute' button?",
        options: { A: "Post 50 times an hour.", B: "Never post more than once a day.", C: "Use silent notifications for average deals, and loud notifications ONLY for 80%+ off 'Loot' deals." },
        correctAnswer: "C",
        points: 100,
        reveal: "If your channel dings their phone 20 times a day for a 5% discount, they will mute you forever. Use Telegram's 'Silent Broadcast' feature for normal affiliate links, and reserve the loud pings for massive glitches."
      },
      {
        id: "tg_q3",
        question: "Where do the top channel admins actually find 'Price Glitches' before anyone else?",
        options: { A: "Scrolling Amazon manually.", B: "Using automated price-tracker bots like Keepa or explicitly scraping Flipkart APIs.", C: "Guessing." },
        correctAnswer: "B",
        points: 100,
        reveal: "Nobody scrolls manually. You set up automated trackers that ping you the second an item drops below 50% of its 90-day average. You are playing a data game, not a shopping game."
      },
      {
        id: "tg_q4",
        question: "What is 'Link Cloaking' and why is it mandatory?",
        options: { A: "Hiding a virus in the link.", B: "Making a long Amazon affiliate link look like a clean, short URL so users trust it.", C: "Changing the color of the link." },
        correctAnswer: "B",
        points: 100,
        reveal: "Nobody clicks a massive, ugly tracking URL. Use a link shortener (like Bit.ly or your own domain). It looks cleaner, prevents users from stripping your affiliate tag, and lets you track click analytics."
      },
      {
        id: "tg_q5",
        question: "What is the fastest zero-budget way to get your first 1,000 Telegram subscribers?",
        options: { A: "Running Facebook Ads.", B: "Commenting your channel link under viral Instagram tech/gadget Reels.", C: "Asking your friends." },
        correctAnswer: "B",
        points: 100,
        reveal: "Find Instagram Reels about 'Secret Amazon Gadgets'. When the Reel goes viral, drop a comment: 'Found this for 60% off in my Telegram bio.' You siphon traffic directly from the algorithm's hard work."
      },
      {
        id: "tg_q6",
        question: "Why is Telegram infinitely better than WhatsApp for a Deals Empire?",
        options: { A: "It looks cooler.", B: "Unlimited channel members, no algorithm suppressing your posts, and permanent chat history for new members.", C: "WhatsApp is banned." },
        correctAnswer: "B",
        points: 100,
        reveal: "WhatsApp limits group sizes and new members can't see old messages. Telegram allows infinite scale and acts as an unfiltered direct pipeline to your audience's lock screen."
      },
      {
        id: "tg_q7",
        question: "How should you format a 'Loot' message?",
        options: { A: "Just paste the link.", B: "Write a long paragraph.", C: "Use Emojis, Strikethrough Original Price, Bold New Price, and an urgent Call-To-Action." },
        correctAnswer: "C",
        points: 100,
        reveal: "Visual hierarchy is everything. '🚨 PRICE DROP! ~₹4,999~ -> **₹999**! Link below 👇'. This format catches the eye instantly during a fast scroll."
      },
      {
        id: "tg_q8",
        question: "What is the 'Pinned Message' strategy?",
        options: { A: "Pinning your favorite joke.", B: "Pinning a 'Start Here' guide that explains how to turn on notifications and trust your links.", C: "Pinning the oldest message." },
        correctAnswer: "B",
        points: 100,
        reveal: "New members are skeptical. A pinned message acts as your landing page. It should tell them: 1. Unmute the channel. 2. Why these deals are legit. 3. The link to your discussion group."
      },
      {
        id: "tg_q9",
        question: "Why should you create a 'Discussion Group' linked to your Broadcast Channel?",
        options: { A: "To make friends.", B: "To provide social proof when users post screenshots of their successful 'Loots'.", C: "To let people spam." },
        correctAnswer: "B",
        points: 100,
        reveal: "When a user buys a ₹5,000 shoe for ₹1,500, they want to brag. When they post that screenshot in your discussion group, it proves to the other 10,000 silent watchers that your deals are 100% real."
      },
      {
        id: "tg_q10",
        question: "What is the 'Fake Out of Stock' psychological trigger?",
        options: { A: "Lying about inventory.", B: "Posting an insane deal, then editing the message 5 minutes later to say 'SOLD OUT ❌'.", C: "Hiding the link." },
        correctAnswer: "B",
        points: 100,
        reveal: "When users see a deal they wanted marked as 'SOLD OUT' because they were too slow, it trains them to click faster next time. It manufactures extreme urgency."
      },
      {
        id: "tg_q11",
        question: "How do you handle 'Fake Sales' (when Amazon inflates the base price to make a discount look bigger)?",
        options: { A: "Post it anyway to trick people.", B: "Expose the fake sale to your audience to build massive trust.", C: "Ignore it." },
        correctAnswer: "B",
        points: 100,
        reveal: "Trust is your only currency. If you tell your audience, 'Amazon claims this is 80% off, but my tracker shows they raised the price yesterday. DO NOT BUY,' they will trust you with their life on the next deal."
      },
      {
        id: "tg_q12",
        question: "What is the 'Amazon 24-Hour Cookie' rule?",
        options: { A: "You get a free cookie from Amazon.", B: "If someone clicks your link but buys a totally different product within 24 hours, you still get the commission.", C: "Links expire in 24 hours." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is the secret to wealth. Post a link to a cheap ₹99 cable. Even if they don't buy the cable, but they buy a ₹50,000 TV later that day, the 24-hour tracking cookie gives YOU the commission."
      },
      {
        id: "tg_q13",
        question: "Why is a Channel Logo/Avatar critical?",
        options: { A: "It looks pretty.", B: "It creates brand recognition in a sea of generic spam channels.", C: "Telegram requires it." },
        correctAnswer: "B",
        points: 100,
        reveal: "Your channel must look like an elite financial club, not a spam bot. A professional logo (e.g., a neon target or shield) builds instant subconscious trust."
      },
      {
        id: "tg_q14",
        question: "How do you prevent other admins from stealing your deals?",
        options: { A: "You can't.", B: "Watermark your images and use unique tracking IDs.", C: "Make the channel private." },
        correctAnswer: "B",
        points: 100,
        reveal: "Rival channels will scrape your posts. Always add a translucent watermark of your channel's @username on the product images you upload. If they steal it, they advertise for you."
      },
      {
        id: "tg_q15",
        question: "What is the ideal posting frequency for a deals channel?",
        options: { A: "100 times a day.", B: "Once a week.", C: "10-15 highly curated deals spread throughout the day." },
        correctAnswer: "C",
        points: 100,
        reveal: "Quality over quantity. If you post 100 times, you become white noise. Curate 10-15 deals that genuinely save people money, and your Click-Through Rate (CTR) will skyrocket."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: AUTOMATION & SCALING (PAYWALL)
  // ==========================================
  {
    id: "m2",
    title: "Module 2: The Bot Army (Automation)",
    level: 2, 
    questions: [
      {
        id: "tg_q16",
        question: "What is a 'Forwarding Bot'?",
        options: { A: "A bot that sends emails.", B: "A script that scrapes deals from competitors' channels, replaces their affiliate link with yours, and auto-posts to your channel.", C: "A customer service bot." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is the grey-hat automation secret. You don't need to find every deal yourself. A bot can monitor 10 rival channels and instantly clone their best deals with your affiliate tag attached."
      },
      {
        id: "tg_q17",
        question: "How do you use 'UTM Parameters'?",
        options: { A: "To hack passwords.", B: "To track exactly which post or platform generated the most sales.", C: "To make links look longer." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you don't use tracking tags (e.g., tag=telegram_morning), you are flying blind. You need to know if your Instagram traffic is buying more than your YouTube traffic so you know where to focus."
      },
      {
        id: "tg_q18",
        question: "What happens if you post an image with an Amazon watermark on Telegram?",
        options: { A: "Nothing.", B: "Telegram might give you a copyright strike and ban your channel.", C: "Amazon pays you more." },
        correctAnswer: "B",
        points: 100,
        reveal: "Never use images that have clear Amazon Prime or brand watermarks. Brands sweep Telegram for copyright infringement. Always crop the images or use clean product shots to avoid account deletion."
      },
      {
        id: "tg_q19",
        question: "What is the 'Flipkart Plus / Amazon Prime' early access strategy?",
        options: { A: "Buying an account.", B: "Posting deals 24 hours before the general public sale begins, specifically targeting paid members.", C: "Ignoring the sale." },
        correctAnswer: "B",
        points: 100,
        reveal: "During Big Billion Days, Prime/Plus members get 24-hour early access. This is when the best glitches happen. Target this window aggressively before the general public drains the inventory."
      },
      {
        id: "tg_q20",
        question: "How do you filter out 'Junk Deals' using automation?",
        options: { A: "Read every deal manually.", B: "Set bot parameters to only forward deals with a minimum 40% discount and a 4+ star rating.", C: "Post everything." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't let your bot post garbage. A script that only triggers when a highly-rated item drops by 40% ensures your channel maintains a reputation for extreme quality."
      },
      {
        id: "tg_q21",
        question: "What is 'Click-Through Rate (CTR) Decay'?",
        options: { A: "When links expire.", B: "When your audience gets bored and stops clicking your links, killing your conversion metrics.", C: "A computer virus." },
        correctAnswer: "B",
        points: 100,
        reveal: "If your CTR drops below 2%, you have 'Decay'. You fix this by taking a 24-hour break from posting, then dropping a massive, undeniable 'Loot' to shock the audience back to life."
      },
      {
        id: "tg_q22",
        question: "How do you manage 'Out of Stock' rage?",
        options: { A: "Ignore the complaints.", B: "Use a bot to auto-reply 'Glitches don't last forever. Turn on notifications to be faster next time.'", C: "Delete the channel." },
        correctAnswer: "B",
        points: 100,
        reveal: "Turn their frustration into your advantage. When they complain they missed it, frame it as their fault for not having notifications on. It trains them to unmute you."
      },
      {
        id: "tg_q23",
        question: "What is the danger of relying solely on the Amazon Associates program?",
        options: { A: "They pay in gift cards.", B: "Amazon can ban your affiliate account at any time for policy violations, freezing your revenue overnight.", C: "It's illegal." },
        correctAnswer: "B",
        points: 100,
        reveal: "Platform risk is real. You must diversify. Have affiliate accounts with Flipkart, Myntra, Ajio, and independent D2C brands. Never let one company control your entire paycheck."
      },
      {
        id: "tg_q24",
        question: "How do you safely share Affiliate links on Instagram without getting banned?",
        options: { A: "Put the raw link in your bio.", B: "Use a 'Link in Bio' tree (like Linktree) or a custom landing page that hosts the Telegram invite.", C: "DM it to everyone." },
        correctAnswer: "B",
        points: 100,
        reveal: "Instagram suppresses raw affiliate and Telegram links. Use a middle-man landing page. IG -> Landing Page -> Telegram. This bypasses the spam filters."
      },
      {
        id: "tg_q25",
        question: "What is a 'Deal Catch-Up' summary?",
        options: { A: "A long podcast.", B: "A single message sent at 9 PM summarizing the top 5 deals of the day that are still active.", C: "A deleted post." },
        correctAnswer: "B",
        points: 100,
        reveal: "Most people work 9-to-5 and miss daytime notifications. A 9 PM 'Nightly Recap' message catches all the office workers checking their phones before bed, causing a massive secondary spike in sales."
      },
      {
        id: "tg_q26",
        question: "How do you use 'Price Anchoring' in your captions?",
        options: { A: "Never show the original price.", B: "Always show the MRP (Maximum Retail Price), then the current price, then the final price after applying bank discounts.", C: "Only show the discount." },
        correctAnswer: "B",
        points: 100,
        reveal: "MRP: ₹50,000 -> Sale: ₹30,000 -> With SBI Card: ₹26,000. You must break the math down for them visually. It makes the final price look impossibly good."
      },
      {
        id: "tg_q27",
        question: "What is the 'Sub-Niche' Channel strategy?",
        options: { A: "Posting everything in one place.", B: "Creating separate channels for 'Fashion Deals', 'Tech Deals', and 'Flight Loots'.", C: "Deleting old channels." },
        correctAnswer: "B",
        points: 100,
        reveal: "As you grow, segment your audience. The guy buying a gaming laptop doesn't care about a lipstick discount. Segmentation increases your CTR and conversion rates massively."
      },
      {
        id: "tg_q28",
        question: "How do you automate Discussion Group moderation?",
        options: { A: "Stay awake 24/7.", B: "Install a bot like 'Rose' or 'GroupHelp' to auto-delete links, slurs, and spam.", C: "Turn off comments." },
        correctAnswer: "B",
        points: 100,
        reveal: "Without a moderation bot, rival admins will join your group and drop their own affiliate links to steal your buyers. Bots auto-ban anyone who drops a URL."
      },
      {
        id: "tg_q29",
        question: "What is the 'Festival Prep' protocol?",
        options: { A: "Taking a holiday.", B: "Warming up the audience 7 days before Diwali by explaining how to save card details and wishlist items for fast checkout.", C: "Posting memes." },
        correctAnswer: "B",
        points: 100,
        reveal: "During massive sales, glitches last 60 seconds. If your audience hasn't saved their credit card info, they miss out, and you lose money. Educate them on how to buy faster."
      },
      {
        id: "tg_q30",
        question: "Why should you use native Telegram Polls?",
        options: { A: "To waste time.", B: "To ask 'What are you looking to buy this Diwali?' so you know exactly which affiliate links to hunt for.", C: "To get likes." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't guess what your audience wants. Ask them. If 80% vote for 'Smartphones', you stop posting fashion deals and focus entirely on laptops and phones."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: EMPIRE MONETIZATION (PAYWALL)
  // ==========================================
  {
    id: "m3",
    title: "Module 3: Direct Sponsorships & Scaling",
    level: 3, 
    questions: [
      {
        id: "tg_q31",
        question: "Beyond Affiliate links, what is the most lucrative monetization method?",
        options: { A: "Asking for donations.", B: "Direct Brand Sponsorships (Paid Pinned Posts).", C: "Selling merchandise." },
        correctAnswer: "B",
        points: 100,
        reveal: "Once you cross 50k members, D2C brands (like Boat, Noise, or local software tools) will pay you upfront cash (₹10k - ₹50k) just to pin their product to the top of your channel for 24 hours."
      },
      {
        id: "tg_q32",
        question: "What is 'S4S' (Share for Share)?",
        options: { A: "Sharing bank details.", B: "Partnering with a channel of similar size and promoting each other for free to cross-pollinate audiences.", C: "A type of virus." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is how empires scale for free. Find a 'Tech News' channel with 20k subs. You tell them about your 'Deals' channel, they tell their subs about you. You both grow."
      },
      {
        id: "tg_q33",
        question: "How do you leverage Credit Card Referral Bounties?",
        options: { A: "Steal credit cards.", B: "Post referral links for lifetime-free credit cards (like SBI or Amazon Pay ICICI) and earn ₹1,500+ per approved application.", C: "Ignore them." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is high-ticket arbitrage. During festival sales, remind your audience they need an SBI card for the 10% discount. Drop your referral link. You make ₹1,500 per card, not just ₹50 on a shirt."
      },
      {
        id: "tg_q34",
        question: "What is the 'Channel Flipper' exit strategy?",
        options: { A: "Deleting the channel.", B: "Growing the channel to 100k highly active members and selling the admin ownership for massive upfront capital.", C: "Changing the channel name." },
        correctAnswer: "B",
        points: 100,
        reveal: "A highly active, 100k-member Telegram deals channel generates predictable cash flow. Marketing agencies and rival networks will gladly buy the channel from you for 10x-20x its monthly revenue."
      },
      {
        id: "tg_q35",
        question: "How do you handle a 'Shadowban' on Telegram?",
        options: { A: "Spam Telegram support.", B: "Stop posting affiliate links for 48 hours, post only native text/images, and remove reported copyrighted material.", C: "Make a new account." },
        correctAnswer: "B",
        points: 100,
        reveal: "If your channel stops showing up in global search, you are shadowbanned. Telegram flags high-velocity URL spam. Cool down, post native, safe content, and wait for the algorithm to reset."
      },
      {
        id: "tg_q36",
        question: "What is the 'Giveaway Trap' for growth?",
        options: { A: "Giving away your own money.", B: "Hosting a 'Giveaway' where the only rule to enter is to add 3 friends to the Telegram group.", C: "Entering fake giveaways." },
        correctAnswer: "B",
        points: 100,
        reveal: "Buy one ₹2,000 smartwatch. Tell your audience they can win it, but the bot tracks who invites the most friends. You spend ₹2k, but you gain 10,000 new highly-targeted members."
      },
      {
        id: "tg_q37",
        question: "How do you price a 'Paid Promo' on your channel?",
        options: { A: "Guess.", B: "Charge based on your average Views Per Post (VPP) over 24 hours, not your total subscriber count.", C: "Ask the brand what they want to pay." },
        correctAnswer: "B",
        points: 100,
        reveal: "Brands don't care if you have 1 Million dead subs. If your posts average 15,000 views, you charge a CPM (Cost Per Mille). A standard rate in India is ₹100-₹300 per 1,000 views."
      },
      {
        id: "tg_q38",
        question: "What is 'CPA Network' arbitrage?",
        options: { A: "Accounting software.", B: "Joining networks like Admitad or EarnKaro to access exclusive, high-paying brand campaigns not available on Amazon.", C: "A pyramid scheme." },
        correctAnswer: "B",
        points: 100,
        reveal: "Amazon pays 2-5%. CPA networks have campaigns paying ₹500 flat for every user who downloads an app or opens a free demat account. This is where the big money hides."
      },
      {
        id: "tg_q39",
        question: "Why should you buy a cheap backup channel early?",
        options: { A: "To talk to yourself.", B: "To act as a safe-haven. Always cross-promote your 'Backup Channel' in case your main channel gets struck by a copyright ban.", C: "To hide money." },
        correctAnswer: "B",
        points: 100,
        reveal: "Digital real estate can vanish overnight. Once a week, post: 'Join our backup channel just in case!' If disaster strikes, you don't start from zero."
      },
      {
        id: "tg_q40",
        question: "What is the 'Exclusive Coupon' negotiation?",
        options: { A: "Using fake coupons.", B: "Emailing a D2C brand and asking them to generate a custom promo code (e.g., LOOTINDIA20) exclusively for your channel.", C: "Searching Google for coupons." },
        correctAnswer: "B",
        points: 100,
        reveal: "When you have a custom code, it proves your authority to your audience. Plus, even if the user forgets to click your affiliate link, the brand tracks the code to pay you."
      },
      {
        id: "tg_q41",
        question: "How do you structure the ultimate 'Media Kit'?",
        options: { A: "A long word document.", B: "A clean 1-page PDF showing your demographics, 24-hour engagement rate, past successful campaigns, and pricing tiers.", C: "A link to your Instagram." },
        correctAnswer: "B",
        points: 100,
        reveal: "When a brand emails you, don't reply with raw text. Send a highly aesthetic Media Kit PDF. It instantly positions you as a premium publisher, allowing you to charge double."
      },
      {
        id: "tg_q42",
        question: "What is the 'Drip Campaign' during major sales?",
        options: { A: "Posting everything at once.", B: "Teasing a massive deal 12 hours prior, releasing the specs 6 hours prior, and dropping the link exactly when the sale opens.", C: "Ignoring the sale." },
        correctAnswer: "B",
        points: 100,
        reveal: "Build anticipation. 'I have a link for the iPhone 15 at ₹49k. Dropping at midnight. Unmute now.' At 11:59 PM, you will have 20,000 people staring at your chat waiting to click."
      },
      {
        id: "tg_q43",
        question: "How do you monetize 'Failed' or 'Out of Stock' clicks?",
        options: { A: "You can't.", B: "Route the click through an intermediary page that captures their email or offers a 'Similar Deal' before forwarding them.", C: "Apologize." },
        correctAnswer: "B",
        points: 100,
        reveal: "If 5,000 people click a dead Amazon link, you made nothing. If they click your middle-man link that says 'This deal is gone, but here are 3 alternatives', you salvage the lost revenue."
      },
      {
        id: "tg_q44",
        question: "What is the primary metric to show potential buyers if you sell the channel?",
        options: { A: "Total Subscribers.", B: "Sustained Monthly Revenue and Month-over-Month Growth of Active Viewers.", C: "How many messages you sent." },
        correctAnswer: "B",
        points: 100,
        reveal: "Investors buy cash flow, not vanity metrics. Keep impeccable spreadsheets of your Amazon Associates and EarnKaro payouts. Verified income data is what commands a high exit multiple."
      },
      {
        id: "tg_q45",
        question: "What is the golden rule of Telegram Empire longevity?",
        options: { A: "Always post every 5 minutes.", B: "Never compromise trust for a quick payout. If a product is garbage, do not promote it, no matter how high the commission.", C: "Only post Amazon links." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you convince your audience to buy a fake hard drive because it paid a 50% commission, they will never click your links again. Protect your audience aggressively, and they will print money for you for years."
      }
    ]
  }
];