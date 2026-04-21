import { PlaybookModule } from "../playbook-data";

export const stealthAffiliateModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE INVISIBLE ASSET (FREE BAIT)
  // ==========================================
  {
    id: "sam1",
    title: "Module 1: Stealth Assets & Link Psychology",
    level: 1, 
    questions: [
      {
        id: "sam_q1",
        question: "What is 'Stealth Affiliate Marketing' exactly?",
        options: { A: "Spamming links in comments.", B: "Building faceless theme pages that solve a specific problem and recommend a product as the solution.", C: "Hacking affiliate accounts." },
        correctAnswer: "B",
        points: 100,
        reveal: "Affiliate marketing fails when it looks like an ad. Stealth marketing succeeds because it looks like a helpful resource. You build an asset (IG Page, Blog, YouTube) that provides 90% value and 10% product recommendation."
      },
      {
        id: "sam_q2",
        question: "Why is a 'Faceless' brand often better for scaling affiliate income?",
        options: { A: "You are too shy.", B: "The brand is focused on the RESULT, not the person; it's easier to sell or automate later.", C: "Instagram prefers faceless pages." },
        correctAnswer: "B",
        points: 100,
        reveal: "A personal brand is tied to you. A faceless brand (e.g., 'The AI Productivity Hub') is an asset. You can hire others to run it, and the audience trusts the expertise of the 'Hub' rather than the personality of an individual."
      },
      {
        id: "sam_q3",
        question: "What is 'The Bridge Page' and why is it mandatory?",
        options: { A: "A page that shows a bridge.", B: "A simple 1-page site between your social post and the product that 'pre-sells' the user.", C: "A page that links to 50 products." },
        correctAnswer: "B",
        points: 100,
        reveal: "Direct linking to affiliate offers often gets you banned on IG/TikTok. A Bridge Page (or 'Presell Page') allows you to explain the benefits, show proof, and capture the user's email before sending them to buy."
      },
      {
        id: "sam_q4",
        question: "Which niche has the highest 'Recurring' affiliate potential in 2026?",
        options: { A: "Fashion & Clothing.", B: "B2B SaaS (Software as a Service) like AI Video Editors or CRM tools.", C: "Home Decor." },
        correctAnswer: "B",
        points: 100,
        reveal: "Software is king. If a business signs up for a tool through your link, they pay every month. You get a 20-40% commission every month for years. One sale turns into a permanent salary."
      },
      {
        id: "sam_q5",
        question: "What is 'The 2nd-Click' rule?",
        options: { A: "Getting two people to click.", B: "Never asking for a sale on the first interaction; provide value first so the '2nd-click' is done with high trust.", C: "Clicking your own link twice." },
        correctAnswer: "B",
        points: 100,
        reveal: "Aggressive selling kills trust. Provide a free tip or a 'Cheat Sheet' first. When the user realizes your free info is good, they will instinctively trust the 'Paid' tool you recommend next."
      },
      {
        id: "sam_q6",
        question: "What is a 'High-Ticket' Affiliate offer?",
        options: { A: "An offer with a lot of views.", B: "Products that pay ₹5,000 to ₹50,000+ in commission per single sale.", C: "Products that cost ₹100." },
        correctAnswer: "B",
        points: 100,
        reveal: "Volume vs Value. You can sell 100 shirts to make ₹10,000, or you can sell 1 specialized software subscription to a business and make ₹10,000. Stealth marketers focus on high-ticket to work less and earn more."
      },
      {
        id: "sam_q7",
        question: "How do you find 'Underground' affiliate programs not found on Amazon?",
        options: { A: "Search Google for '[Niche] + Affiliate Program'.", B: "Look at the footer of successful startup websites.", C: "Both A and B." },
        correctAnswer: "C",
        points: 100,
        reveal: "The best programs are private. Scroll to the bottom (footer) of any fast-growing AI or Tech tool. If they have a 'Partners' or 'Affiliate' link, sign up. These pay 10x more than Amazon."
      },
      {
        id: "sam_q8",
        question: "What is 'Cookie Duration' and why does it matter?",
        options: { A: "How long the product stays fresh.", B: "The window of time (e.g., 30 days) after a click during which you still get credit for a sale.", C: "How fast the page loads." },
        correctAnswer: "B",
        points: 100,
        reveal: "Amazon has a 24-hour cookie. SaaS tools often have 60-90 day cookies. If someone clicks your link today but buys 2 months later, you still get the money. Always choose programs with longer cookie windows."
      },
      {
        id: "sam_q9",
        question: "What is 'The Native Review' format?",
        options: { A: "A standard 5-star rating.", B: "A screen-recording showing exactly how YOU used the tool to solve a specific problem.", C: "Copy-pasting the product description." },
        correctAnswer: "B",
        points: 100,
        reveal: "Show, don't tell. Instead of saying 'This tool is good', show a video: 'How I turned this 10-minute task into 10 seconds using [Tool]'. The 'Stealth' aspect is that the tool is the hero of the story."
      },
      {
        id: "sam_q10",
        question: "Why should you focus on 'Solution-Aware' audiences?",
        options: { A: "They have more money.", B: "They are already looking for a tool to fix their problem; they just need you to tell them WHICH one to buy.", C: "They are easier to find." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't try to convince a fat person they need to lose weight. Target people who are already searching for 'Best fat burner 2026'. They have their credit card in their hand; you just provide the link."
      },
      {
        id: "sam_q11",
        question: "What is 'Link Cloaking'?",
        options: { A: "Hiding the link.", B: "Turning a long, ugly affiliate URL into a clean, branded link (e.g., yoursite.com/tool).", C: "Deleting the link." },
        correctAnswer: "B",
        points: 100,
        reveal: "Ugly links look like scams. Branded links look like recommendations. Use tools like PrettyLinks or Bitly to make your links trustworthy and easy to remember."
      },
      {
        id: "sam_q12",
        question: "What is the 'Comparison Table' trick?",
        options: { A: "Comparing 50 products.", B: "Comparing a 'Bad' popular tool vs the 'Good' tool you are promoting to highlight the gap.", C: "Making a spreadsheet." },
        correctAnswer: "B",
        points: 100,
        reveal: "Anchoring. By showing why the market leader is actually lacking a key feature that your affiliate product has, you make the switch feel like a logical, smart decision for the user."
      },
      {
        id: "sam_q13",
        question: "What is 'EPC' in affiliate dashboards?",
        options: { A: "Earnings Per Click.", B: "Every Person Clicks.", C: "Earnings Per Client." },
        correctAnswer: "A",
        points: 100,
        reveal: "EPC is the truth-meter. If you send 100 clicks and make ₹1,000, your EPC is ₹10. If another tool has an EPC of ₹50, you should switch your traffic to that tool immediately to maximize profit."
      },
      {
        id: "sam_q14",
        question: "How do you use 'Bonus Stacking' to increase sales?",
        options: { A: "Giving the product for free.", B: "Offering a free PDF or Template to anyone who buys through your link and DMs you the receipt.", C: "Asking for a tip." },
        correctAnswer: "B",
        points: 100,
        reveal: "Eliminate the competition. If 100 people are promoting the same tool, why should they buy from YOU? By adding a 'Hustle Bonus' (like a custom setup guide), you create an irresistible offer."
      },
      {
        id: "sam_q15",
        question: "What is the 'Stealth' Golden Rule?",
        options: { A: "Always be selling.", B: "Become a trusted filter. Your job is to find the 1% of products that actually work and hide the 99% that are garbage.", C: "Post as much as possible." },
        correctAnswer: "B",
        points: 100,
        reveal: "Trust is the only asset that compounds. If you promote a scam for a quick buck, your 'Stealth' brand is dead. If you only recommend 'God-Tier' tools, your audience will buy whatever you link for the next 5 years."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: THE FUNNEL ARCHITECT (PAYWALL)
  // ==========================================
  {
    id: "sam2",
    title: "Module 2: Automated Funnels & Traffic Arbitrage",
    level: 2, 
    questions: [
      {
        id: "sam_q16",
        question: "What is 'Lead Magnet' arbitrage?",
        options: { A: "Selling magnets.", B: "Giving away a free tool/guide to get an email, then using an automated email sequence to sell affiliate products.", C: "Buying email lists." },
        correctAnswer: "B",
        points: 100,
        reveal: "Email is the 'Owned' asset. Social media reach can die, but your email list is your ATM. Every new subscriber should enter a 7-day automated 'Value-then-Pitch' sequence."
      },
      {
        id: "sam_q17",
        question: "How do you use 'Search Intent' to get free affiliate traffic?",
        options: { A: "Using random keywords.", B: "Targeting 'Product A vs Product B' or '[Product] Review' keywords on YouTube/Blogs.", C: "Posting on Facebook groups." },
        correctAnswer: "B",
        points: 100,
        reveal: "Comparison traffic is the highest-converting traffic in the world. People searching 'iPhone vs Samsung' are at the 'Point of Purchase'. Your video/blog just has to give them the final push."
      },
      {
        id: "sam_q18",
        question: "What is 'The 1-Click Install' template strategy?",
        options: { A: "Hacking software.", B: "Creating a template (for Notion/Canva/TradingView) that requires the user to buy the software to use the template.", C: "A type of virus." },
        correctAnswer: "B",
        points: 100,
        reveal: "Create a 'Desired Outcome'. 'Download my Free Trading Template' -> 'Note: Requires TradingView Premium'. Users will sign up for the premium tool just to use your specific, high-value template."
      },
      {
        id: "sam_q19",
        question: "What is 'Retargeting' for affiliates?",
        options: { A: "Targeting the same person again.", B: "Using a tracking pixel to show ads only to people who have already visited your Bridge Page.", C: "Calling the customer." },
        correctAnswer: "B",
        points: 100,
        reveal: "It takes 7 touches to make a sale. If someone visits your page and leaves, they are a 'Warm' lead. Showing them a small ₹100/day ad on Instagram reminds them to finish the purchase."
      },
      {
        id: "sam_q20",
        question: "What is 'The Tutorial Trap'?",
        options: { A: "Watching too many tutorials.", B: "Creating a tutorial that makes the software look so easy to use that the user feels they MUST have it to succeed.", C: "Making hard tutorials." },
        correctAnswer: "B",
        points: 100,
        reveal: "Reduce Perceived Effort. If your video shows 'How to build a website in 60 seconds with 10Web AI', the viewer feels the 'Magic'. Ease of use is the biggest selling point for affiliate software."
      },
      {
        id: "sam_q21",
        question: "How do you find 'High-Velocity' products on Clickbank or Digistore24?",
        options: { A: "Sort by 'Gravity' or 'Popularity'.", B: "Sort by the cheapest price.", C: "Pick the one with the best logo." },
        correctAnswer: "A",
        points: 100,
        reveal: "Gravity score tells you how many affiliates are making money with that product right now. High gravity = A product that the market is currently hungry for. Ride the wave."
      },
      {
        id: "sam_q22",
        question: "What is 'The Invisible Script' in a faceless video?",
        options: { A: "Using no script.", B: "Starting with a 'Pain Point' (e.g., 'Stop wasting time on X'), showing the 'Solution' (The Tool), and giving a 'Risk-Free' CTA.", C: "Reading the manual." },
        correctAnswer: "B",
        points: 100,
        reveal: "Structure = Conversion. 1. Hook the pain. 2. Demonstrate the tool as the hero. 3. Call to Action: 'Link in bio for a 14-day free trial'. It's a formula that works for any niche."
      },
      {
        id: "sam_q23",
        question: "Why is 'Micro-SaaS' better than 'Giant SaaS' for affiliates?",
        options: { A: "They pay more.", B: "Less competition and often higher 'Viral' potential because the tool solves one specific, annoying problem perfectly.", C: "They have fewer users." },
        correctAnswer: "B",
        points: 100,
        reveal: "Promoting 'Shopify' is hard; everyone knows it. Promoting an 'AI Image Background Remover for Shopify Sellers' is easy. It’s niche, solving a specific pain for a specific audience."
      },
      {
        id: "sam_q24",
        question: "What is 'The Screenshot Proof' method?",
        options: { A: "Editing photos.", B: "Showing a screenshot of your OWN dashboard (revenue, traffic, or time saved) using the tool you are promoting.", C: "Taking a photo of the product." },
        correctAnswer: "B",
        points: 100,
        reveal: "Results are undeniable. If you show a dashboard that says '₹50,000 earned this week' and say 'I used this tool to do it', the conversion rate will be 5x higher than a generic ad."
      },
      {
        id: "sam_q25",
        question: "How do you manage 'Platform Risk'?",
        options: { A: "Ignoring it.", B: "Diversifying your traffic: If your IG page gets banned, you should have a YouTube channel and an Email list to keep the revenue flowing.", C: "Only using one app." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't build your house on rented land. Always be moving your social media 'Followers' onto your 'Owned' email list. Your list is the only thing the algorithm can't take away."
      },
      {
        id: "sam_q26",
        question: "What is 'The Listicle' funnel?",
        options: { A: "Writing a long list.", B: "A post: 'Top 5 AI tools for Students'. You provide 4 free tools and 1 high-commission affiliate tool as #1.", C: "A type of ad." },
        correctAnswer: "B",
        points: 100,
        reveal: "Camouflage. By surrounding your affiliate product with genuine free recommendations, you look like an impartial researcher. This 'Objectivity' makes the user more likely to click #1."
      },
      {
        id: "sam_q27",
        question: "What is 'Deep Linking'?",
        options: { A: "Linking to the homepage.", B: "Linking directly to a specific feature or a specific blog post on the product's site that matches your content.", C: "A type of dark web link." },
        correctAnswer: "B",
        points: 100,
        reveal: "Reduced Friction. If your video is about 'Removing Audio Noise', don't link to the software homepage. Link to the 'Noise Remover' page. Every extra click the user has to make reduces sales by 20%."
      },
      {
        id: "sam_q28",
        question: "How do you use 'Pinterest' for passive affiliate traffic?",
        options: { A: "Posting selfies.", B: "Creating aesthetic 'Infographics' or 'Cheatsheets' that link back to your Bridge Page or YouTube review.", C: "It's for girls only." },
        correctAnswer: "B",
        points: 100,
        reveal: "Pinterest is a Visual Search Engine. A single 'Top 10 Work From Home Tools' pin can continue getting thousands of clicks for 2-3 years after you post it. It is the definition of passive traffic."
      },
      {
        id: "sam_q29",
        question: "What is 'The FOMO Countdown' trick?",
        options: { A: "Counting to ten.", B: "Highlighting that a specific affiliate discount or bonus is 'Ending in 24 hours' to force the 'Procrastinators' to buy now.", C: "Lying about dates." },
        correctAnswer: "B",
        points: 100,
        reveal: "Deadlines create deals. Most people 'want' to buy but 'wait' for later. A clear deadline (e.g., 'Lifetime Deal ending Tuesday') is the single most powerful conversion trigger in marketing."
      },
      {
        id: "sam_q30",
        question: "What is 'The Niche Down' strategy for YouTube?",
        options: { A: "Talking about everything.", B: "Creating a channel dedicated to ONLY one software (e.g., 'The Canva Masterclass' channel) and affiliate-linking every feature tutorial.", C: "Deleting videos." },
        correctAnswer: "B",
        points: 100,
        reveal: "Ownership of a Vertical. If you become 'The Guy' or 'The Channel' for a specific tool, the software company itself might even start sending you traffic or exclusive deals. You become a sub-brand."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: THE EMPIRE BUILDER (PAYWALL)
  // ==========================================
  {
    id: "sam3",
    title: "Module 3: Scaling to ₹10 Lakh+ Monthly",
    level: 3, 
    questions: [
      {
        id: "sam_q31",
        question: "How do you scale an affiliate business from ₹50k to ₹5 Lakhs per month?",
        options: { A: "Working more hours.", B: "Traffic Multiplying: Taking your winning organic content and putting ₹1,000/day into 'Paid Boosts' to reach 10x more people.", C: "Sending more emails." },
        correctAnswer: "B",
        points: 100,
        reveal: "Once you have a 'Winning Funnel' (where ₹1 spent = ₹3 earned), you stop being a creator and start being an Investor. You buy traffic to feed your machine at scale."
      },
      {
        id: "sam_q32",
        question: "What is 'The Master Affiliate' status?",
        options: { A: "Being the best seller.", B: "Negotiating a 'Private Commission Bump' (e.g., from 30% to 50%) because you are sending a high volume of quality leads.", C: "Working for the company." },
        correctAnswer: "B",
        points: 100,
        reveal: "Volume is Leverage. Once you send 50+ sales a month, email the founder. 'I'm sending 50 sales, I want to hit 200. Can we bump my commission to 45%?'. 90% will say Yes. That’s pure profit increase."
      },
      {
        id: "sam_q33",
        question: "How do you 'Flip' an affiliate asset?",
        options: { A: "Selling the products.", B: "Selling your entire Faceless Page + Email list for 24x to 36x its monthly profit (e.g., a page making ₹1L/mo sells for ₹30 Lakhs).", C: "Deleting the page." },
        correctAnswer: "B",
        points: 100,
        reveal: "Affiliate assets are digital real estate. Websites and IG pages with predictable revenue are in high demand. Building to 'Exit' is how you make generational wealth in one day."
      },
      {
        id: "sam_q34",
        question: "What is 'Whitelabel' Affiliate Arbitrage?",
        options: { A: "Using white paper.", B: "Paying a developer to build a tool that solves the same problem as your affiliate tool, so YOU own the 100% profit instead of 30%.", C: "Buying a white car." },
        correctAnswer: "B",
        points: 100,
        reveal: "The Final Level. You use affiliate marketing to 'Test' the market. Once you see that people are desperate for an 'AI Bio Generator', you build your own and keep all the money. You move from Agent to Owner."
      },
      {
        id: "sam_q35",
        question: "How do you hire a 'Content Manager' for your stealth page?",
        options: { A: "Paying them 50% of profit.", B: "Hiring a specialized VA for $300/mo to execute your proven SOP (Standard Operating Procedure) for content creation.", C: "Doing it yourself." },
        correctAnswer: "B",
        points: 100,
        reveal: "Systems > Skill. If your page requires 'You' to think, it's a job. If you have an SOP that a VA can follow to create 5 reels a day, it's a Business. Your job is to manage the VA, not the content."
      },
      {
        id: "sam_q36",
        question: "What is 'Cross-Niche' Expansion?",
        options: { A: "Changing your niche.", B: "Taking your 'Productivity' audience and introducing them to 'Fintech' or 'Health' tools that fit their lifestyle, doubling your 'Revenue Per User'.", C: "Starting from zero." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Share of Wallet'. A person who buys an AI tool likely also needs a high-yield savings account or a standing desk. Expand horizontally within the same 'Avatar' profile."
      },
      {
        id: "sam_q37",
        question: "What is 'The Podcast Hijack' strategy?",
        options: { A: "Starting a podcast.", B: "Finding trending business podcasts, summarizing the 'Tools' the guests mention, and posting the summary with your affiliate links.", C: "Listening to podcasts." },
        correctAnswer: "B",
        points: 100,
        reveal: "Curated Authority. You don't need to be the expert. You just need to 'Report' what the experts are using. It’s the easiest way to generate high-trust 'Value' content for free."
      },
      {
        id: "sam_q38",
        question: "How do you protect your affiliate income from 'Link Rot'?",
        options: { A: "Deleting old posts.", B: "Using a 'Link Manager' tool that allows you to change the destination of 1,000 links instantly if a product goes out of business.", C: "Ignoring it." },
        correctAnswer: "B",
        points: 100,
        reveal: "Operational Security. If you have 500 YouTube videos and the tool you promote dies, you can't edit 500 descriptions. If you used a 'Cloaked Link', you just change the redirect in one place. Done."
      },
      {
        id: "sam_q39",
        question: "What is 'The High-Ticket Webinar' funnel?",
        options: { A: "Watching a webinar.", B: "Partnering with an expert who has a ₹50k course; you provide the traffic, they provide the 90-min 'Training', and you split the ₹25k commission.", C: "Talking for 5 hours." },
        correctAnswer: "B",
        points: 100,
        reveal: "Leveraging other people's time. A webinar is the highest-converting sales tool for expensive products. You act as the 'Producer' who brings the crowd; the expert does the 'Heavy Lifting' of selling."
      },
      {
        id: "sam_q40",
        question: "Why should you use 'Quora/Reddit' for stealth marketing?",
        options: { A: "To argue with people.", B: "Answering specific questions with a 'Case Study' that naturally includes your tool as the reason for your success.", C: "Asking questions." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Google Trap'. Quora and Reddit rank #1 on Google for many 'Problem' keywords. An answer you wrote in 2024 can still send you ₹5,000 in commissions every month in 2026."
      },
      {
        id: "sam_q41",
        question: "What is 'The Competitor Buyout'?",
        options: { A: "Buying a competitor's company.", B: "Finding a smaller stealth page that is growing but not monetized, and offering to buy it for a flat fee to merge their traffic into your funnels.", C: "Ignoring competitors." },
        correctAnswer: "B",
        points: 100,
        reveal: "Aggressive Growth. It is often faster to 'Buy' an audience of 10k people for ₹50,000 than it is to 'Build' it over 6 months of posting. You are buying time and guaranteed reach."
      },
      {
        id: "sam_q42",
        question: "How do you handle 'Tax Optimization' for affiliate income in India?",
        options: { A: "Don't pay taxes.", B: "Setting up a GST-registered business and deducting your ad-spend, VA salaries, and equipment as business expenses.", C: "Paying as an individual." },
        correctAnswer: "B",
        points: 100,
        reveal: "Professionalism. If you make ₹10 Lakhs but spend ₹4 Lakhs on ads, you should only pay tax on the ₹6 Lakhs profit. Treating your affiliate hustle as a real 'Company' is the only way to scale sustainably."
      },
      {
        id: "sam_q43",
        question: "What is 'The Multi-Tier' affiliate program?",
        options: { A: "A pyramid scheme.", B: "Programs that pay you a commission on the sales made by other affiliates you referred to the program.", C: "Selling 3 products." },
        correctAnswer: "B",
        points: 100,
        reveal: "Residual Wealth. You refer 10 other 'Hustlers' to an AI tool program. Every time THEY make a sale, YOU get 5%. You are now a 'Manager' of an invisible sales force."
      },
      {
        id: "sam_q44",
        question: "How do you maintain 'Creative Longevity'?",
        options: { A: "Never changing.", B: "Using 'Spy Tools' (like AdSpy or Foreplay) to see what winning affiliates are doing in other markets (USA/Brazil) and adapting it for India.", C: "Stopping after a win." },
        correctAnswer: "B",
        points: 100,
        reveal: "Innovation through Observation. You don't need to be a genius. You just need to see what is working globally and be the FIRST to bring that 'Hook' or 'Format' to your specific niche."
      },
      {
        id: "sam_q45",
        question: "What is the ultimate 'End-Game' for an Affiliate Mogul?",
        options: { A: "Posting forever.", B: "Owning a portfolio of 10+ automated niche assets that generate diverse, multi-currency cash flow while you sleep.", C: "Getting a job at Google." },
        correctAnswer: "B",
        points: 100,
        reveal: "Total Freedom. You have built a machine that doesn't need your face, your location, or your constant time. You own the 'Distribution', and in the 21st century, Distribution is Power."
      }
    ]
  }
];