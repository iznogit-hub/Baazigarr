import { PlaybookModule } from "../playbook-data";

export const mapsDominatorModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE INVISIBLE REAL ESTATE (FREE BAIT)
  // ==========================================
  {
    id: "m1",
    title: "Module 1: The Invisible Real Estate",
    level: 1, // Free Module
    questions: [
      {
        id: "gm_q1",
        question: "When someone types 'best cafe near me', what determines who shows up in the top 3 spots (The Local Pack)?",
        options: { A: "Who has the best coffee.", B: "Who pays Google the most.", C: "Proximity, Relevance, and Prominence." },
        correctAnswer: "C",
        points: 100,
        reveal: "Google's algorithm doesn't taste coffee. It looks at how close the searcher is (Proximity), if the profile matches the search terms (Relevance), and how many reviews/citations the business has (Prominence)."
      },
      {
        id: "gm_q2",
        question: "What is the easiest way to instantly boost a client's relevance without spending a rupee?",
        options: { A: "Buy fake reviews.", B: "Add the core service to the actual Business Title.", C: "Post daily on Google Updates." },
        correctAnswer: "B",
        points: 100,
        reveal: "If their name is 'Sharma Ji', change it to 'Sharma Ji - Premium Sweets & Samosa'. Google weights the actual business title heavier than any other field. (Warning: Don't overdo it or you risk suspension)."
      },
      {
        id: "gm_q3",
        question: "How do you prove to a local business owner that they are losing money?",
        options: { A: "Show them a complex SEO audit PDF.", B: "Search their exact service on their phone and show them their competitor at #1.", C: "Tell them their website is ugly." },
        correctAnswer: "B",
        points: 100,
        reveal: "Local owners don't care about SEO PDFs. They care about ego and cash. Hand them their own phone, search 'dentist near me', and let them see their biggest rival taking all the free traffic."
      },
      {
        id: "gm_q4",
        question: "What is a 'Citation' in Local SEO?",
        options: { A: "A fine from Google for spamming.", B: "Any online mention of the business Name, Address, and Phone number (NAP).", C: "A 5-star review." },
        correctAnswer: "B",
        points: 100,
        reveal: "NAP Consistency is crucial. If JustDial, Swiggy, and a local directory all have the exact same Name, Address, and Phone number, Google trusts the business more and ranks it higher."
      },
      {
        id: "gm_q5",
        question: "What is the secret to geotagging images before uploading them to the client's Google profile?",
        options: { A: "Adding the city name in Photoshop.", B: "Editing the image EXIF data to include the exact GPS coordinates of the shop.", C: "Tagging the location in the caption." },
        correctAnswer: "B",
        points: 100,
        reveal: "Before uploading a photo of a cafe, use a free EXIF editor tool to embed the cafe's exact latitude and longitude into the image file. Google's bots read this data and it massively boosts local authority."
      },
      {
        id: "gm_q6",
        question: "Why are generic 5-star reviews ('Great place!') basically useless for ranking?",
        options: { A: "Google deletes them.", B: "They don't contain local SEO keywords.", C: "People don't read them." },
        correctAnswer: "B",
        points: 100,
        reveal: "Google scans reviews for keywords. A review that says 'Best iced latte in Connaught Place' acts as a massive SEO ranking signal. You must train clients to ask customers for specific reviews."
      },
      {
        id: "gm_q7",
        question: "How often should you upload new photos to a client's Google Business Profile (GBP)?",
        options: { A: "Once a year.", B: "Only when they remodel.", C: "At least once a week." },
        correctAnswer: "C",
        points: 100,
        reveal: "Google rewards active businesses. A profile that uploads a new, high-quality, geotagged photo every week signals to the algorithm that the business is alive, operational, and relevant."
      },
      {
        id: "gm_q8",
        question: "What is the 'Q&A Seeding' hack?",
        options: { A: "Waiting for customers to ask questions.", B: "Using your own accounts to ask common questions and answering them yourself as the business.", C: "Paying for Yahoo Answers." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't wait for customers. Ask 'Do you offer free Wi-Fi?' and answer it yourself. Ask 'What are your prices for X?' and answer it. This stuffs your profile with keywords and helps customers convert faster."
      },
      {
        id: "gm_q9",
        question: "What should the 'Website' button on a local GBP link to for maximum conversions?",
        options: { A: "Their Instagram page.", B: "A fast, mobile-optimized landing page or a direct WhatsApp API link.", C: "A heavy, 10-page corporate website." },
        correctAnswer: "B",
        points: 100,
        reveal: "Local searchers want fast answers. If they tap 'Website' and it takes 6 seconds to load, they bounce. Link to a hyper-fast 1-page site, or directly to a WhatsApp chat so they can book instantly."
      },
      {
        id: "gm_q10",
        question: "When setting up 'Service Areas' for a plumber or electrician, what is the biggest mistake?",
        options: { A: "Setting the radius too small.", B: "Setting the radius to the entire country or a massive state.", C: "Not adding a map." },
        correctAnswer: "B",
        points: 100,
        reveal: "If a Delhi plumber sets their service area to 'All of India', Google's algorithm flags it as spam and reduces their local relevance. Keep service areas tight and realistic (e.g., a 15km radius)."
      },
      {
        id: "gm_q11",
        question: "What is the difference between a Primary Category and a Secondary Category?",
        options: { A: "There is no difference.", B: "Primary dictates 80% of your ranking power; Secondary just catches the leftovers.", C: "Secondary is for paid ads." },
        correctAnswer: "B",
        points: 100,
        reveal: "If a client is a 'Pizza Restaurant' but their primary category is set to 'Italian Restaurant', they will lose to competitors. Always ensure the Primary category perfectly matches what their highest-paying customers search for."
      },
      {
        id: "gm_q12",
        question: "How should you handle public holidays on a Google Business Profile?",
        options: { A: "Ignore them.", B: "Update 'Special Hours' weeks in advance.", C: "Put a sign on the physical door only." },
        correctAnswer: "B",
        points: 100,
        reveal: "Google hates sending users to closed businesses. If you actively update 'Special Hours' for Diwali or Eid, Google's algorithm trusts your profile's accuracy more than the lazy competitor next door."
      },
      {
        id: "gm_q13",
        question: "What happens if a business uses a Call Tracking number as their Primary number on GBP?",
        options: { A: "They get better analytics.", B: "It destroys their NAP consistency and drops their ranking.", C: "Google charges them money." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you use a temporary call tracking number, it won't match the phone number listed on JustDial or Facebook. This ruins NAP consistency. Always put the real local number as Primary, and the tracking number as Secondary."
      },
      {
        id: "gm_q14",
        question: "How should you use 'Google Posts'?",
        options: { A: "Like a personal blog.", B: "To post daily selfies.", C: "To post weekly offers, updates, and events with a clear 'Call Now' or 'Learn More' button." },
        correctAnswer: "C",
        points: 100,
        reveal: "Google Posts act like mini-ads that appear in search results. Use them to highlight 20% Off discounts or new menu items, always ending with a direct CTA button that links to WhatsApp or the booking page."
      },
      {
        id: "gm_q15",
        question: "What is the best way to handle a 1-star review?",
        options: { A: "Ignore it so it gets buried.", B: "Argue with the customer.", C: "Reply professionally, apologize, offer a solution, and secretly use SEO keywords." },
        correctAnswer: "C",
        points: 100,
        reveal: "Replying to negative reviews shows future customers you care. Example: 'We are sorry your *haircut in Bandra* wasn't up to standard. Please call us...' You just sneaked a massive local SEO keyword into an apology."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: THE RANKING ALGORITHM (PAYWALL)
  // ==========================================
  {
    id: "m2",
    title: "Module 2: The Algorithm Manipulation Matrix",
    level: 2, 
    questions: [
      {
        id: "gm_q16",
        question: "What is the 'NFC Tap Card' trick?",
        options: { A: "A way to steal credit card info.", B: "Providing the client with physical NFC cards that customers tap with their phones to instantly open the Google Review page.", C: "A digital business card." },
        correctAnswer: "B",
        points: 100,
        reveal: "Friction kills reviews. If a customer has to search the business to leave a review, they won't. You sell the client NFC standees for their counter. Customer taps phone -> Review page opens instantly -> 10x more 5-star reviews."
      },
      {
        id: "gm_q17",
        question: "How do you legally remove a competitor who is spamming keywords in their business name?",
        options: { A: "Hack their account.", B: "Use the 'Suggest an Edit' feature to report their name as 'Spam/Fake' to Google moderators.", C: "Leave them 1-star reviews." },
        correctAnswer: "B",
        points: 100,
        reveal: "Local SEO is also about taking out dirty competitors. If 'Raju Plumber' names his profile 'Best Cheap Plumber Delhi 24/7', you suggest an edit correcting it to his real name. Google will often accept it and drop his rank."
      },
      {
        id: "gm_q18",
        question: "What is a 'Local Backlink' and why is it powerful?",
        options: { A: "A link from a Russian spam site.", B: "A link from a massive site like Forbes.", C: "A link from a local town blog, high school, or news site to the client's website." },
        correctAnswer: "C",
        points: 100,
        reveal: "Google Maps cares about *local* authority. If you get a local church or town newspaper to link to your client's website, Google Maps instantly registers that your client is a pillar of that specific community."
      },
      {
        id: "gm_q19",
        question: "How do you optimize the 'Products and Services' tab?",
        options: { A: "Leave it blank.", B: "Just list the names of the services.", C: "Add high-res photos, 100-word keyword-rich descriptions, and exact price tags." },
        correctAnswer: "C",
        points: 100,
        reveal: "This tab is a mini e-commerce store on Google. Fleshing it out with prices and keyword-heavy descriptions prevents customers from scrolling down to competitors to find pricing info."
      },
      {
        id: "gm_q20",
        question: "What is the 'Driving Directions' hack?",
        options: { A: "Driving to the store yourself.", B: "Clicking 'Directions' multiple times from different IPs to simulate real-world CTR (Click-Through Rate).", C: "Adding a map to the website." },
        correctAnswer: "B",
        points: 100,
        reveal: "Google tracks how many people request directions. If a listing gets high 'Direction Requests', Google assumes it's highly popular and boosts it. (Use this knowledge carefully to understand the algorithm)."
      },
      {
        id: "gm_q21",
        question: "Why should you embed the client's Google Map on their own website's contact page?",
        options: { A: "It looks pretty.", B: "It passes authority back and forth between the website and the GBP listing.", C: "It saves bandwidth." },
        correctAnswer: "B",
        points: 100,
        reveal: "Embedding the exact Google Maps iFrame ties the website's domain authority directly to the GBP listing. It's a closed-loop signal to Google that both entities are the exact same business."
      },
      {
        id: "gm_q22",
        question: "How do you handle a suspended Google Business Profile?",
        options: { A: "Make a new one immediately.", B: "Read the guidelines, fix the EXACT violation (usually keyword stuffing or address issues), and submit an official reinstatement form with proof (utility bills).", C: "Email Sundar Pichai." },
        correctAnswer: "B",
        points: 100,
        reveal: "Making a new profile will get you permanently banned. Find the mistake, fix it, and provide legal proof of the business address. Reinstatements take 3-7 days if done professionally."
      },
      {
        id: "gm_q23",
        question: "What is the 250-Character Rule for the GBP Description?",
        options: { A: "You can only write 250 characters.", B: "Only the first 250 characters show up before the 'Read More' cutoff, so put your best keywords and CTA there.", C: "Google deletes descriptions longer than 250." },
        correctAnswer: "B",
        points: 100,
        reveal: "You have 750 characters total, but the first 250 are the most critical. If you hide your main services at the bottom, no one will read them."
      },
      {
        id: "gm_q24",
        question: "What are GBP 'Attributes' and why do they matter?",
        options: { A: "Secret code tags.", B: "Tags like 'Women-led', 'Free Wi-Fi', or 'Wheelchair Accessible'.", C: "Colors of the logo." },
        correctAnswer: "B",
        points: 100,
        reveal: "With Voice Search (Alexa/Siri) rising, people search for 'Cafes with free wifi near me'. If you haven't checked that exact attribute box in the backend, your client won't show up."
      },
      {
        id: "gm_q25",
        question: "Why is uploading a video to the GBP highly recommended?",
        options: { A: "Because YouTube owns Google.", B: "Because a 30-second video tour of the storefront proves to Google the business is 100% real and not a spam listing.", C: "It looks cool." },
        correctAnswer: "B",
        points: 100,
        reveal: "Google is terrified of fake businesses. A video showing the street sign, walking into the door, and showing the inside is the ultimate verification signal."
      },
      {
        id: "gm_q26",
        question: "What is 'User-Generated Content' (UGC) in Local SEO?",
        options: { A: "When you write the posts.", B: "When customers upload their own photos of the food/store to your Google Maps listing.", C: "Fake reviews." },
        correctAnswer: "B",
        points: 100,
        reveal: "Google trusts customer photos more than owner photos. Train your client to offer a free dessert or 10% off if a customer uploads a photo to their Maps listing while in the store."
      },
      {
        id: "gm_q27",
        question: "What is a 'Phantom Listing'?",
        options: { A: "A ghost hunting business.", B: "A lead-generation tactic where marketers create fake GBP listings in different cities to sell the phone calls to real businesses.", C: "A deleted profile." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is black-hat SEO. Marketers create a fake 'Mumbai Plumbers' profile, rank it, and sell the leads. You can use this knowledge to report and destroy your client's fake competitors."
      },
      {
        id: "gm_q28",
        question: "If a business operates out of a home, what must you do?",
        options: { A: "Hide the listing.", B: "Set it as a 'Service Area Business' (SAB) and hide the physical address to comply with Google's terms.", C: "Put a fake office address." },
        correctAnswer: "B",
        points: 100,
        reveal: "If a plumber works from home and shows their home address, Google will suspend them. Hide the address and only show the service radius. It keeps them compliant and safe."
      },
      {
        id: "gm_q29",
        question: "How do you optimize a client's website to match the GBP?",
        options: { A: "Make the website green.", B: "Ensure the website footer contains the exact NAP (Name, Address, Phone) formatted identically to the GBP.", C: "Delete the website." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is the 'Digital Handshake.' The footer of the client's website must have the exact same address string as Google Maps. This solidifies the data in Google's brain."
      },
      {
        id: "gm_q30",
        question: "What is the 'Google Street View 360' hack?",
        options: { A: "Taking a panorama on your phone.", B: "Hiring a Google Trusted Photographer to upload a 360-tour, which massively boosts trust scores.", C: "Using Google Earth." },
        correctAnswer: "B",
        points: 100,
        reveal: "Profiles with 360-degree inside tours get a massive engagement boost. Customers spend more time looking around, which signals high interest to the algorithm."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: CLIENT ACQUISITION & SCALING (PAYWALL)
  // ==========================================
  {
    id: "m3",
    title: "Module 3: The Retainer Empire (Acquisition)",
    level: 3, 
    questions: [
      {
        id: "gm_q31",
        question: "Where is the best place to find high-paying clients who desperately need GBP help?",
        options: { A: "Page 1 of Google.", B: "Page 2 and 3 of Google Maps search results.", C: "Instagram." },
        correctAnswer: "B",
        points: 100,
        reveal: "Businesses on Page 2 are desperate. They exist, they have money, but they are invisible. Call them and say: 'I see your competitor on Page 1 stealing your calls. I know how to fix it.'"
      },
      {
        id: "gm_q32",
        question: "What is the 'Free Audit' Foot-in-the-Door technique?",
        options: { A: "Working for free for a month.", B: "Sending a 2-minute Loom video pointing out 3 critical errors on their current profile and how to fix them.", C: "Sending a spam email." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't send boring text emails. Record your screen showing their profile, highlight the missing keywords or bad photos, and say, 'I can fix this today.' It builds instant trust."
      },
      {
        id: "gm_q33",
        question: "How should you price your Google Maps optimization service in India?",
        options: { A: "A one-time fee of ₹500.", B: "A one-time setup fee of ₹5k-10k, followed by a monthly retainer of ₹5k-15k for ongoing posts, review management, and citations.", C: "Free." },
        correctAnswer: "B",
        points: 100,
        reveal: "Never do one-off jobs. Sell the setup, but explain that 'Google requires weekly maintenance to stay #1.' That creates recurring monthly revenue (MRR)."
      },
      {
        id: "gm_q34",
        question: "What is the 'Missed Call Text Back' feature you can upsell?",
        options: { A: "A feature on an old Nokia.", B: "Using software (like HighLevel) to automatically WhatsApp a customer if the business misses their call.", C: "Calling them back manually." },
        correctAnswer: "B",
        points: 100,
        reveal: "Local businesses miss 30% of their calls. Sell them an automation: If a call drops, the system instantly texts 'Sorry we missed you! How can we help?' You just saved them thousands of rupees."
      },
      {
        id: "gm_q35",
        question: "How do you prove ROI (Return on Investment) to keep the client paying you every month?",
        options: { A: "Tell them to trust you.", B: "Send a monthly report showing the exact increase in 'Calls' and 'Direction Requests' directly from the GBP insights.", C: "Show them Instagram likes." },
        correctAnswer: "B",
        points: 100,
        reveal: "Business owners only care about the phone ringing. Pull the data from Google Insights: 'Last month you had 40 calls. This month you had 120.' They will never fire you."
      },
      {
        id: "gm_q36",
        question: "What is the 'Review Gate' system (Grey Hat)?",
        options: { A: "Deleting bad reviews.", B: "Using a QR code that sends happy customers to Google, but intercepts angry customers and sends them to a private complaint form.", C: "Paying for reviews." },
        correctAnswer: "B",
        points: 100,
        reveal: "You build a simple web page. It asks 'Were you happy?'. If they click Yes -> Goes to Google. If they click No -> Opens a private email form to the manager. It filters out 1-star reviews before they happen."
      },
      {
        id: "gm_q37",
        question: "Why should you 'Niche Down' as a Local SEO agency?",
        options: { A: "You shouldn't, take any client.", B: "Focusing only on 'Dentists' or 'Gyms' allows you to copy-paste your exact strategy and charge premium expert rates.", C: "It's easier to find domains." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you are 'The SEO guy', you charge ₹5k. If you are 'The premier patient-acquisition agency for Dental Clinics', you can charge ₹30k for the exact same work."
      },
      {
        id: "gm_q38",
        question: "How do you handle a client with multiple locations?",
        options: { A: "Make one big profile.", B: "Create a separate GBP for every physical location, linked to specific 'Location Pages' on their website.", C: "Put all addresses in the description." },
        correctAnswer: "B",
        points: 100,
        reveal: "Each location needs its own unique profile and its own dedicated page on the website (e.g., website.com/mumbai, website.com/delhi) to rank locally in those specific cities."
      },
      {
        id: "gm_q39",
        question: "What is the most effective 'Cold Walk-in' strategy?",
        options: { A: "Handing out business cards.", B: "Walking in as a customer, noticing a flaw (like no NFC card or bad photos), and bringing it up to the owner.", C: "Asking for the manager immediately." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't walk in like a salesman. Buy a coffee. Look at their profile on your phone. Tell the owner, 'I love this place, but your map listing says you are closed right now. I can fix that for you.'"
      },
      {
        id: "gm_q40",
        question: "What is 'White-Labeling'?",
        options: { A: "Making the website white.", B: "Paying a cheaper freelancer to do the actual citation building while you charge the client a premium and keep the profit.", C: "A type of SEO tag." },
        correctAnswer: "B",
        points: 100,
        reveal: "You don't need to manually submit the business to 50 local directories. You pay a freelancer on Fiverr ₹1,000 to do the manual labor, while you charge the client ₹10,000 for 'SEO Optimization'."
      },
      {
        id: "gm_q41",
        question: "How do you handle clients who want 'Instant Results'?",
        options: { A: "Promise them #1 in a week.", B: "Set expectations: Explain that Maps SEO takes 30-90 days to stabilize, but offer them Google Ads for instant traffic while they wait.", C: "Ignore them." },
        correctAnswer: "B",
        points: 100,
        reveal: "Never promise overnight SEO results. Use their impatience to upsell them on managing a small Google Local Search Ads campaign to get the phone ringing immediately."
      },
      {
        id: "gm_q42",
        question: "What is the 'Rank Tracker' screenshot close?",
        options: { A: "Showing them a picture of a car.", B: "Using software like Local Falcon to show them a heat map of where they rank in their city—usually a sea of red—to induce panic.", C: "Showing them Google Analytics." },
        correctAnswer: "B",
        points: 100,
        reveal: "A Local Heat Map shows exactly where they rank on a grid of their city. When they see that they rank #12 everywhere except their own street, they will panic and hire you."
      },
      {
        id: "gm_q43",
        question: "How do you scale your agency beyond yourself?",
        options: { A: "Work 24/7.", B: "Create Standard Operating Procedures (SOPs) for uploading photos and replying to reviews, and hire a Virtual Assistant (VA) to do it.", C: "Buy more computers." },
        correctAnswer: "B",
        points: 100,
        reveal: "You are the salesman and strategist. You should not be uploading photos on a Wednesday afternoon. Document the process and pay a VA to execute the daily maintenance."
      },
      {
        id: "gm_q44",
        question: "What is the ultimate upsell once you rank them #1 on Maps?",
        options: { A: "A new logo.", B: "A complete Website Redesign, because their current site is bleeding the traffic you are sending them.", C: "Business cards." },
        correctAnswer: "B",
        points: 100,
        reveal: "Once you prove your value by getting them traffic, you look at their website and say: 'We got 500 people to click your link, but only 5 called because your site is slow. Let's rebuild it.' Boom, ₹50k upsell."
      },
      {
        id: "gm_q45",
        question: "What is the golden rule of local client retention?",
        options: { A: "Be their friend.", B: "Never let them forget your value. Always communicate the wins.", C: "Give them discounts." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you do your job well, the phone rings. If you don't remind them that YOU are the reason the phone is ringing, they will think they don't need you anymore. Communicate your wins aggressively."
      }
    ]
  }
];