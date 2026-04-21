import { PlaybookModule } from "../playbook-data";

export const swiggyZomatoOptimizerModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE BASICS – FREE BAIT (GET FIRST CLIENT FAST)
  // ==========================================
  {
    id: "szo1",
    title: "Module 1: The ₹0 → ₹10k/month Starter Kit",
    level: 1, // Free Module
    questions: [
      {
        id: "szo_q1",
        question: "What decides if a restaurant gets 2× orders on Swiggy/Zomato?",
        options: { 
          A: "Kitchen speed", 
          B: "Menu photos + description psychology", 
          C: "Restaurant location" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "80% of orders come from scroll-and-tap. Bad photos + boring descriptions = low click-through. Aesthetic food pics + mouth-watering copy = 2–3× orders overnight."
      },
      {
        id: "szo_q2",
        question: "Why do most small restaurants get buried on Swiggy/Zomato?",
        options: { 
          A: "No marketing", 
          B: "Ugly photos, long boring descriptions, bad pricing display", 
          C: "No discounts" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Customers scroll fast. Blurry phone pics + 200-word descriptions = instant swipe away. Fix visuals + copy = jump from page 3 to top 3 results."
      },
      {
        id: "szo_q3",
        question: "What's the #1 photo mistake restaurants make?",
        options: { 
          A: "No photos", 
          B: "Using dark, unappetizing phone camera shots", 
          C: "Too many photos" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Dark, yellow-tinted, cluttered kitchen shots kill appetite. Bright, clean, top-down food-only shots (natural light or ring light) = 40–70% higher clicks."
      },
      {
        id: "szo_q4",
        question: "How should you name menu items to boost orders?",
        options: { 
          A: "Plain names like 'Paneer Butter Masala'", 
          B: "Add emotion/USP: 'Creamiest Paneer Butter Masala in Town'", 
          C: "Use emojis only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Emotional/unique descriptors (Creamiest, Juiciest, Legendary, Secret Family Recipe) increase perceived value → higher add-to-cart rate."
      },
      {
        id: "szo_q5",
        question: "What's the fastest way to get your first client?",
        options: { 
          A: "Cold call big restaurants", 
          B: "Walk into 10 small dhabas/cafes with before-after examples on your phone", 
          C: "Wait for them to find you" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Small places (dhabas, bakeries, cafes) are desperate and have 0 optimization. Show 2–3 competitor before/after screenshots → 50% close rate on first visit."
      },
      {
        id: "szo_q6",
        question: "How much should you charge a small restaurant initially?",
        options: { 
          A: "₹10,000 one-time", 
          B: "₹1,500–₹3,000 one-time (or ₹999/month retainer)", 
          C: "Free" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Low entry price removes risk. ₹1,500–₹3,000 one-time for full optimization (photos + copy + pricing) or ₹999/month retainer = easy yes for small places."
      },
      {
        id: "szo_q7",
        question: "What phone photography setup gives pro results for ₹0–₹2,000?",
        options: { 
          A: "DSLR", 
          B: "Natural daylight + plain background + ₹500 ring light", 
          C: "No light needed" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Window light (noon) + white/wood background + ₹500–₹1,500 ring light from Amazon/Flipkart = restaurant-quality shots. No editing skills needed."
      },
      {
        id: "szo_q8",
        question: "How do you write high-converting menu descriptions?",
        options: { 
          A: "Long story", 
          B: "3–5 sensory words + benefit (Crispy, Juicy, Loaded with Cheese – Perfect Evening Snack)", 
          C: "Only ingredients" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Sensory triggers (Crispy, Creamy, Spicy, Melt-in-mouth) + benefit (Perfect for rainy days, Family favorite) = emotional buy trigger. Keep under 60 characters."
      },
      {
        id: "szo_q9",
        question: "What's the pricing psychology hack?",
        options: { 
          A: "Always lowest price", 
          B: "Use ₹X9 endings (₹199, ₹249) + show crossed-out higher price", 
          C: "Round numbers" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "₹199 feels cheaper than ₹200. Show ₹299 → ₹249 crossed out = perceived discount. Increases add-to-cart by 20–40%."
      },
      {
        id: "szo_q10",
        question: "How many photos per dish should you upload?",
        options: { 
          A: "1", 
          B: "3–5 angles (top-down, side, close-up, in-hand)", 
          C: "10+" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "3–5 high-quality shots = trust + appetite. Too few = suspicion. Too many = clutter. Top-down + hero close-up usually convert best."
      },
      {
        id: "szo_q11",
        question: "How do you pitch a restaurant owner in person?",
        options: { 
          A: "Talk features", 
          B: "Show before-after on phone: 'Your competitor is getting 3× orders because of this'", 
          C: "Send WhatsApp message" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Fear of loss > promise of gain. Show competitor page with better photos/copy getting higher ratings → owner panics → instant yes."
      },
      {
        id: "szo_q12",
        question: "What's the easiest upsell after first optimization?",
        options: { 
          A: "New logo", 
          B: "Monthly maintenance + story highlights + seasonal menu updates", 
          C: "Nothing" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "₹999–₹1,999/month retainer for weekly photo refresh, seasonal specials, reply to reviews, story highlights. Low effort, recurring gold."
      },
      {
        id: "szo_q13",
        question: "How to get testimonials fast?",
        options: { 
          A: "Wait months", 
          B: "After 7–14 days ask: 'Orders increased?' → screenshot + short voice note", 
          C: "Fake them" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Most owners see 30–100% order jump in 1–2 weeks. Ask for screenshot + 15-sec voice note. Use in next pitches: social proof closes 70% faster."
      },
      {
        id: "szo_q14",
        question: "Mindset shift to go from ₹5k to ₹50k/month?",
        options: { 
          A: "Work harder", 
          B: "Switch from one-time fixes to monthly retainers + productized service", 
          C: "Lower prices" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "One-time ₹2k = ₹10k/month max. 10 retainers × ₹2k–₹5k = ₹20k–₹50k/month recurring. Productize: fixed packages, fixed results, fixed price."
      },
      {
        id: "szo_q15",
        question: "Golden rule of restaurant optimization?",
        options: { 
          A: "Make it look expensive", 
          B: "Make food look irresistible + easy to order", 
          C: "Add discounts only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Appetite > price. If food looks mouth-watering and ordering feels effortless (clear photos, short copy, smart pricing), orders double even at higher rates."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: SCALING & SYSTEMATIZATION (PAYWALL)
  // ==========================================
  {
    id: "szo2",
    title: "Module 2: From ₹10k to ₹1L+/Month Machine",
    level: 2,
    questions: [
      {
        id: "szo_q16",
        question: "What's the 'before-after pitch deck' hack?",
        options: { 
          A: "Long PDF", 
          B: "5-slide phone presentation: competitor vs optimized version", 
          C: "Verbal only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Slide 1: Their current low-rating page. Slide 2–4: Your mockup with better photos/copy. Slide 5: '₹2k one-time or ₹999/month – results in 7 days'. 80% close rate."
      },
      {
        id: "szo_q17",
        question: "How do you shoot pro photos with ₹0–₹2k setup?",
        options: { 
          A: "DSLR", 
          B: "Window light + white chart paper background + ₹800 ring light", 
          C: "Restaurant's kitchen light" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Natural window light (11 AM–3 PM) + plain white/wood background + cheap ring light = studio quality. Use phone portrait mode + slight editing in Snapseed."
      },
      {
        id: "szo_q18",
        question: "Best way to handle 'too expensive' objection?",
        options: { 
          A: "Discount", 
          B: "Show ROI: '₹2k investment = ₹20k–₹50k extra orders in first month'", 
          C: "Walk away" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Never race to bottom. Flip to value: 'One extra order/day pays for this in 2 days.' Show competitor already getting more orders."
      },
      {
        id: "szo_q19",
        question: "How to create recurring revenue fast?",
        options: { 
          A: "One-time only", 
          B: "₹999–₹2,499/month retainer for updates + performance tracking", 
          C: "Only big brands" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Most owners see results → happy to pay monthly. Include: new photos seasonally, menu updates, review replies, competitor monitoring. 5 clients = ₹50k/month passive."
      },
      {
        id: "szo_q20",
        question: "What's the 'review farming' hack?",
        options: { 
          A: "Fake reviews", 
          B: "WhatsApp QR on table + free dessert for 5-star review", 
          C: "Ignore reviews" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Higher rating = higher ranking. Print QR code on bill: 'Scan → 5-star + free gulab jamun next visit'. 20–40% customers leave reviews → 4.5–4.8 rating fast."
      },
      {
        id: "szo_q21",
        question: "How to find clients without cold calling?",
        options: { 
          A: "Wait", 
          B: "Search Swiggy/Zomato low-rated restaurants in your city + DM/WhatsApp", 
          C: "Only big chains" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Filter 3.5–4.0 rating restaurants → screenshot their bad photos/copy → send personalized WhatsApp: 'Saw your page – can 2× orders in 7 days. Free audit?' 30% reply rate."
      },
      {
        id: "szo_q22",
        question: "What's the 'menu psychology stack'?",
        options: { 
          A: "Random order", 
          B: "High-margin items with photos first + box/highlight", 
          C: "Cheapest first" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Put profit items (high-margin like fries, beverages, combos) at top with best photos. Use 'Recommended', 'Chef Special', 'Bestseller' tags. Increases average order value 20–40%."
      },
      {
        id: "szo_q23",
        question: "How to scale to 10+ clients/month?",
        options: { 
          A: "Work alone", 
          B: "Hire photographer + editor on per-job basis (₹300–₹800/dish)", 
          C: "Stop taking clients" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Outsource photos (₹300–₹500/dish) + copy/pricing (₹200–₹500/menu). You handle client acquisition + strategy. Charge ₹3k–₹8k per restaurant = high margin."
      },
      {
        id: "szo_q24",
        question: "Best way to prove ROI to skeptical owners?",
        options: { 
          A: "Tell them", 
          B: "Before optimization screenshot vs 14-day after screenshot", 
          C: "Show likes" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Show: 'Before: 4.1 rating, 80 orders/day. After: 4.6 rating, 180 orders/day.' Numbers close deals. Use Swiggy/Zomato analytics share."
      },
      {
        id: "szo_q25",
        question: "How to create a 'done-for-you' package?",
        options: { 
          A: "Manual work", 
          B: "Fixed ₹4,999 package: 30 photos + full menu rewrite + pricing + review strategy", 
          C: "Custom only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Productize = scale. Fixed price, fixed deliverables, fixed timeline (7 days). Sell 5–10/month easily. Templates + SOPs = repeatable."
      },
      {
        id: "szo_q26",
        question: "What's the 'seasonal menu' upsell?",
        options: { 
          A: "Ignore seasons", 
          B: "Offer ₹1,499 quarterly refresh: monsoon specials, festive combos", 
          C: "One-time only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Restaurants change menu seasonally. Charge for new photos + trending seasonal items (maggi in monsoon, thandai in summer). Recurring easy money."
      },
      {
        id: "szo_q27",
        question: "How to get referrals from happy clients?",
        options: { 
          A: "Ask once", 
          B: "After results: 'Know any restaurant owner who needs this? I'll give you ₹500 Amazon voucher per referral'", 
          C: "No referrals" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Incentivize. Happy owner refers 2–3 friends → ₹1,000–₹1,500 bonus. Free clients with zero ad spend."
      },
      {
        id: "szo_q28",
        question: "When to start a WhatsApp broadcast for clients?",
        options: { 
          A: "Never", 
          B: "After 5–10 clients – send weekly tips + soft promos", 
          C: "Only for big brands" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Build trust + upsell. Weekly: 'This monsoon combo increased orders 40% for XYZ dhaba'. Soft promote your service → referrals + retainers."
      },
      {
        id: "szo_q29",
        question: "Ultimate scaling mindset?",
        options: { 
          A: "Do more restaurants", 
          B: "Productize + outsource + build recurring revenue streams", 
          C: "Stay solo" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Solo = ₹50k–₹1L/month cap. Productized packages + VAs + retainers + digital products = ₹5L–₹20L+/month while working 10 hours/week."
      },
      {
        id: "szo_q30",
        question: "Final Level 2 secret?",
        options: { 
          A: "More clients", 
          B: "You are not selling photos/copy – you are selling more orders & profit", 
          C: "Lower price" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Never sell features. Sell outcome: '₹2k investment = ₹30k–₹1L extra monthly revenue.' ROI focus = higher prices + faster closes."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: ₹5L–₹20L+/MONTH EMPIRE (PAYWALL)
  // ==========================================
  {
    id: "szo3",
    title: "Module 3: The ₹5L–₹20L+/Month Zomato-Swiggy Agency Empire",
    level: 3,
    questions: [
      {
        id: "szo_q31",
        question: "Fastest path to first ₹1L/month?",
        options: { 
          A: "Big brands", 
          B: "10–15 small retainers at ₹5k–₹10k/month + digital products", 
          C: "One-time only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Small dhabas/cafes = easy yes. 12 clients × ₹8k average = ₹96k/month recurring. Add ₹299–₹999 digital menu templates = ₹1L+ easy."
      },
      {
        id: "szo_q32",
        question: "How to productize your service?",
        options: { 
          A: "Custom quotes", 
          B: "Fixed packages: Bronze ₹3,999, Silver ₹7,999, Gold ₹14,999", 
          C: "Hourly" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Bronze: photos + copy. Silver: + pricing + review strategy. Gold: + monthly updates + WhatsApp marketing. Fixed price = faster decisions + higher perceived value."
      },
      {
        id: "szo_q33",
        question: "How to hire your first photographer/editor?",
        options: { 
          A: "Full-time ₹30k", 
          B: "Per-job freelancers (₹300–₹800 per dish/menu)", 
          C: "Do it yourself forever" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Upwork/Fiverr/local Instagram: ₹300–₹500 per dish shoot, ₹200–₹500 menu copy. Charge client ₹3k–₹8k = 70–80% margin. Scale without payroll."
      },
      {
        id: "szo_q34",
        question: "Best cold outreach method in 2026?",
        options: { 
          A: "Cold call", 
          B: "WhatsApp + before-after image + short video", 
          C: "Email" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "DM/WhatsApp: 'Saw your Swiggy page – can 2× orders. Here’s competitor before/after.' 30–50% reply rate. Video walkthrough = 5× trust."
      },
      {
        id: "szo_q35",
        question: "How to create a 'Zomato Growth Report' for clients?",
        options: { 
          A: "Nothing", 
          B: "Weekly screenshot: orders before vs after + rating change", 
          C: "Only verbal" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Send every 7 days: 'Before: 120 orders/day, 4.1 rating. After: 240 orders/day, 4.6 rating.' They see numbers → renew + refer."
      },
      {
        id: "szo_q36",
        question: "What's the 'multi-location' scaling play?",
        options: { 
          A: "One city only", 
          B: "Same package for chains/franchises across cities", 
          C: "Avoid chains" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Chains/franchises have 5–50 outlets. One deal = ₹50k–₹2L/month. Optimize master menu → roll out to all locations. High-ticket goldmine."
      },
      {
        id: "szo_q37",
        question: "How to build recurring digital revenue?",
        options: { 
          A: "Nothing", 
          B: "₹499/month subscription: seasonal menus, trending dish ideas, photo templates", 
          C: "One-time only" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "500 subscribers × ₹499 = ₹2.5L/month passive. Deliver via WhatsApp/Telegram. Restaurants need constant updates – perfect recurring model."
      },
      {
        id: "szo_q38",
        question: "Best way to get press/local fame?",
        options: { 
          A: "Wait", 
          B: "Optimize 5–10 restaurants → post before-after case studies on Instagram/LinkedIn", 
          C: "Paid ads" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Case study posts: 'This dhaba went from 80 to 250 orders/day in 14 days.' Local news picks up → free PR → more clients."
      },
      {
        id: "szo_q39",
        question: "How to handle 'we already have good photos' objection?",
        options: { 
          A: "Agree", 
          B: "Show A/B test: your optimized mockup vs their current", 
          C: "Walk away" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Quick mockup in 5 minutes: 'Here’s how your page could look.' Side-by-side = undeniable difference → close."
      },
      {
        id: "szo_q40",
        question: "Ultimate legacy play?",
        options: { 
          A: "Sell service", 
          B: "Build agency + education platform (courses, templates, community)", 
          C: "Stay local" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Agency = ₹5L–₹20L+/month. Add courses ('Zomato Mastery ₹4,999'), templates, WhatsApp community → ₹50L–₹2Cr+/year empire."
      },
      {
        id: "szo_q41",
        question: "How to never lose a client?",
        options: { 
          A: "Be cheap", 
          B: "Over-deliver + weekly proof of orders/rating increase", 
          C: "Sign long contracts" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Constant value reminder: 'This week: +180 orders, +0.4 rating.' They see money coming in → they stay 12–24 months."
      },
      {
        id: "szo_q42",
        question: "Best way to get city domination?",
        options: { 
          A: "Random clients", 
          B: "Own 20–30 top restaurants in one locality → become 'the guy' for food delivery", 
          C: "Spread thin" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Dominate one area (e.g. Raj Nagar Extension) → referrals explode. Become known as 'the Swiggy optimizer guy' in that pin code."
      },
      {
        id: "szo_q43",
        question: "How to automate review replies?",
        options: { 
          A: "Manual", 
          B: "Use tools like Zomato/Swiggy reply feature + canned responses", 
          C: "Ignore negative" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Pre-written replies: 'Thank you! Will improve.' for negative, 'So glad you loved it!' for positive. Quick replies = higher rating."
      },
      {
        id: "szo_q44",
        question: "Final scaling rule?",
        options: { 
          A: "More clients", 
          B: "More systems + more recurring revenue streams", 
          C: "Lower prices" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Clients = active work. Systems (SOPs, VAs, templates) + recurring (retainers, subscriptions) = passive scaling to ₹10L–₹50L+/month."
      },
      {
        id: "szo_q45",
        question: "Golden empire mindset?",
        options: { 
          A: "Sell service", 
          B: "You are not selling photos/copy – you are selling more profit for restaurant owners", 
          C: "Stay small" 
        },
        correctAnswer: "B",
        points: 100,
        reveal: "Frame everything as ROI: '₹3k investment = ₹50k–₹2L extra monthly profit.' Owners don't buy photos – they buy money. Sell money, not services."
      }
    ]
  }
];