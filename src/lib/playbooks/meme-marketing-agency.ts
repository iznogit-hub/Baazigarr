import { PlaybookModule } from "../playbook-data";

export const memeMarketingAgencyModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE VIRAL MINDSET (FREE BAIT)
  // ==========================================
  {
    id: "mma1",
    title: "Module 1: Meme = Money Machine",
    level: 1, // Free Module
    questions: [
      {
        id: "mma_q1",
        question: "What is the real job of a meme page in 2026?",
        options: { 
          A: "Make people laugh", 
          B: "Build a cult-like audience that trusts your taste", 
          C: "Post funny cat videos" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Laughter is the bait. The real product is attention + trust. Once people scroll your page daily, they believe your recommendations — that's when brands pay ₹10k–50k per shoutout or collab post."
      },
      {
        id: "mma_q2",
        question: "Why do most meme pages die within 3 months?",
        options: { 
          A: "They run out of memes", 
          B: "They post inconsistently or chase every trend blindly", 
          C: "Instagram deletes them" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Consistency beats creativity early. Posting 3–7 times/day at fixed times trains the algorithm. Chasing every trend without niche identity = shadowban + audience confusion."
      },
      {
        id: "mma_q3",
        question: "What's the fastest way to pick a winning meme niche in India?",
        options: { 
          A: "Copy the biggest page", 
          B: "Find sub-niches with 100k–1M view posts but low creator saturation", 
          C: "Do what you personally like" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Use Instagram search + Reels insights. Look for niches like 'Indian Engineering Memes', 'Desi Relatable', 'Sarcastic Bollywood', 'UPSC Dark Humor' — high engagement, low competition = fast growth."
      },
      {
        id: "mma_q4",
        question: "How many posts per day should a new meme page aim for?",
        options: { 
          A: "1 high-quality post", 
          B: "5–10 (quantity trains the algo)", 
          C: "Only when inspired" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Volume is king in the first 90 days. Post 5–10 Reels/day. Algorithm needs data to learn who your audience is. Quality comes after you hit 50k–100k followers."
      },
      {
        id: "mma_q5",
        question: "What should be in every meme caption to boost saves & shares?",
        options: { 
          A: "Long story", 
          B: "Relatable one-liner + call-to-action (tag a friend who…)", 
          C: "Only emojis" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "'Tag your engineering friend who does this' or 'POV: you're in a 9–5 job' → 3× more saves/shares. Saves = algorithm gold. Shares = free distribution."
      },
      {
        id: "mma_q6",
        question: "Why use trending audio even if it doesn't perfectly fit?",
        options: { 
          A: "It's fun", 
          B: "Trending audio gives 5–10× initial push", 
          C: "Original audio is better" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Instagram pushes Reels with trending/original trending sounds to more users. Use it as rocket fuel for first 1–3 hours, then let your content quality take over."
      },
      {
        id: "mma_q7",
        question: "What's the biggest early growth mistake?",
        options: { 
          A: "Buying followers", 
          B: "Posting stories instead of Reels", 
          C: "Focusing on likes instead of saves/shares" 
        },
        correctAnswer: "C",
        points: 100,
        reveal: "Likes are vanity. Saves & shares are algorithm food. Optimize every meme for 'save-worthy' or 'tag-a-friend' moments. That's what explodes reach."
      },
      {
        id: "mma_q8",
        question: "How do you turn a meme page into money within 30–60 days?",
        options: { 
          A: "Wait for sponsorships", 
          B: "Sell shoutouts + promote affiliate products", 
          C: "Only brand deals" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "At 10k–50k followers: charge ₹500–₹3000 per shoutout. Promote Amazon/Flipkart affiliate links in bio/story. ₹10–50 per click/sale adds up fast."
      },
      {
        id: "mma_q9",
        question: "What's the golden ratio for content mix?",
        options: { 
          A: "100% original", 
          B: "70% relatable + 20% trend hijack + 10% promo", 
          C: "All reposts" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "70% original relatable memes = loyal audience. 20% hijack viral trends = explosive reach. 10% soft promos (affiliate, shoutouts) = monetization without losing trust."
      },
      {
        id: "mma_q10",
        question: "How do you avoid shadowban in the first month?",
        options: { 
          A: "Post less", 
          B: "Avoid mass following/unfollowing + use 5–8 targeted hashtags", 
          C: "Buy engagement" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Shadowban triggers: bot behavior, hashtag stuffing, repetitive content. Use 5–8 niche hashtags (e.g. #DesiMemes #IndianRelatable), post manually, engage genuinely."
      },
      {
        id: "mma_q11",
        question: "What is 'meme laundering' and why is it powerful?",
        options: { 
          A: "Stealing memes", 
          B: "Rephrasing/re-editing viral memes with your twist", 
          C: "Washing money" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Take a viral meme → change text, add Indian context, re-edit visuals slightly. Same virality with 0% copyright risk. Most big pages grow 70% from smart laundering."
      },
      {
        id: "mma_q12",
        question: "When should you start selling shoutouts?",
        options: { 
          A: "At 100k followers", 
          B: "As soon as you hit 5k–10k engaged followers", 
          C: "Never" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Engagement rate > follower count. At 5k–10k followers with 15–30% ER, local brands will pay ₹500–₹2000 per shoutout. Scale price every 10k followers."
      },
      {
        id: "mma_q13",
        question: "What's the fastest way to get your first 1k followers?",
        options: { 
          A: "Organic only", 
          B: "Cross-promote with similar small pages (shoutout4shoutout)", 
          C: "Buy followers" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Find 5–10 pages in your niche with 2k–15k followers. Offer mutual shoutouts. One good collab = 200–500 real followers. Repeat daily = 1k in 7–14 days."
      },
      {
        id: "mma_q14",
        question: "How do you turn followers into actual money fast?",
        options: { 
          A: "Wait for big brand deals", 
          B: "Affiliate links + digital products + shoutouts", 
          C: "Only ads" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Pin Amazon/Flipkart affiliate links. Sell ₹299 meme templates or 'How I grew to 50k' PDF. Charge for shoutouts. Diversify = ₹10k–50k/month even at 20k followers."
      },
      {
        id: "mma_q15",
        question: "Mindset shift that separates 1k from 100k pages?",
        options: { 
          A: "Post viral content", 
          B: "Treat every post like a business decision: retention > likes", 
          C: "Be funny" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Funny is subjective. Retention is math. Ask: 'Will people save this? Tag someone? Watch till end?' Optimize for those = algorithm pushes you to millions."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: GROWTH & MONETIZATION HACKS (PAYWALL)
  // ==========================================
  {
    id: "mma2",
    title: "Module 2: Scale or Die",
    level: 2,
    questions: [
      {
        id: "mma_q16",
        question: "What's the 'meme carousel' growth hack?",
        options: { 
          A: "Post 10 memes in one post", 
          B: "Make 5–10 slide carousels with escalating relatability", 
          C: "Use carousel for ads only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Carousel with escalating punchlines (each slide funnier) = 3–5× higher completion rate. Completion rate = algorithm love. One viral carousel = 10k–50k views easy."
      },
      {
        id: "mma_q17",
        question: "How do you legally steal views from bigger pages?",
        options: { 
          A: "Repost their content", 
          B: "Remix their viral audio + better text/visual twist", 
          C: "Report them" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Instagram encourages remixing. Find viral Reel → use same audio → make 10× funnier/Indian version. Algo pushes improved versions. Free distribution."
      },
      {
        id: "mma_q18",
        question: "What's the best time to post in India?",
        options: { 
          A: "Always 8 PM", 
          B: "Test 7–10 AM & 7–11 PM (audience insights)", 
          C: "Doesn't matter" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Use Instagram Insights → post when your followers are most active. Tier-2/3 cities = morning 7–10 AM & night 7–11 PM. Test 3 posts at different times, double down on winner."
      },
      {
        id: "mma_q19",
        question: "How do you price shoutouts at different follower levels?",
        options: { 
          A: "Fixed ₹1000", 
          B: "₹1–2 per engaged follower (e.g. 10k followers × ₹1.5 = ₹15k)", 
          C: "Free for exposure" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Engagement rate matters more than followers. Good rate (10–20%) = ₹1–₹3 per follower. 20k followers × ₹1.5 = ₹30k per shoutout. Start low, raise every 5–10k followers."
      },
      {
        id: "mma_q20",
        question: "What's the 'story funnel' monetization hack?",
        options: { 
          A: "Post memes in stories", 
          B: "Use stories to drive traffic to affiliate link/bio", 
          C: "Ignore stories" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Post 5–10 stories/day: meme → relatable poll → swipe-up affiliate link. Stories have 2–3× higher conversion than feed posts. ₹500–₹5000/day possible at 20k+ followers."
      },
      {
        id: "mma_q21",
        question: "How to create your own viral format?",
        options: { 
          A: "Copy existing", 
          B: "Take popular format → add Indian desi twist + your branding", 
          C: "Make random memes" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "'Drake format' → 'Indian parent vs me' version. 'Distracted boyfriend' → 'Me vs UPSC vs Job'. Branding + cultural twist = ownable format that others copy from YOU."
      },
      {
        id: "mma_q22",
        question: "When should you start selling merch/digital products?",
        options: { 
          A: "At 100k", 
          B: "At 15k–30k with strong niche identity", 
          C: "Never" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "₹299–₹999 digital products (meme templates, caption packs, 'How I grew to 50k' guide) convert at 1–3%. At 20k followers = ₹20k–₹60k/month passive. Physical merch at 50k+."
      },
      {
        id: "mma_q23",
        question: "What's the 'collab ladder' growth strategy?",
        options: { 
          A: "Collab with big pages only", 
          B: "Start with same-size pages → gradually bigger", 
          C: "Avoid collabs" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Day 1–30: shoutout4shoutout with 2k–10k pages. Day 30–90: 10k–50k pages. 90+: paid collabs with 100k+. Each step brings 1k–10k real followers."
      },
      {
        id: "mma_q24",
        question: "How do you turn a meme page into a brand?",
        options: { 
          A: "Post logo everywhere", 
          B: "Create consistent art style + catchphrase + merch", 
          C: "Just grow followers" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Same font, color palette, recurring characters (e.g. 'Sharma Ji ka beta'). Catchphrase like 'Bhai ye toh har jagah hota hai'. Merch + digital products = brand, not just page."
      },
      {
        id: "mma_q25",
        question: "What's the biggest monetization mistake at 50k+ followers?",
        options: { 
          A: "Selling too much", 
          B: "Only relying on shoutouts instead of building products", 
          C: "Not selling anything" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Shoutouts cap at ₹50k–₹1L/month. Own products (templates, courses, merch) scale infinitely. Build email list + WhatsApp broadcast → sell forever."
      },
      {
        id: "mma_q26",
        question: "How to use WhatsApp broadcast for sales?",
        options: { 
          A: "Spam everyone", 
          B: "Create 'Meme Updates' broadcast → soft promote once/week", 
          C: "Don't use WhatsApp" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Offer exclusive memes or early access in broadcast. Once trust built → drop affiliate links or product drops. 20–40% open rate = high conversion."
      },
      {
        id: "mma_q27",
        question: "What is 'meme SEO'?",
        options: { 
          A: "Using keywords in captions", 
          B: "Naming posts + using hashtags that people actually search", 
          C: "Nothing" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Instagram search is growing. Use searchable hashtags (#IndianEngineeringMemes, #DesiSarcasm) + keyword-rich captions. Evergreen posts get views for months."
      },
      {
        id: "mma_q28",
        question: "How to handle copyright strikes on remixes?",
        options: { 
          A: "Ignore", 
          B: "Always edit audio slightly + add your voice/text overlay", 
          C: "Never remix" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Change pitch/speed of audio 5–10%. Add your voiceover or big text. Instagram rarely strikes edited remixes. Worst case = mute audio, still keeps views."
      },
      {
        id: "mma_q29",
        question: "When to hire your first editor/VA?",
        options: { 
          A: "At 100k", 
          B: "When you hit ₹30k–50k/month profit", 
          C: "Never" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Pay ₹8k–15k/month for VA/editor. You focus on strategy, collabs, monetization. One good VA = 2–3× faster posting = faster growth."
      },
      {
        id: "mma_q30",
        question: "Final Level 2 truth: what separates legends?",
        options: { 
          A: "Best memes", 
          B: "Audience ownership (email, WhatsApp, Telegram)", 
          C: "Most followers" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Followers can be lost. Email/WhatsApp/Telegram list = YOUR asset. Build it from day 1. One viral product drop to 10k subscribers = ₹1L–₹10L in a weekend."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: EMPIRE & AGENCY SCALING (PAYWALL)
  // ==========================================
  {
    id: "mma3",
    title: "Module 3: From Page to ₹10L+/Month Empire",
    level: 3,
    questions: [
      {
        id: "mma_q31",
        question: "Fastest path to first ₹50k/month?",
        options: { 
          A: "Wait for brand deals", 
          B: "Shoutouts + affiliate + digital product at 20k–50k followers", 
          C: "Only ads" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "₹500–₹3000/shoutout × 10–20/month + ₹299 product × 100 sales + affiliate ₹5–₹50/click = ₹50k+ easy at 30k followers with good engagement."
      },
      {
        id: "mma_q32",
        question: "How to price your first digital product?",
        options: { 
          A: "₹9999", 
          B: "₹299–₹999 solving exact audience pain", 
          C: "Free forever" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Low price = impulse buy. '100 Viral Meme Templates' for ₹499 or 'How I Grew to 50k in 90 Days' for ₹799. High volume + upsell to ₹2999 course later."
      },
      {
        id: "mma_q33",
        question: "What's the 'meme agency' play at 100k+ followers?",
        options: { 
          A: "Stop posting", 
          B: "Manage meme pages for brands/local businesses at ₹15k–₹50k/month", 
          C: "Sell the page" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Prove your page works → offer brands 'We run your meme marketing'. Post memes, grow followers, drive leads. 3–5 clients = ₹1L–₹3L/month passive."
      },
      {
        id: "mma_q34",
        question: "How to build an email/WhatsApp list fast?",
        options: { 
          A: "Buy lists", 
          B: "Offer free meme pack/PDF in bio/story → collect emails/numbers", 
          C: "Ignore lists" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Free lead magnet: '50 Viral Captions PDF' or 'Meme Template Pack'. Link in bio/story → Google Form/WhatsApp group. 10–20% conversion = thousands of owned contacts."
      },
      {
        id: "mma_q35",
        question: "Best way to retain paying clients (agency model)?",
        options: { 
          A: "Promise results", 
          B: "Send weekly report: followers gained + engagement + leads", 
          C: "Only post memes" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Numbers = trust. Weekly screenshot: '+4.2k followers, 18% ER, 320 link clicks'. Show ROI → clients stay 6–12 months. Never let them forget your value."
      },
      {
        id: "mma_q36",
        question: "How to white-label meme services?",
        options: { 
          A: "Do everything yourself", 
          B: "Outsource editing/posting to VA while you sell & strategize", 
          C: "No profit" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Pay VA ₹10k–20k/month for daily posting. Charge client ₹30k–₹80k/month for 'meme marketing'. You keep strategy + client relationship = 70–80% margin."
      },
      {
        id: "mma_q37",
        question: "Why niche down even harder after 100k?",
        options: { 
          A: "Boring", 
          B: "Higher engagement + premium pricing", 
          C: "Wider audience" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "'Indian Memes' = ₹10k/month. 'UPSC Dark Humor' = ₹50k–₹1L/month. Narrow = cult following + brands pay more for targeted audience."
      },
      {
        id: "mma_q38",
        question: "Ultimate upsell after a client sees results?",
        options: { 
          A: "Raise price", 
          B: "Offer full funnel: meme page + WhatsApp marketing + lead gen", 
          C: "Nothing" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Once memes bring leads: 'Now let's capture them with WhatsApp automation + email list'. ₹50k–₹1.5L/month packages. Bigger ticket = bigger profit."
      },
      {
        id: "mma_q39",
        question: "How to handle 'I want instant viral' clients?",
        options: { 
          A: "Promise it", 
          B: "Set 30–90 day reality + offer paid promotion boost", 
          C: "Refuse them" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Never guarantee viral. Use their impatience → upsell Instagram ads budget (₹5k–₹20k/month) while organic builds. Win-win."
      },
      {
        id: "mma_q40",
        question: "Best proof to close high-ticket meme clients?",
        options: { 
          A: "Your follower count", 
          B: "Screenshots: growth curve + engagement rate + revenue tracked", 
          C: "Pretty memes" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Show: 'My page: 0 → 85k in 4 months, 22% ER, ₹1.8L affiliate last month'. Panic + greed = signed contract."
      },
      {
        id: "mma_q41",
        question: "How to scale beyond yourself?",
        options: { 
          A: "Work 24/7", 
          B: "SOPs + VAs + editors. You become strategist", 
          C: "Stop growing" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Document: content pillars, posting times, caption templates. Hire ₹10k–₹25k/month team. You sell, strategize, handle big clients = 5–10× revenue."
      },
      {
        id: "mma_q42",
        question: "Golden rule of meme client retention?",
        options: { 
          A: "Be nice", 
          B: "Never let them forget YOU caused the results", 
          C: "Give discounts" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Weekly aggressive value proof: 'This week: +12k followers, 340 link clicks, ₹45k tracked sales — because of our memes.' They won't leave if they see YOU = money."
      },
      {
        id: "mma_q43",
        question: "What is the 'meme subscription box' model?",
        options: { 
          A: "Physical box", 
          B: "₹499/month for exclusive memes, captions, templates, early access", 
          C: "Nothing" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Recurring revenue gold. 500 subscribers × ₹499 = ₹2.5L/month passive. Deliver via WhatsApp/Telegram. Low churn if value stays high."
      },
      {
        id: "mma_q44",
        question: "Final empire mindset shift?",
        options: { 
          A: "More followers", 
          B: "From audience to owned list to recurring products", 
          C: "Stay small" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Followers rent. Email/WhatsApp/Telegram = ownership. One owned list + one good product = freedom. Scale to ₹10L–₹50L+/month without depending on algorithm."
      },
      {
        id: "mma_q45",
        question: "Ultimate legacy play?",
        options: { 
          A: "Sell the page", 
          B: "Turn your brand into a meme-marketing agency + education platform", 
          C: "Retire" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Your page proves concept → sell service (₹50k–₹2L/month/client) → sell education (courses, coaching). ₹1Cr+/year empire while sleeping. That's the real domination."
      }
    ]
  }
];