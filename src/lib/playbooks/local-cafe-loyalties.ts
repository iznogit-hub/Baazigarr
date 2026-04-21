import { PlaybookModule } from "../playbook-data";

export const cafeLoyaltiesModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE RETENTION PSYCHOLOGY (FREE)
  // ==========================================
  {
    id: "m1",
    title: "Module 1: The Retention Psychology",
    level: 1, 
    questions: [
      {
        id: "cl_q1",
        question: "Why is 'Retention' more valuable to a cafe owner than 'New Customers'?",
        options: { A: "New customers are annoying.", B: "Acquiring a new customer is 7x more expensive than keeping an existing one.", C: "Existing customers drink less coffee." },
        correctAnswer: "B",
        points: 100,
        reveal: "Profit is made on the 3rd, 4th, and 10th visit. The 1st visit usually just covers the cost of marketing. If a customer never returns, the cafe owner effectively made zero profit."
      },
      {
        id: "cl_q2",
        question: "What is the 'Endowed Progress Effect' in loyalty cards?",
        options: { A: "Giving a card with 0 stamps.", B: "Giving a 10-stamp card with the first 2 stamps already 'pre-filled' for free.", C: "Charging for the card." },
        correctAnswer: "B",
        points: 100,
        reveal: "People are more likely to finish a task if they feel they've already started. A 'Buy 10 get 1 free' card with 2 free bonus stamps feels like a 20% headstart, making the customer 2x more likely to return."
      },
      {
        id: "cl_q3",
        question: "Why do paper loyalty cards fail for local cafes?",
        options: { A: "They are too expensive to print.", B: "Customers lose them, forget them, or they get destroyed in wallets.", C: "Owners hate paper." },
        correctAnswer: "B",
        points: 100,
        reveal: "Paper is friction. If the customer doesn't have the card at the counter, the 'Loyalty Loop' breaks. Digital cards live inside the phone (WhatsApp/Apple Wallet) and are never lost."
      },
      {
        id: "cl_q4",
        question: "What is the 'Zero-Budget' way to track visits digitally?",
        options: { A: "A complex facial recognition system.", B: "A unique QR code at the counter that leads to a simple WhatsApp 'Check-in' message.", C: "Writing names in a notebook." },
        correctAnswer: "B",
        points: 100,
        reveal: "WhatsApp is India's OS. A QR code that triggers a pre-filled message like 'Hey [Cafe], I'm here for my coffee!' allows the owner to track visits and capture the customer's phone number simultaneously."
      },
      {
        id: "cl_q5",
        question: "What is a 'Lapsed Customer'?",
        options: { A: "A customer who tips well.", B: "A regular who hasn't visited in over 14 days.", C: "A first-time visitor." },
        correctAnswer: "B",
        points: 100,
        reveal: "Lapsed customers are 'Leaking Revenue.' Your system should flag these people so the owner can send an automated 'We miss you - here is 10% off' message to win them back."
      },
      {
        id: "cl_q6",
        question: "What is the best 'Reward' for a 5th visit to a cafe?",
        options: { A: "A free meal.", B: "A high-margin, low-cost item like a 'Free Cookie' or 'Extra Shot of Espresso'.", C: "Cash back." },
        correctAnswer: "B",
        points: 100,
        reveal: "Always protect the owner's margins. A free cookie costs the owner ₹5 to make but has a 'Perceived Value' of ₹50 to the customer. It creates a 'Win-Win' scenario."
      },
      {
        id: "cl_q7",
        question: "How do you prove your value to the owner in week 1?",
        options: { A: "Show them the database of phone numbers you've collected from their customers.", B: "Tell them the vibe is better.", C: "Ask for a coffee." },
        correctAnswer: "A",
        points: 100,
        reveal: "A cafe owner 'owns' their shop, but they don't 'own' their customers (Google/Zomato does). By showing them a list of 100 customer WhatsApp numbers, you've given them an asset they never had before."
      },
      {
        id: "cl_q8",
        question: "Where should the 'Loyalty QR' be placed?",
        options: { A: "In the bathroom.", B: "Directly on the billing counter and on every table standee.", C: "Outside on the street." },
        correctAnswer: "B",
        points: 100,
        reveal: "Visibility = Participation. If the customer sees the QR while waiting for their change or while sitting and drinking, they are 80% more likely to scan it."
      },
      {
        id: "cl_q9",
        question: "What is 'Social Currency' in a cafe?",
        options: { A: "Paying with followers.", B: "Providing a 'Secret Menu' item accessible only to members of the loyalty program.", C: "Free Wi-Fi." },
        correctAnswer: "B",
        points: 100,
        reveal: "People love feeling like insiders. A 'Secret Member Drink' encourages people to join the program just for the 'Flex' of ordering something others can't see on the menu."
      },
      {
        id: "cl_q10",
        question: "How do you handle 'Fraud' (people scanning the QR from home)?",
        options: { A: "Ban them.", B: "Use a dynamic QR code that changes every hour, or require the staff to enter a 'Counter Code' on the user's phone.", C: "Ignore it." },
        correctAnswer: "B",
        points: 100,
        reveal: "Fraud destroys the owner's trust. Simple verification (like the staff tapping a 'Confirm' button) ensures that 1 scan = 1 real purchase."
      },
      {
        id: "cl_q11",
        question: "Why is a 'Birthday Reward' the highest converting automation?",
        options: { A: "Everyone likes cake.", B: "It feels personal and customers almost always bring 2-3 friends with them to celebrate, increasing 'Table Value'.", C: "It's a legal requirement." },
        correctAnswer: "B",
        points: 100,
        reveal: "A birthday gift isn't an expense; it's a 'Group Lead Magnet.' One free coffee for the birthday girl results in 4 paid coffees for her friends."
      },
      {
        id: "cl_q12",
        question: "What is 'The Hook' for your sales pitch to a cafe owner?",
        options: { A: "I build websites.", B: "I can tell you exactly which 20% of your customers are paying 80% of your bills.", C: "Your coffee is great." },
        correctAnswer: "B",
        points: 100,
        reveal: "Data beats Flattery. Every owner wants to know who their 'Whales' are. Your loyalty system identifies the high-spenders so the owner can give them 'VVIP' treatment."
      },
      {
        id: "cl_q13",
        question: "What is a 'Broadcast Limit' on WhatsApp?",
        options: { A: "The number of words in a message.", B: "Sending too many marketing messages to people who haven't saved your number, which gets the business banned.", C: "The speed of the internet." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't get your client banned. Ensure the first automated message asks the customer to 'Save this Contact' to unlock their first reward. Saved contacts = Safe broadcasting."
      },
      {
        id: "cl_q14",
        question: "How do you price the 'Setup' vs the 'Retainer'?",
        options: { A: "One big fee.", B: "Low setup fee (₹2k-5k) to remove friction, then a monthly fee (₹3k) for 'Management & Analytics'.", C: "Free." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Drug Dealer' model. Get them hooked on the data and the automated sales. Once the owner sees the system bringing back 20 customers a day, they will pay the retainer forever."
      },
      {
        id: "cl_q15",
        question: "What is the 'Double-Stamp' Tuesday hack?",
        options: { A: "Stamping the card twice.", B: "Offering 2 points for every purchase on the cafe's slowest day of the week to artificially drive footfall.", C: "Giving 2 free coffees." },
        correctAnswer: "B",
        points: 100,
        reveal: "Load Balancing. Every cafe has 'Dead Hours'. Using the loyalty system to offer 2x points during those hours turns a quiet Tuesday afternoon into a profitable session."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: THE TECH STACK & DEPLOYMENT (PAID)
  // ==========================================
  {
    id: "m2",
    title: "Module 2: The Digital Infrastructure",
    level: 2, 
    questions: [
      {
        id: "cl_q16",
        question: "Which 'No-Code' tool is best for building the loyalty database?",
        options: { A: "Microsoft Word.", B: "Google Sheets + AppSheet or a simple 'WhatsApp Business API' wrapper like WATI/Gallabox.", C: "Adobe Flash." },
        correctAnswer: "B",
        points: 100,
        reveal: "Start lean. Google Sheets can act as your backend. When a user scans a QR, a 'Webhook' sends their data to a sheet. This is free/cheap and allows you to build the MVP in 2 hours."
      },
      {
        id: "cl_q17",
        question: "What is a 'Webhook' in this context?",
        options: { A: "A type of fishing gear.", B: "A messenger that carries data from the QR scan to your database instantly.", C: "A security wall." },
        correctAnswer: "B",
        points: 100,
        reveal: "Webhooks are the 'Glue' of the internet. They allow your WhatsApp bot to 'talk' to your Google Sheet. Mastering this allows you to automate everything."
      },
      {
        id: "cl_q18",
        question: "Why should the digital card be 'Add to Apple/Google Wallet' compatible?",
        options: { A: "To look fancy.", B: "Location-based Pings: The phone will automatically show a notification 'You are near Cafe X' when the user walks past the shop.", C: "It's faster." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is 'Geofencing.' Digital wallet passes can trigger a lock-screen notification when the user is within 100 meters of the cafe. It is the ultimate 'Invisible Hook'."
      },
      {
        id: "cl_q19",
        question: "How do you handle 'Table Ordering' integration?",
        options: { A: "You don't.", B: "Link the Loyalty ID to the QR menu so points are automatically added when they pay their bill digitally.", C: "Ask them to tell the waiter." },
        correctAnswer: "B",
        points: 100,
        reveal: "Seamlessness = Success. If the customer has to 'remember' to ask for points, they won't. If the points appear automatically after they pay via UPI, the 'Dopamine Hit' is guaranteed."
      },
      {
        id: "cl_q20",
        question: "What is 'Tiered Membership' in a cafe?",
        options: { A: "Sitting on different floors.", B: "Bronze, Silver, and Gold levels based on monthly spend, each unlocking better perks.", C: "Charging for better chairs." },
        correctAnswer: "B",
        points: 100,
        reveal: "Status motivates spending. People will buy an extra coffee this month just to hit 'Gold Member' status and get a permanent 5% discount or 'Free Upgrades'."
      },
      {
        id: "cl_q21",
        question: "How do you automate the 'Refer-a-Friend' loop?",
        options: { A: "Give them a flyer.", B: "Generate a unique 'Referral Link' for every member; when a friend joins, both get a free brownie.", C: "Ask them to bring friends." },
        correctAnswer: "B",
        points: 100,
        reveal: "Turn your customers into your Sales Team. Word-of-mouth is the #1 way cafes grow. Tracking it digitally allows you to reward the 'Super-Connectors' in the community."
      },
      {
        id: "cl_q22",
        question: "What is the 'Review-for-Points' trigger?",
        options: { A: "Buying reviews.", B: "Automatically sending a WhatsApp message 1 hour after a visit asking for a Google Review in exchange for 50 loyalty points.", C: "Asking at the counter." },
        correctAnswer: "B",
        points: 100,
        reveal: "Timing is everything. Asking for a review while the customer is still 'Buzzing' from their coffee/meal leads to 5x more 5-star ratings, which boosts the cafe's Google Maps SEO."
      },
      {
        id: "cl_q23",
        question: "Why should you use 'Rich Media' (Images/Gifs) in WhatsApp loyalty messages?",
        options: { A: "To use more data.", B: "Visual Hunger: A high-res photo of a melting cheese sandwich sent at 1 PM (lunchtime) triggers a physical hunger response.", C: "It's prettier." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't just send text. Send 'Food Porn.' A well-timed image of the cafe's best-seller during a customer's 'Decision Window' (Lunch/Evening) drives massive impulse visits."
      },
      {
        id: "cl_q24",
        question: "What is 'Churn Prediction' in your analytics?",
        options: { A: "Predicting when the milk spoils.", B: "Identifying customers whose visit frequency has dropped by 50% compared to their average, before they stop coming entirely.", C: "Guessing." },
        correctAnswer: "B",
        points: 100,
        reveal: "Prevention is cheaper than Cure. If a regular who came every 2 days starts coming every 7 days, they are 'Churning.' A timely 'VIP check-in' message can save that customer for life."
      },
      {
        id: "cl_q25",
        question: "How do you handle 'Customer Data Privacy' (GDPR/DPDP)?",
        options: { A: "Sell the data.", B: "Include a simple 'Opt-in' checkbox and a clear 'Reply STOP to unsubscribe' message in every communication.", C: "Ignore it." },
        correctAnswer: "B",
        points: 100,
        reveal: "Professionalism = Protection. Respecting the customer's inbox ensures the business stays out of legal trouble and keeps the 'Report Spam' rate low."
      },
      {
        id: "cl_q26",
        question: "What is the 'Push vs Pull' marketing balance?",
        options: { A: "Pushing the door.", B: "Push (Sending offers) should happen once a week; Pull (In-store loyalty) should happen every visit.", C: "Pushing customers into the shop." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't become a spammer. If you 'Push' too many messages, they block. Focus on the 'Pull'—making the in-store experience so rewarding that they *want* to be part of the club."
      },
      {
        id: "cl_q27",
        question: "How do you setup 'Manager Alerts'?",
        options: { A: "Call the manager daily.", B: "Set a notification to ping the owner when a 'VVIP' (Top 1% spender) enters the shop so they can personally greet them.", C: "SMS." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Elite Greeting.' When a manager walks up to a regular and says 'Hey Rahul, great to see you again!', that customer is locked in for life. You provided the data to make that magic happen."
      },
      {
        id: "cl_q28",
        question: "What is 'A/B Testing' a reward?",
        options: { A: "Giving two rewards.", B: "Giving 50% of people a 'Free Cookie' and 50% a '10% Discount' to see which one drives more repeat visits.", C: "Testing the coffee." },
        correctAnswer: "B",
        points: 100,
        reveal: "Optimization. You might discover that people value a 'Free Extra' more than a 'Discount.' This data allows the owner to stop giving discounts and save thousands in profit."
      },
      {
        id: "cl_q29",
        question: "Why is 'Staff Training' the most important part of deployment?",
        options: { A: "They make the coffee.", B: "If the waiter doesn't tell the customer 'Sir, scan this for a free brownie next time', the system will fail.", C: "Staff are users too." },
        correctAnswer: "B",
        points: 100,
        reveal: "Human Hardware. You can build the world's best software, but it depends on the waiter's mouth. Incentivize the staff by giving a small bonus to the waiter who gets the most sign-ups."
      },
      {
        id: "cl_q30",
        question: "What is the 'Exit Interview' automation?",
        options: { A: "Talking to people leaving.", B: "An automated message to anyone who hasn't visited in 30 days asking 'How did we fail you?' with a link to a feedback form.", C: "Deleting their data." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Golden Feedback'. People who stop coming have the most valuable information. Was it the music? The new waiter? The cold food? This data helps the owner fix the business."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: SCALING THE SAAS (PAID)
  // ==========================================
  {
    id: "m3",
    title: "Module 3: Scaling to a Multi-Cafe Agency",
    level: 3, 
    questions: [
      {
        id: "cl_q31",
        question: "How do you scale from 1 cafe to 10 without doing 10x the work?",
        options: { A: "Work 80 hours a week.", B: "Productization: Create a 'Standard Template' for your dashboard and bot that can be 'Cloned' for new clients in 30 minutes.", C: "Hire 10 people." },
        correctAnswer: "B",
        points: 100,
        reveal: "Move from 'Services' to 'Software'. If you have a plug-and-play system, every new client is 90% profit. You are now running a SaaS (Software as a Service) business."
      },
      {
        id: "cl_q32",
        question: "What is the 'Cross-Promotion' network?",
        options: { A: "Promoting yourself.", B: "Allowing a member's points from 'Cafe A' to be used for a discount at 'Gym B' (your other client), creating a local ecosystem.", C: "Posting on IG." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Hustle Network.' If you manage the loyalty for 5 local businesses, you can move customers between them. This makes your agency 'Un-fireable'."
      },
      {
        id: "cl_q33",
        question: "How do you approach a 'Chain' of cafes (e.g., Blue Tokai or Starbucks franchise)?",
        options: { A: "Ask for a job.", B: "Pitch 'Centralized Data': One dashboard to see customer behavior across all 5 of their locations.", C: "Read their menu." },
        correctAnswer: "B",
        points: 100,
        reveal: "Chains struggle with 'Local Vibe.' By giving them a centralized way to track their most loyal fans in every city, you provide 'Big Data' at a fraction of the corporate cost."
      },
      {
        id: "cl_q34",
        question: "What is the 'White-Label' dashboard upsell?",
        options: { A: "A white website.", B: "Giving the owner their own login (with their logo) to see real-time stats, making your system look like a custom-built enterprise app.", C: "Charging for the logo." },
        correctAnswer: "B",
        points: 100,
        reveal: "Perceived Value. If they see your agency name, it's a 'service.' If they see THEIR brand name on the tech, it's an 'Asset.' You can charge 2x more for the same tech."
      },
      {
        id: "cl_q35",
        question: "What is 'Programmatic Upselling'?",
        options: { A: "Coding more.", B: "Automatically sending a 'You are only 10 points away from a Free Pizza' message when a customer scans their morning coffee.", C: "Asking them to buy more." },
        correctAnswer: "B",
        points: 100,
        reveal: "Gamifying the Upsell. By reminding them how close they are to a reward, you trigger 'Loss Aversion'. They will spend an extra ₹200 just to avoid 'wasting' the progress they've made."
      },
      {
        id: "cl_q36",
        question: "How do you handle 'Database Migration' for a client?",
        options: { A: "Delete the old data.", B: "Offer to import their old messy Excel sheets into your clean automated system for a 'Migration Fee'.", C: "Ask them to start fresh." },
        correctAnswer: "B",
        points: 100,
        reveal: "Data is Sticky. Once you have their historical data inside your system, the cost of them leaving you becomes massive. It's the ultimate 'Lock-in' strategy."
      },
      {
        id: "cl_q37",
        question: "What is 'Event-Triggered' Revenue?",
        options: { A: "Hosting a party.", B: "Setting a trigger: 'If it rains in Delhi, send 20% off Hot Chocolate coupon to all members.'", C: "Posting on Diwali." },
        correctAnswer: "B",
        points: 100,
        reveal: "Contextual Marketing. By linking your system to weather or local events (e.g., India wins a match), you make the cafe feel 'Present' and 'Human' in the customer's life."
      },
      {
        id: "cl_q38",
        question: "How do you scale your agency through 'Referrals'?",
        options: { A: "Ask for help.", B: "Give your current cafe client 2 months free if they introduce you to the owner of the Bar next door.", C: "Cold calling." },
        correctAnswer: "B",
        points: 100,
        reveal: "Owner-to-Owner trust is the strongest currency. One happy owner can get you 5 more meetings. Treat your first 3 clients like royalty; they are your sales team."
      },
      {
        id: "cl_q39",
        question: "Why should you build a 'Community' channel for your agency?",
        options: { A: "To talk to owners.", B: "To share 'Weekly Retention Tips' with all your clients, positioning yourself as the 'Retention Scientist', not just the 'Tech Guy'.", C: "To post memes." },
        correctAnswer: "B",
        points: 100,
        reveal: "Thought Leadership. If you educate your clients on how to make more money, they will never look for a cheaper alternative. You are the 'Brain' of their marketing."
      },
      {
        id: "cl_q40",
        question: "What is 'The Subscription' pivot?",
        options: { A: "Charging for the card.", B: "Selling a 'Unlimited Coffee Pass' for ₹1,999/mo, managed through your loyalty system (guaranteed cash flow for the owner).", C: "Asking for donations." },
        correctAnswer: "B",
        points: 100,
        reveal: "Recurring Cash Flow. This is the 'Prepaid' model. The owner gets the money upfront, and 30% of people will never use the full value. It's pure profit and high loyalty."
      },
      {
        id: "cl_q41",
        question: "What is 'API Arbitrage' for your costs?",
        options: { A: "Using expensive tools.", B: "Using the official WhatsApp Cloud API directly via Meta instead of expensive 3rd party wrappers to increase your profit margins.", C: "Using SMS." },
        correctAnswer: "B",
        points: 100,
        reveal: "Margin Expansion. As you grow, move to 'Raw' infrastructure. It’s harder to setup but costs 1/10th of the price, allowing you to pocket the difference."
      },
      {
        id: "cl_q42",
        question: "How do you 'Exit' a Loyalty Agency?",
        options: { A: "Deleting the bot.", B: "Selling your portfolio of 50+ active, paying cafe retainers to a larger marketing firm or a Tech SaaS company.", C: "Closing the business." },
        correctAnswer: "B",
        points: 100,
        reveal: "Build to Sell. A business with ₹5 Lakhs in Monthly Recurring Revenue (MRR) and a clean database of 100k local consumers is worth ₹50 Lakhs to ₹1 Crore to an acquirer."
      },
      {
        id: "cl_q43",
        question: "What is 'The Sentiment Analysis' feature?",
        options: { A: "Reading emotions.", B: "Using AI to categorize WhatsApp feedback into 'Happy', 'Neutral', or 'Angry' and alerting the owner to 'Angry' ones in real-time.", C: "Ignore feedback." },
        correctAnswer: "B",
        points: 100,
        reveal: "Crisis Management. Fixing a bad experience before the customer leaves the shop is the ultimate retention move. You are providing the 'Early Warning System'."
      },
      {
        id: "cl_q44",
        question: "How do you handle 'Negative ROI' (when rewards cost more than profit)?",
        options: { A: "Stop the rewards.", B: "Adjust the points system so rewards only trigger for 'High-Margin' items or during off-peak hours.", C: "Tell the owner to work harder." },
        correctAnswer: "B",
        points: 100,
        reveal: "Profit-First Design. Always audit the rewards. If everyone is getting a free ₹500 meal, the business dies. Ensure the system is 'Mathematical' and 'Sustainable'."
      },
      {
        id: "cl_q45",
        question: "What is the ultimate golden rule of Local Loyalty?",
        options: { A: "Always be coding.", B: "Keep it simple. If a customer can't understand the reward in 2 seconds, they won't scan the QR. Simplicity wins every time.", C: "Use the most emojis." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Grandma Test'. If a 70-year-old lady can't scan and get her point in 5 seconds, the system is too complex. Build for the masses, not for the tech-savvy."
      }
    ]
  }
];