import { 
  Globe, Radio, Target, Cpu, History, Fingerprint, 
  Crosshair, ShoppingCart, Gamepad2, Link as LinkIcon,
  UserCheck, Coins, ShieldCheck, Rocket, TrendingUp, Share2
} from "lucide-react";

export const LOYALTIES_CORE_TECH = [
  { title: "Next.js 14 + Fast Deployment", detail: "Zero-latency navigation. Your app runs on lightning-fast edge infrastructure. We build high-performance sites that rank better and load instantly.", icon: Cpu },
  { title: "Real-time Credit Ledger", detail: "Every credit you spend is tracked. Live dashboards show your PR publication status, marketing reach, and development progress.", icon: History },
  { title: "Premium UI/UX Engine", detail: "High-contrast dark mode, interactive layouts, and mobile-first design. We guarantee a premium look that builds instant trust.", icon: Fingerprint }
];

export const THE_UPGRADES = [
  { id: "01", title: "FREE CUSTOM WEBSITE", subtitle: "Your Digital Foundation", desc: "We build a lightning-fast, 1-3 page informational Next.js website completely for free. Just answer 3 simple questions in our dashboard to get started.", icon: Globe, credits: "0 CREDITS", timeline: "48 Hours", avgResults: "A premium online presence", details: ["Answer 3 simple questions", "We design and code a Next.js site", "Connect your custom domain"] },
  { id: "02", title: "E-COMMERCE UPGRADE", subtitle: "Start Selling Instantly", desc: "Upgrade your free website with a full online store. Includes Stripe payment integration, cart management, and dynamic product pages.", icon: ShoppingCart, credits: "10 CREDITS", timeline: "5 Days", avgResults: "Fully functional online store", details: ["Stripe payment gateway", "Shopping cart and checkout", "Admin dashboard"] },
  { id: "03", title: "UNITY WEBGL & 3D", subtitle: "Immersive Experiences", desc: "Add interactive 3D graphics, product visualizers, or mini-games directly into your website using advanced Unity WebGL integration.", icon: Gamepad2, credits: "20 CREDITS", timeline: "14 Days", avgResults: "High-end user engagement", details: ["Custom Unity WebGL build", "Seamless React embedding", "Mobile-friendly touch controls"] },
  { id: "04", title: "STANDARD PR DISTRIBUTION", subtitle: "Get In The News", desc: "Publish your brand story on 50+ reputable news websites. We draft the article using your provided angle, you approve it with one click, and we distribute it.", icon: Share2, credits: "15 CREDITS", timeline: "3–5 Days", avgResults: "50+ published news links", details: ["Professional PR draft", "One-click approval", "PDF report with live links"] },
  { id: "05", title: "PREMIUM PR (ACCESSWIRE)", subtitle: "Global Authority", desc: "Top-tier press release distribution. Your news goes live on AccessWire UK and syndicates directly to Bloomberg terminals, Yahoo Finance, and MarketWatch.", icon: Radio, credits: "20 CREDITS", timeline: "7 Days", avgResults: "Hits on major financial sites", details: ["Strategic writing", "AccessWire UK submission", "Syndication to Yahoo Finance"] },
  { id: "06", title: "INFLUENCER SURGE", subtitle: "Targeted Attention", desc: "Promote your brand through our curated network of high-intent social media accounts. We match your niche and blast your message to thousands of active users.", icon: Target, credits: "20 CREDITS", timeline: "48 Hours", avgResults: "10k–50k targeted impressions", details: ["Niche matching", "Custom graphic/video created", "Live analytics"] },
];

