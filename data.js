// All site content lives here. Every chat answer is built from this file, so edit it to change what the site says.
window.SITE = {
    discord: 'ronaksarda',
    email: 'rockysarda18@gmail.com',
    phone: '+91 93904 17137',
    resume: 'assets/resume/Ronak_Sarda_Resume.pdf?v=20261226c',

    links: [
        { k: 'GitHub', v: '@ronaksarda', href: 'https://github.com/ronaksarda' },
        { k: 'LinkedIn', v: '/in/ronak-sarda05', href: 'https://www.linkedin.com/in/ronak-sarda05/' },
        { k: 'LeetCode', v: 'ronnie0524', href: 'https://leetcode.com/u/ronnie0524/' },
        { k: 'HackerRank', v: 'ronnie0524', href: 'https://www.hackerrank.com/profile/ronnie0524' }
    ],

    facts: [
        { big: '1.5 s', label: 'AI tutor first response, down from 14.9 s' },
        { big: '22', label: 'pull requests merged at FschoolAI' },
        { big: '994', label: 'people joined the hackathon I ran' },
        { big: '339', label: 'LeetCode problems solved' }
    ],

    journey: [
        {
            when: 'Sep 2026 to now', title: 'Founding Engineer', org: 'FschoolAI', where: 'San Francisco, CA · remote', current: true,
            points: [
                'Cut the AI tutor\'s first response from 14.9 s to 1.5 s with model routing, prompt caching and a priority queue for student questions.',
                'Fixed retrieval so the tutor grounds its answers in the student\'s own course material.',
                'Built Course Maker, which turns a Canvas syllabus into a course, and a live lesson whiteboard the AI draws on.',
                'Shipped Stripe card billing with daily usage caps, and led a security audit covering auth, SSRF, rate limits and webhooks.',
                '22 merged pull requests in TypeScript and React. I set priorities for a team of 8.'
            ]
        },
        {
            when: 'Dec 2026', title: 'Founder & Lead Host', org: 'LARPATHON · Devpost',
            points: [
                'Started and led a 6-hour online build sprint with two co-hosts: 994 participants and 241 submitted projects.',
                'Brought in Name.com as sponsor. One announcement post reached 98,781 impressions.',
                'Enforced strict shipping rules: fresh blank GitHub repo, working live demo, and zero slide decks or mockups.'
            ]
        },
        {
            when: '2026', title: 'Technical Team Member', org: 'HICON, CBIT · GDG Hyderabad',
            points: [
                'Part of the technical team for the college round of Smart India Hackathon and for HackIndia Spark11.',
                'Member, GDG Hyderabad.'
            ]
        },
        {
            when: 'Aug 2025 to May 2029', title: 'B.E. Information Technology', org: 'CBIT, Hyderabad', where: 'CGPA 8.68 / 10 (first year) · TS EAPCET 2025 rank 3007',
            points: ['CS50x (Harvard, via edX) · HackerRank Gold in C & C++ · 339 LeetCode problems.', 'Oracle Cloud Infrastructure AI Foundations Associate, December 2026.', 'Taking Probability for AI (Stanford) right now.']
        }
    ],

    projects: [
        {
            id: 'ghosttext', tone: 'night', name: 'Ghost Text', kicker: 'prompt-injection cleaner', cat: ['ai', 'systems'], win: 'Winner · DEV Hacktoberfest Week 4',
            repo: 'https://github.com/ronaksarda/ghost-text', img: 'https://raw.githubusercontent.com/ronaksarda/ghost-text/main/media/cover.png',
            video: 'HSeiU1gsd0k',
            hook: 'A web page can say one thing to you and another to your AI. Ghost Text finds the second one.',
            desc: 'Browser extension, page checker and API that find hidden text aimed at AI assistants and remove it before the assistant reads the page.',
            tags: ['Python', 'Browser extension', 'Prompt injection', 'SerpApi'],
            points: [
                'Finds text hidden by white-on-white, 1px fonts, boxes pushed thousands of pixels off screen and invisible Unicode.',
                'The extension removes the hostile text from the page itself, so the assistant reading your tab gets the cleaned page.',
                'Short labels never leave the browser. Only hidden sentences the rules cannot decide go to a judge, and one checkbox turns that off.',
                'Search check opens the top five results in cloud browsers and scans them before an agent does.'
            ]
        },
        {
            id: 'gitspace', tone: 'night', name: 'GitSpace', kicker: 'developer universe', cat: ['web', 'systems'], wide: true, live: 'https://gitspace.me',
            repo: 'https://github.com/ronaksarda/GitSpace', viz: 'gif', img: 'assets/projects/gitspace.jpg',
            hook: 'Your GitHub universe as a galaxy you can fly through.',
            desc: 'Every developer is an island. Every repo is a building. Fly a ship with WASD, warp to other devs, unlock achievements.',
            tags: ['JavaScript', 'Node / Express', 'PostgreSQL', 'C++17', 'HTML5 Canvas', 'Render'],
            points: [
                'Full-stack app that renders any GitHub account as an interactive 2D world on HTML5 Canvas.',
                'C++17 spatial layout engine with a JS fallback that keeps 60 FPS without WebGL.',
                'Fixed core layout bottlenecks: tested capacity went from 2,500 to 80,000+ repos (~10,000 simulated users).',
                'Live in production on Render with 30+ active users.'
            ]
        },
        {
            id: 'stick', tone: 'brick', name: 'Stick', kicker: 'desktop AI agent', cat: ['ai', 'systems'], live: 'https://ronaksarda.github.io/stickman/',
            repo: 'https://github.com/ronaksarda/stickman', img: 'https://raw.githubusercontent.com/ronaksarda/stickman/main/screenshots/stick.png',
            hook: 'A little stickman on your Windows desktop. Tell him what to do and he does it on your PC.',
            desc: 'Free, open-source desktop agent that opens apps, clicks, types and writes for you, by voice or text. Bring your own AI key, or run the model on your own PC.',
            tags: ['TypeScript', 'Electron', 'AI agents', 'Ollama'],
            points: [
                'Works behind your windows, so you keep using the PC while he does the task.',
                'Asks before he sends, installs, runs a command or bins a file. Full control turns those prompts off, but permanent deletes and spending still ask.',
                'No server. Keys stay on your PC, and requests go only to the AI you pick.',
                'Early version with an installer. In the last test, 4 of 5 tasks worked the first time.'
            ]
        },
        {
            id: 'sendoff', tone: 'plum', name: 'Sendoff', kicker: 'internship application agent', cat: ['ai'], live: 'https://ronaksarda.github.io/sendoff/',
            repo: 'https://github.com/ronaksarda/sendoff', img: 'https://raw.githubusercontent.com/ronaksarda/sendoff/main/docs/screenshots/30-wrong-email.png',
            hook: 'My agent applied for two internships that did not exist. So I taught it to turn mistakes into tests.',
            desc: 'Reads a job post, blocks scams and dead addresses, finds a contact and drafts the email. It never sends without human approval.',
            tags: ['TypeScript', 'Sentry Agent Tracing', 'Gemini', 'Evals'],
            points: [
                'Every run is traced, so a wrong email leads back to the exact step that caused it.',
                'It once read "internal tools" as an internship. Marking a mistake now creates a test case.',
                'It can propose a repair to its own job reader. The repair must pass hidden cases, and a person approves it.',
                'Benchmark and live modes are kept apart. The benchmark cannot load a real resume or send mail.'
            ]
        },
        {
            id: 'pitwall', tone: 'moss', name: 'Pit Wall', kicker: 'undo for AI agents in Jira', cat: ['ai', 'web'],
            repo: 'https://github.com/ronaksarda/pitwall', img: 'https://raw.githubusercontent.com/ronaksarda/pitwall/main/docs/images/rewind-preview.png',
            video: 'ezKAZAD1juo',
            hook: 'See what bots and AI agents changed in Jira, undo it safely, and make the next one ask first.',
            desc: 'Atlassian Forge app that holds risky agent edits for review and rewinds bad ones without touching human work.',
            tags: ['Atlassian Forge', 'Jira', 'AI agents'],
            points: [
                'In a test on demo issues, a faulty rule made 14 bad edits. Pit Wall undid 13 and kept the one a person had fixed.',
                'Agents using its tools get each change applied, held for a person, or refused with a reason they can read.',
                'Edits by other app accounts are logged and checked against the same rules.',
                'Try a rule on past changes before you turn it on.'
            ]
        },
        {
            id: 'ranker', tone: 'moss', name: 'Candidate Ranker', kicker: 'offline AI hiring pipeline', cat: ['ai'],
            repo: 'https://github.com/ronaksarda/candidate-ranker', viz: 'funnel', badge: 'Hack2Skill × Redrob',
            hook: '100,000 candidates ranked in under 5 minutes. CPU only.',
            desc: 'Solo build. Semantic embeddings plus deterministic scoring and honeypot detection. No cloud, no LLM calls.',
            tags: ['Python', 'Sentence-Transformers', 'Hugging Face', 'MiniLM'],
            points: [
                'Scores 100,000 synthetic applicants against a job description in under 5 minutes on one CPU with 16 GB RAM.',
                'Three-stage funnel: keyword pre-filter to the top 3,000, local MiniLM semantic match, then a composite score.',
                'Composite score: semantic match 50%, explicit skills 30%, behavioral signals 20%.',
                'Plausibility check flags fabricated candidate histories. Streaming JSONL parser keeps RAM bounded.'
            ]
        },
        {
            id: 'ideator', tone: 'moss', name: 'Ideator', kicker: 'startup idea vs. the real market', cat: ['ai', 'web'],
            repo: 'https://github.com/ronaksarda/ideator', viz: 'graph',
            video: 'BAruAQ9rAyY',
            hook: 'Pitch an idea. An agent walks a knowledge graph of real competitors to find the gap.',
            desc: 'Live searches feed a FalkorDB graph. A Gemma agent works through it with MCP tools and saves its decision, linked to the evidence behind it.',
            tags: ['Python', 'FalkorDB', 'MCP', 'Gemma', 'SerpApi'],
            demo: ['Example idea in: "an app that splits grocery bills"', 'Search: Google results, Google Play apps and prices, Reddit complaints, in parallel', 'Graph: companies, prices, features and complaints written with MERGE, similar features linked SIMILAR_TO', 'Agent loop: lists graph tools over MCP, picks one per step, reads the result, repeats', 'record_decision: writes a Decision node linked to its evidence', '=Opening found, with every claim traceable to the graph'],
            points: [
                'Three live searches at once: competitors, Google Play names, ratings and prices, and Reddit complaints.',
                'Everything lands in a FalkorDB graph, one per user session, using parameterized MERGE queries.',
                'The agent picks one MCP graph tool per step and streams its reasoning to the UI in plain words.',
                'The final decision is stored in the graph, linked to the evidence behind it.'
            ]
        },
        {
            id: 'pramaan', tone: 'ink', name: 'Pramaan', kicker: 'verified disclosure for AICTE approvals', cat: ['ai', 'web'], team: true,
            repo: 'https://github.com/ronaksarda/pramaan-sih26261', badge: 'Smart India Hackathon 2026',
            video: 'D35T_xNiehQ', img: 'https://i.ytimg.com/vi/D35T_xNiehQ/maxresdefault.jpg',
            hook: 'College approvals run on self-declared paperwork. Pramaan rates how much of each claim is proven.',
            desc: 'Working MVP for SIH 2026 PS 26261. Applications and documents are synthetic; the checks run for real.',
            tags: ['Python', 'FastAPI', 'pyHanko', 'CLIP', 'RapidOCR'],
            points: [
                'Every claim gets a proof level, from confirmed by the issuer to contradicted. Each application gets a Proof Score.',
                'Cross-college checks: the same faculty PAN, as a salted hash, on two lists, and photos reused across colleges.',
                'Approval issues a PDF signed with a test key and a QR code. A public page tells genuine from edited or unsigned.',
                'The AI service account gets a 403 on decisions. Officers decide, and adverse calls need a named second officer.'
            ]
        },
        {
            id: 'labelsure', tone: 'brick', name: 'LabelSure AI', kicker: 'legal metrology compliance', cat: ['ai', 'web'], team: true,
            repo: 'https://github.com/ronaksarda/SIH-Project', viz: 'label', badge: 'Smart India Hackathon',
            hook: 'Audits product labels against Indian law. Without the LLM making stuff up.',
            desc: 'Checks packaged goods and e-commerce listings against the Legal Metrology (Packaged Commodities) Rules, 2011.',
            tags: ['Python', 'FastAPI', 'Groq Vision LLM', 'Tesseract OCR'],
            points: [
                'Audits labels from photos or live listings (Amazon, Flipkart, Blinkit, Zepto…) against 14+ statutory rules.',
                'Anti-hallucination pipeline: vision LLM and local OCR run in parallel and cross-check MRP, batch number and net quantity.',
                'Deterministic rules engine codified from the actual Gazette notification G.S.R. 629(E).',
                'Human-in-the-loop officer review plus automated PDF/DOCX reports.'
            ]
        },
        {
            id: 'alreadybuilt', tone: 'plum', name: 'Already Built?', kicker: 'competitor research for ideas', cat: ['ai', 'web'],
            repo: 'https://github.com/ronaksarda/already-built', viz: 'quadrant',
            hook: 'Describe your idea, find out who already built it, and where the gap is.',
            desc: 'Searches GitHub, Hugging Face and Hacker News, ranks results with local embeddings, and maps competitors onto a 2D market quadrant.',
            tags: ['Python', 'Embeddings', 'Gemma', 'Hugging Face'],
            demo: ['Type or speak the product idea', 'Search GitHub, Hugging Face Spaces and Models, and Show HN', 'Rank candidates locally with open-weight embeddings', 'Place every competitor on a 2D market quadrant', '=Grounded breakdown of what exists and which gaps are left open'],
            points: [
                'Seven-stage pipeline from idea to a grounded competitive breakdown.',
                'Local semantic vector ranking, no hosted embedding API.',
                'Offline demo mode with a recorded result for instant playback.',
                'Packaged as a reusable agent skill.'
            ]
        },
        {
            id: 'soulflow', tone: 'night', name: 'SoulFlow', kicker: 'real-time computer vision', cat: ['ai', 'systems'],
            repo: 'https://github.com/ronaksarda/SoulFlow', viz: 'trail',
            hook: 'Draw neon in the air. The UI changes color with your mood.',
            desc: 'Hand tracking, gesture drawing and facial emotion classification at 45-60 FPS.',
            tags: ['Python', 'OpenCV', 'MediaPipe', 'ONNX Runtime'],
            points: [
                'MediaPipe hand tracking with OneEuro filtering, so strokes feel like ink with no jitter.',
                'Quantized ONNX model classifies facial emotion and recolors the whole HUD.',
                'Split inference and rendering into separate processes: 25-30 FPS became 45-60 FPS.'
            ]
        },
        {
            id: 'grantanchor', tone: 'ink', name: 'GrantAnchor', kicker: 'grant compliance with memory', cat: ['ai', 'web'], team: true,
            repo: 'https://github.com/ronaksarda/microsoft-hindsight', viz: 'budget',
            hook: 'Checks every expense against the grant rules before the money goes out.',
            desc: 'And it learns. Stopped payments, funder approvals and surprise invoices go into Hindsight memory, so month nine is sharper than day one.',
            tags: ['Python', 'Hindsight memory', 'LLM agents', 'Rules engine'],
            points: [
                'Checks each expense against grant rules and against everything the team already spent.',
                'Memory changes the answer: "Maya\'s last two invoices came in ~50% higher, this takes travel to 84%."',
                'Recalls past funder approvals and offers the reference in one click.',
                'Memory can warn or help, never approve or block. The grant rules always decide.'
            ]
        },
        {
            id: 'rideradar', tone: 'brick', name: 'Ride Radar', kicker: 'transit risk for cabs and autos', cat: ['web', 'systems'],
            repo: 'https://github.com/ronaksarda/ride-radar', viz: 'map',
            hook: 'One tap: Green, Amber or Red for where you are and what hour it is.',
            desc: 'Mobile web app for women in Hyderabad. It scores a location, a whole route, and works over SMS with no data. It never claims an area is "safe".',
            tags: ['Python', 'OSRM', 'Service worker', 'SMS fallback'],
            demo: ['Tap once: read location and current hour', 'Count reported incidents within 1 km for that hour', 'Rate it Green, Amber or Red, with links to the news reports', 'Route mode: query road geometry from OSRM, score every 500 m', 'No data? SMS parser replies in under 160 characters', '=Green means "no reported incidents nearby", never "safe"'],
            points: [
                'One-tap rating from incident density within 1 km, with a 24-hour risk strip and a lower-risk spot finder.',
                'Route scoring through OSRM geometry, evaluated every 500 m and adjusted for elapsed travel time.',
                'Offline service worker, SMS fallback, and a hold-to-record SOS mode with duress protection.',
                'Authority dashboard for municipal monitoring.'
            ]
        },
        {
            id: 'janitor', tone: 'ink', name: 'Downloads Janitor', kicker: 'reversible file sorter', cat: ['systems'],
            repo: 'https://github.com/ronaksarda/document-janitor', viz: 'robot', img: 'assets/projects/janitor.jpg',
            hook: 'A clay robot sorts your messy Downloads folder in front of you.',
            desc: 'Non-destructive and deterministic. Every move goes in an append-only journal and can be undone byte for byte.',
            tags: ['Python', 'SVG animation', 'File I/O'],
            demo: ['Scan the folder, classify each file by rules in config.yaml', 'Robot picks a file chip off the pile', 'Carries it across the floor to the right bin', 'Duplicate? Pauses with an antenna wiggle and parks it', 'Active or fresh download? Taps a WAIT sign and skips it', '=Every move journaled, 100% reversible'],
            points: [
                'Animated SVG robot rig: pick up, carry, put in, skip and wait, so the animation is the explanation.',
                'Append-only journal.json makes every move reversible byte for byte.',
                'Dry-run mode previews the plan with a dotted path.',
                'Skips files still downloading or saved in the last 10 minutes.'
            ]
        }
    ],

    // the visitor question: each answer names three project ids and one line from me
    ask: {
        q: 'What brings you here?',
        answers: [
            { k: 'hire', label: "I'm a recruiter or hiring manager", line: 'I am open to internships from January 2027. These three show how I work, from shipped product to hard limits on an agent.', picks: ['ghosttext', 'gitspace', 'stick'] },
            { k: 'build', label: "I'm building something", line: 'I like agents with hard limits, and C++ when speed matters. Start with these.', picks: ['pitwall', 'ghosttext', 'ranker'] },
            { k: 'hack', label: 'I need a hackathon teammate', line: 'These three shipped against a deadline. Ghost Text won.', picks: ['ghosttext', 'pitwall', 'sendoff'] },
            { k: 'look', label: 'Just looking', line: 'Fun ones first. Fly around GitSpace, then meet Stick.', picks: ['gitspace', 'stick', 'ghosttext'] }
        ]
    },

    hangar: [
        { name: 'Star', desc: 'An AI agent on your watch. Think Baymax, but on your wrist.', tags: 'AI agent · wearable', progress: 15 },
        { name: 'Pink Verse', desc: 'Cross-platform desktop app in C++ and SFML.', tags: 'C++ · SFML', progress: 45 }
    ],

    lab: [
        { name: 'Vault', note: 'C CLI, lock whole folders with one password', repo: 'https://github.com/ronaksarda/Vault' },
        { name: 'doc_ask', note: 'local RAG over PDF, DOCX and TXT on Ollama', repo: 'https://github.com/ronaksarda/doc-ask' },
        { name: 'AutoSort', note: 'C++ DLL scanner + Python file organiser', repo: 'https://github.com/ronaksarda/AutoSort' },
        { name: 'PotatoLang', note: 'toy language + web playground', repo: 'https://github.com/ronaksarda/potatoLang' },
        { name: 'Vector Canvas', note: 'realtime collab whiteboard, Socket.IO', repo: 'https://github.com/ronaksarda/vector-canvas' },
        { name: 'Pet Math Academy', note: 'K-5 math game with 3D pets', repo: 'https://github.com/ronaksarda/pet-learn-math' },
        { name: 'Time-Locked Files', note: 'C CLI, lock files until a date', repo: 'https://github.com/ronaksarda/time-locked-files' },
        { name: 'Color Detection', note: 'OpenCV, 865 named colors', repo: 'https://github.com/ronaksarda/ColorDetection_OpenCV' }
    ],

    trophies: [
        { big: 'WIN', title: 'DEV Hacktoberfest AI Challenge, Week 4', text: 'Winner, Best Use of Browserbase in Ghost in the Machine, the final week of the Hacktoberfest 2026 Open-Source AI Challenge (Nov 2026).', href: 'https://dev.to/ronaksarda/your-ai-is-hearing-voices-i-built-the-exorcist-4md', top: true },
        { big: '994', title: 'LARPATHON · Founder & Lead Host', text: '994 participants and 241 submitted projects in a 6-hour online build sprint on Devpost.', href: 'https://larpathon1.devpost.com/' },
        { big: '#329', title: 'HackerRank Orchestrate', text: 'Ranked #329 of 1,773 globally for an AI agent (June 2026).', cert: 'hackerrank' },
        { big: 'Top 7', title: 'CBIT COSC HackWeek', text: 'Top 7 of 800+ participants.' },
        { big: 'Top 15', title: 'Hacktoberfest 2026, NIAT Hyderabad', text: 'Top 15 on the event platform, in a team of three.' },
        { big: '#138', title: "ECSoC '26", text: 'Ranked 138 of 13,000+ in Elite Coders Summer of Code.', cert: 'ecsoc-appreciation' },
        { big: 'R2', title: 'Adobe University Hackathon', text: 'Qualified for Round 2.' },
        { big: 'OSS', title: '7Blocks · Kepler', text: 'Contribution certificate for the open-source Kepler platform.', cert: '7B' }
    ],

    certs: [
        { id: 'hackerrank', title: 'HackerRank Orchestrate · #329', by: 'HackerRank · Jun 2026' },
        { id: 'github-foundations', title: 'GitHub Foundations', by: 'Microsoft · Dec 2026' },
        { id: 'microsoft-learn', title: 'Applied Skills: Agents in Microsoft Foundry', by: 'Microsoft · Jun 2026' },
        { id: 'ecsoc-appreciation', title: "ECSoC '26 · Rank 138", by: 'Elite Coders · 2026' },
        { id: '7B', title: 'Open-source contribution · Kepler', by: '7Blocks · Sep 2026' },
        { id: 'agents-course', title: 'Fundamentals of Agents', by: 'Hugging Face · Jul 2026' },
        { id: 'kaggle-python', title: 'Python', by: 'Kaggle · Jun 2026' },
        { id: 'git-github-merit', title: 'Git & GitHub · Certificate of Merit', by: 'COSC CBIT · Apr 2026' }
    ],

    stack: [
        ['Languages', 'TypeScript', 'JavaScript', 'C++', 'C', 'Python', 'SQL', 'HTML', 'CSS', 'Bash'],
        ['AI and ML', 'RAG pipelines', 'Sentence-Transformers', 'Hugging Face', 'Llama 3.1', 'Groq / Qwen Vision', 'Gemini', 'Ollama', 'MCP', 'AI agents'],
        ['Web and backend', 'React', 'Node.js', 'Express', 'FastAPI', 'Flask', 'PostgreSQL', 'Supabase', 'Firebase', 'GitHub OAuth', 'Socket.IO'],
        ['Vision and tooling', 'OpenCV', 'MediaPipe', 'ONNX Runtime', 'Tesseract OCR', 'NumPy', 'Pandas', 'Git', 'Linux', 'GCC']
    ]
};
