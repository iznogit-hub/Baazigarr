import { PlaybookModule } from "../playbook-data";

export const igBlueprintModules: PlaybookModule[] = [
  // ==========================================
  // LEVEL 1: THE FIRST 3 SECONDS (FREE BAIT)
  // ==========================================
  {
    id: "m1",
    title: "Module 1: The First 3 Seconds (Retention Matrix)",
    level: 1, // Free Module
    questions: [
      {
        id: "ig_q1",
        question: "Instagram operates on a ruthless binary system in the first 3 seconds of a Reel. What is it?",
        options: { A: "Like or Comment", B: "Stay or Swipe", C: "Follow or Ignore" },
        correctAnswer: "B",
        points: 100,
        reveal: "The algorithm does not watch your video; it watches the user's thumb. If the thumb swipes before 3 seconds, your video's 'retention score' tanks, and Instagram kills your reach instantly."
      },
      {
        id: "ig_q2",
        question: "During the 15-Minute 'Analytical Scroll' research phase, what is the most important thing to do?",
        options: { A: "Watch for entertainment.", B: "Screen-record your phone to audit your thumb.", C: "Leave comments to boost the algorithm." },
        correctAnswer: "B",
        points: 100,
        reveal: "Watch like a scientist. Screen-recording allows you to audit your own psychology and figure out exactly what visual triggers forced you to stop scrolling."
      },
      {
        id: "ig_q3",
        question: "Where is the most efficient place to store the 'God-Tier' hooks you find during research?",
        options: { A: "Your phone's camera roll.", B: "A dedicated 'Saved' folder on IG.", C: "A WhatsApp group." },
        correctAnswer: "B",
        points: 100,
        reveal: "Do not waste your phone's storage. Create a dedicated Saved folder. Before you shoot any new Reel, spend 2 minutes looking at this folder to calibrate your brain to high-retention content."
      },
      {
        id: "ig_q4",
        question: "Why must you study Reels in your niche that have LESS than 1,000 views?",
        options: { A: "To leave hate comments.", B: "To steal their ideas.", C: "To identify exactly what kills retention." },
        correctAnswer: "C",
        points: 100,
        reveal: "You learn more from failure than success. Find local creators who are failing. Notice their slow breathing, 'Hey guys' intros, and terrible lighting. Write down their mistakes so you never repeat them."
      },
      {
        id: "ig_q5",
        question: "Which of these text hooks will statistically keep viewers watching the longest?",
        options: { A: "Stop wasting ₹500 on this mistake...", B: "Here is a quick tutorial on...", C: "My daily vlog in Meerut Part 4..." },
        correctAnswer: "A",
        points: 100,
        reveal: "A wins every time. Human psychology is biologically wired to avoid danger and loss. A 'Negative Frame' hook triggers an instant survival response, forcing them to watch so they don't make the mistake."
      },
      {
        id: "ig_q6",
        question: "You’re shooting in a dark room with one window. Where do you stand?",
        options: { A: "Window behind you.", B: "Facing the window.", C: "Window to your side." },
        correctAnswer: "B",
        points: 100,
        reveal: "Natural light is your best friend. Facing the window fills your eyes with 'catchlights,' making you look more trustworthy. A window behind you turns you into a dark silhouette."
      },
      {
        id: "ig_q7",
        question: "Why does your video quality look 'flickery' or cheap when you move your hands?",
        options: { A: "Low battery.", B: "Dirty lens.", C: "The camera is auto-adjusting exposure." },
        correctAnswer: "C",
        points: 100,
        reveal: "Hold down on your face on the screen until 'AE/AF Lock' appears. This locks the exposure so the lighting stays consistent, even if you move. No more cheap flickering."
      },
      {
        id: "ig_q8",
        question: "Where is the absolute WORST place to put your hook text?",
        options: { A: "Top Middle.", B: "Center.", C: "Bottom Right." },
        correctAnswer: "C",
        points: 100,
        reveal: "The bottom and right sides are the 'Dead Zone.' The IG caption and 'Like' buttons will cover your text entirely. Keep your hooks in the top 1/3rd of the frame."
      },
      {
        id: "ig_q9",
        question: "In the first 3 seconds of a viral Reel, how many times does the visual usually change?",
        options: { A: "Zero.", B: "Once.", C: "At least twice." },
        correctAnswer: "C",
        points: 100,
        reveal: "Retention is a battle against boredom. By zooming in or changing the angle twice in 3 seconds (The Cut Count), you 'reset' the viewer's brain and keep them locked in."
      },
      {
        id: "ig_q10",
        question: "Why is 'Hinglish' better than pure English for an Indian creator audience?",
        options: { A: "It's easier to type.", B: "It maximizes relatability in Tier 2/3 cities while keeping premium ad rates.", C: "The algorithm prefers it." },
        correctAnswer: "B",
        points: 100,
        reveal: "Pure English feels like a textbook; pure Hindi might limit your premium ad rates. Hinglish is how India talks. It’s the language of the streets and the boardroom."
      },
      {
        id: "ig_q11",
        question: "What is the 'Word Economy' rule for your script?",
        options: { A: "Use big vocabulary.", B: "Write the script, then delete 30% of the words.", C: "Talk as fast as possible." },
        correctAnswer: "B",
        points: 100,
        reveal: "Attention is currency. If you can say it in 5 words, do not use 8. Write your script, then ruthlessly delete 30% of the filler words. Make it punchy."
      },
      {
        id: "ig_q12",
        question: "What should you physically do when you hit the 'Record' button?",
        options: { A: "Smile and wave.", B: "Stay silent for 2 seconds, deliver the line, stay silent for 2 seconds.", C: "Start talking immediately." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is called 'Handle Room'. It gives you clean padding to make razor-sharp cuts in CapCut later without chopping off the first letter of your sentence."
      },
      {
        id: "ig_q13",
        question: "What is the 'Action-in-Motion' technique?",
        options: { A: "Dancing to music.", B: "Starting the video while physically moving (walking in, sitting down).", C: "Using a drone." },
        correctAnswer: "B",
        points: 100,
        reveal: "A static body is boring. If the first frame shows you actively walking into the shot or sitting down abruptly, the viewer's brain instantly wants to know what you are doing."
      },
      {
        id: "ig_q14",
        question: "How much energy should you use when speaking to the camera?",
        options: { A: "Normal speaking voice.", B: "Whispering.", C: "120% of your normal energy." },
        correctAnswer: "C",
        points: 100,
        reveal: "Camera lenses and smartphone mics absorb energy. If you speak normally, you look dead on screen. You must project at 120% energy to look 'normal and engaging' on video."
      },
      {
        id: "ig_q15",
        question: "What is the 'Mute Test'?",
        options: { A: "Uploading the video without sound.", B: "Watching your edited video on mute to see if the visuals and text still tell the story.", C: "Testing your phone speakers." },
        correctAnswer: "B",
        points: 100,
        reveal: "Over 60% of users start scrolling with their sound off. If your text hooks and visuals don't make sense on mute, they will swipe past you before turning the volume up."
      }
    ]
  },

  // ==========================================
  // LEVEL 2: MICRO-EDITING & CAPCUT SECRETS (PAYWALL)
  // ==========================================
  {
    id: "m2",
    title: "Module 2: The CapCut Micro-Editing Matrix",
    level: 2, 
    questions: [
      {
        id: "ig_q16",
        question: "What is the 'Breath Cut'?",
        options: { A: "Breathing deeply before speaking.", B: "Slicing out the audible inhale between sentences in the editor.", C: "A type of transition." },
        correctAnswer: "B",
        points: 100,
        reveal: "Dead air kills retention. If you take a sharp, audible breath between your hook and the main content, you lose viewers. Slice the breath out completely in CapCut."
      },
      {
        id: "ig_q17",
        question: "How do you create an 'Artificial Momentum' zoom in CapCut?",
        options: { A: "Use the Zoom effect from the menu.", B: "Add a keyframe at 0:00 and another at 0:03, zooming the video by 5%.", C: "Move the phone closer to your face while recording." },
        correctAnswer: "B",
        points: 100,
        reveal: "A slow, 5% artificial zoom created with keyframes tricks the eye into thinking there is constant motion, keeping the viewer subconsciously locked into the frame."
      },
      {
        id: "ig_q18",
        question: "What is the optimal color for a text hook to maximize readability and click-through?",
        options: { A: "White text, no background.", B: "Yellow text with a heavy Black stroke/shadow.", C: "Neon Green." },
        correctAnswer: "B",
        points: 100,
        reveal: "Yellow and Black offer the highest contrast ratio for the human eye (it's why caution signs use it). Heavy fonts like Impact or Proxima Nova with this color scheme demand attention."
      },
      {
        id: "ig_q19",
        question: "When adding B-roll (a screenshot or stock clip) to break the pattern, how long should it stay on screen?",
        options: { A: "3 seconds.", B: "Until you finish talking.", C: "Half a second to 1.5 seconds maximum." },
        correctAnswer: "C",
        points: 100,
        reveal: "B-roll is a 'Pattern Reset'. If it stays on screen too long, it gets boring. Flashing it for 0.5 seconds resets the viewer's visual attention span like a dopamine hit."
      },
      {
        id: "ig_q20",
        question: "Why should you turn OFF 'Smart HDR' on your iPhone before shooting?",
        options: { A: "It drains the battery.", B: "Instagram compresses HDR poorly, making the video look blown out and fake.", C: "It makes the file size too small." },
        correctAnswer: "B",
        points: 100,
        reveal: "HDR looks great on your phone, but Instagram's compression algorithm ruins it, turning your skin grey or overly bright. Shoot in standard 1080p at 60fps for the cleanest upload."
      },
      {
        id: "ig_q21",
        question: "What auditory trick should happen EXACTLY when your text hook pops up on screen?",
        options: { A: "A loud explosion sound.", B: "A subtle 'Whoosh' or 'Pop' sound effect.", C: "Total silence." },
        correctAnswer: "B",
        points: 100,
        reveal: "Pairing a visual element (text appearing) with a subtle auditory trigger (a whoosh) creates a multisensory hook that significantly increases brain engagement."
      },
      {
        id: "ig_q22",
        question: "How do you do the 'Loop Hack' correctly?",
        options: { A: "Make the video exactly 5 seconds long.", B: "Ensure your final sentence naturally connects into the first sentence of the video.", C: "Ask them to watch it again." },
        correctAnswer: "B",
        points: 100,
        reveal: "Example: Ending with 'And that is exactly why...' and the video loops back to the start: '...You are losing money.' They watch the first 2 seconds again before realizing it looped, spiking your watch time."
      },
      {
        id: "ig_q23",
        question: "When using Auto-Captions, what must you manually do?",
        options: { A: "Make the text as small as possible.", B: "Highlight 'trigger words' (e.g., ₹10k, BANNED, SECRET) in a different color.", C: "Translate them to pure Hindi." },
        correctAnswer: "B",
        points: 100,
        reveal: "A wall of white text is boring. Manually changing the color of emotional or monetary trigger words forces the eye to track the text, increasing retention."
      },
      {
        id: "ig_q24",
        question: "What is the 'Millisecond Chop' technique?",
        options: { A: "Cutting the video exactly at 60 seconds.", B: "Cutting the start of the clip to the exact millisecond before your audio waveform spikes.", C: "Speeding the video up to 2x." },
        correctAnswer: "B",
        points: 100,
        reveal: "Pinch zoom on the CapCut audio timeline. If there is even 0.2 seconds of silence before you speak, cut it. You must start mid-breath on frame 1."
      },
      {
        id: "ig_q25",
        question: "How do you achieve a 'Premium Color Grade' on cheap Android footage?",
        options: { A: "Use an Instagram filter.", B: "Bump Contrast by 10%, Sharpen by 15%, and Saturation by 5% in the editor.", C: "Turn the brightness all the way up." },
        correctAnswer: "B",
        points: 100,
        reveal: "Adding a little contrast and specifically 15% sharpening removes the 'soft' look of cheap lenses, making the footage look crisp and expensive."
      },
      {
        id: "ig_q26",
        question: "When mixing Trending Audio with your voiceover, what is the golden ratio?",
        options: { A: "Trending Audio 50%, Voice 50%.", B: "Trending Audio 5%, Voice 100%.", C: "Trending Audio 100%, Voice 0%." },
        correctAnswer: "B",
        points: 100,
        reveal: "Trending audio gets you algorithmic favor, but if it drowns out your voice, people swipe. Set the music to 5-8% volume so it's a subconscious vibe, not a distraction."
      },
      {
        id: "ig_q27",
        question: "What is the 'Cover Frame' check?",
        options: { A: "Checking if you have a phone cover.", B: "Ensuring the very first frame of the video has your face clear and the hook text fully visible.", C: "Adding a black frame at the start." },
        correctAnswer: "B",
        points: 100,
        reveal: "Instagram often uses the first frame as the thumbnail on your grid and explore page. If it's a blurry transition frame, nobody will click it."
      },
      {
        id: "ig_q28",
        question: "How long should text overlays (like a list of tips) stay on screen?",
        options: { A: "Long enough to read it slowly.", B: "Slightly FASTER than it takes to read normally.", C: "10 seconds." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is a sneaky hack. If the text disappears slightly too fast, the user will instinctively tap the screen to pause the video, or re-watch it to read it. Both actions heavily boost algorithmic ranking."
      },
      {
        id: "ig_q29",
        question: "Why should you never upload directly from CapCut to Instagram?",
        options: { A: "CapCut charges a fee.", B: "It compresses the file twice, ruining quality.", C: "Instagram hates CapCut." },
        correctAnswer: "B",
        points: 100,
        reveal: "Save the 1080p file to your phone's gallery first. Open it to check for audio sync drift, then upload natively through the Instagram app using 'Upload at Highest Quality' in settings."
      },
      {
        id: "ig_q30",
        question: "What is the maximum amount of time a static shot (no zoom, no text change, no b-roll) should stay on screen?",
        options: { A: "10 seconds.", B: "5 seconds.", C: "2.5 seconds." },
        correctAnswer: "C",
        points: 100,
        reveal: "In 2024, the human brain zones out after 2.5 seconds of static visuals. If you haven't changed the angle, added text, or popped a sound effect by second 3, you are losing viewers."
      }
    ]
  },

  // ==========================================
  // LEVEL 3: THE MONETIZATION EMPIRE (PAYWALL)
  // ==========================================
  {
    id: "m3",
    title: "Module 3: Shadowbans, Growth & The 'Jugaad' Monetization",
    level: 3, 
    questions: [
      {
        id: "ig_q31",
        question: "What is the purpose of the Reel Caption in 2024?",
        options: { A: "To write your life story.", B: "To stuff it with 50 hashtags.", C: "To act as SEO (Search Engine Optimization) so your video ranks in Instagram Search." },
        correctAnswer: "C",
        points: 100,
        reveal: "Instagram is becoming a search engine. Write 3-4 sentences in the caption containing exact keywords people search for (e.g., 'Best cafe in Delhi', 'Freelance jobs 2024')."
      },
      {
        id: "ig_q32",
        question: "How do you check if your account is actually 'Shadowbanned'?",
        options: { A: "Look at your views.", B: "Go to Settings > Account Status > What can be recommended.", C: "Ask your followers." },
        correctAnswer: "B",
        points: 100,
        reveal: "Stop guessing. Instagram explicitly tells you now. If you have a strike in 'Account Status', your content will not be pushed to non-followers. Delete the offending video immediately."
      },
      {
        id: "ig_q33",
        question: "If your account is 'dead' (stuck at 200 views for months), what is the fastest way to warm it up?",
        options: { A: "Buy fake followers.", B: "Post 5 times a day.", C: "Engage natively for 15 mins a day with accounts in your exact niche before posting." },
        correctAnswer: "C",
        points: 100,
        reveal: "This is 'IP Warming'. You must prove to the algorithm you are a real human interested in a specific niche. Leave genuine comments on bigger creators' posts right before you drop your own video."
      },
      {
        id: "ig_q34",
        question: "What is the 'ManyChat' Lead Magnet funnel?",
        options: { A: "A virus.", B: "Telling users 'Comment the word PDF and I will DM you the link', using an auto-responder to capture leads.", C: "Buying a bot to like photos." },
        correctAnswer: "B",
        points: 100,
        reveal: "Link in bio is dead. Tell them to comment a specific word. Use a free tool like ManyChat to auto-DM them the link. The massive flood of comments tells IG your video is highly engaging, pushing it viral while you collect emails."
      },
      {
        id: "ig_q35",
        question: "How do you monetize a small audience of 2,000 local followers?",
        options: { A: "Wait for Nike to sponsor you.", B: "Pitch local cafes/gyms for free services in exchange for a dedicated Reel.", C: "Sell merch." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is the Micro-Clout Jugaad. 2,000 local followers is more valuable to a Meerut cafe than 2M global followers. Walk in, show your local analytics, and get free food or a ₹5k retainer."
      },
      {
        id: "ig_q36",
        question: "When should you reply to comments on a newly posted Reel?",
        options: { A: "The next day.", B: "Within the first 30 minutes of posting.", C: "Never." },
        correctAnswer: "B",
        points: 100,
        reveal: "The 'Golden Window'. Early engagement signals 'velocity' to the algorithm. Reply with questions to spark a conversation thread, artificially doubling your comment count."
      },
      {
        id: "ig_q37",
        question: "What is the 'Story Bridge' technique?",
        options: { A: "Posting your reel to your story with a sticker over it.", B: "Telling a 3-part story over 3 days.", C: "Posting a poll." },
        correctAnswer: "A",
        points: 100,
        reveal: "Share your new Reel to your Story, but place a 'New Post' sticker directly over the text hook. It creates curiosity, forcing your existing followers to tap through and watch the actual Reel."
      },
      {
        id: "ig_q38",
        question: "What is the optimal number of hashtags to use today?",
        options: { A: "30.", B: "None.", C: "3 to 5 hyper-relevant niche tags." },
        correctAnswer: "C",
        points: 100,
        reveal: "Hashtags don't guarantee reach anymore; they categorize content. Spamming 30 tags confuses the AI. Use 3-5 highly specific tags (e.g., #DelhiStartups instead of #Business) so IG knows exactly who to show it to."
      },
      {
        id: "ig_q39",
        question: "How do you identify a 'Trending Audio' early?",
        options: { A: "Listen to the radio.", B: "Look for an upward-pointing arrow next to the audio track on Reels with less than 10k uses.", C: "Use songs with 1 Million+ uses." },
        correctAnswer: "B",
        points: 100,
        reveal: "If a track has 1M uses, the trend is already dead. Find audios with the 'Trending Arrow' that only have 2k to 8k uses. You ride the wave as it goes viral."
      },
      {
        id: "ig_q40",
        question: "What is the 'Pinned Post Funnel'?",
        options: { A: "Pinning your highest viewed video.", B: "Pinning a 3-part series that explains exactly who you are, what you sell, and social proof.", C: "Pinning a meme." },
        correctAnswer: "B",
        points: 100,
        reveal: "When a Reel goes viral, thousands of people check your profile. Your 3 Pinned Posts act as a landing page. Post 1: Your Story. Post 2: Your Results/Proof. Post 3: How to buy from you."
      },
      {
        id: "ig_q41",
        question: "If a Reel fails (under 200 views in 24 hours), what should you do?",
        options: { A: "Delete it immediately.", B: "Archive it, change the text hook, and repost it a week later at a different time.", C: "Cry." },
        correctAnswer: "B",
        points: 100,
        reveal: "The algorithm is unpredictable. Sometimes a great video gets buried by a bad upload time. Archive it (don't delete, deleting hurts account score), tweak the first 3 seconds slightly, and try again."
      },
      {
        id: "ig_q42",
        question: "How do you effectively cross-pollinate to YouTube Shorts?",
        options: { A: "Upload the Instagram watermarked video.", B: "Export the raw edit from CapCut and upload natively to Shorts with a slightly more clickbaity title.", C: "Link your IG on YouTube." },
        correctAnswer: "B",
        points: 100,
        reveal: "Never upload a watermarked video. YouTube suppresses TikTok/IG watermarks. Export clean from CapCut. YouTube Shorts relies heavily on the 'Title' for clicks, unlike IG."
      },
      {
        id: "ig_q43",
        question: "What is the 'Watch Time Curve' in your Insights?",
        options: { A: "A graph of your followers.", B: "A line showing exactly at what second people swiped away from your video.", C: "Your daily screen time." },
        correctAnswer: "B",
        points: 100,
        reveal: "This is your most valuable data. If the curve drops sharply at second 4, look at your video—what did you say or do at second 4? Fix that exact mistake in your next video."
      },
      {
        id: "ig_q44",
        question: "How do you structure a promotional Reel for a client so it doesn't feel like an ad?",
        options: { A: "Hold the product and smile.", B: "Make it a 'Day in the life' or 'I tried the craziest cafe in [City]' story format.", C: "Read their menu." },
        correctAnswer: "B",
        points: 100,
        reveal: "People swipe past ads instantly. Frame it as organic discovery. 'I just found the hidden gem of Delhi...' feels like a secret recommendation, not a paid promotion."
      },
      {
        id: "ig_q45",
        question: "What is the 'Infinite Content Formula' once you find a winning video?",
        options: { A: "Never do it again.", B: "Remix the exact same format, script structure, and editing style for 10 different topics.", C: "Change niches." },
        correctAnswer: "B",
        points: 100,
        reveal: "If a format goes viral, DO NOT innovate. You found a glitch in the Matrix. Use the exact same hook structure, pacing, and music, but just change the topic. Milk the format until it stops working."
      }
    ]
  }
];