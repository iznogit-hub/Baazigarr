import { PlaybookModule } from "../playbook-data";

export const ghostwriterModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE AUTHORITY ENGINE (FREE BAIT)
  // ==========================================
  {
    id: "m1",
    title: "Module 1: The Authority Engine (Foundation)",
    level: 1, // Free Module
    questions: [
      {
        id: "gw_q1",
        question: "Why do startup founders hire ghostwriters instead of just posting themselves?",
        options: { A: "They are lazy.", B: "Opportunity Cost: Their time is worth ₹10k/hr; spending 2 hours on a tweet is a loss.", C: "They don't know how to type." },
        correctAnswer: "B",
        points: 100,
        reveal: "Founders understand leverage. If they pay you ₹30k/month to save them 20 hours of content creation, they can use those 20 hours to close a ₹10 Lakh deal. You aren't a writer; you are a time-saver."
      },
      {
        id: "gw_q2",
        question: "What is the primary goal of a Founder's personal brand?",
        options: { A: "To become a famous influencer.", B: "To build 'Trust at Scale' with investors, potential hires, and customers.", C: "To get 1 million likes." },
        correctAnswer: "B",
        points: 100,
        reveal: "A founder doesn't need to be viral; they need to be respected. Every post is a signal to an investor that they are a thought leader, or to a candidate that the company culture is elite."
      },
      {
        id: "gw_q3",
        question: "What is 'The Broetry' format on LinkedIn?",
        options: { A: "Writing poems about business.", B: "Using short, punchy sentences with double spacing to maximize mobile readability.", C: "Using lots of corporate jargon." },
        correctAnswer: "B",
        points: 100,
        reveal: "LinkedIn users are on mobile. Large paragraphs look like homework. Short sentences (one per line) create a fast pace that 'hooks' the reader's eyes to keep scrolling down the feed."
      },
      {
        id: "gw_q4",
        question: "How do you capture a founder's 'Voice' without talking to them every day?",
        options: { A: "Guess what they sound like.", B: "Record a 30-minute interview once a month and use their exact phrases, slang, and opinions.", C: "Use AI to write everything." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is the 'Interview Method.' Ask them: 'What's one thing everyone in your industry gets wrong?' Their passionate, unfiltered response provides enough 'Voice Data' for 10 posts."
      },
      {
        id: "gw_q5",
        question: "Which hook is more effective for a B2B audience?",
        options: { A: "I had a great day at the office today!", B: "We just hit $1M ARR. Here are the 3 mistakes that almost killed us at $100k.", C: "Check out our new product update." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Failure-to-Success' arc is the strongest hook in B2B. People want to avoid pain. Sharing mistakes proves the founder has 'Scars' and expertise, making the success more credible."
      },
      {
        id: "gw_q6",
        question: "What is 'The Curated Feed' strategy?",
        options: { A: "Posting only about the company.", B: "A 70/20/10 mix: 70% Value/Lessons, 20% Personal Story, 10% Soft-Sell (Company/Hiring).", C: "Posting 10 times a day." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you only talk about the company, it's an ad. If you only talk about personal life, it's Facebook. The 70/20/10 mix builds a multi-dimensional human that people actually want to follow."
      },
      {
        id: "gw_q7",
        question: "Why should you avoid using external links (like YouTube or Blogs) in the main post?",
        options: { A: "Links are ugly.", B: "Platform Suppression: LinkedIn and Twitter want to keep users on their site; they kill the reach of posts that lead users away.", C: "Links don't work on mobile." },
        correctAnswer: "B",
        points: 100,
        reveal: "Never put a link in the body of the post. Post the content natively, then say 'Link in the first comment 👇'. This keeps the algorithm happy and your reach high."
      },
      {
        id: "gw_q8",
        question: "What is 'The Vulnerability Gap'?",
        options: { A: "Admitting you don't know how to code.", B: "Sharing a professional struggle or doubt to appear human and relatable.", C: "Crying on camera." },
        correctAnswer: "B",
        points: 100,
        reveal: "Perfect people are boring and untrustworthy. When a founder shares a 'Low Point', it creates a psychological bridge with the audience. It makes the 'Wins' feel earned, not given."
      },
      {
        id: "gw_q9",
        question: "What is a 'Twitter (X) Thread' actually meant for?",
        options: { A: "Writing a book.", B: "Breaking down a complex topic into bite-sized, high-retention slides.", C: "Just sharing more links." },
        correctAnswer: "B",
        points: 100,
        reveal: "A thread is a 'Visual Essay.' Each tweet should end with a 'Click-Next' trigger—leaving a thought unfinished so the reader is forced to scroll to the next tweet to satisfy their curiosity."
      },
      {
        id: "gw_q10",
        question: "Why is 'Specific Knowledge' better than 'General Advice'?",
        options: { A: "It's harder to write.", B: "Everyone gives general advice ('Work hard'); only a founder can give specific data on 'How we lowered churn by 12% in Pune'.", C: "Algorithm likes numbers." },
        correctAnswer: "B",
        points: 100,
        reveal: "B2B readers are smart. They can smell generic 'Guru' advice from a mile away. Specificity is the only way to build true authority. Use real numbers and real city names."
      },
      {
        id: "gw_q11",
        question: "How do you handle the first hour after a post goes live?",
        options: { A: "Log off and relax.", B: "Active Engagement: The founder (or you) must reply to every comment to signal 'High Velocity' to the algorithm.", C: "Refreshing the page." },
        correctAnswer: "B",
        points: 100,
        reveal: "The first 60 minutes determine if a post goes viral. Replying to comments doubles the engagement count and keeps the post at the top of other people's feeds."
      },
      {
        id: "gw_q12",
        question: "What is 'The Contrast Hook'?",
        options: { A: "Using dark mode.", B: "Starting with a shocking contradiction. Example: 'I fired my best employee today. Here’s why it was the best move for the company.'", C: "Asking a question." },
        correctAnswer: "B",
        points: 100,
        reveal: "Our brains are wired to notice when things don't match. 'Fired' + 'Best Employee' = Cognitive Dissonance. The reader must click 'See More' to resolve the confusion."
      },
      {
        id: "gw_q13",
        question: "How do you 'Repurpose' a LinkedIn post for Twitter?",
        options: { A: "Copy-paste exactly.", B: "Shorten the sentences, remove the professional fluff, and add 2-3 relevant tags or a punchy closing line.", C: "Take a screenshot." },
        correctAnswer: "B",
        points: 100,
        reveal: "LinkedIn is the 'Office'; Twitter is the 'Bar'. You need to adjust the vibe. Make it sharper, more aggressive, and less 'Corporate' for X/Twitter."
      },
      {
        id: "gw_q14",
        question: "What is 'The Insight-to-Engagement' ratio?",
        options: { A: "How many likes you get.", B: "For every 1 insight you provide, you should ask 1 question to the community.", C: "The length of the post." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't just talk *at* people; talk *with* them. Ending a value-bomb with 'What's the one hiring mistake you'll never make again?' turns a lecture into a high-engagement discussion."
      },
      {
        id: "gw_q15",
        question: "What is the 'Self-Correction' technique in writing?",
        options: { A: "Checking for typos.", B: "Adding a 'Wait, actually...' or 'Let me be honest here...' to simulate real-time thinking.", C: "Using Grammarly." },
        correctAnswer: "B",
        points: 100,
        reveal: "Linear writing feels robotic. Adding conversational pivots like 'I used to think X, but then I realized Y' makes the founder's brand feel like an evolving, living human brain."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: THE GROWTH ARCHITECT (PAYWALL)
  // ==========================================
  {
    id: "m2",
    title: "Module 2: The Viral Mechanics & Ghostwriting Workflow",
    level: 2, 
    questions: [
      {
        id: "gw_q16",
        question: "What is 'Engagement Pods' (and why should you avoid them)?",
        options: { A: "Groups that auto-like posts.", B: "Artificial groups that boost reach but result in zero real B2B trust or sales.", C: "A type of coffee." },
        correctAnswer: "B",
        points: 100,
        reveal: "Engagement Pods give you fake numbers. A founder needs 10 comments from CEOs, not 100 comments from 'Great post!' bots. Real B2B authority is built through high-quality, authentic interactions."
      },
      {
        id: "gw_q17",
        question: "How do you create 'The Infinite Content Loop' for a founder?",
        options: { A: "Researching news daily.", B: "Converting one long-form YouTube video or Podcast from the founder into 5 LinkedIn posts and 3 Twitter threads.", C: "Asking AI for ideas." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is 'Content Splintering.' Founders already talk a lot. Your job isn't to invent ideas, but to extract the gold from their existing conversations and polish it for social feeds."
      },
      {
        id: "gw_q18",
        question: "What is the 'Rule of One' in ghostwriting?",
        options: { A: "One post per day.", B: "One Idea, One Emotion, One Call-to-Action per post.", C: "Only one hashtag." },
        correctAnswer: "B",
        points: 100,
        reveal: "Confused readers don't engage. If you try to teach 5 things in one post, they remember zero. Pick one single point and hit it hard until it sticks."
      },
      {
        id: "gw_q19",
        question: "What is 'Negative Social Proof'?",
        options: { A: "Having no followers.", B: "Highlighting a commonly accepted 'Best Practice' and explaining why it’s actually a trap.", C: "Leaving bad reviews." },
        correctAnswer: "B",
        points: 100,
        reveal: "Example: 'Why hiring A-players is actually killing your early-stage startup.' It goes against the grain, which forces people to read your justification."
      },
      {
        id: "gw_q20",
        question: "How do you format a 'Listicle' post so it doesn't look like spam?",
        options: { A: "Use bullet points.", B: "Provide the 'Why' for every item on the list, not just the 'What'.", C: "Make the list very long." },
        correctAnswer: "B",
        points: 100,
        reveal: "Generic lists are everywhere. '3 Tips for Productivity' is boring. '3 Tips for Productivity (And the psychological reason why #2 is the most important)' is authority."
      },
      {
        id: "gw_q21",
        question: "What is 'The Pattern Interrupt' image strategy?",
        options: { A: "Using a stock photo.", B: "Using a raw, unedited selfie or a messy whiteboard drawing instead of a polished corporate graphic.", C: "Using no images." },
        correctAnswer: "B",
        points: 100,
        reveal: "LinkedIn is full of clean corporate banners. A blurry photo of a founder's messy desk or a hand-drawn diagram stands out because it looks 'Real.' It stops the scroll instantly."
      },
      {
        id: "gw_q22",
        question: "How do you 'Ghost-Comment' effectively?",
        options: { A: "Comment 'Nice!' on 100 posts.", B: "Leaving 5 thoughtful, insight-rich comments on bigger industry leaders' posts as the founder to 'steal' their visibility.", C: "Ignoring other people." },
        correctAnswer: "B",
        points: 100,
        reveal: "Commenting is 'Inbound Marketing.' If you leave a brilliant comment on a viral post, 500 people will see the founder's name and click their profile. It’s free advertising."
      },
      {
        id: "gw_q23",
        question: "What is 'The Hemingway App' score you should aim for?",
        options: { A: "Grade 12 (Sophisticated).", B: "Grade 5-7 (Simple and direct).", C: "Grade 1 (Too simple)." },
        correctAnswer: "B",
        points: 100,
        reveal: "Smart people use simple words. If your writing is too complex, people feel stupid and swipe. Write like you are explaining a concept to a smart 12-year-old."
      },
      {
        id: "gw_q24",
        question: "How do you 'Anchor' a founder to a specific city or region?",
        options: { A: "Mentioning the city in every post.", B: "Sharing localized stories (e.g., 'A conversation at a Bengaluru Chai point') to build 'Local Celebrity' status.", C: "Using city hashtags." },
        correctAnswer: "B",
        points: 100,
        reveal: "Founders often need to be 'The Guy' in their specific hub (e.g., Gurgaon, Mumbai, Hyderabad). Localized storytelling builds a physical sense of presence."
      },
      {
        id: "gw_q25",
        question: "What is 'The Cliffhanger' ending?",
        options: { A: "Ending the post with 'To be continued...'", B: "Ending with a statement that makes the reader pause and reflect, making them more likely to 'Save' the post.", C: "Not finishing the sentence." },
        correctAnswer: "B",
        points: 100,
        reveal: "Saves are the highest ranking signal on LinkedIn. If your ending is a 'Mind-Shift', users will save the post to read it again later, skyrocketing your reach."
      },
      {
        id: "gw_q26",
        question: "How do you use 'FOMO' in B2B ghostwriting?",
        options: { A: "Telling them to buy now.", B: "Highlighting a 'Quiet Shift' in the industry that only the founder has noticed, making the reader feel 'behind' if they don't follow.", C: "Using timer emojis." },
        correctAnswer: "B",
        points: 100,
        reveal: "Founders have 'Inside Information'. When you frame their posts as 'What I'm seeing on the ground that the news isn't reporting,' it makes the founder an essential follow."
      },
      {
        id: "gw_q27",
        question: "What is the 'Visual Pacing' rule for threads?",
        options: { A: "Every tweet must be the same length.", B: "Vary the length: One long tweet followed by a 1-sentence 'Punchline' tweet to keep the eyes moving.", C: "Using 10 emojis per tweet." },
        correctAnswer: "B",
        points: 100,
        reveal: "Rhythm is everything in writing. Long-Short-Long-Short. It creates a 'Galloping' effect that makes reading feel effortless."
      },
      {
        id: "gw_q28",
        question: "Why should you ask for 'The Founder's Unpopular Opinions'?",
        options: { A: "To start a fight.", B: "Polarization builds cult-like loyalty. People who agree will love them; people who disagree will comment (boosting reach).", C: "To get banned." },
        correctAnswer: "B",
        points: 100,
        reveal: "Safe content is invisible content. A founder who takes a stand on 'Why remote work is a lie' or 'Why MBA is useless' becomes a magnet for their target tribe."
      },
      {
        id: "gw_q29",
        question: "How do you track success for a ghostwriting client?",
        options: { A: "By counting Likes.", B: "By tracking 'Inbound DMs' (Investors reaching out, candidates applying, or sales leads inquiring).", C: "By the number of posts." },
        correctAnswer: "B",
        points: 100,
        reveal: "Founders don't pay for likes; they pay for business outcomes. If the founder says 'I got 3 sales calls from my LinkedIn this week,' you are worth 10x what they are paying you."
      },
      {
        id: "gw_q30",
        question: "What is 'The Content Calendar' Trap?",
        options: { A: "Not having one.", B: "Strictly sticking to a calendar and missing out on 'Real-Time' industry trends or news-jacking opportunities.", C: "Posting on weekends." },
        correctAnswer: "B",
        points: 100,
        reveal: "A calendar is a safety net, not a cage. If a major news story drops in the founder's niche, you must scrap the calendar and write a 'Hot Take' immediately to catch the wave."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: THE HIGH-TICKET CLOSE (PAYWALL)
  // ==========================================
  {
    id: "m3",
    title: "Module 3: Landing Clients & Charging Premium",
    level: 3, 
    questions: [
      {
        id: "gw_q31",
        question: "Where is the best place to find your first Ghostwriting client?",
        options: { A: "Upwork or Fiverr.", B: "LinkedIn Search for 'Series A' or 'Seed' funded founders who have 500-2,000 followers but haven't posted in 3 weeks.", C: "Cold calling." },
        correctAnswer: "B",
        points: 100,
        reveal: "Series A founders have money and pressure to grow, but no time. They are 'warm' because they already have a profile but they are failing at consistency. That is your gap."
      },
      {
        id: "gw_q32",
        question: "What is 'The Free Sample' Close?",
        options: { A: "Working for free for a month.", B: "Sending the founder 3 pre-written posts based on their last podcast appearance and saying 'I wrote these for you, feel free to use them'.", C: "Giving a discount." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't ask to work. Prove you can do it. When they see their own ideas polished into viral-ready posts, the 'Aha!' moment is instant. They will ask 'How much do you charge?'"
      },
      {
        id: "gw_q33",
        question: "How should you price your services in India?",
        options: { A: "₹500 per post.", B: "Monthly packages starting at ₹25k (Standard) to ₹75k+ (Premium with engagement management).", C: "Hourly rate." },
        correctAnswer: "B",
        points: 100,
        reveal: "Never sell 'Posts'. Sell 'Executive Presence'. A flat monthly fee allows you to work faster as you learn their voice, increasing your hourly profit while providing them predictable results."
      },
      {
        id: "gw_q34",
        question: "What is 'The Strategy Call' hook?",
        options: { A: "Asking to sell them something.", B: "Offering a '15-minute Brand Audit' where you show them exactly why their current posts are getting low reach.", C: "Asking for a job." },
        correctAnswer: "B",
        points: 100,
        reveal: "People love audits. It positions you as the doctor and them as the patient. Once you diagnose the 'illness' in their content, they naturally want you to 'prescribe' the cure (your services)."
      },
      {
        id: "gw_q35",
        question: "What is 'Performance-Based Upsell'?",
        options: { A: "Asking for a tip.", B: "Charging a base fee + a bonus for every post that crosses a certain engagement threshold (e.g., 500 likes).", C: "Charging for more words." },
        correctAnswer: "B",
        points: 100,
        reveal: "This aligns your incentives with theirs. It proves you are confident in your skills. It also makes the high base fee easier for them to swallow because they only pay more when you 'Win'."
      },
      {
        id: "gw_q36",
        question: "How do you handle a founder who wants to 'Approve' every word?",
        options: { A: "Let them do it.", B: "Set a boundary: 'I will write, you approve in bulk once a week on Mondays so we don't disrupt your workflow'.", C: "Argue with them." },
        correctAnswer: "B",
        points: 100,
        reveal: "Daily approvals kill the project. By batching approvals to 15 minutes a week, you maintain your efficiency and preserve the founder's 'Deep Work' time—the very thing they hired you for."
      },
      {
        id: "gw_q37",
        question: "What is 'The Niche Ghostwriter' advantage?",
        options: { A: "Writing for everyone.", B: "Becoming 'The Ghostwriter for EdTech Founders' or 'The Writer for Fintech CEOs'.", C: "Having a cool website." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you know the industry jargon, you don't need to be 'on-boarded'. You can charge 3x more because you already know the market, the competitors, and the audience better than a generalist."
      },
      {
        id: "gw_q38",
        question: "How do you scale to 5+ clients without burning out?",
        options: { A: "Work more hours.", B: "Use a tool like Notion to build 'Voice Libraries' for each client and schedule posts using Buffer or Taplio.", C: "Hire a friend." },
        correctAnswer: "B",
        points: 100,
        reveal: "Systems > Effort. Scheduling tools allow you to do a week's work in 4 hours, leaving you free to hunt for more clients or manage engagement for a premium."
      },
      {
        id: "gw_q39",
        question: "What is 'The Transition' post?",
        options: { A: "A post about moving offices.", B: "A post that takes a personal life lesson and 'Transitions' it into a business insight (e.g., 'What training for a Marathon taught me about SaaS Churn').", C: "Changing fonts." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is the 'Holy Grail' of B2B writing. It makes the founder look like a high-performer in all areas of life, not just at a desk. It builds the 'Aspirational' quality of the brand."
      },
      {
        id: "gw_q40",
        question: "How do you write 'The Controversy' safely?",
        options: { A: "Insulting people.", B: "The 'Strong Opinions, Weakly Held' method: Take a strong stance but acknowledge the other side, making the founder look balanced but bold.", C: "Being neutral." },
        correctAnswer: "B",
        points: 100,
        reveal: "Neutrality is death. But pure aggression is risky. The 'Steel-man' technique (acknowledging the strongest counter-argument before dismantling it) makes the founder look intellectually superior."
      },
      {
        id: "gw_q41",
        question: "What is 'The Lead Magnet' for a ghostwriter's own brand?",
        options: { A: "A PDF of writing tips.", B: "A public 'Case Study' showing how you took a founder from 0 to 5,000 followers and $X in revenue in 90 days.", C: "Posting your resume." },
        correctAnswer: "B",
        points: 100,
        reveal: "Proof beats Promise. If you can show a graph of growth and a testimonial from a real CEO, you will never have to 'chase' a client again. They will come to you."
      },
      {
        id: "gw_q42",
        question: "What is the 'Social Proof' stacking technique?",
        options: { A: "Tagging famous people.", B: "When a post goes viral, screenshot the 'Who viewed your profile' list (full of CEOs) and send it to the client to show them the 'Hidden ROI'.", C: "Buying likes." },
        correctAnswer: "B",
        points: 100,
        reveal: "Likes are public; profile views are private. Showing the client that the VP of Google viewed their profile because of your post is the ultimate way to justify a price increase."
      },
      {
        id: "gw_q43",
        question: "How do you handle 'Writer's Block' for a client?",
        options: { A: "Wait for inspiration.", B: "Go to the 'Most Popular' tab of their competitors, find a 2-year-old viral post, and rewrite the same core concept in the founder's unique voice.", C: "Skip the day." },
        correctAnswer: "B",
        points: 100,
        reveal: "Concepts are not copyrighted. If 'How to hire' worked for one CEO, it will work for yours if the perspective is different. Don't reinvent the wheel; just re-align it."
      },
      {
        id: "gw_q44",
        question: "What is 'The Retention-Edit' for text?",
        options: { A: "Using bold text.", B: "Ruthlessly removing every 'very', 'really', and 'I think' to make the founder's writing sound more decisive and confident.", C: "Adding more adjectives." },
        correctAnswer: "B",
        points: 100,
        reveal: "Weak words create a weak brand. 'I think we might be able to help' vs 'We solve X'. Decisiveness is what people follow. Cut the fluff to increase authority."
      },
      {
        id: "gw_q45",
        question: "What is the golden rule of Ghostwriting?",
        options: { A: "Make the founder look smart.", B: "Become invisible. If people suspect a ghostwriter, the trust is gone. You are successful only when the founder gets all the credit.", C: "Get your name in the bio." },
        correctAnswer: "B",
        points: 100,
        reveal: "Ghostwriting is the 'Silent Power'. You are the architect, they are the face. Protect the 'Authenticity' of the founder at all costs. Their reputation is your paycheck."
      }
    ]
  }
];