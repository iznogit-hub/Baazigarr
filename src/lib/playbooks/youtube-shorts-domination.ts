import { PlaybookModule } from "../playbook-data";

export const youtubeShortsDominationModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE HOOK & BASICS (FREE BAIT)
  // ==========================================
  {
    id: "ys1",
    title: "Module 1: The 3-Second Survival Game",
    level: 1, // Free Module
    questions: [
      {
        id: "ys_q1",
        question: "What decides if your Short gets pushed to thousands in the first hour?",
        options: { A: "Your subscriber count", B: "How many likes it gets instantly", C: "Viewer retention in the first 3 seconds + overall watch %"},
        correctAnswer: "C",
        points: 100,
        reveal: "The 2026 Shorts algorithm is retention-first. If >70% of people watch most of your Short (especially the first 3s), it gets fed to more similar viewers. Subs mean almost nothing at the start."
      },
      {
        id: "ys_q2",
        question: "What's the #1 killer of retention on faceless Shorts?",
        options: { A: "Bad audio", B: "Slow pacing or dead air", C: "No text on screen" },
        correctAnswer: "B",
        points: 100,
        reveal: "Faceless means no face = no natural charisma buffer. Cut every pause, breath, filler. Speed is your weapon—aim for 100%+ perceived pace even on 30–50s Shorts."
      },
      {
        id: "ys_q3",
        question: "How should you hook in the first 1–3 seconds on a faceless Short?",
        options: { A: "Start with calm intro", B: "Big text + shocking visual or question", C: "Voiceover saying 'hey guys'" },
        correctAnswer: "B",
        points: 100,
        reveal: "No face = visual must attack instantly. Use pattern-interrupt: huge bold text overlay ('STOP scrolling if…'), zoom-in effect, or crazy visual. Sound-off viewers (huge %) must understand in 1s."
      },
      {
        id: "ys_q4",
        question: "What's the ideal length for most faceless Shorts in 2026?",
        options: { A: "60 seconds max", B: "15–40 seconds for max retention", C: "As long as possible" },
        correctAnswer: "B",
        points: 100,
        reveal: "Shorter = higher completion %. Aim 20–35s for most niches. Only go 50–60s if it's storytelling with 85%+ retention. Algorithm loves near-100% viewed."
      },
      {
        id: "ys_q5",
        question: "Why do many faceless channels fail even with good content?",
        options: { A: "No consistency", B: "Uploading from desktop instead of mobile", C: "Wrong niche" },
        correctAnswer: "B",
        points: 100,
        reveal: "Upload Shorts from the YouTube mobile app. Desktop uploads sometimes get flagged differently in distribution. Mobile signals 'real creator behavior' better in 2026."
      },
      {
        id: "ys_q6",
        question: "What should every faceless Short have on screen (sound-off survival)?",
        options: { A: "Only voice", B: "Large, synced captions in center-third", C: "Fancy effects only" },
        correctAnswer: "B",
        points: 100,
        reveal: "60%+ watch muted. Captions must be big, 1–2 lines max, <42 chars per line, synced 0.1–0.3s early. Position in center third—avoid top/bottom UI overlap."
      },
      {
        id: "ys_q7",
        question: "What's the fastest way to find a winning faceless niche?",
        options: { A: "Copy big channels", B: "Search low-competition + high-view Shorts in tubebuddy/vidIQ", C: "Pick what you like" },
        correctAnswer: "B",
        points: 100,
        reveal: "Use tools to find niches with 100k–1M view Shorts but few creators dominating. Finance facts, horror stories, motivation clips, tech tips still crush in faceless 2026."
      },
      {
        id: "ys_q8",
        question: "How important are trending audios for faceless growth?",
        options: { A: "Not at all", B: "Extremely—piggyback on viral sounds", C: "Only original audio" },
        correctAnswer: "B",
        points: 100,
        reveal: "Trending/original trending sounds = free distribution boost. But pair with your visual hook. Mute viewers still need captions to stay."
      },
      {
        id: "ys_q9",
        question: "What thumbnail rule crushes CTR on Shorts shelf?",
        options: { A: "Random frame", B: "Bold text + emotional/reaction face or before-after", C: "Channel logo big" },
        correctAnswer: "B",
        points: 100,
        reveal: "YouTube auto-selects frame, but custom upload lets you choose. Use high-contrast, big text promise, shocked face (stock ok), or number. Match title promise exactly."
      },
      {
        id: "ys_q10",
        question: "What's the best posting frequency for new faceless channels?",
        options: { A: "1 per week", B: "3–7 per day to train algorithm", C: "1 per day" },
        correctAnswer: "B",
        points: 100,
        reveal: "Post 3–7 Shorts/day early. Every upload teaches algorithm your audience. Consistency + volume = faster 'who to show' learning. Drop to 1–3/day after momentum."
      },
      {
        id: "ys_q11",
        question: "How do you prove a title is click-worthy?",
        options: { A: "Make it long", B: "Promise specific outcome + curiosity (numbers, brackets, 'secret')", C: "Keyword stuff" },
        correctAnswer: "B",
        points: 100,
        reveal: "Titles under 60 chars, keyword early, promise clear: 'Double Views in 7 Days (2026 Hack)' > vague. Match thumbnail. Test 2 versions on winners."
      },
      {
        id: "ys_q12",
        question: "Why add end screens/cards even on Shorts?",
        options: { A: "No need", B: "Loop to another Short or long-form", C: "Only for likes" },
        correctAnswer: "B",
        points: 100,
        reveal: "End with CTA overlay + link to playlist/related Short/long video. Loops = more session time. Funnel Shorts viewers → longer content for better monetization path."
      },
      {
        id: "ys_q13",
        question: "What's a common 2026 mistake with hashtags?",
        options: { A: "Using none", B: "Over 5–7 or irrelevant ones", C: "Only #Shorts" },
        correctAnswer: "B",
        points: 100,
        reveal: "Use 3–5 targeted + 1 trending. Put in description, not title. #YouTubeShorts helps discovery, but niche tags (#FacelessMotivation) find right viewers."
      },
      {
        id: "ys_q14",
        question: "How do you use analytics to fix dying Shorts?",
        options: { A: "Ignore views", B: "Check audience retention graph—fix drop-off points", C: "Only watch time" },
        correctAnswer: "B",
        points: 100,
        reveal: "Retention graph shows exact second people leave. If 40% drop at 5s → hook too weak. Re-edit hook, re-upload test version. Aim 70%+ avg viewed."
      },
      {
        id: "ys_q15",
        question: "What's the mindset shift to go from 100 to 10k views per Short?",
        options: { A: "Post more", B: "Obsess over viewer dopamine—every second must feel rewarding", C: "Copy virals exactly" },
        correctAnswer: "B",
        points: 100,
        reveal: "Algorithm rewards addiction. Make viewer feel curiosity → payoff → new curiosity loop. Reward every 3–5s with visual/text punch. That's the real domination code."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: ALGORITHM MASTERY & GROWTH HACKS (PAYWALL)
  // ==========================================
  {
    id: "ys2",
    title: "Module 2: The Retention & Distribution Matrix",
    level: 2,
    questions: [
      {
        id: "ys_q16",
        question: "What's the 2026 'loop hack' that skyrockets views?",
        options: { A: "Make circular story", B: "End exactly where you began so replay feels natural", C: "Add music loop" },
        correctAnswer: "B",
        points: 100,
        reveal: "Seamless loop (last frame → first frame) makes replays count as new views in 2026. Passive background loops = insane view inflation. Test in editor before upload."
      },
      {
        id: "ys_q17",
        question: "How do you legally 'steal' views from competitors?",
        options: { A: "Download & reupload", B: "Remix trending audio + better hook/visuals on same topic", C: "Report their video" },
        correctAnswer: "B",
        points: 100,
        reveal: "Search viral Shorts in niche → use same audio → make 10× better hook + captions. Algorithm pushes improved versions. It's encouraged remixing."
      },
      {
        id: "ys_q18",
        question: "What's the power of 'Related Video' linking?",
        options: { A: "Nothing", B: "Funnel Shorts traffic to long-form for watch hours", C: "Only for subs" },
        correctAnswer: "B",
        points: 100,
        reveal: "Pin comment or use end screen to link Shorts to 10–20 min long-form. Shorts give reach → long gives monetizable hours. Hybrid = fastest Partner Program path."
      },
      {
        id: "ys_q19",
        question: "Why optimize captions timing precisely?",
        options: { A: "Looks cool", B: "0.1–0.3s early sync + 1.5–3s display per phrase boosts retention", C: "SEO" },
        correctAnswer: "B",
        points: 100,
        reveal: "Perfect timing = brain reads before audio. Too late → drop off. Keep display short. This alone can push retention from 50% → 80%+."
      },
      {
        id: "ys_q20",
        question: "What's the 'upload timing' myth vs reality in 2026?",
        options: { A: "Post at 8 PM IST always", B: "Post when your audience is online (analytics) + test batches", C: "Doesn't matter" },
        correctAnswer: "B",
        points: 100,
        reveal: "Audience online time > global best time. Check YouTube Analytics → when do viewers come? Batch 3–5 uploads in peak window to flood feed."
      },
      {
        id: "ys_q21",
        question: "How do you beat the 'stuck at 200–500 views' wall?",
        options: { A: "Delete & reupload", B: "Analyze drop-off → remake hook + reupload as new", C: "Wait" },
        correctAnswer: "B",
        points: 100,
        reveal: "Low views = algorithm tested & didn't like. Fix #1 drop-off reason (usually first 3s), upload fresh version. Don't spam reuploads—looks desperate."
      },
      {
        id: "ys_q22",
        question: "What's the faceless monetization fast-track in 2026?",
        options: { A: "Only ads", B: "Hit 1k subs + 10M Shorts views in 90 days for YPP", C: "Long-form only" },
        correctAnswer: "B",
        points: 100,
        reveal: "Shorts path: 1,000 subs + 10 million valid public Shorts views (90 days) unlocks full Partner Program. Easier than 4k hours for faceless. Start affiliate/merch early."
      },
      {
        id: "ys_q23",
        question: "How do AI tools fit faceless domination without looking spammy?",
        options: { A: "Avoid completely", B: "Use for script + voice + edit, but humanize pacing/hooks", C: "Full auto" },
        correctAnswer: "B",
        points: 100,
        reveal: "AI voice + Veo3 visuals ok if hooks feel human. Add manual speed ramps, text emphasis. Overly robotic = low retention. Blend AI + personal tweaks."
      },
      {
        id: "ys_q24",
        question: "What's the 'sound-off optimization' percentage goal?",
        options: { A: "20%", B: "Make 100% understandable without audio", C: "50%" },
        correctAnswer: "B",
        points: 100,
        reveal: "Most mobile viewing muted. Text + visuals must tell full story. Test: watch your Short muted—if confusing, fix captions/visuals."
      },
      {
        id: "ys_q25",
        question: "Why create 'LIFT' style content (Long-form Integrated Feature Teaser)?",
        options: { A: "More work", B: "Shorts drive reach → long-form drives revenue + loyalty", C: "Only Shorts" },
        correctAnswer: "B",
        points: 100,
        reveal: "Make flagship 10–30 min video → chop 4–10 killer Shorts teasing pain points → link back. Shorts explode reach, long builds RPM + habit."
      },
      {
        id: "ys_q26",
        question: "How do you handle shadowbans/low impressions?",
        options: { A: "Complain", B: "Pause 3–7 days, post clean high-retention Short, avoid reused content flags", C: "Keep posting" },
        correctAnswer: "B",
        points: 100,
        reveal: "Reused clips, spam, low-quality = limited. Reset with break + one banger. Focus originality in visuals even if topic similar."
      },
      {
        id: "ys_q27",
        question: "What's better for faceless RPM in 2026—ads or alternatives?",
        options: { A: "Only ads", B: "Affiliate links + digital products in pinned comments/description", C: "Super Thanks only" },
        correctAnswer: "B",
        points: 100,
        reveal: "Shorts ad RPM often < $0.10–0.50. Pinned affiliate (Amazon, courses) + own PDF/ebook in desc = 5–50× more $/view. Start day 1."
      },
      {
        id: "ys_q28",
        question: "How to use remixes & duets to grow faster?",
        options: { A: "Ignore", B: "Encourage viewers to stitch/react + feature best ones", C: "Only original" },
        correctAnswer: "B",
        points: 100,
        reveal: "Remix/stitch = free exposure in their audience. Ask in caption: 'Stitch your result!' Feature top ones → community + algorithm love."
      },
      {
        id: "ys_q29",
        question: "What's the golden retention benchmark for viral push?",
        options: { A: "50%", B: "70–90%+ avg viewed", C: "30%" },
        correctAnswer: "B",
        points: 100,
        reveal: "70%+ viewed = strong push. 85–100% on 20–40s = massive distribution. Everything below 60% usually dies after initial test batch."
      },
      {
        id: "ys_q30",
        question: "Final Level 2 secret: consistency vs perfection?",
        options: { A: "Perfect every video", B: "Post daily/near-daily even if 80% quality", C: "Wait for viral idea" },
        correctAnswer: "B",
        points: 100,
        reveal: "Algorithm learns faster with volume. Post 80% bangers daily → learn what works → refine. Perfection paralysis kills 99% of faceless channels."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: MONETIZATION & EMPIRE SCALING (PAYWALL)
  // ==========================================
  {
    id: "ys3",
    title: "Module 3: From Views to ₹ Bank (Monetization & Scale)",
    level: 3,
    questions: [
      {
        id: "ys_q31",
        question: "Fastest path to first ₹10k/month on faceless Shorts?",
        options: { A: "Wait for YPP", B: "Affiliate links + digital product in description from day 30", C: "Only ads" },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't wait for 10M views. Pin high-commission affiliate (courses, tools) + sell ₹299–999 PDF guide. 100 sales/month = real money early."
      },
      {
        id: "ys_q32",
        question: "How do you price your first faceless digital product?",
        options: { A: "₹9999", B: "₹299–₹1499 solving exact pain from your Shorts", C: "Free" },
        correctAnswer: "B",
        points: 100,
        reveal: "Low price = impulse buy. '7-Day Shorts Hook Formula' for ₹499. Deliver value → upsell ₹2999 course later. Funnel: Shorts → free lead magnet → paid."
      },
      {
        id: "ys_q33",
        question: "What's the 'faceless agency' upsell once you hit 100k subs?",
        options: { A: "Nothing", B: "Manage Shorts for local brands/cafes at ₹10k–30k/month", C: "Sell channel" },
        correctAnswer: "B",
        points: 100,
        reveal: "Prove your Shorts work → offer local businesses faceless Shorts management. 'We get you 500k views/month.' Retainer goldmine in India."
      },
      {
        id: "ys_q34",
        question: "How to hit YPP fastest as faceless in India?",
        options: { A: "Long-form only", B: "Daily Shorts + cross-promote to get 1k subs + 10M views/90d", C: "Buy views" },
        correctAnswer: "B",
        points: 100,
        reveal: "Shorts views path easier. Post 5+/day → viral cluster → subs follow. Avoid reused content flags—add unique text/visual twist."
      },
      {
        id: "ys_q35",
        question: "Best way to prove ROI to keep brand clients?",
        options: { A: "Tell them", B: "Monthly report: views → clicks → calls/orders from link", C: "Likes only" },
        correctAnswer: "B",
        points: 100,
        reveal: "Show: 'Last month 1.2M views → 4,200 link clicks → ₹80k+ sales tracked.' Use UTM links + analytics. Numbers = retention."
      },
      {
        id: "ys_q36",
        question: "Grey-hat growth: comment dropping affiliate links?",
        options: { A: "Spam everywhere", B: "Target viral Shorts in niche + add value comment with link", C: "Never" },
        correctAnswer: "B",
        points: 100,
        reveal: "Comment 'This hook changed my game—here's my breakdown [link]' on big Shorts. Not spam if value-first. Still works in 2026 if not mass-botted."
      },
      {
        id: "ys_q37",
        question: "Why niche down hard for faceless domination?",
        options: { A: "Boring", B: "Copy-paste hooks + titles → faster testing + authority", C: "Any niche ok" },
        correctAnswer: "B",
        points: 100,
        reveal: "'Daily Motivation' = ₹5k/month. 'Faceless Finance Tips India' = ₹50k+. Narrow = higher RPM + loyal buyers."
      },
      {
        id: "ys_q38",
        question: "How to scale beyond solo posting?",
        options: { A: "Burnout", B: "SOPs for script → AI edit → manual hook tweak → VA upload", C: "Stop" },
        correctAnswer: "B",
        points: 100,
        reveal: "Document: script template, AI tools, caption rules, upload settings. Hire ₹8–15k/month VA for daily grind. You strategize only."
      },
      {
        id: "ys_q39",
        question: "Cold outreach hack for brand Shorts deals?",
        options: { A: "Email only", B: "DM owner: 'Your competitor's Short got 800k views—I can do better for you'", C: "Wait for inbound" },
        correctAnswer: "B",
        points: 100,
        reveal: "Find local brands weak on Shorts → send proof of your views + competitor comparison. 'Fix in 7 days.' High close rate."
      },
      {
        id: "ys_q40",
        question: "Ultimate upsell after ranking #1 in niche Shorts?",
        options: { A: "New logo", B: "Full channel + long-form strategy + product funnel (₹50k+)", C: "Nothing" },
        correctAnswer: "B",
        points: 100,
        reveal: "Once views flow: 'We got 2M views—but imagine ₹2–5L/month with courses + long-form.' Rebuild entire presence = big ticket."
      },
      {
        id: "ys_q41",
        question: "How to handle 'instant viral' demands from clients?",
        options: { A: "Promise", B: "Set 30–90 day reality + upsell paid promotion while building", C: "Refuse" },
        correctAnswer: "B",
        points: 100,
        reveal: "Never guarantee overnight. Offer YouTube search ads or cross-promo budget for quick wins while organic builds."
      },
      {
        id: "ys_q42",
        question: "Best proof tool to close high-ticket clients?",
        options: { A: "Follower count", B: "Heatmap-style view graph from analytics showing growth", C: "Sub count" },
        correctAnswer: "B",
        points: 100,
        reveal: "Show your channel analytics growth curve + retention %. 'From 0 to 1M views in 60 days.' Panic + desire = sign."
      },
      {
        id: "ys_q43",
        question: "How to white-label faceless Shorts service?",
        options: { A: "Do everything", B: "Outsource editing/captioning to freelancer while you strategize + client handle", C: "No profit" },
        correctAnswer: "B",
        points: 100,
        reveal: "Pay ₹2–5k per batch on Upwork/Fiverr. Charge client ₹15–40k/month. You keep strategy + relationship = high margin."
      },
      {
        id: "ys_q44",
        question: "Retention retention retention—how to never forget?",
        options: { A: "One-time learn", B: "Every Short: ask 'Would I watch this muted to the end?'", C: "Ignore after 10k views" },
        correctAnswer: "B",
        points: 100,
        reveal: "Test every upload muted. If boring → rework hook/captions. This single question separates 100-view from 1M-view channels."
      },
      {
        id: "ys_q45",
        question: "Golden rule to never lose momentum?",
        options: { A: "Post when inspired", B: "Never let audience forget you exist—daily value + remind them of wins", C: "Take breaks" },
        correctAnswer: "B",
        points: 100,
        reveal: "Phone ringing (views/sales) because of YOU. Monthly DM/email: 'Last 30d: 4.2M views, ₹1.2L affiliate.' Value communication = lifetime clients & subs."
      }
    ]
  }
];