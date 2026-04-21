import { PlaybookModule } from "../playbook-data";

export const coldDMModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE VALUE-FIRST FRAME (FREE BAIT)
  // ==========================================
  {
    id: "m1",
    title: "Module 1: The Value-First Frame",
    level: 1, 
    questions: [
      {
        id: "cdm_q1",
        question: "Why do 99% of Cold DMs get ignored or blocked immediately?",
        options: { A: "The person is too busy.", B: "The DM starts with 'Hi/Hello' or 'Can we collab?' without providing value.", C: "The profile picture is bad." },
        correctAnswer: "B",
        points: 100,
        reveal: "Never start with 'Hi'. High-value clients see 'Hi' as a notification tax. If your first message doesn't solve a problem or offer a specific compliment, it is marked as spam mentally before they even finish reading."
      },
      {
        id: "cdm_q2",
        question: "What is the 'Compliment-Audit' technique?",
        options: { A: "Telling them they look good.", B: "Giving a genuine compliment on a specific recent project, followed by a 1-sentence audit of something they could improve.", C: "Liking all their photos." },
        correctAnswer: "B",
        points: 100,
        reveal: "Specificity = Trust. 'Great video' is fake. 'I loved the way you explained X in your last Reel, but I noticed the captions were cut off on mobile' is professional. You've proven you watched the content and have the eye of an expert."
      },
      {
        id: "cdm_q3",
        question: "What is the 'Bait & Hook' line for a Cold DM?",
        options: { A: "I want to work for you.", B: "I made something for you—no strings attached. Want me to send the link?", C: "Hire me please." },
        correctAnswer: "B",
        points: 100,
        reveal: "Ask for permission to give value. By saying 'I made something for you' (e.g., a redesigned thumbnail or a translated script), you create curiosity. By saying 'no strings attached,' you lower their guard."
      },
      {
        id: "cdm_q4",
        question: "How long should your initial Cold DM be?",
        options: { A: "A 5-paragraph cover letter.", B: "Under 50 words (2-3 short sentences).", C: "Just an emoji." },
        correctAnswer: "B",
        points: 100,
        reveal: "The mobile screen test. If the user has to scroll to read your DM, it feels like work. Keep it punchy: 1. Personalized Context, 2. The Value/Offer, 3. Low-friction Question."
      },
      {
        id: "cdm_q5",
        question: "What is a 'Low-Friction' Call to Action (CTA)?",
        options: { A: "Can we hop on a 30-min Zoom call tomorrow?", B: "Mind if I send over the 3 ideas I had for your brand?", C: "How much do you pay?" },
        correctAnswer: "B",
        points: 100,
        reveal: "Never ask for a meeting in the first DM. That is a high-friction request. Asking 'Mind if I send X?' is low-friction because all they have to do is say 'Yes' or 'Sure'."
      },
      {
        id: "cdm_q6",
        question: "What is the 'Ghost-Benefit' of a Cold DM?",
        options: { A: "Getting a job.", B: "Even if they don't hire you, they now know you as the 'Expert' in that specific niche for future needs.", C: "Getting a follow back." },
        correctAnswer: "B",
        points: 100,
        reveal: "Cold DMing is 'Seeding.' You are building a mental map in the client's head. When they eventually realize they need a designer, your name will be the first one they remember because of your value-first approach."
      },
      {
        id: "cdm_q7",
        question: "How do you find the 'Decision Maker' in a large company via DMs?",
        options: { A: "DM the company's main account.", B: "Search for 'Head of Growth' or 'Founder' on LinkedIn and find their personal Twitter/Instagram handles.", C: "DM the receptionist." },
        correctAnswer: "B",
        points: 100,
        reveal: "Main accounts are managed by interns. Personal accounts are managed by the bosses. If you want a check signed, you must talk to the person who feels the 'Pain' of the business problems you solve."
      },
      {
        id: "cdm_q8",
        question: "What is the 'Timing Hack' for sending DMs to US clients from India?",
        options: { A: "Send them at 10 AM IST.", B: "Send them at 7 PM - 9 PM IST (which is morning in the US).", C: "Send them at midnight." },
        correctAnswer: "B",
        points: 100,
        reveal: "You want to be at the top of their inbox when they wake up. If you send a DM while they are sleeping, 50 other people will message them after you, burying your DM at the bottom."
      },
      {
        id: "cdm_q9",
        question: "Why should you NEVER use automated DM bots?",
        options: { A: "They are too expensive.", B: "Instagram/Twitter shadowbans automated DMs and humans can smell 'Templates' instantly.", C: "They don't work on Sundays." },
        correctAnswer: "B",
        points: 100,
        reveal: "Personalization is the only thing that works. If your DM looks like it was sent to 100 other people, it is garbage. One high-quality personalized DM is worth 1,000 automated ones."
      },
      {
        id: "cdm_q10",
        question: "What is 'The Loom Strategy'?",
        options: { A: "Sending a text resume.", B: "Sending a 1-minute video of your screen showing the client's website and explaining exactly how you can improve it.", C: "A type of crypto." },
        correctAnswer: "B",
        points: 100,
        reveal: "Video DMs have a 5x higher response rate. Seeing your face and hearing your voice builds instant trust. It proves you've actually spent time looking at their business."
      },
      {
        id: "cdm_q11",
        question: "How do you 'Warm Up' a prospect before DMing them?",
        options: { A: "You can't.", B: "Like and leave 2-3 insightful comments on their posts over 3 days so they recognize your name when the DM arrives.", C: "DM them twice." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is 'Inbound Awareness.' If the client thinks 'Oh, I recognize this guy from my comments,' they are 80% more likely to open your message. It turns a Cold DM into a Warm DM."
      },
      {
        id: "cdm_q12",
        question: "What is the 'Referral Pivot'?",
        options: { A: "Asking for a job.", B: "If they say they don't need your help, ask: 'No worries! Know any other founders who are struggling with [Problem] right now?'", C: "Ignoring them." },
        correctAnswer: "B",
        points: 100,
        reveal: "A 'No' is just a redirection. One founder's 'No' can lead to another founder's 'Yes' through a warm introduction. Always ask for a referral if the interaction was positive."
      },
      {
        id: "cdm_q13",
        question: "How do you handle the 'Price' question if they ask it in the first DM?",
        options: { A: "Give your lowest price.", B: "State your range but emphasize: 'It depends on your goals, mind if I send a quick video explaining the 2 tiers?'", C: "Don't tell them." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't commoditize yourself. If you give a flat price, they compare you to cheap freelancers. By linking price to 'Goals', you position yourself as a Consultant who provides ROI."
      },
      {
        id: "cdm_q14",
        question: "What is the 'Relevant Result' proof?",
        options: { A: "Showing your degree.", B: "Sharing a screenshot of a result you got for a client in THEIR EXACT industry.", C: "Talking about your skills." },
        correctAnswer: "B",
        points: 100,
        reveal: "A real estate founder doesn't care if you grew a gaming account. They care that you grew another real estate account. Keep your proof hyper-relevant to the person you are DMing."
      },
      {
        id: "cdm_q15",
        question: "What is the 'Golden Rule' of Cold DMing?",
        options: { A: "Don't be annoying.", B: "Volume + Personalization. You must send 20+ DMs a day, but each one must feel unique.", C: "Only DM rich people." },
        correctAnswer: "B",
        points: 100,
        reveal: "It's a numbers game, but only if the numbers are high quality. If you send 5 DMs a day, you'll fail. If you send 50 personalized DMs a day, you will be rich in 90 days."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: SCRAPING & PSYCHOLOGY (PAYWALL)
  // ==========================================
  {
    id: "m2",
    title: "Module 2: Lead Scraping & Psychological Triggers",
    level: 2, 
    questions: [
      {
        id: "cdm_q16",
        question: "What is 'Lead Scraping'?",
        options: { A: "Cleaning your phone.", B: "Using tools (like Apollo or Twitter Search) to build a list of 500 potential clients who fit your criteria.", C: "Stealing followers." },
        correctAnswer: "B",
        points: 100,
        reveal: "Professional lead generation is systematic. You don't browse randomly. You use search filters (e.g., 'Founder' + 'USA' + 'E-commerce') to build a database of targets before you start messaging."
      },
      {
        id: "cdm_q17",
        question: "What is the 'Twitter Search' hack for finding clients?",
        options: { A: "Searching for 'Hiring [Skill]'.", B: "Searching for founders complaining about a problem (e.g., 'Why is editing so hard?') and DMing them with the solution.", C: "Following famous people." },
        correctAnswer: "B",
        points: 100,
        reveal: "Intent-based leads are the best. If someone tweets about a problem, they have 'Active Pain.' DMing them with a solution at that exact moment results in an almost guaranteed response."
      },
      {
        id: "cdm_q18",
        question: "How do you use 'Social Proof' in a DM without sounding arrogant?",
        options: { A: "List all your clients.", B: "Drop a casual 'I just finished a similar project for [Company] where we saw a 20% lift in X.'", C: "Send your resume." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Side-Note' technique. Mention a win as if it’s normal for you. It signals that you are an expert who is already busy doing great work for others."
      },
      {
        id: "cdm_q19",
        question: "What is 'The Takeaway' technique in a follow-up?",
        options: { A: "Being rude.", B: "If they don't respond after 3 DMs, send: 'I assume this isn't a priority for you right now, I'll stop reaching out. Best of luck!'", C: "Calling them." },
        correctAnswer: "B",
        points: 100,
        reveal: "Reverse Psychology. When you 'take away' the offer, the client often feels a loss of opportunity and instinctively reaches back out to keep the conversation alive."
      },
      {
        id: "cdm_q20",
        question: "What is the 'Multiple Touchpoint' strategy?",
        options: { A: "DMing them on IG, Twitter, and LinkedIn simultaneously.", B: "Engaging on their post, then 2 hours later sending the DM on the same platform.", C: "Spamming their email." },
        correctAnswer: "B",
        points: 100,
        reveal: "You want to create a 'surround sound' effect. If they see your name in their notifications (Comment) and then in their inbox (DM), you occupy more mental space."
      },
      {
        id: "cdm_q21",
        question: "How do you identify a 'High-Value' prospect just by looking at their profile?",
        options: { A: "They have a blue checkmark.", B: "They have a high follower count but a 'Broken' content strategy (e.g., great ideas, terrible editing/thumbnails).", C: "They post pictures of cars." },
        correctAnswer: "B",
        points: 100,
        reveal: "Look for 'Untapped Potential.' A founder with 50k followers who only posts text is a goldmine for a video editor. You aren't just a freelancer; you are the person who will unlock their next level."
      },
      {
        id: "cdm_q22",
        question: "What is 'The Specificity Filter' in a scraper?",
        options: { A: "Using as many words as possible.", B: "Filtering for companies that just raised funding (Series A/B) because they have a fresh budget and a need to grow fast.", C: "Searching for 'Jobs'." },
        correctAnswer: "B",
        points: 100,
        reveal: "Money flows where funding goes. A company that just raised $5M is hiring fast and spending on marketing. They are 10x more likely to hire a specialized freelancer than a stable, old company."
      },
      {
        id: "cdm_q23",
        question: "Why should you use a 'Bridge' in your DM script?",
        options: { A: "To talk about the weather.", B: "To connect your specific compliment to the service you offer (e.g., 'I loved your podcast, which is why I made this 60-second highlight clip for you').", C: "To ask for money." },
        correctAnswer: "B",
        points: 100,
        reveal: "The Bridge makes your DM logical. Without it, your compliment feels like flattery and your offer feels like spam. The Bridge proves the 'Why' behind your message."
      },
      {
        id: "cdm_q24",
        question: "What is 'The Authority Bio' hack?",
        options: { A: "Putting 'CEO' in your bio.", B: "Ensuring your own profile has 3-5 high-quality examples of your work pinned to the top before you start DMing.", C: "Having no bio." },
        correctAnswer: "B",
        points: 100,
        reveal: "Your profile is your landing page. The first thing a prospect does is click your name. If they see a messy profile, they won't reply. If they see proof of expertise, you've already won the 'Vetting' stage."
      },
      {
        id: "cdm_q25",
        question: "What is the 'No-Ask' first touch?",
        options: { A: "Never asking for anything.", B: "Sending a DM that provides value (e.g., 'Hey, I found this bug on your checkout page') with ZERO ask for a job/money.", C: "Asking for a follow." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is the ultimate 'Power Move.' By providing a pure win for the client with no strings attached, you trigger the 'Law of Reciprocity.' They will feel a psychological urge to help you back."
      },
      {
        id: "cdm_q26",
        question: "How do you manage 'Rejection' in Cold DMs?",
        options: { A: "Argue with them.", B: "Understand it’s a volume game. A 10% response rate is elite. 90% silence is normal.", C: "Stop messaging." },
        correctAnswer: "B",
        points: 100,
        reveal: "Emotional detachment is key. Treat every 'No' or non-response as data, not an insult. Re-examine your script, tweak the hook, and keep moving."
      },
      {
        id: "cdm_q27",
        question: "What is 'The Competitor Swap' pitch?",
        options: { A: "Comparing them to others.", B: "Saying 'I noticed [Competitor] is using [Strategy] to win, here is how we can do it better for you'.", C: "Stealing their clients." },
        correctAnswer: "B",
        points: 100,
        reveal: "Founders are competitive. Using their rival's success as a 'Fear Trigger' is a massive motivator for them to hire you to close the gap."
      },
      {
        id: "cdm_q28",
        question: "How do you handle 'Gatekeepers' in DMs?",
        options: { A: "Bribe them.", B: "Treat the admin/intern with extreme respect; ask them 'Who is the best person to talk to about [Specific Value]?'", C: "Ignore them." },
        correctAnswer: "B",
        points: 100,
        reveal: "Admins can be your best friends. If they like you, they will forward your message to the founder. If you're rude or demanding, your DM is deleted instantly."
      },
      {
        id: "cdm_q29",
        question: "What is 'The Double-Follow-Up' rule?",
        options: { A: "Messaging them twice a day.", B: "Following up at Day 3 and Day 7. 80% of deals are closed in the follow-up, not the first DM.", C: "Only messaging once." },
        correctAnswer: "B",
        points: 100,
        reveal: "People are busy, not uninterested. A polite follow-up like 'Hey [Name], just making sure this didn't get buried!' is often what triggers the actual response."
      },
      {
        id: "cdm_q30",
        question: "What is the 'Visual Proof' thumbnail trick?",
        options: { A: "Using a bright thumbnail.", B: "Attaching an image to the DM that shows a 'Before vs After' of their brand/content.", C: "Using a stock photo." },
        correctAnswer: "B",
        points: 100,
        reveal: "The eye is faster than the brain. A 'Before vs After' image provides an instant 'Dopamine Hit' of what their future could look like if they hire you."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: CLOSING & $ EARNING (PAYWALL)
  // ==========================================
  {
    id: "m3",
    title: "Module 3: Closing the Deal & Earning in Dollars",
    level: 3, 
    questions: [
      {
        id: "cdm_q31",
        question: "What is the primary goal of the 'Discovery Call'?",
        options: { A: "To show off your portfolio.", B: "To listen to the client's problems and identify their 'Business Pain'.", C: "To tell them your price." },
        correctAnswer: "B",
        points: 100,
        reveal: "He who speaks first loses. Ask: 'What is your biggest bottleneck right now?' Let them talk for 80% of the call. Your only job is to position your service as the 'Medicine' for their specific 'Pain'."
      },
      {
        id: "cdm_q32",
        question: "How do you justify charging $1,000 to a US client for work that takes you 10 hours?",
        options: { A: "Tell them life in India is expensive.", B: "Charge for the VALUE/RESULT (e.g., 'This video will get you 10 leads worth $5,000'), not your time.", C: "Discount your price." },
        correctAnswer: "B",
        points: 100,
        reveal: "US clients don't care about your hourly rate. They care about the Return on Investment. If your $1,000 service makes them $10,000, you are a bargain, not an expense."
      },
      {
        id: "cdm_q33",
        question: "What is the 'Risk Reversal' offer?",
        options: { A: "Working for free forever.", B: "Offering a 'Pay only if you like the first project' or a money-back guarantee to remove the fear of hiring a stranger from another country.", C: "Asking for a 100% deposit." },
        correctAnswer: "B",
        points: 100,
        reveal: "The biggest barrier is 'Trust.' By taking on the risk yourself for the first project, you make it 'Irresponsible' for the client to say no. Once they see your quality, the trust is built forever."
      },
      {
        id: "cdm_q34",
        question: "How should you receive international payments to avoid high bank fees?",
        options: { A: "Standard Bank Transfer.", B: "Using platforms like Wise, Payoneer, or Deel which give you US/UK bank details and lower conversion rates.", C: "PayPal only." },
        correctAnswer: "B",
        points: 100,
        reveal: "PayPal takes a 5-7% cut. Wise/Payoneer take ~1%. On a $2,000 project, that’s a ₹10,000 difference. Use modern fintech to keep more of your hard-earned dollars."
      },
      {
        id: "cdm_q35",
        question: "What is 'The Retainer' close?",
        options: { A: "Getting paid once.", B: "Selling a recurring monthly package (e.g., 10 videos/month) instead of a one-off project to ensure predictable income.", C: "Asking for a tip." },
        correctAnswer: "B",
        points: 100,
        reveal: "One-off projects are a hamster wheel. Retainers are a business. It is 10x easier to keep an existing client paying $1,000/month than it is to find a new $1,000 client every month."
      },
      {
        id: "cdm_q36",
        question: "How do you handle 'Time Zone' differences with US/EU clients?",
        options: { A: "Expect them to work your hours.", B: "Adopt an 'Asynchronous' workflow: Record Loom videos for updates and ensure 1 hour of 'Overlapping' time for calls.", C: "Stay awake 24/7." },
        correctAnswer: "B",
        points: 100,
        reveal: "Professionalism is adaptability. Use tools like Slack or Notion. Record your updates so they can watch them when they wake up. It makes working with you feel 'Seamless' despite the 12-hour gap."
      },
      {
        id: "cdm_q37",
        question: "What is 'The Upsell' sequence?",
        options: { A: "Asking for more money randomly.", B: "After delivering a great edit, say: 'I noticed your YouTube channel needs thumbnails that match this style, want me to handle those too?'", C: "Charging for revisions." },
        correctAnswer: "B",
        points: 100,
        reveal: "The best time to sell is right after a 'Win.' Once the client is happy with project A, they are psychologically primed to trust you with projects B and C. Expand your 'Share of Wallet'."
      },
      {
        id: "cdm_q38",
        question: "Why should you send a 'Proposal' as a Slide Deck instead of a text email?",
        options: { A: "It looks more expensive.", B: "It allows you to control the narrative, show visual examples, and position your price after the 'Value' has been built.", C: "Recruiters like slides." },
        correctAnswer: "B",
        points: 100,
        reveal: "A PDF deck is an 'Experience.' It separates you from the 'Freelancer' crowd and positions you as an 'Agency/Specialist.' It justifies a 2x-3x higher price point."
      },
      {
        id: "cdm_q39",
        question: "What is 'The Scarcity' close?",
        options: { A: "Lying about being busy.", B: "Being honest about your bandwidth: 'I only take on 2 new clients per month to ensure quality. I have 1 spot left.'", C: "Asking them to hurry." },
        correctAnswer: "B",
        points: 100,
        reveal: "Value is tied to availability. If you are 'always free,' you aren't in demand. By setting capacity limits, you force the client to make a decision or risk losing you to a competitor."
      },
      {
        id: "cdm_q40",
        question: "How do you get 'Testimonials' from busy US founders?",
        options: { A: "Ask them to write a letter.", B: "Draft the testimonial YOURSELF based on the results you got, and send it to them: 'Does this look okay for me to use? Just need a thumbs up!'", C: "Ignore it." },
        correctAnswer: "B",
        points: 100,
        reveal: "Reduce friction. Busy people want to help but have no time. By doing the work for them, you get a 100% success rate on glowing testimonials that build your future authority."
      },
      {
        id: "cdm_q41",
        question: "What is 'The Anchor Price' strategy?",
        options: { A: "Giving your lowest price first.", B: "Starting with a 'Premium' package ($3,000) so that your 'Standard' package ($1,500) looks like a massive bargain.", C: "Charging by the hour." },
        correctAnswer: "B",
        points: 100,
        reveal: "Price is relative. Without an 'Anchor,' $1,500 feels expensive. Compared to $3,000, it feels like a deal. Always present 3 tiers of pricing."
      },
      {
        id: "cdm_q42",
        question: "How do you handle 'Scope Creep' (client asking for extra work for free)?",
        options: { A: "Do it to keep them happy.", B: "The 'Yes, and...' technique: 'I'd love to add that! That falls under our Tier 2 package, want me to send the updated invoice?'", C: "Say no." },
        correctAnswer: "B",
        points: 100,
        reveal: "Boundaries build respect. If you do free work, they will value your time at zero. By linking extra work to extra pay, you train the client to respect your professional limits."
      },
      {
        id: "cdm_q43",
        question: "What is 'The Referral Bounty' for clients?",
        options: { A: "Paying them cash.", B: "Offering a '1 Month Free' or a 20% discount on their next invoice for every successful client they refer to you.", C: "Asking for a favor." },
        correctAnswer: "B",
        points: 100,
        reveal: "Turn your clients into your sales team. Referrals are the highest-quality leads. Incentivizing them with discounts ensures your lead-gen runs on autopilot."
      },
      {
        id: "cdm_q44",
        question: "Why should you record every client call?",
        options: { A: "To spy on them.", B: "To ensure you don't miss any 'Micro-Details' of their requirements and to use for 'Training' your future VAs.", C: "Bank requirement." },
        correctAnswer: "B",
        points: 100,
        reveal: "Details = Quality. Missing one small request from a client makes you look unprofessional. Using a tool like Otter.ai or Zoom recording ensures you capture every word of value."
      },
      {
        id: "cdm_q45",
        question: "What is the ultimate 'Hacker' mindset for Cold DMs?",
        options: { A: "Spamming everyone.", B: "Treating every message as a 'Key' to a different door. If the key doesn't turn, you don't break the door; you refine the key.", C: "Waiting for jobs." },
        correctAnswer: "B",
        points: 100,
        reveal: "Infinite Persistence + Rapid Iteration. The client isn't 'rejecting' you; they are rejecting your 'Key'. Refine your script, your offer, and your value until the door swings wide open."
      }
    ]
  }
];