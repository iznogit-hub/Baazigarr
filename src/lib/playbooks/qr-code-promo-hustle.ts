import { PlaybookModule } from "../playbook-data";

export const qrCodePromoHustleModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE ₹0 → ₹20k/month QR CASH MACHINE (FREE BAIT)
  // ==========================================
  {
    id: "qrph1",
    title: "Module 1: QR = Instant Money Printer",
    level: 1, // Free Module
    questions: [
      {
        id: "qrph_q1",
        question: "Why is QR code the fastest offline-to-online money bridge in India 2026?",
        options: { 
          A: "It's fancy", 
          B: "90%+ smartphone penetration + UPI habit = instant payment & lead capture", 
          C: "People love scanning" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Everyone has camera + UPI app. One QR scan = payment OR WhatsApp join OR lead in 2 seconds. No typing links, no friction. Offline world → your online money machine."
      },
      {
        id: "qrph_q2",
        question: "What's the #1 place people still ignore for QR money?",
        options: { 
          A: "Instagram", 
          B: "Physical world: menu cards, visiting cards, bill counters, posters", 
          C: "Only online" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Offline is goldmine. 90% small businesses still use paper menus/visiting cards with no QR. Add QR = instant digital funnel from every customer walk-in."
      },
      {
        id: "qrph_q3",
        question: "Fastest way to get your first 100 scans?",
        options: { 
          A: "Print 1000 flyers", 
          B: "Put QR on 5–10 high-traffic small shops you already visit (tea stall, barber, kirana)", 
          C: "Wait for viral" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Ask: 'Bhaiya menu card pe QR laga doon? Free mein.' Offer free design. 5 shops × 20 scans/day = 100 scans in 1–2 days. Zero cost."
      },
      {
        id: "qrph_q4",
        question: "What should every QR lead to (highest conversion)?",
        options: { 
          A: "Payment link only", 
          B: "WhatsApp chat + instant value (freebie/discount)", 
          C: "Instagram profile" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Direct payment = high drop-off. WhatsApp first → 'Hi! Here's your 10% off coupon' → build trust → 3–5× higher close rate vs direct pay."
      },
      {
        id: "qrph_q5",
        question: "Best free QR generator for business use?",
        options: { 
          A: "Any random site", 
          B: "me-qr.com / qr-code-generator.com (dynamic QR + analytics free)", 
          C: "Phone gallery" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Dynamic QR = change destination later without reprinting. Free analytics = see scans, location, device. Essential for tracking ROI."
      },
      {
        id: "qrph_q6",
        question: "How to make QR irresistible on a menu card?",
        options: { 
          A: "Small black & white", 
          B: "Big colorful QR + text: 'Scan for 10% off today only!'", 
          C: "Hide it" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Scarcity + benefit = scan trigger. 'Today only 10% off on scan' or 'Free cold drink on scan' = 30–60% scan rate vs plain QR."
      },
      {
        id: "qrph_q7",
        question: "Fastest first monetization from QR?",
        options: { 
          A: "Wait for big clients", 
          B: "Affiliate links / own ₹99–₹499 digital product in WhatsApp", 
          C: "Only UPI tips" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Scan → WhatsApp → instant ₹99 '50 Viral Captions' or Amazon affiliate link. 100 scans × 10% buy × ₹99 = ₹990/day passive."
      },
      {
        id: "qrph_q8",
        question: "How to get restaurants/shops to say yes for free?",
        options: { 
          A: "Charge upfront", 
          B: "'Free QR setup + 10% off design – you only pay if orders increase'", 
          C: "Cold call" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Risk reversal = instant yes. 'No result = no charge.' After 7–14 days show increased orders (ask owner) → convert to paid retainer."
      },
      {
        id: "qrph_q9",
        question: "Best WhatsApp welcome message after scan?",
        options: { 
          A: "Hello", 
          B: "Hi! Thanks for scanning. Here's your 10% off code: SAVE10. Want daily deals? Reply YES", 
          C: "Nothing" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Instant value + permission = high save rate. Reply YES → add to broadcast list. Auto-respond via WhatsApp Business quick reply."
      },
      {
        id: "qrph_q10",
        question: "How much should you charge small shops initially?",
        options: { 
          A: "₹10,000", 
          B: "₹1,000–₹3,000 one-time or ₹499–₹999/month retainer", 
          C: "Free forever" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Low entry = fast yes. ₹1k–₹3k one-time for QR + WhatsApp setup. Or ₹499–₹999/month for updates + performance tracking. Easy close."
      },
      {
        id: "qrph_q11",
        question: "What's the 'QR + WhatsApp group' combo hack?",
        options: { 
          A: "Only broadcast", 
          B: "QR → join VIP group → daily deals + soft promos", 
          C: "No group" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Group = community feel + higher engagement. Daily value (deals, tips) → trust → 20–40% buy rate on promos vs 5–10% broadcast only."
      },
      {
        id: "qrph_q12",
        question: "How to track QR performance for free?",
        options: { 
          A: "Guess", 
          B: "Dynamic QR (me-qr / qr-code-generator) + WhatsApp Business insights", 
          C: "No tracking" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Dynamic QR = scan count, location, device. WhatsApp = message opens, replies. Show client: '28 scans this week, 12 replies, 4 sales' = proof of value."
      },
      {
        id: "qrph_q13",
        question: "Fastest upsell after first QR setup?",
        options: { 
          A: "Nothing", 
          B: "₹499–₹999/month for daily deal broadcasts + menu updates", 
          C: "New shop signboard" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Owner sees scans/orders → happy to pay monthly. You send daily/weekly deals via broadcast. Low effort, high recurring margin."
      },
      {
        id: "qrph_q14",
        question: "Mindset shift for ₹50k+/month?",
        options: { 
          A: "More QR codes", 
          B: "From one-time setup to monthly retainers + digital products", 
          C: "Lower price" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "One-time ₹2k = limited. 20 retainers × ₹2,500 = ₹50k/month recurring. Add ₹99–₹499 digital products (deal templates) = scale without more work."
      },
      {
        id: "qrph_q15",
        question: "Golden rule of QR marketing?",
        options: { 
          A: "More scans", 
          B: "Every scan must give instant value + permission to message again", 
          C: "Only payment QR" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Value first (discount/freebie) → save number → broadcast permission. No value = block. Value + permission = long-term money printer."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: ₹50k–₹3L+/month SYSTEM (PAYWALL)
  // ==========================================
  {
    id: "wbm2",
    title: "Module 2: Scale to ₹1L–₹3L+/Month QR Cash Flow",
    level: 2,
    questions: [
      {
        id: "qrph_q16",
        question: "Fastest way to 10+ paying clients?",
        options: { 
          A: "Cold call", 
          B: "WhatsApp + before-after mockups + 'free trial 7 days'", 
          C: "Wait for referrals" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Screenshot competitor bad QR vs your optimized mockup. Offer '7 days free – if orders don't increase, no charge'. 60–80% convert to paid."
      },
      {
        id: "qrph_q17",
        question: "How to create recurring revenue fast?",
        options: { 
          A: "One-time only", 
          B: "₹999–₹2,999/month retainer: daily deals, menu refresh, performance report", 
          C: "Only big chains" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Owners see scans/orders → happy to pay monthly. You send daily/weekly deals via broadcast. 10 clients × ₹1,500 = ₹15k/month passive."
      },
      {
        id: "qrph_q18",
        question: "Best way to handle 'no budget' objection?",
        options: { 
          A: "Discount", 
          B: "Performance-based: 'Pay only if orders increase 20% – or free'", 
          C: "Walk away" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Risk reversal = instant yes. Track orders before/after (ask owner daily). Most see 30–100% jump → they pay happily."
      },
      {
        id: "qrph_q19",
        question: "How to shoot high-converting QR posters?",
        options: { 
          A: "Plain QR", 
          B: "Big benefit headline + QR + scarcity (Today only 15% off)", 
          C: "Small QR" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "'Scan & Save ₹50 on first order – Today only!' + big colorful QR = 40–70% scan rate vs plain QR (5–10%)."
      },
      {
        id: "qrph_q20",
        question: "How to run referral program for clients?",
        options: { 
          A: "No referrals", 
          B: "'Refer another shop → get next month free or ₹1,000 cash'", 
          C: "Only ads" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Happy client refers 2–3 friends → acquisition cost near zero. ₹1,000 incentive vs ₹2k–₹5k marketing cost per client."
      },
      {
        id: "qrph_q21",
        question: "How to create ₹99–₹499 digital upsells?",
        options: { 
          A: "Nothing", 
          B: "'Daily Deal Pack', 'Menu Template Bundle', 'WhatsApp Caption Pack'", 
          C: "Only services" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "₹99 weekly deal pack → ₹499 monthly bundle. Broadcast to client list: 100 sales × ₹299 = ₹30k/month passive."
      },
      {
        id: "qrph_q22",
        question: "Best way to track ROI for clients?",
        options: { 
          A: "Guess", 
          B: "Ask daily orders before/after + share screenshot weekly", 
          C: "Only verbal" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "'Before: 80 orders/day. After week 1: 140 orders/day.' Numbers = trust. They renew + refer."
      },
      {
        id: "qrph_q23",
        question: "How to productize your QR service?",
        options: { 
          A: "Custom quotes", 
          B: "Fixed packages: Basic ₹1,999, Pro ₹4,999, Elite ₹9,999", 
          C: "Hourly" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Basic: QR + simple WhatsApp. Pro: + daily deals + menu refresh. Elite: + review farming + monthly report. Fixed price = faster sales."
      },
      {
        id: "qrph_q24",
        question: "How to get chain/franchise clients?",
        options: { 
          A: "Avoid chains", 
          B: "Start with single outlet → show results → pitch multi-location deal", 
          C: "Cold email" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "One happy outlet refers head office. 5–20 outlets × ₹5k–₹15k/month = ₹25k–₹3L/month from one chain."
      },
      {
        id: "qrph_q25",
        question: "Scaling mindset after ₹50k/month?",
        options: { 
          A: "More clients", 
          B: "Hire VA/photographer + build SOPs + digital products", 
          C: "Stay solo" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Solo cap ≈ ₹1–2L. VA (₹10k–₹20k/month) + photographer (per job) + retainers + ₹99–₹499 products = ₹5L–₹20L+/month."
      },
      {
        id: "qrph_q26",
        question: "How to never lose a client?",
        options: { 
          A: "Be cheap", 
          B: "Weekly proof: scans, orders, rating increase", 
          C: "Long contracts" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "'This week: +45 scans, +32 orders, +0.3 rating.' Constant value reminder = 12–24 month retention."
      },
      {
        id: "qrph_q27",
        question: "Best way to get city domination?",
        options: { 
          A: "Random shops", 
          B: "Own 20–50 high-traffic spots in one area → become 'the QR guy'", 
          C: "Spread thin" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Dominate one locality (e.g. Garh Road Meerut) → word spreads → referrals explode. Become known as 'QR wala bhaiya' in that area."
      },
      {
        id: "qrph_q28",
        question: "How to automate client onboarding?",
        options: { 
          A: "Manual", 
          B: "Google Form → WhatsApp welcome + freebie → broadcast setup", 
          C: "No automation" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Form collects menu photos/details → you design QR → send welcome broadcast. Saves 80% time on repeat clients."
      },
      {
        id: "qrph_q29",
        question: "Ultimate upsell after 3–6 months?",
        options: { 
          A: "Nothing", 
          B: "Full digital marketing: Instagram + WhatsApp + Google My Business", 
          C: "Lower price" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Once QR works → upsell ₹10k–₹30k/month full package. Instagram Reels + WhatsApp blasts + GMB optimization = 3–5× revenue for client → they pay happily."
      },
      {
        id: "qrph_q30",
        question: "Final Level 1 truth?",
        options: { 
          A: "More QR codes", 
          B: "Every QR must give instant value + permission to message again", 
          C: "Only payment QR" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Value (discount/freebie) + permission = long-term asset. No value = block. Value + permission = daily money printer."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: ₹50k–₹3L+/month QR EMPIRE (PAYWALL)
  // ==========================================
  {
    id: "qrph2",
    title: "Module 2: From ₹20k to ₹1L–₹3L+/Month QR Cash Flow",
    level: 2,
    questions: [
      {
        id: "qrph_q31",
        question: "Fastest path to first ₹1L/month?",
        options: { 
          A: "Big brands", 
          B: "15–25 small retainers at ₹3k–₹8k/month + digital products", 
          C: "One-time only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Small shops/dhabas = easy yes. 20 clients × ₹5k average = ₹1L/month recurring. Add ₹99–₹499 digital QR templates = extra ₹50k+."
      },
      {
        id: "qrph_q32",
        question: "How to productize QR + WhatsApp service?",
        options: { 
          A: "Custom quotes", 
          B: "Fixed packages: Basic ₹2,999, Pro ₹6,999, Elite ₹14,999", 
          C: "Hourly" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Basic: QR + simple WhatsApp. Pro: + daily deals + menu refresh. Elite: + review farming + monthly report + Instagram mini-support. Fixed = scale."
      },
      {
        id: "qrph_q33",
        question: "How to hire first VA/photographer?",
        options: { 
          A: "Full-time ₹40k", 
          B: "Per-job freelancers (₹300–₹800 per shoot/menu)", 
          C: "Do it yourself" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Local Instagram/Upwork: ₹300–₹500 per dish shoot, ₹200–₹500 menu copy. Charge ₹4k–₹10k = 70–80% margin. Scale without payroll."
      },
      {
        id: "qrph_q34",
        question: "Best cold outreach in 2026?",
        options: { 
          A: "Cold call", 
          B: "WhatsApp + before-after mockup + 'free 7-day trial'", 
          C: "Email" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Send: 'Saw your menu – can 2× orders. Here’s free mockup.' 40–60% reply rate. Trial = low risk → high conversion."
      },
      {
        id: "qrph_q35",
        question: "How to create recurring digital revenue?",
        options: { 
          A: "Nothing", 
          B: "₹499/month subscription: weekly QR designs, deal templates, seasonal menus", 
          C: "One-time only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "500 subscribers × ₹499 = ₹2.5L/month passive. Deliver via WhatsApp/Telegram. Restaurants need constant updates – perfect recurring."
      },
      {
        id: "qrph_q36",
        question: "Best way to get chain/franchise clients?",
        options: { 
          A: "Avoid chains", 
          B: "Start with single outlet → show results → pitch multi-location", 
          C: "Cold email" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "One happy outlet refers head office. 5–20 outlets × ₹8k–₹20k/month = ₹40k–₹4L/month from one chain."
      },
      {
        id: "qrph_q37",
        question: "How to run referral program?",
        options: { 
          A: "No referrals", 
          B: "'Refer another shop → next month free or ₹1,000 cash'", 
          C: "Only ads" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Happy client refers 2–3 → acquisition cost near zero. ₹1,000 incentive vs ₹3k–₹8k marketing cost per client."
      },
      {
        id: "qrph_q38",
        question: "How to automate client onboarding?",
        options: { 
          A: "Manual", 
          B: "Google Form → WhatsApp welcome + freebie → QR setup", 
          C: "No automation" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Form collects photos/details → auto-send welcome + mockup. Saves 70–80% time on repeat clients."
      },
      {
        id: "qrph_q39",
        question: "Ultimate upsell after 3–6 months?",
        options: { 
          A: "Nothing", 
          B: "Full digital marketing: Instagram + WhatsApp + Google My Business + ads", 
          C: "Lower price" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "QR works → upsell ₹15k–₹50k/month full package. 3–5× revenue for client → they pay premium happily."
      },
      {
        id: "qrph_q40",
        question: "Scaling mindset after ₹1L/month?",
        options: { 
          A: "More clients", 
          B: "More systems + recurring + digital products", 
          C: "Stay solo" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Solo cap ≈ ₹2–4L. SOPs + VAs + retainers + ₹99–₹499 products = ₹5L–₹20L+/month freedom."
      },
      {
        id: "qrph_q41",
        question: "How to never lose a client?",
        options: { 
          A: "Be cheap", 
          B: "Weekly proof: scans, orders, rating increase", 
          C: "Long contracts" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "'This week: +65 scans, +48 orders, +0.4 rating.' Constant value reminder = 12–24 month retention."
      },
      {
        id: "qrph_q42",
        question: "Best way to get city domination?",
        options: { 
          A: "Random shops", 
          B: "Own 30–60 high-traffic spots in one area → become 'the QR expert'", 
          C: "Spread thin" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Dominate one locality (e.g. Begum Bridge Meerut) → word spreads → referrals explode. Become known as 'QR wala bhaiya' city-wide."
      },
      {
        id: "qrph_q43",
        question: "How to run ₹99–₹499 weekly digital drops?",
        options: { 
          A: "Manual", 
          B: "Batch create 4–8 weeks → drip weekly via broadcast", 
          C: "No drops" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "One weekend: 8 packs. Schedule broadcasts. ₹199 × 400 sales/week = ₹80k/week passive after setup."
      },
      {
        id: "qrph_q44",
        question: "Final Level 2 truth?",
        options: { 
          A: "More QR codes", 
          B: "You are not selling QR – you are selling more profit for businesses", 
          C: "Stay small" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Frame everything as ROI: '₹2k investment = ₹30k–₹1L extra monthly profit.' Sell money, not QR stickers."
      },
      {
        id: "qrph_q45",
        question: "Ultimate empire mindset?",
        options: { 
          A: "More clients", 
          B: "From active work to systems + recurring + digital leverage", 
          C: "Cheap services" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Systems (SOPs, VAs) + recurring (retainers, subscriptions) + digital (₹99–₹499 products) = ₹5L–₹50L+/month while working 10 hours/week."
      }
    ]
  }
];