export const DEPLOYMENT_STEPS = [
  { number: "01", title: "THE ONE-CLICK INTAKE", icon: UserCheck, duration: "2 Minutes", detail: "Log in with Google. Give us your Brand Name, a 1-sentence description, and pick your visual aesthetic. That is all we need to start.", yourRole: "Answer 3 simple questions.", ourRole: "Initialize your project.", checkpoints: ["Account Created", "Intake Completed"] },
  { number: "02", title: "FREE WEBSITE DEPLOYMENT", icon: Globe, duration: "48 Hours", detail: "Our team builds your high-speed, custom Next.js informational website based on your answers. You watch the progress bar fill up in your dashboard.", yourRole: "Relax and track the progress.", ourRole: "Code, design, and deploy your site.", checkpoints: ["Design Locked", "Site Live"] },
  { number: "03", title: "ACQUIRE CREDITS", icon: Coins, duration: "Instant", detail: "Ready to grow? Open the Armory in your dashboard and buy Credits securely via UPI or Card. Credits are instantly added to your transparent ledger.", yourRole: "Select a credit package.", ourRole: "Update your wallet balance.", checkpoints: ["Payment verified", "Credits loaded"] },
  { number: "04", title: "CHOOSE YOUR UPGRADES", icon: ShieldCheck, duration: "5 Minutes", detail: "Use your credits to buy Upgrades (E-commerce, Unity WebGL) or Marketing Campaigns (PR, Influencers). Give us the specific details for the task.", yourRole: "Select the upgrade.", ourRole: "Assign the task to our team.", checkpoints: ["Upgrade selected", "Task initialized"] },
  { number: "05", title: "TRUSTLESS EXECUTION", icon: Rocket, duration: "Varies", detail: "We do the work. You don't need to call us. You just watch the status change in your dashboard from 'In Progress' to 'Published'.", yourRole: "Approve drafts with one click.", ourRole: "Build the tech or distribute.", checkpoints: ["Draft ready", "Live deployment"] },
];

export const SUCCESS_STORIES = [
  { client: "ZEPHYR PAY — Fintech Wallet", result: "PR hits on Yahoo Finance & Bloomberg in 7 Days", quote: "“The dashboard is incredible. I bought 20 credits, ordered the Premium PR, approved the text, and it was live on Bloomberg. No meetings, no emails.”", avatar: "Z", weapons: "Free Site + Premium PR", timeline: "7 days to publication" },
  { client: "NEXUS GAMING — Web3 Studio", result: "Full Unity WebGL integration + 14k visitors", quote: "“Loyalties added a 3D Unity game to our free site in two weeks. Then we used credits for an influencer push. The trustless model is exactly what the industry needs.”", avatar: "N", weapons: "Free Site + Unity WebGL + Influencer Surge", timeline: "21 days to full launch" },
  { client: "VOLT CHARGE — EV Infrastructure", result: "Transitioned to E-commerce seamlessly", quote: "“We started with the free site. Once we were ready to sell chargers online, we clicked the E-commerce upgrade. 5 days later, we were collecting payments.”", avatar: "V", weapons: "Free Site + E-Commerce Upgrade", timeline: "5 days to first sale" }
];

export const FAQ_ITEMS = [
  { q: "Is the website actually free?", a: "Yes. We build a high-quality, 1-to-3 page Next.js informational website for free. We do this because we know once you see the quality of our dashboard and our work, you will use our Credit system to upgrade your site and handle your marketing." },
  { q: "How does the Credit system work?", a: "You buy Credits securely using UPI or cards. You then spend those credits inside the app on Upgrades (like adding E-commerce) or Marketing (like PR distribution). Credits never expire, and you only pay for exactly what you need." },
  { q: "What is 'Trustless Marketing'?", a: "In traditional agencies, you have to trust them to do the work behind closed doors. With Loyalties, everything is tracked in your dashboard. You see the progress bars, you click 'Approve' on PR drafts, and you get the final published links directly in the app. No trust required." },
  { q: "Can you really integrate Unity WebGL?", a: "Yes. Our team specializes in embedding custom Unity 3D builds directly into Next.js websites. This requires the 'Unity WebGL' credit upgrade and takes about 14 days to properly optimize for web performance." },
  { q: "Do I have to talk to anyone on the phone?", a: "No. The entire system is designed to be asynchronous. You provide the info in the app, we execute the work, and you monitor the results. Zero Zoom calls required." },
];