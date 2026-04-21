import { PlaybookModule } from "../playbook-data";

export const resumeGlowupModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE BOT BYPASS (FREE BAIT)
  // ==========================================
  {
    id: "m1",
    title: "Module 1: Bypassing the ATS Bots",
    level: 1, 
    questions: [
      {
        id: "rs_q1",
        question: "What is an ATS (Applicant Tracking System) actually looking for in your resume?",
        options: { A: "Creative graphics.", B: "Keywords that match the Job Description (JD).", C: "A nice profile picture." },
        correctAnswer: "B",
        points: 100,
        reveal: "75% of resumes are never seen by human eyes. The ATS bot scans for specific keywords (e.g., 'React.js', 'B2B Sales'). If your resume doesn't hit a 70% keyword match, it is auto-rejected before a human even logs in."
      },
      {
        id: "rs_q2",
        question: "Why are 2-column or highly 'designed' Canva resumes often a death sentence?",
        options: { A: "They are too colorful.", B: "ATS bots struggle to read multi-column layouts, often scrambling your data into gibberish.", C: "HR managers hate Canva." },
        correctAnswer: "B",
        points: 100,
        reveal: "Bot-friendly resumes must be single-column. When a bot reads a 2-column resume, it often reads from left-to-right across the whole page, mixing your 'Skills' with your 'Experience' and making you look unqualified."
      },
      {
        id: "rs_q3",
        question: "What is the 'White Font' hack (and does it still work)?",
        options: { A: "Putting keywords in white text so humans can't see them.", B: "It's an outdated trick that modern ATS bots now flag as spam/cheating.", C: "Changing the background color." },
        correctAnswer: "B",
        points: 100,
        reveal: "Modern ATS systems (like Workday) flag hidden text. If the bot 'sees' words that the human doesn't, your application is blacklisted for 'manipulation.' Use honest keyword integration instead."
      },
      {
        id: "rs_q4",
        question: "What is the 'Google X-Y-Z' formula for writing work experience?",
        options: { A: "Listing your daily tasks.", B: "Accomplished [X] as measured by [Y], by doing [Z].", C: "X = Salary, Y = Years, Z = Zone." },
        correctAnswer: "B",
        points: 100,
        reveal: "Never write 'Responsible for social media.' Write: 'Increased engagement by 40% (X) as measured by Instagram Insights (Y), by implementing a 3-second hook strategy (Z).' Results get you hired, not responsibilities."
      },
      {
        id: "rs_q5",
        question: "Which file format is the safest for all ATS systems?",
        options: { A: ".PNG image.", B: ".PDF (Standard).", C: ".DOCX (Word)." },
        correctAnswer: "C",
        points: 100,
        reveal: "While most modern systems read PDF, the .DOCX format is still the gold standard for compatibility across old and new bots. If a system looks old, use Word."
      },
      {
        id: "rs_q6",
        question: "What is the 'Top 1/3rd' Rule?",
        options: { A: "Only fill the top 1/3rd of the page.", B: "Your most important skills and biggest win must be in the top 1/3rd because a recruiter only looks at a resume for 6 seconds.", C: "Use 3 colors." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Above the Fold' rule. If a recruiter doesn't see your value in 6 seconds, they won't scroll down. Put your 'Executive Summary' and 'Key Skills' right at the top."
      },
      {
        id: "rs_q7",
        question: "How should you name your resume file before uploading?",
        options: { A: "Resume_Final_v2.pdf", B: "Name_Role_Company.pdf", C: "My_Resume.pdf" },
        correctAnswer: "B",
        points: 100,
        reveal: "Professionalism starts with the file name. 'Rahul_ReactDev_Google.pdf' shows you are organized and helps the recruiter find your file in their massive 'Downloads' folder instantly."
      },
      {
        id: "rs_q8",
        question: "Should you include your full home address?",
        options: { A: "Yes, for security.", B: "No, only City and State are needed to protect privacy and save space.", C: "Only if you live near the office." },
        correctAnswer: "B",
        points: 100,
        reveal: "Recruiters only need to know your time zone and if you are local. A full address is a privacy risk and takes up a whole line that could be used for a skill keyword."
      },
      {
        id: "rs_q9",
        question: "What is a 'Skills Cloud'?",
        options: { A: "A drawing of skills.", B: "A dedicated section of 10-15 bulleted keywords that match the JD exactly.", C: "Storing your resume in the cloud." },
        correctAnswer: "B",
        points: 100,
        reveal: "A skills cloud ensures the bot finds what it's looking for. Use hard skills (Python, SEO, Figma) rather than soft skills (Team player, Hard worker) which bots usually ignore."
      },
      {
        id: "rs_q10",
        question: "What is 'The PDF Link' trap?",
        options: { A: "Linking to your Instagram.", B: "Including un-clickable or broken links to your portfolio.", C: "Making the PDF too large." },
        correctAnswer: "B",
        points: 100,
        reveal: "Recruiters won't copy-paste a URL. Ensure your Portfolio and LinkedIn links are 'Hyperlinked' inside the PDF. If they have to work to see your work, they won't."
      },
      {
        id: "rs_q11",
        question: "How do you handle 'Gaps' in your resume?",
        options: { A: "Lie about the dates.", B: "Label the gap as 'Freelance Projects' or 'Skill Upskilling' and list what you learned/built during that time.", C: "Leave the gap blank." },
        correctAnswer: "B",
        points: 100,
        reveal: "A gap with zero explanation looks like a red flag. A gap labeled 'Self-Directed Learning: Full-Stack Development' looks like initiative."
      },
      {
        id: "rs_q12",
        question: "What is the 'Action Verb' rule?",
        options: { A: "Using verbs like 'Doing'.", B: "Starting every bullet point with a strong action verb like 'Spearheaded', 'Engineered', or 'Architected'.", C: "Using passive voice." },
        correctAnswer: "B",
        points: 100,
        reveal: "Action verbs convey leadership and ownership. 'Helped with a team project' is weak. 'Collaborated on a cross-functional project to reduce cost by 15%' is strong."
      },
      {
        id: "rs_q13",
        question: "Why should you use 'Reverse Chronological' order?",
        options: { A: "To show your oldest job first.", B: "Recruiters care most about your RECENT experience; showing your current role at the top is the industry standard.", C: "It's easier to write." },
        correctAnswer: "B",
        points: 100,
        reveal: "Your internship in 2018 doesn't matter as much as your job in 2024. Always list your most recent experience first to show your current skill level."
      },
      {
        id: "rs_q14",
        question: "What is a 'Functional Resume' and when should you use it?",
        options: { A: "A resume that works.", B: "A layout that focuses on skills rather than timeline—useful if you are changing careers completely.", C: "A resume with no text." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you were a teacher but want to be a Coder, use a Functional layout. Highlight your 'Coding Projects' at the top, and put your teaching history at the very bottom."
      },
      {
        id: "rs_q15",
        question: "What is the 'Hinglish' context for Indian remote jobs?",
        options: { A: "Write the resume in Hinglish.", B: "Understand that Indian HRs often value 'Certifications' (Udemy/Coursera) higher than US startups do.", C: "Mention your school grades." },
        correctAnswer: "B",
        points: 100,
        reveal: "In the Indian corporate market, visible proof like certificates and marks often acts as a trust signal. For US Startups, focus 100% on projects and 'Proof of Work'."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: THE PROOF OF WORK (PAYWALL)
  // ==========================================
  {
    id: "m2",
    title: "Module 2: Portfolio & Proof of Work",
    level: 2, 
    questions: [
      {
        id: "rs_q16",
        question: "What is the 'Show, Don't Tell' rule for Portfolios?",
        options: { A: "Writing about your skills.", B: "Providing a live URL or a Loom video walkthrough of a project you actually built.", C: "Attaching a photo of yourself." },
        correctAnswer: "B",
        points: 100,
        reveal: "A claim without a link is just a rumor. A live link to a project (even a simple one) proves you can actually execute the skills you listed on your resume."
      },
      {
        id: "rs_q17",
        question: "What is a 'Loom Portfolio'?",
        options: { A: "A website made on Loom.", B: "A 2-minute video recording of your screen where you explain your best project to the recruiter.", C: "A type of resume." },
        correctAnswer: "B",
        points: 100,
        reveal: "Startups are moving to 'Video First.' Sending a link to a 2-minute video where you explain *how* you solved a problem is 10x more powerful than a static PDF. It proves your communication skills."
      },
      {
        id: "rs_q18",
        question: "What is 'GitHub Grooming'?",
        options: { A: "Cleaning your computer.", B: "Ensuring your GitHub 'green squares' show recent activity and your project READMEs are well-documented.", C: "Deleting old code." },
        correctAnswer: "B",
        points: 100,
        reveal: "For developers, GitHub is the real resume. If your README says 'Coming soon' or has no description, the recruiter assumes you are lazy. A good README explains the 'Why' and 'How' of the code."
      },
      {
        id: "rs_q19",
        question: "How do you build a portfolio if you have 'No Experience'?",
        options: { A: "Wait for someone to hire you.", B: "Ghost-Projects: Pick a real company and redesign their landing page or fix a bug for free to show what you *could* do.", C: "Lie." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is the ultimate 'Hustle' move. You don't need permission to work. Build a 'Concept Project' for a brand like Zomato or Nike. It shows initiative and high-level thinking."
      },
      {
        id: "rs_q20",
        question: "What is 'Social Proof' for a freelancer resume?",
        options: { A: "Follower count.", B: "Screenshots of positive client feedback or testimonials from LinkedIn.", C: "A picture at a party." },
        correctAnswer: "B",
        points: 100,
        reveal: "Trust is the hardest thing to build online. Including a 'What Clients Say' section with real screenshots from WhatsApp or Upwork acts as a 'Trust Accelerator'."
      },
      {
        id: "rs_q21",
        question: "Why should your portfolio start with a 'Case Study' rather than just a Gallery?",
        options: { A: "Recruiters like reading.", B: "A Case Study explains the PROBLEM, the SOLUTION, and the RESULT. It shows you understand business goals.", C: "Galleries are old." },
        correctAnswer: "B",
        points: 100,
        reveal: "Designers often just show 'pretty pictures.' A Hacker shows: 'Client was losing 20% on checkout -> I redesigned the button flow -> Conversions increased by 5%.' That gets you paid."
      },
      {
        id: "rs_q22",
        question: "What is the 'Clean Link' strategy?",
        options: { A: "Using a custom domain (e.g., yourname.com) instead of a messy long Wix/hosting URL.", B: "Deleting browser history.", C: "Using only bit.ly links." },
        correctAnswer: "A",
        points: 100,
        reveal: "A custom domain costs ₹800/year but increases your perceived value by ₹10,000. It shows you are an 'Entity', not just a random applicant."
      },
      {
        id: "rs_q23",
        question: "How many projects should be in a 'God-Tier' portfolio?",
        options: { A: "50 projects.", B: "3-5 high-quality, deep-dive projects.", C: "Only 1." },
        correctAnswer: "B",
        points: 100,
        reveal: "Recruiters have no time. They will only click one link. If you have 50 average projects, you look average. If you have 3 absolute bangers, you look like an expert."
      },
      {
        id: "rs_q24",
        question: "What is the 'Contact Friction' rule?",
        options: { A: "Making people fill out a long form.", B: "Having your Email and WhatsApp link visible on every single page of your portfolio.", C: "Not giving your number." },
        correctAnswer: "B",
        points: 100,
        reveal: "If a recruiter has to look for your email, you've already lost. Make it one-click simple for them to reach out the moment they are impressed."
      },
      {
        id: "rs_q25",
        question: "What is an 'Iterative Portfolio'?",
        options: { A: "A portfolio about loops.", B: "Updating your portfolio every time you learn a new micro-skill or finish a minor task.", C: "Changing the font daily." },
        correctAnswer: "B",
        points: 100,
        reveal: "Don't wait for a 'Big Launch.' If you learned how to use Framer today, add a small section to your portfolio today. It keeps the site 'Fresh' and your skills updated."
      },
      {
        id: "rs_q26",
        question: "Why should you include 'Personal Interests' in your Portfolio?",
        options: { A: "To talk about your dog.", B: "To build a human connection; it makes you memorable (e.g., 'The Designer who also does MMA').", C: "It's a requirement." },
        correctAnswer: "B",
        points: 100,
        reveal: "In remote work, 'Culture Fit' is huge. Being a human with hobbies makes you a real person to a team sitting 5,000 miles away."
      },
      {
        id: "rs_q27",
        question: "What is the 'Mobile Test' for your portfolio site?",
        options: { A: "Checking it on your laptop.", B: "Ensuring it loads perfectly on a smartphone, as many recruiters browse LinkedIn/Portfolios during commutes.", C: "Testing your signal." },
        correctAnswer: "B",
        points: 100,
        reveal: "If your portfolio is a desktop-only masterpiece but breaks on a phone, you've excluded 50% of your potential opportunities."
      },
      {
        id: "rs_q28",
        question: "What is 'Stack Ranking' your skills?",
        options: { A: "Listing them alphabetically.", B: "Putting your most 'Profitable' and 'In-Demand' skills at the top of your list.", C: "Listing them by difficulty." },
        correctAnswer: "B",
        points: 100,
        reveal: "If you know HTML and AI-prompting, put AI-prompting at the top. It's rarer and commands a higher salary. Don't hide your 'Power Skills' in a list of basics."
      },
      {
        id: "rs_q29",
        question: "What is the 'Tech Stack' badge system?",
        options: { A: "Using logos instead of text for your skills.", B: "It's better to use text keywords so the portfolio is searchable, with small icons for visual flair.", C: "Buying actual badges." },
        correctAnswer: "B",
        points: 100,
        reveal: "Searchability is key. If you use a 'React' logo image, a text-search (Ctrl+F) won't find it. Always use text for skills, then add the logo next to it."
      },
      {
        id: "rs_q30",
        question: "What is the 'Post-Submission' protocol?",
        options: { A: "Wait and pray.", B: "Sending a personalized 'I just applied' message to the hiring manager on LinkedIn with a 1-sentence value prop.", C: "Applying to 10 more jobs." },
        correctAnswer: "B",
        points: 100,
        reveal: "Applying is 50% of the work. Connecting is the other 50%. A polite note like 'Hey, I just applied for X role and loved your recent post on Y' moves your resume to the top of the pile."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: THE HIGH-TICKET SERVICE (PAYWALL)
  // ==========================================
  {
    id: "m3",
    title: "Module 3: Monetizing the Glowup Service",
    level: 3, 
    questions: [
      {
        id: "rs_q31",
        question: "How do you find your first 'Resume Glowup' clients?",
        options: { A: "Run ads.", B: "Find people on LinkedIn posting 'I'm looking for a job' and offer a free 3-point audit of their current resume.", C: "Post on Fiverr." },
        correctAnswer: "B",
        points: 100,
        reveal: "Direct outreach to people in 'Pain' (unemployed) is the fastest way. A free 2-minute Loom audit proving their resume is 'Bot-Broken' creates instant demand for your paid service."
      },
      {
        id: "rs_q32",
        question: "What is the 'Package' pricing strategy for this niche?",
        options: { A: "₹200 for a resume.", B: "Tiered pricing: ₹999 for Resume, ₹2,499 for Resume + Portfolio, ₹4,999 for Full Personal Branding.", C: "Hourly consulting." },
        correctAnswer: "B",
        points: 100,
        reveal: "Packages allow you to increase your 'Average Order Value.' Most people need more than just a resume—they need a cohesive online identity."
      },
      {
        id: "rs_q33",
        question: "What is 'LinkedIn Profile SEO'?",
        options: { A: "Adding hashtags to posts.", B: "Optimizing your Headline and 'About' section with keywords so recruiters find you when they search for 'Graphic Designer Pune'.", C: "Getting more likes." },
        correctAnswer: "B",
        points: 100,
        reveal: "Recruiters use LinkedIn like a search engine. If your headline is just 'Student at XYZ College,' you are invisible. Change it to 'UI/UX Designer | Figma | Webflow | Landing Page Specialist'."
      },
      {
        id: "rs_q34",
        question: "How do you 'Upsell' a Resume client to a Portfolio client?",
        options: { A: "Tell them their resume is bad.", B: "Say: 'Your resume gets you the interview, but your portfolio closes the deal. Let's build a one-page site to showcase your proof.'", C: "Give a 50% discount." },
        correctAnswer: "B",
        points: 100,
        reveal: "Position the Portfolio as the 'Closer.' A resume is just a ticket to the game; the portfolio is the winning goal. It's a natural and logical next step for the client."
      },
      {
        id: "rs_q35",
        question: "What is 'The Recommendation Loop'?",
        options: { A: "Asking friends for likes.", B: "Trading recommendations with former colleagues to populate the 'Recommendations' section of your LinkedIn profile.", C: "Paying for reviews." },
        correctAnswer: "B",
        points: 100,
        reveal: "LinkedIn recommendations are permanent trust signals. Reach out to 5 people you've worked with, leave them a great review first, and 4/5 will instinctively leave one for you. It's the 'Law of Reciprocity'."
      },
      {
        id: "rs_q36",
        question: "What is 'Job-Board Hijacking'?",
        options: { A: "Hacking a website.", B: "Finding a job post on LinkedIn, then going to the company website to apply directly through their 'Careers' page for a higher chance of being seen.", C: "Spamming the CEO." },
        correctAnswer: "B",
        points: 100,
        reveal: "LinkedIn 'Easy Apply' results in 1,000+ applicants. The company's own portal might only have 50. You instantly increase your odds by 20x just by changing where you click 'Submit'."
      },
      {
        id: "rs_q37",
        question: "Why should you never use 'Progress Bars' for skills (e.g., 80% Photoshop)?",
        options: { A: "They are ugly.", B: "They are subjective and highlight what you DON'T know. 80% means you are 20% bad. Use labels like 'Proficient' or 'Expert' instead.", C: "Bots can't read them." },
        correctAnswer: "B",
        points: 100,
        reveal: "Skill bars are a trap. What does 80% mean? Who is 100%? It tells the recruiter you are an amateur. Use 'Professional Proficiency' or 'Expert-level' to sound like a specialist."
      },
      {
        id: "rs_q38",
        question: "What is the 'Reverse Resume' technique for content?",
        options: { A: "Writing backwards.", B: "Posting your projects on LinkedIn and asking 'Which company needs this solved?' to attract recruiters to YOU.", C: "Reading your resume on a video." },
        correctAnswer: "B",
        points: 100,
        reveal: "Inbound is better than Outbound. If you post 'I just built a tool that saves 2 hours of data entry,' the hiring managers will come to you. You are the prize, not the petitioner."
      },
      {
        id: "rs_q39",
        question: "How do you handle 'Negotiation' for a client's salary?",
        options: { A: "Tell them to accept the first offer.", B: "Never give a number first; ask for the budget range and provide 'Market Data' to justify a higher ask.", C: "Ask for as much as possible." },
        correctAnswer: "B",
        points: 100,
        reveal: "He who speaks first loses. Train your clients to say: 'I'm more focused on the role fit, but what is the budgeted range for this position?'"
      },
      {
        id: "rs_q40",
        question: "What is the 'Social Media Audit' service?",
        options: { A: "Checking their followers.", B: "Cleaning up a client's public Instagram/Twitter so they don't have unprofessional posts that might scare off HR.", C: "Deleting their accounts." },
        correctAnswer: "B",
        points: 100,
        reveal: "Recruiters WILL Google you. If your public Twitter is full of toxic arguments, you won't get hired at a top firm. Selling a 'Digital Presence Cleanup' is a high-value niche service."
      },
      {
        id: "rs_q41",
        question: "What is the 'Referral Bounty' model for you?",
        options: { A: "Charging the client a fee if they get the job.", B: "Taking a percentage of the client's first month's salary as a success fee (Legal in some jurisdictions).", C: "Asking for a tip." },
        correctAnswer: "B",
        points: 100,
        reveal: "Performance-based pay aligns your success with theirs. If you get someone a ₹1 Lakh/month job, they will happily pay you ₹10k for the 'Glowup' that made it happen."
      },
      {
        id: "rs_q42",
        question: "Why is 'The Thank You Note' still mandatory?",
        options: { A: "It's polite.", B: "It's one last chance to 're-hook' the recruiter by mentioning something specific from the interview and solving a doubt they had.", C: "To ask when you start." },
        correctAnswer: "B",
        points: 100,
        reveal: "A thank you note isn't just manners; it's a sales follow-up. 'I thought more about your question on X, and here is how I'd solve it...' proves you are already thinking about the job."
      },
      {
        id: "rs_q43",
        question: "What is 'White-Label' Resume Writing?",
        options: { A: "Using white paper.", B: "Partnering with a college or bootcamp to write the resumes for all their graduates under their brand.", C: "Using a pseudonym." },
        correctAnswer: "B",
        points: 100,
        reveal: "B2B scaling. Instead of finding 100 students, find 1 College Principal. Glow up their top 50 students for a bulk fee. It's guaranteed high-volume revenue."
      },
      {
        id: "rs_q44",
        question: "How do you 'Proofread' like a machine?",
        options: { A: "Reading it once.", B: "Reading the resume out loud, backwards, to find spelling errors that your brain usually 'skips over'.", C: "Using Spellcheck only." },
        correctAnswer: "B",
        points: 100,
        reveal: "A single typo in an email address or a major skill makes you look 'Detail-Illiterate.' Reading backwards forces your brain to focus on every individual word."
      },
      {
        id: "rs_q45",
        question: "What is the golden rule of Career Hacking?",
        options: { A: "Apply to 100 jobs a day.", B: "Become a person of value. A resume is just paper; your 'Proof of Work' is what builds the empire.", C: "Get a degree." },
        correctAnswer: "B",
        points: 100,
        reveal: "The world doesn't care what you studied; it cares what you can BUILD. Use your resume and portfolio to shout your value, and the market will reward you."
      }
    ]
  }
];