import { PlaybookModule } from "../playbook-data";

export const discordLaunchModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE HYPE ENGINE (FREE BAIT)
  // ==========================================
  {
    id: "m1",
    title: "Module 1: The Hype Engine (Community Foundation)",
    level: 1, 
    questions: [
      {
        id: "dl_q1",
        question: "Why is Discord the 'Gold Standard' for high-ticket communities compared to WhatsApp?",
        options: { A: "It has better emojis.", B: "Permission control, dedicated voice channels, and bot automation that scales to 100k+ members without chaos.", C: "It is easier to sign up." },
        correctAnswer: "B",
        points: 100,
        reveal: "WhatsApp is a group chat; Discord is an operating system. You can have 500 different conversations (channels) in one place, automated verification to stop bots, and roles that grant specific power to specific people."
      },
      {
        id: "dl_q2",
        question: "What is a 'Welcome Gate' (Verification) and why is it mandatory?",
        options: { A: "A door for members.", B: "A bot-protected entry channel where users must click a button to prove they are human and read the rules.", C: "A way to charge entry fees." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you don't have a Welcome Gate, 'Raid Bots' will join and spam 1,000 scam links in 10 seconds. Verification keeps the community clean and creates a 'Rite of Passage' that increases the value of being inside."
      },
      {
        id: "dl_q3",
        question: "What is the 'Ghost Town' effect and how do you prevent it at launch?",
        options: { A: "When the server is haunted.", B: "When a server looks empty because members are in 50 different channels; prevent it by hiding all channels except 3 until the server hits 100 members.", C: "When the server is deleted." },
        correctAnswer: "B",
        points: 100,
        reveal: "Perceived Activity = Hype. If 50 people are spread across 50 channels, the server feels dead. If 50 people are forced into one 'General Chat,' the speed of messages makes the community feel 'Viral'."
      },
      {
        id: "dl_q4",
        question: "What is the most powerful 'Engagement Bot' for a new server?",
        options: { A: "MEE6 for leveling systems.", B: "Dyno for moderation.", C: "Dank Memer for games." },
        correctAnswer: "A",
        points: 100,
        reveal: "Leveling systems (like MEE6) gamify talking. Users earn XP for every message. This creates a race to the top. People will literally talk more just to see their name on the 'Leaderboard'."
      },
      {
        id: "dl_q5",
        question: "What is 'The Lanyard' strategy for founders?",
        options: { A: "Wearing a physical lanyard.", B: "Using a unique 'Founder' role with a specific high-contrast color that appears at the top of the sidebar list.", C: "Giving everyone a role." },
        correctAnswer: "B",
        points: 100,
        reveal: "Hierarchy drives participation. People want to talk to the 'Founder' or 'Elite' members. By clearly separating roles by rank/status, you create an aspirational ladder for new members to climb."
      },
      {
        id: "dl_q6",
        question: "How do you generate 'Launch Hype' for a private Discord?",
        options: { A: "Just post the link everywhere.", B: "The 'Locked Door' method: Share a countdown on IG/Twitter and only allow the first 100 people to join via a limited-use link.", C: "Wait for people to find it." },
        correctAnswer: "B",
        points: 100,
        reveal: "Scarcity creates demand. If anyone can join at any time, it's not a club—it's a park. Limited-use links (e.g., 50 uses only) force followers to turn on notifications so they don't miss the next 'Drop'."
      },
      {
        id: "dl_q7",
        question: "What is a 'Community Manager' vs. a 'Moderator'?",
        options: { A: "They are the same.", B: "Moderators enforce rules; Community Managers drive conversation, plan events, and build the culture.", C: "Community Managers get paid more." },
        correctAnswer: "B",
        points: 100,
        reveal: "Moderators are 'Police'; Community Managers are 'Party Hosts.' A server with only police is boring. You need hosts to ask questions, welcome people, and keep the energy high during slow hours."
      },
      {
        id: "dl_q8",
        question: "Why should you use 'Emojis' in channel names (e.g., 💬-general)?",
        options: { A: "To look unprofessional.", B: "Visual Anchoring: It helps users navigate the server 5x faster on mobile devices.", C: "Because Discord requires it." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Mobile-First' scan. Most users are on phones. A long list of text is hard to read. An emoji next to each channel (e.g., 📢 for announcements, 💰 for loot) acts as a visual shortcut."
      },
      {
        id: "dl_q9",
        question: "What is 'The Icebreaker' automated message?",
        options: { A: "A message about the weather.", B: "A bot that tags a new user and asks them a specific, easy-to-answer question (e.g., 'What game are you currently playing?').", C: "Sending a DM to the user." },
        correctAnswer: "B",
        points: 100,
        reveal: "Lurking is the enemy. If a user joins and doesn't speak in 5 minutes, they will likely leave. A bot that forces them to share an opinion immediately 'Bonds' them to the chat."
      },
      {
        id: "dl_q10",
        question: "What is the 'Announcement Ping' etiquette?",
        options: { A: "Ping @everyone for every post.", B: "Use @everyone ONLY for major news (Launch/Emergency); use @here for daily updates to avoid being blocked.", C: "Never ping anyone." },
        correctAnswer: "B",
        points: 100,
        reveal: "Ping Fatigue. If you ping '@everyone' for a meme, people will mute your server. Save the 'Golden Ping' for things that genuinely deserve a phone notification."
      },
      {
        id: "dl_q11",
        question: "What is the 'Visual Hierarchy' of a sidebar?",
        options: { A: "Putting channels in random order.", B: "Grouping channels into 'Categories' (e.g., INFO, SOCIAL, LOUNGE) with clear dividers.", C: "Using as many channels as possible." },
        correctAnswer: "B",
        points: 100,
        reveal: "Organization = Longevity. A messy sidebar overwhelms the brain. Grouping related channels under 'Collapsible Categories' makes a 50-channel server feel simple and manageable."
      },
      {
        id: "dl_q12",
        question: "How do you identify an 'Active' community vs a 'Dead' one?",
        options: { A: "By member count.", B: "By 'Messages Per Hour' in the general chat and 'Users in Voice' channels.", C: "By the logo quality." },
        correctAnswer: "B",
        points: 100,
        reveal: "Member count is a vanity metric. A server with 10k members but 0 voice activity is a graveyard. A server with 100 members but a 24/7 active voice lounge is a goldmine."
      },
      {
        id: "dl_q13",
        question: "What is the 'Onboarding Flow'?",
        options: { A: "A list of rules.", B: "The exact path a user takes from clicking the link to their first 'Message Sent'.", C: "A type of bot." },
        correctAnswer: "B",
        points: 100,
        reveal: "Reduce Friction. If they have to read 10 pages of rules before chatting, they'll leave. The flow should be: Join -> Verify -> Auto-assign role -> Welcome channel -> First message."
      },
      {
        id: "dl_q14",
        question: "Why should a server have a 'Bot-Play' channel?",
        options: { A: "To hide the bots.", B: "To keep the main chat clean while letting users enjoy commands (games, music, leveling checks).", C: "Bots don't need channels." },
        correctAnswer: "B",
        points: 100,
        reveal: "Chat Noise. Nothing ruins a serious conversation like 50 '!rank' or '-play' commands. Moving bot commands to a dedicated channel preserves the 'Humanity' of the general chat."
      },
      {
        id: "dl_q15",
        question: "What is the 'Hinglish' advantage for Indian Discord servers?",
        options: { A: "Using only English.", B: "Creating channels like #jugaad-deals or #chai-pe-charcha to build a hyper-relatable local culture.", C: "Using only Hindi." },
        correctAnswer: "B",
        points: 100,
        reveal: "Culture over Content. If the server feels like an 'Indian Adda', people will stay for the vibe. Using Hinglish slang in channel names builds an instant 'Tribal' feeling."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: SECURITY & AUTOMATION (PAYWALL)
  // ==========================================
  {
    id: "m2",
    title: "Module 2: Security, Bots & Economy Matrix",
    level: 2, 
    questions: [
      {
        id: "dl_q16",
        question: "What is an 'Alpha Caller' role?",
        options: { A: "A person who talks first.", B: "A niche expert who provides 'Insider' information (e.g., crypto picks, stock signals, or early deals).", C: "A moderator." },
        correctAnswer: "B",
        points: 100,
        reveal: "Discord is powered by 'Utility'. If your server has 'Alpha Callers' who provide information that makes members money, they will never leave, and they will pay for access."
      },
      {
        id: "dl_q17",
        question: "How do you stop a 'Social Engineering' hack in your Discord?",
        options: { A: "Turn off DMs.", B: "Ban everyone.", C: "Strict rules against staff ever DMing members first for money or passwords." },
        correctAnswer: "C",
        points: 100,
        reveal: "Most hacks happen via DMs. Educate your community: 'WE WILL NEVER DM YOU FIRST.' This simple warning prevents 90% of scams that destroy community trust."
      },
      {
        id: "dl_q18",
        question: "What is 'The Role-Lock' system for channels?",
        options: { A: "Locking roles so they can't be changed.", B: "Setting channel permissions so only users with specific roles (e.g., 'Paid Member' or 'Level 10+') can see them.", C: "Hiding the roles." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is 'Gated Value.' When new members see locked channels like #insider-secrets, they instinctively want to know how to unlock them. This drives both activity (leveling up) and revenue (buying access)."
      },
      {
        id: "dl_q19",
        question: "What is the 'Audit Log' used for?",
        options: { A: "Checking the budget.", B: "A master record of every action taken by staff (deleting messages, banning users) to prevent 'Rogue Moderators'.", C: "Counting messages." },
        correctAnswer: "B",
        points: 100,
        reveal: "Accountability. If a moderator starts banning people for no reason, the Audit Log tells you exactly who did it. Never give 'Admin' permissions without knowing how to check the Log."
      },
      {
        id: "dl_q20",
        question: "What is a 'Collab Manager' in Discord marketing?",
        options: { A: "A person who does graphics.", B: "A specialist who reaches out to other servers to organize 'Server-to-Server' events or shared giveaways.", C: "The server owner." },
        correctAnswer: "B",
        points: 100,
        reveal: "Cross-Pollination. Reaching out to a 50k member server and saying 'Let's do a joint giveaway' is the fastest way to siphoning thousands of new members for free."
      },
      {
        id: "dl_q21",
        question: "What is 'The Reaction Role' system?",
        options: { A: "A role for funny people.", B: "Allowing users to self-assign roles (e.g., 'Developer', 'Designer') by clicking an emoji on a specific message.", C: "Reacting to every message." },
        correctAnswer: "B",
        points: 100,
        reveal: "Data Segmentation. If you know who is a 'Designer' vs a 'Developer', you can @ping only the people who care about a specific update. It prevents 'Ping Fatigue'."
      },
      {
        id: "dl_q22",
        question: "How do you use 'Voice Channel' Activity as a marketing tool?",
        options: { A: "Record the audio.", B: "Hosting weekly 'Town Halls' or live Q&As with the founder to humanize the brand and increase retention.", C: "Playing music." },
        correctAnswer: "B",
        points: 100,
        reveal: "Discord's 'Stage' feature is essentially a private podcast. When members hear the founder's voice live, the 'Parasocial Bond' strengthens, making them 10x more loyal than an Instagram follower."
      },
      {
        id: "dl_q23",
        question: "What is 'Token-Gating' (for Web3 projects)?",
        options: { A: "Giving out free tokens.", B: "Using a bot (like Collab.Land) that checks a user's crypto wallet and only grants access if they own the project's NFT.", C: "A type of game." },
        correctAnswer: "B",
        points: 100,
        reveal: "Verification of Ownership. Token-gating ensures that the 'Inner Circle' is composed only of people who have a financial stake in the project, creating a 'Hustler-Only' vibe."
      },
      {
        id: "dl_q24",
        question: "Why should you use 'Webhooks' for news channels?",
        options: { A: "To catch fish.", B: "To automatically pull in updates from Twitter, YouTube, or Crypto-Trackers so the server is always the first to know.", C: "To speed up the server." },
        correctAnswer: "B",
        points: 100,
        reveal: "Be the Source. If your server 'News Feed' is faster than Twitter, members will keep your server open 24/7. Webhooks automate the 'Intel' gathering for you."
      },
      {
        id: "dl_q25",
        question: "What is 'Server Boosting' and how do you encourage it?",
        options: { A: "Paying Discord for ads.", B: "Giving exclusive perks (Custom icons, better audio, Private channels) to members who use their Discord Nitro boost on your server.", C: "Boosting your own posts." },
        correctAnswer: "B",
        points: 100,
        reveal: "Free Infrastructure. If your members boost the server, you unlock better quality and a custom URL (discord.gg/yourbrand). It’s a way for members to 'invest' in the community's prestige."
      },
      {
        id: "dl_q26",
        question: "How do you prevent 'Link Spam' using bots?",
        options: { A: "Ban all links.", B: "Configure 'Auto-Mod' to instantly delete any message containing 'http' unless the user has a certain 'Verified' role.", C: "Ask them to stop." },
        correctAnswer: "B",
        points: 100,
        reveal: "Automated Defense. Spam bots always drop links. By blocking links for 'Level 0' users, you force people to talk and get vetted before they can share external content."
      },
      {
        id: "dl_q27",
        question: "What is 'The Scavenger Hunt' engagement tactic?",
        options: { A: "Finding items in real life.", B: "Hiding a 'Secret Code' in the rules or announcement channels that unlocks a special 'Easter Egg' role.", C: "A type of bot game." },
        correctAnswer: "B",
        points: 100,
        reveal: "It forces them to read. Most people skip the 'Info' channels. By hiding a reward in the text, you ensure they actually understand the server's purpose and rules."
      },
      {
        id: "dl_q28",
        question: "Why is 'Slow Mode' useful during a launch?",
        options: { A: "It saves data.", B: "It prevents a flood of messages from becoming unreadable and forces users to think before they post.", C: "It makes the server look old." },
        correctAnswer: "B",
        points: 100,
        reveal: "Controlling the Chaos. During a viral launch, the chat moves too fast for humans to read. 10-second 'Slow Mode' stabilizes the vibe and makes every message more valuable."
      },
      {
        id: "dl_q29",
        question: "What is a 'Ticket Bot' for customer support?",
        options: { A: "A bot that sells movie tickets.", B: "A bot that creates a private channel between a user and the staff when they have a problem or question.", C: "A bot that bans people." },
        correctAnswer: "B",
        points: 100,
        reveal: "Professional Scaling. Instead of members DMing staff (which is a security risk), they open a 'Ticket'. It keeps a record of the issue and ensures the general chat isn't filled with complaints."
      },
      {
        id: "dl_q30",
        question: "What is 'The Ghost Ping' (and why is it hated)?",
        options: { A: "A ping from a ghost.", B: "Pinging someone and then deleting the message immediately; it leaves a notification but no content.", C: "A silent notification." },
        correctAnswer: "B",
        points: 100,
        reveal: "Respect the Notification. Ghost pinging is a fast way to get banned from other servers. As an admin, ensure your moderators never use it, as it feels like 'Baiting' the audience."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: CLIENT ACQUISITION & MONETIZATION
  // ==========================================
  {
    id: "m3",
    title: "Module 3: Monetizing Community Architecture",
    level: 3, 
    questions: [
      {
        id: "dl_q31",
        question: "Where is the best place to find your first $500 Discord Setup client?",
        options: { A: "Fiverr.", B: "Twitter (X) and Telegram groups where influencers/founders are complaining about their community being 'Unorganized'.", C: "Discord global search." },
        correctAnswer: "B",
        points: 100,
        reveal: "Influencers with 100k+ followers usually have dead or chaotic communities. Reach out and say: 'I noticed your Telegram is full of spam; I can build you a Digital Fortress on Discord with auto-moderation and tier-access'."
      },
      {
        id: "dl_q32",
        question: "What is the 'Subscription' monetization model for Discord?",
        options: { A: "Discord Nitro.", B: "Using Whop or LaunchPass to charge a monthly fee (e.g., $29/mo) for access to premium roles and channels.", C: "Asking for donations." },
        correctAnswer: "B",
        points: 100,
        reveal: "Recurring Revenue. Discord is the best platform for 'Paid Masterminds'. If you provide ₹5,000 worth of value a month, 100 members paying ₹500/mo is a ₹50,000/mo passive business."
      },
      {
        id: "dl_q33",
        question: "What is 'White-Label' Discord Management?",
        options: { A: "Using white text.", B: "Running the server for a client under their brand name while you stay 'Behind the Scenes' as the Head of Community.", C: "Buying a server." },
        correctAnswer: "B",
        points: 100,
        reveal: "Selling 'Peace of Mind'. High-net-worth founders will pay ₹30k+ a month just so they never have to look at the 'Settings' tab or deal with a community dispute."
      },
      {
        id: "dl_q34",
        question: "How do you use 'POAP' (Proof of Attendance Protocol) in events?",
        options: { A: "A type of music.", B: "Giving members a digital badge (NFT) for attending a live Town Hall, which grants them special 'OG' status in the server.", C: "A type of bot." },
        correctAnswer: "B",
        points: 100,
        reveal: "Loyalty Badges. If a member has 5 POAPs, everyone knows they are a 'Super-Fan'. This peer-pressure encourages others to attend live events so they don't look like 'Newbies'."
      },
      {
        id: "dl_q35",
        question: "What is the 'Early Access' Close for client sales?",
        options: { A: "Working for free.", B: "Building a 'Demo Server' and inviting the client to show them exactly how the bot automation and role-gating works before they pay.", C: "Calling the client at 5 AM." },
        correctAnswer: "B",
        points: 100,
        reveal: "Visual Proof. Most clients don't understand Discord. When they see a bot auto-welcome them and assign them a 'VIP' role, they experience the 'Magic'. It’s an instant sell."
      },
      {
        id: "dl_q36",
        question: "How do you structure your 'Agency' pricing for Discord launches?",
        options: { A: "₹500 for the whole setup.", B: "Setup Fee (₹10k-20k) + Monthly Management Fee (₹10k-30k) + % of Subscription Revenue.", C: "Hourly rate." },
        correctAnswer: "B",
        points: 100,
        reveal: "Align Incentives. If you take a 10% cut of the server's subscription revenue, you are motivated to keep the members happy and the hype high. This is how you make 'Wealth', not just 'Wages'."
      },
      {
        id: "dl_q37",
        question: "What is 'The Hype-Scale' metric for clients?",
        options: { A: "Member count.", B: "Active Retention Rate: How many people return to the server 7 days after joining.", C: "Number of emojis." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Sticky' Metric. If 1,000 join but only 10 stay, your marketing is good but your 'Product' (the community) is bad. Clients pay you to keep people 'Sticky'."
      },
      {
        id: "dl_q38",
        question: "How do you handle 'FUD' (Fear, Uncertainty, Doubt) in a server?",
        options: { A: "Ban everyone who complains.", B: "A 'FUD-Control' channel where staff answer concerns with data and facts, rather than letting it spread in General chat.", C: "Ignore it." },
        correctAnswer: "B",
        points: 100,
        reveal: "Containment. If someone is unhappy, move the conversation to a specific channel. It prevents one negative person from poisoning the vibe of the entire 5,000-member General chat."
      },
      {
        id: "dl_q39",
        question: "What is a 'Whale Lounge'?",
        options: { A: "A channel about oceans.", B: "A private voice/text channel accessible ONLY to the top 1% of spenders or most active members.", C: "A type of bot." },
        correctAnswer: "B",
        points: 100,
        reveal: "Elite Access. The top members of any community want to talk to each other. By creating a 'VIP Lounge', you provide them with a high-value networking asset they can't get anywhere else."
      },
      {
        id: "dl_q40",
        question: "Why should you use 'Announcement Threads'?",
        options: { A: "To make posts longer.", B: "To allow members to discuss an update without cluttering the Announcement channel itself.", C: "To hide the comments." },
        correctAnswer: "B",
        points: 100,
        reveal: "Clarity + Engagement. You want your announcements to remain clean and readable, but you also want feedback. Threads allow both to exist in harmony."
      },
      {
        id: "dl_q41",
        question: "What is the 'Inbound' method for finding Discord clients?",
        options: { A: "Applying for jobs.", B: "Building your own 'Academy' server and inviting founders to see how you run it as a 'Live Portfolio'.", C: "Cold calling." },
        correctAnswer: "B",
        points: 100,
        reveal: "Be the Case Study. If your own Discord is the best-run community in your niche, clients will beg you to do the same for them. Your community is your business card."
      },
      {
        id: "dl_q42",
        question: "How do you scale to 50+ moderators without paying them cash?",
        options: { A: "You can't.", B: "Role-based incentives: Grant them 'Staff-Only' perks, direct access to the founder, and potential 'Future' employment opportunities.", C: "Force them to work." },
        correctAnswer: "B",
        points: 100,
        reveal: "Status Arbitrage. In digital communities, 'Power' is often more addictive than money. Give your top fans a badge and a job, and they will work 8 hours a day for the 'Flex'."
      },
      {
        id: "dl_q43",
        question: "What is 'The Server Transfer' risk?",
        options: { A: "Moving the server to a new city.", B: "The risk that a client takes over the server you built and fires you once the setup is done.", C: "Discord servers being deleted." },
        correctAnswer: "B",
        points: 100,
        reveal: "Contractual Protection. Your contract must state that the management fee is for ongoing maintenance, and that you own the custom 'Bot IP' or scripts you've developed."
      },
      {
        id: "dl_q44",
        question: "What is 'The Pivot' when a server niche dies?",
        options: { A: "Deleting the server.", B: "Re-branding the existing active community around a new, adjacent 'Trending' topic (e.g., from NFTs to AI Tools).", C: "Waiting for the niche to return." },
        correctAnswer: "B",
        points: 100,
        reveal: "Audience Arbitrage. You spent 6 months building a community of 10k 'Tech Enthusiasts'. If their interest shifts from Crypto to AI, move with them. The audience is the asset, not the topic."
      },
      {
        id: "dl_q45",
        question: "What is the ultimate golden rule of Community Architecture?",
        options: { A: "Always be online.", B: "People come for the content, but they stay for the people. Your job is to build a place where people feel 'Home'.", C: "Use the most bots." },
        correctAnswer: "B",
        points: 100,
        reveal: "Human Connection. Bots handle the chores; humans handle the culture. If you build a place where members genuinely care about each other, you have built an unbreakable business."
      }
    ]
  }
];