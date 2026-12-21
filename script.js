(() => {
    "use strict";

    const root = document.documentElement;
    const body = document.body;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
    const source = window.PORTFOLIO_SOURCE || {};
    const profileSource = source.profile || {};
    const socialSource = source.social || {};
    const resumeSource = source.resume || {};
    const formspreeSource = source.integrations?.formspree || {};
    const siteSource = source.site || {};
    const ownerName = profileSource.fullName || "Portfolio Owner";
    const ownerEmail = profileSource.email || "";
    const ownerPhone = profileSource.phoneDisplay || "";
    const ownerPhoneHref = profileSource.phoneE164 || "";
    const currentCompany = profileSource.currentCompany || "";
    const linkedinDisplay = socialSource.linkedinDisplay || "";
    const linkedinUrl = socialSource.linkedinUrl || "";
    const githubDisplay = socialSource.githubDisplay || "";
    const githubUrl = socialSource.githubUrl || "";

    const portfolioData = {
        journey: [
            {
                date: "2015",
                title: "10th GSEB - S B Sharma World School",
                body: "Completed 10th (GSEB, Mathematics) at S B Sharma World School, Jamnagar, building the academic foundation for later engineering and problem solving."
            },
            {
                date: "2017",
                title: "12th GSHSEB - Hiramanai Higher Secondary School",
                body: "Completed 12th (GSHSEB, Mathematics and Science) at Hiramanai Higher Secondary School, Ahmedabad, before moving into computer engineering."
            },
            {
                date: "June 2019 - May 2023",
                title: "Bachelor of Engineering in Computer Engineering",
                body: "Gujarat Technological University, Ahmedabad. Developed the software engineering foundation used across healthcare IT, analytics, and web systems."
            },
            {
                date: "2022",
                title: "Internships at Rishabh Software and BrainyBeam",
                body: "Rishabh Software (Jan - Jul 2022): first IT internship with hands-on projects in HTML, CSS, JavaScript, Python, Bootstrap, AWS, MySQL and PHP, plus a Cloth Drive and Old Age Home visit. BrainyBeam (Jun - Jul 2022): learned Android and published an ecommerce app on Google Play in 21 days."
            },
            {
                date: "January 2023 - April 2023",
                title: "Data Analyst Intern at Namah Softech Pvt. Ltd.",
                body: "Vadodara, Gujarat. Built on a foundation in data analysis, web development and Python to turn datasets into actionable insights, using Python, SQL and Excel, then PowerBI and Tableau reports for stakeholder presentations."
            },
            {
                date: "May 2023 - November 2025",
                title: "MS Associate Systems Analyst at Altera Digital Health",
                body: "Worked on Sunrise EMR, HL7 mapping, vendor integrations, testing, upgrades, troubleshooting, and client-facing healthcare IT delivery."
            },
            {
                date: "November 2025 - Present",
                title: "Software Engineer II at Philips",
                body: "At Philips India Limited: strengthened HL7 and learned Rhapsody and interface integration, then moved into product implementation, installing and integrating medical devices in hospital ICUs and operating theatres with doctors, biomedical, HIM and IT teams, using HL7 and FHIR."
            }
        ],
        skills: {
            "Healthcare Interoperability": "Connecting medical devices, clinical systems, vendor platforms, EMR workflows, analytics, and implementation teams.",
            "HL7 Integration": "Mapping, validating, and troubleshooting clinical message flows across Sunrise EMR and vendor platforms.",
            "FHIR Standards": "Applying modern healthcare data exchange thinking alongside HL7 and EMR workflow implementation.",
            "Rhapsody Integration Engine": "Configuring routes, transformations, validations, and integration behavior for clinical exchange protocols.",
            "Sunrise EMR": "Hands-on experience with EMR workflows, major events, upgrades, testing, and integration delivery.",
            "Python and SQL": "Analyzing complex datasets and creating decision-ready insights from raw operational information.",
            "PowerBI and Tableau": "Building visual analytics and stakeholder reports that translate data into action."
        },
        assistant: {
            healthcare: "I fit healthcare engineering roles that need HL7/FHIR interoperability, Rhapsody configuration, EMR workflow knowledge, onsite implementation maturity, and strong client-facing delivery.",
            projects: "My strongest project story is the Capsule and DIM implementation with Philips: direct hospital collaboration, medical device data capture, EMR flowsheet integration, and workflow efficiency gains.",
            skills: "My core stack: Python, SQL, PowerBI, Tableau, HL7, FHIR, Rhapsody, Sunrise EMR, MySQL, AWS, Git, Bootstrap, interface validation, and data transformation.",
            contact: "Best next step: I can collect your details and submit the form inside Ask Shri, or you can use the Contact page, direct email, and LinkedIn."
        },
        chatAgent: [
            {
                keys: ["hi", "hello", "hey", "hey there", "yo", "sup", "hola", "namaste", "good morning", "good evening", "good afternoon"],
                message: "Hey, you made it. I am ShriBot, Shriyansh's portfolio sidekick. Ask me anything about his work, or tap a chip and I will keep it quick.",
                links: [{ label: "TL;DR", prompt: "Give me the TL;DR" }, { label: "Philips story", prompt: "Tell me about Philips" }],
                follow: ["Give me the TL;DR", "Tell me about Philips", "Why should we hire you?"]
            },
            {
                keys: ["thanks", "thank you", "thx", "ty", "appreciate it", "cool", "nice", "awesome", "great", "love it", "amazing", "perfect"],
                message: "Anytime. Want the next layer? Peek at the Philips hospital work, the certs, or how to reach Shriyansh.",
                follow: ["Tell me about Philips", "What certifications do you have?", "How can I contact you?"]
            },
            {
                keys: ["bye", "goodbye", "see you", "cya", "later", "gtg", "good night"],
                message: "Catch you later. If you want to talk for real, the contact form is one tap away.",
                links: [{ label: "Fill form here", action: "start-contact" }]
            },
            {
                keys: ["tldr", "tl dr", "elevator pitch", "in short", "short version", "sum it up", "summarize", "summary in 30 seconds", "30 seconds", "quick summary", "quick intro", "pitch"],
                message: "TL;DR:\nWho: Shriyansh Singh, Software Engineer II\nWhere: Philips India Limited, Bengaluru\nSuperpower: Making hospital data flow with HL7, FHIR and Rhapsody\nOn the ground: Medical device rollouts in ICUs and operating theatres\nExperience: 3.5+ years in healthcare IT\nBonus: Python, SQL, PowerBI, Tableau",
                links: [{ label: "Open Resume", href: "resume.html" }, { label: "Experience", href: "experience.html" }],
                follow: ["Tell me about Philips", "What are the top skills?", "How can I contact you?"]
            },
            {
                keys: ["how many years", "years of experience", "total experience", "total years", "yoe", "years exp", "professional experience", "industry experience"],
                message: "Experience snapshot:\nHealthcare IT: 3.5+ years, since May 2023\nStarted: Data analyst internship, Jan 2023\nPath: Altera Digital Health, then Philips\nNow: Software Engineer II at Philips\nBuilder arc: Web, data and freelance work since 2021",
                links: [{ label: "Experience", href: "experience.html" }, { label: "Resume", href: "resume.html" }],
                follow: ["Show me the career timeline", "Tell me about Philips", "What projects should I see?"]
            },
            {
                keys: ["name", "who is", "about shriyansh", "about you", "who are you", "intro", "introduction", "tell me about yourself", "tell me about you"],
                message: "I am Shriyansh Singh, a Software Engineer II at Philips India Limited in Bangalore. I connect clinical systems so hospital data moves cleanly: medical devices to EMRs using HL7, FHIR and Rhapsody. Born in Varanasi, building in Bangalore.",
                links: [{ label: "About", href: "about.html" }, { label: "Resume", href: "resume.html" }],
                follow: ["Give me the TL;DR", "Fun fact", "Why should we hire you?"]
            },
            {
                keys: ["resume", "cv", "download", "print", "profile"],
                message: "Receipts, organised. The resume covers my Philips and Altera roles, healthcare IT skills, education and certifications. Preview it, download the PDF or print it from the Resume page.",
                links: [{ label: "Open Resume", href: "resume.html" }],
                follow: ["Give me the TL;DR", "What certifications do you have?", "How can I contact you?"]
            },
            {
                keys: ["experience", "work", "job", "role", "career", "timeline", "career timeline", "employment", "current role", "current job", "current company", "where do you work"],
                message: "Career timeline:\nNov 2025 - now: Software Engineer II, Philips India Limited\nMay 2023 - Nov 2025: MS Associate Systems Analyst, Altera Digital Health\nJan - Apr 2023: Data Analyst Intern, Namah Softech Pvt. Ltd.\nJun - Jul 2022: Android Intern, BrainyBeam",
                links: [{ label: "See Experience", href: "experience.html" }, { label: "Open Resume", href: "resume.html" }],
                follow: ["Tell me about Philips", "Tell me about Altera", "What projects should I see?"]
            },
            {
                keys: ["mdip", "capsule mdip", "capsule", "philips", "philips story", "philips india", "software engineer ii", "intellibridge", "intellibridge enterprise", "ibe", "capsule", "dim", "device identification module", "medical device", "medical devices", "emr flowsheet", "flowsheets"],
                message: "Philips story:\nPhase 1: Levelled up HL7, then learned Rhapsody and interface integration\nPhase 2: Moved into product implementation at hospitals\nOn the ground: ICUs and operating theatres, with doctors, biomedical, HIM and IT teams\nThe work: Configure devices, validate their data, map it into hospital systems with HL7 and FHIR\nTools: Philips IntelliBridge Enterprise, Capsule, MDIP and Rhapsody",
                links: [{ label: "Philips Work", href: "experience.html" }, { label: "Project Case", href: "projects.html" }],
                follow: ["What happens in an ICU install?", "What is HL7?", "What is Rhapsody?"]
            },
            {
                keys: ["icu", "icus", "operating theatre", "operating theatres", "operating theater", "operating room", "ot", "biomedical", "him team", "stakeholders", "onsite", "on site", "hospital rollout", "device installation", "installation", "what happens in an icu install"],
                message: "Inside a hospital rollout:\nWho I work with: Doctors, biomedical, HIM and IT teams\nWhere: ICUs and operating theatres\nStep 1: Install and configure the medical device\nStep 2: Validate the data it produces\nStep 3: Map it with HL7 and FHIR\nStep 4: Land it in the hospital system, like EMR flowsheets\nImpact: Better data accuracy, clinical efficiency, patient monitoring and documentation flow",
                links: [{ label: "Spotlight project", href: "projects.html" }, { label: "Experience", href: "experience.html" }],
                follow: ["What is HL7?", "What is FHIR?", "Tell me about Altera"]
            },
            {
                keys: ["altera", "altera digital health", "sunrise", "sunrise emr", "hl7 mapping", "vendor integration", "upgrade", "major event", "major events", "pmo"],
                message: "Altera chapter:\nRole: MS Associate Systems Analyst, May 2023 - Nov 2025\nCore: HL7 mapping and integrations for Sunrise EMR across vendor platforms\nDelivery: EMR workflows, upgrades and testing for major events, with PMO and onsite teams\nOutcome: On-time delivery and repeat client praise\nReceipts: Multiple Top Performer awards plus monthly awards",
                links: [{ label: "Altera Role", href: "experience.html" }, { label: "Achievements", href: "certifications.html" }],
                follow: ["Tell me about the PIH project", "Any awards?", "Tell me about Philips"]
            },
            {
                keys: ["project", "projects", "case study", "case studies", "portfolio", "work sample", "demo", "built", "work samples"],
                message: "Project shelf:\nHealthcare: Sunrise EMR integrations and the Philips Capsule/DIM hospital rollout\nAnalytics: Python, SQL, PowerBI and Tableau dashboards\nProduct build: An Android ecommerce app and freelance web/database systems",
                links: [{ label: "View Projects", href: "projects.html" }],
                follow: ["Tell me about the PIH project", "What happens in an ICU install?", "Tell me about the Android app"]
            },
            {
                keys: ["pih project", "the pih project", "pih", "presbyterian", "phreesia", "3m360", "apollo", "ccw", "epi", "ms4", "hospitaliq", "safeplace", "lungview", "cnext"],
                message: "PIH project:\nClient: Presbyterian Intercommunity Hospital\nStack: Sunrise EMR with HL7 interfaces\nScope: Phreesia, 3M360, Apollo, CCW, EPI, MS4, 3M, HospitalIQ, Philips, Safeplace, Lungview, CNExt and more\nNote: Client work details stay protected, but I am happy to talk through it",
                links: [{ label: "PIH Project", href: "projects.html" }, { label: "Discuss it", action: "start-contact" }],
                follow: ["Tell me about Altera", "What is HL7?", "How can I contact you?"]
            },
            {
                keys: ["analytics", "dashboard", "dashboards", "data analyst", "namah", "power bi", "business intelligence", "bi", "excel", "pandas", "numpy", "statistics", "statistical analysis"],
                message: "Analytics lane:\nWhere: Namah Softech Pvt. Ltd., data analyst intern\nStack: Python, SQL, Excel, Pandas, NumPy\nViz: PowerBI and Tableau\nMove: Turning messy raw data into stakeholder-ready insight",
                links: [{ label: "Analytics Work", href: "projects.html" }, { label: "Skills", href: "skills.html" }],
                follow: ["What are the top skills?", "Tell me about the Android app", "Tell me about Philips"]
            },
            {
                keys: ["android", "mobile", "ecommerce", "brainybeam", "play store", "google play", "app", "internship"],
                message: "Android chapter: at BrainyBeam Technologies I learned Android hands-on and published an ecommerce app to Google Play in 21 days. Fast learner energy, with real shipped proof.",
                links: [{ label: "Mobile Project", href: "projects.html" }],
                follow: ["Fun fact", "Tell me about freelance work", "What are the top skills?"]
            },
            {
                keys: ["rishabh", "rishabh software", "first internship", "internship trainee", "cloth drive", "old age home", "volunteer", "volunteering", "community", "giving back", "social work", "charity", "csr"],
                message: "Rishabh Software (Jan - Jul 2022):\nWhat: My first IT internship, as a trainee\nStack: HTML, CSS, JavaScript, Python, Bootstrap, AWS, MySQL, PHP\nGiving back: Organized a Cloth Drive and visited an Old Age Home\nTakeaway: Learned to build with experienced pros and be a good teammate",
                links: [{ label: "Experience", href: "experience.html" }, { label: "About", href: "about.html" }],
                follow: ["Tell me about the Android app", "Tell me about freelance work", "Give me the TL;DR"]
            },
            {
                keys: ["spoken english", "english", "communication", "communication skills", "language", "languages", "soft skills english"],
                message: "Communication:\nCourse: Spoken English Course by GTU, 19+ hours\nIn practice: Daily work with doctors, biomedical, HIM and IT teams, plus clients, vendors and PMO\nStyle: Clear, calm and specific",
                links: [{ label: "View certificate", href: "https://drive.google.com/file/d/1z-a9Vcz-veINbEqe2KuqE2Wo7kiScP-z/view?usp=sharing" }, { label: "Certifications", href: "certifications.html" }],
                follow: ["What certifications do you have?", "What are your core competencies?", "Why should we hire you?"]
            },
            {
                keys: ["sunrise clinical manager", "scm", "hl7 standards", "top skills linkedin", "linkedin top skills", "endorsed skills"],
                message: "Top skills on LinkedIn:\nHL7 Standards: Mapping, validation and troubleshooting across vendors\nSunrise Clinical Manager: EMR workflows, upgrades, testing and major events at Altera\nGrowing at Philips: IntelliBridge, Rhapsody, Capsule and MDIP",
                links: [{ label: "Skills", href: "skills.html" }],
                follow: ["What is HL7?", "Tell me about Altera", "What are the top skills?"]
            },
            {
                keys: ["freelance", "web app", "database", "project management system", "client work", "php", "mysql"],
                message: "Freelance work from 2021 to 2023 covered web applications, database management and project management systems for confidential clients. Proof that I can ship beyond one narrow stack.",
                links: [{ label: "Web Projects", href: "projects.html" }],
                follow: ["What are the top skills?", "Tell me about the Android app", "Why should we hire you?"]
            },
            {
                keys: ["skill", "skills", "tech", "stack", "technology", "technical", "tools", "top skills", "python", "sql", "powerbi", "tableau", "javascript", "html", "css", "aws", "git", "bootstrap"],
                message: "Core stack:\nHealthcare IT: HL7, FHIR, Rhapsody, Sunrise EMR, IntelliBridge Enterprise, Capsule, MDIP, eLink\nLanguages: Python, SQL, JavaScript, HTML/CSS, PHP\nData: PowerBI, Tableau, Excel, Pandas, NumPy\nPlatform: MySQL, AWS, Git, Bootstrap\nCraft: Interface validation, data transformation, system integration",
                links: [{ label: "Explore Skills", href: "skills.html" }, { label: "See Projects", href: "projects.html" }],
                follow: ["What is HL7?", "What are your core competencies?", "What certifications do you have?"]
            },
            {
                keys: ["what is hl7", "explain hl7", "hl7 meaning", "hl7 explained", "what does hl7 do", "hl7 in simple words"],
                message: "HL7 in plain English:\nWhat: The long-running messaging standard hospital systems use to talk to each other\nExample: A device or lab sends a message, the EMR receives it and files it\nMy part: Mapping, validating and troubleshooting those message flows\nPlot twist: Every vendor formats the same data a little differently, so translation is the job",
                links: [{ label: "Skills", href: "skills.html" }],
                follow: ["What is FHIR?", "What is Rhapsody?", "What is interoperability?"]
            },
            {
                keys: ["what is fhir", "explain fhir", "fhir meaning", "fhir explained", "fhir vs hl7", "hl7 vs fhir", "what does fhir do"],
                message: "FHIR in plain English:\nWhat: A modern, web-style standard for exchanging health data\nVs HL7: Newer and API-friendly, easier for apps to consume\nMy part: Mapping device data into hospital systems with HL7 and FHIR\nCertified: HL7 FHIR, Philips, June 2026",
                links: [{ label: "Certifications", href: "certifications.html" }],
                follow: ["What is HL7?", "What is interoperability?", "Tell me about Philips"]
            },
            {
                keys: ["what is rhapsody", "explain rhapsody", "rhapsody explained", "what is an integration engine", "integration engine", "what does rhapsody do", "elink"],
                message: "Rhapsody, explained:\nWhat: An integration engine that routes and transforms clinical messages\nWhat I do: Configure routes, transform data and validate interfaces\nCertified: Rhapsody 6.x Core, Philips, Jan 2026\nAlso in the kit: eLink",
                links: [{ label: "Skills", href: "skills.html" }, { label: "Certifications", href: "certifications.html" }],
                follow: ["What is HL7?", "Tell me about Philips", "What certifications do you have?"]
            },
            {
                keys: ["what is interoperability", "explain interoperability", "interoperability explained", "why does interoperability matter", "what is healthcare interoperability"],
                message: "Interoperability, explained:\nThe problem: Devices, EMRs and vendors all speak different data dialects\nThe fix: Interfaces that translate, validate and route clinical data\nMy tools: Rhapsody, IntelliBridge Enterprise, HL7 and FHIR\nThe goal: The right data in the right place at the right time",
                follow: ["What is HL7?", "What is FHIR?", "Tell me about Philips"]
            },
            {
                keys: ["hl7", "fhir", "rhapsody", "integration", "interoperability", "clinical exchange", "healthcare it", "emr", "clinical data"],
                message: "Healthcare integration sweet spot: HL7 and FHIR thinking, Rhapsody route configuration, Sunrise EMR workflows, interface validation, clinical data exchange, medical device integration and hands-on hospital delivery.",
                links: [{ label: "Skills", href: "skills.html" }, { label: "Experience", href: "experience.html" }],
                follow: ["What is HL7?", "What is FHIR?", "Tell me about Philips"]
            },
            {
                keys: ["cert", "certificate", "certification", "certifications", "credential", "credentials", "rhapsody core", "hl7 essentials", "fhir certificate", "hl7 fhir", "philips certificate", "forage"],
                message: "Credentials:\nHL7 Essentials: Philips, Jan 2026\nRhapsody 6.x Core: Philips, Jan 2026\nHL7 FHIR: Philips, Jun 2026\nPower Programmer: Virtual experience program\nPowerBI Case: Virtual case experience\nPersonal Brand: Building Your Personal Brand programme\nSpoken English: GTU course, 19+ hours\nAward: Multiple Top Performer awards",
                links: [{ label: "Open Certs", href: "certifications.html" }],
                follow: ["Any awards?", "What is FHIR?", "How can I contact you?"]
            },
            {
                keys: ["award", "awards", "achievement", "achievements", "top performer", "monthly award", "recognition", "recognitions", "any awards"],
                message: "Receipts:\nTop Performer: Multiple awards at Altera Digital Health\nMonthly awards: Multiple, for exceptional project delivery\nDelivery: Multiple HL7 integration projects with consistently positive client feedback\nBuild: Android ecommerce app on Google Play in 21 days",
                links: [{ label: "Achievements", href: "certifications.html" }],
                follow: ["Tell me about Altera", "What certifications do you have?", "Why should we hire you?"]
            },
            {
                keys: ["education", "college", "degree", "university", "gtu", "school", "10th", "12th", "ssc", "hsc", "hiramani", "s b sharma", "sb sharma", "computer engineering", "qualification", "qualifications"],
                message: "Education snapshot:\nDegree: B.E. Computer Engineering, Gujarat Technological University, Ahmedabad, 2019 - 2023\n12th: Mathematics and Science, Hiramanai Higher Secondary School, Ahmedabad, 2017 - 2019\n10th: S B Sharma World School, Jamnagar, 2015 - 2017",
                links: [{ label: "Read About", href: "about.html" }, { label: "Open Resume", href: "resume.html" }],
                follow: ["Show me the career timeline", "What certifications do you have?", "Give me the TL;DR"]
            },
            {
                keys: ["soft skills", "leadership", "team leadership", "problem solving", "core competencies", "competencies", "what are your core competencies", "predictive analytics", "system optimization", "how do you work"],
                message: "Core competencies:\nInteroperability: Healthcare data exchange across devices, EMRs and vendors\nOptimization: Tuning systems and clinical data exchange protocols\nLeadership: Led HL7 mapping and integration projects\nCollaboration: PMO, onsite teams, doctors, biomedical, HIM and IT\nAnalytics: Predictive thinking with Python and SQL\nProblem-solving: Troubleshooting live clinical integrations",
                links: [{ label: "Skills", href: "skills.html" }],
                follow: ["Why should we hire you?", "Tell me about Altera", "What are the top skills?"]
            },
            {
                keys: ["career interest", "interests", "technical interest", "technical interests", "aspiration", "aspirations", "working style", "work style", "collaborative", "fast learner", "implementation focused", "passion", "passionate"],
                message: "Personal signal: I am into clinical integration, product engineering and analytics. My working style is implementation-focused, collaborative and fast-learning, comfortable around hospital workflows and cross-functional teams.",
                links: [{ label: "About", href: "about.html" }, { label: "Skills", href: "skills.html" }],
                follow: ["What are your core competencies?", "Fun fact", "Why should we hire you?"]
            },
            {
                keys: ["why hire", "hire him", "why shriyansh", "why should we hire you", "best fit", "good fit", "strength", "strengths", "recruiter", "founder", "engineering leader", "healthcare role", "product builder", "innovator"],
                message: "Why I am a strong fit:\nDepth: HL7, FHIR, Rhapsody, Sunrise EMR\nOn the ground: Hospital ICU and OT rollouts with real clinical teams\nProof: Multiple Top Performer awards at Altera\nRange: Analytics, Android and web/database work\nVibe: Calm under clinical pressure, fast learner",
                links: [{ label: "Resume", href: "resume.html" }, { label: "Projects", href: "projects.html" }, { label: "Contact", href: "contact.html" }],
                follow: ["Give me the TL;DR", "What happens in an ICU install?", "How can I contact you?"]
            },
            {
                keys: ["contact", "contact form", "fill form", "email", "mail", "phone", "mobile number", "number", "connect", "reach", "linkedin", "github", "social", "how can i contact you"],
                message: `Contact details:\nEmail: ${ownerEmail}\nPhone: ${ownerPhone}\nLinkedIn: ${linkedinDisplay}\nGitHub: ${githubDisplay}\nFastest: I can fill and send the contact form right here`,
                links: [{ label: "Fill form here", action: "start-contact" }, { label: "Contact page", href: "contact.html" }],
                follow: ["Are you open to work?", "Give me the TL;DR", "Show me the resume"]
            },
            {
                keys: ["availability", "available", "open to work", "are you open to work", "hiring", "hire", "interview", "schedule a call", "book a call", "set up a call", "salary", "ctc", "notice period", "remote", "relocate", "collaboration", "collaborate"],
                message: "Open to the right problem:\nBase: Bangalore, India\nOpen to: Roles, collaborations, integration and analytics work\nRemote: Yes, worldwide\nSalary or notice period: Best discussed directly, so I can start the contact form for you",
                links: [{ label: "Fill form here", action: "start-contact" }, { label: "Contact page", href: "contact.html" }],
                follow: ["Give me the TL;DR", "Why should we hire you?", "Show me the resume"]
            },
            {
                keys: ["location", "based", "city", "where", "bangalore", "bengaluru", "varanasi", "born", "birthplace"],
                message: "Location check: I am based in Bangalore, India, and I was born in Varanasi, Uttar Pradesh. From the ghats to the tech corridor, tiny geography arc, strong builder arc.",
                links: [{ label: "About Page", href: "about.html" }],
                follow: ["Fun fact", "Are you open to work?", "Give me the TL;DR"]
            },
            {
                keys: ["fun fact", "fun facts", "random fact", "surprise me", "something interesting", "interesting fact", "icebreaker"],
                variants: [
                    "Fun fact: I shipped an ecommerce Android app to Google Play in 21 days during an internship. Speedrun, but make it production.",
                    "Fun fact: I grew up around the ghats of Varanasi and now build hospital data pipelines in Bangalore. Big arc.",
                    "Fun fact: The portrait on the home page is made of 66,000 dots. Move your cursor and it looks right at you.",
                    "Fun fact: I already knew HL7 before Philips, then picked up Rhapsody and ended up installing devices in ICUs and operating theatres."
                ],
                links: [{ label: "Home portrait", href: "index.html" }],
                follow: ["Fun fact", "Give me the TL;DR", "Tell me about Philips"]
            },
            {
                keys: ["how was this site made", "this website", "this site", "how is this built", "website built", "portfolio built", "66000", "66 000", "three js", "threejs", "dotted", "dots", "who made this"],
                message: "About this site:\nPortrait: 66,000 dots rendered in WebGL with three.js\nVibe: Dotted theme, cursor light and click sounds\nGuide: Me, a local rule-based bot, no cloud AI\nPrivacy: Nothing you type leaves your browser unless you send the contact form",
                links: [{ label: "Home portrait", href: "index.html" }],
                follow: ["Fun fact", "Give me the TL;DR", "How can I contact you?"]
            },
            {
                keys: ["joke", "funny", "make me laugh", "humor", "humour", "tell me a joke"],
                variants: [
                    "Why did the HL7 message break up with the interface? Too many unexpected segments.",
                    "An integration engineer walks into a bar. The bar says: we only accept pipe-delimited. He says: say less.",
                    "FHIR walks into a room and everyone asks for the API docs. HL7 v2 sits in the corner, still sending pipes."
                ],
                follow: ["Tell me a joke", "What is HL7?", "Give me the TL;DR"]
            },
            {
                keys: ["music", "spotify", "song", "songs", "playlist", "sound", "sounds", "click sound", "click sounds", "volume"],
                message: "No playlist here anymore, just subtle click sounds. Toggle them with the speaker icon in the header whenever you like.",
                follow: ["Fun fact", "How was this site made?", "Give me the TL;DR"]
            },
            {
                keys: ["assistant", "ai", "bot", "chat", "help", "ask shri", "shribot", "shri bot", "guide", "what can you answer", "what can you do", "what can i ask"],
                message: "Ask me about:\nCareer: TL;DR, timeline, years of experience\nPhilips: Hospital rollouts, ICUs and OTs\nTech: HL7, FHIR, Rhapsody, skills, certs\nWork: Projects, Altera, analytics, Android\nHuman stuff: Why hire, fun facts, contact, availability",
                links: [{ label: "AI Assistant Page", href: "assistant.html" }],
                follow: ["Give me the TL;DR", "Tell me about Philips", "Fun fact"]
            }
        ],
        stack: {
            clinical: {
                label: "Clinical Exchange",
                title: "HL7, FHIR, Rhapsody, Sunrise EMR, IntelliBridge Enterprise, Capsule, MDIP",
                body: "Built around message mapping, interface validation, clinical workflow accuracy, and hospital-grade interoperability.",
                meter: "92%"
            },
            analytics: {
                label: "Analytics",
                title: "Python, SQL, Excel, PowerBI, Tableau, Pandas, NumPy",
                body: "Used to turn raw operational data into dashboards, stakeholder reports, and actionable business insights.",
                meter: "88%"
            },
            platform: {
                label: "Platform",
                title: "MySQL, AWS, database optimization, system integration",
                body: "Supports reliable data storage, implementation readiness, and integration operations across project environments.",
                meter: "78%"
            },
            delivery: {
                label: "Delivery",
                title: "Testing, PMO collaboration, onsite rollout, documentation, client communication",
                body: "The execution layer: aligning technical work with clinical teams, project schedules, validation, and high-pressure delivery.",
                meter: "90%"
            }
        },
        resumeText: `${ownerName}
Software Engineer II | Healthcare IT Specialist | Data Enthusiast
${profileSource.currentLocation || "Bangalore, India"} | ${ownerPhone} | ${ownerEmail}
Current Company: ${currentCompany}
LinkedIn: ${linkedinUrl}
GitHub: ${githubUrl}

Professional Summary
Software Engineer with 3.5+ years of experience in healthcare IT solutions, specializing in HL7/FHIR integration, EMR workflows, and data analytics. Proven track record of optimizing system interoperability and delivering high-impact solutions. Recognized as Top Performer Q3'24 with multiple monthly awards for exceptional project delivery. Strong foundation in Python, SQL, PowerBI, and Tableau with expertise in transforming complex healthcare data into actionable insights.

Experience
Software Engineer II, Philips India Limited | November 2025 - Present | Bengaluru, Karnataka, India
- Implementing Philips IntelliBridge Enterprise (IBE) solutions enabling seamless interoperability between medical devices and hospital EMRs, improving clinical data exchange and care workflow efficiency.
- Configuring Rhapsody Integration Engine for healthcare system integration, performing data transformation, interface validation, and optimizing clinical data exchange protocols.
- Collaborating with cross-functional teams to enhance system communication and streamline data exchange processes across multiple healthcare platforms.
- Installing and integrating medical devices in ICUs and operating theatres alongside doctors, biomedical, HIM and IT teams: configuring devices, validating their data, and mapping it to hospital systems using HL7 and FHIR.

MS Associate Systems Analyst, Altera Digital Health | May 2023 - November 2025 | Vadodara, Gujarat, India
- Led HL7 mapping and integration projects for Sunrise EMR across multiple vendor platforms, ensuring seamless data exchange and interoperability for healthcare clients.
- Awarded Top Performer Q3'24 and received multiple Monthly Awards for exceptional project delivery and consistent client recognition for high-quality solutions.
- Managed complex EMR workflows, system upgrades, and testing for major events, collaborating with PMO and onsite teams to deliver on time.
- Troubleshot integration issues and optimized healthcare IT processes, building expertise in EMR workflows and clinical data exchange.

Data Analyst Intern, Namah Softech Pvt. Ltd. | January 2023 - April 2023 | Vadodara, Gujarat, India
- Analyzed complex datasets using Python, SQL, and Excel to extract actionable insights and drive data-driven decision-making.
- Developed data visualizations and reports using PowerBI and Tableau, turning raw data into insights for stakeholder presentations.

Android Developer Intern, BrainyBeam Technologies Pvt. Ltd. | June 2022 - July 2022 | Ahmedabad, Gujarat, India
- Published an ecommerce Android application to Google Play Store in 21 days.

Freelance Developer | 2021 - 2023 | Worldwide
- Delivered web application, database management, and project management system work.

Education
Bachelor of Engineering in Computer Engineering, Gujarat Technological University, Ahmedabad | June 2019 - May 2023
Higher Secondary Education, 12th GSHSEB (Mathematics and Science), Hiramanai Higher Secondary School, Ahmedabad | June 2017 - April 2019
Secondary Education, 10th GSEB (Mathematics), S B Sharma World School, Jamnagar | June 2015 - May 2017

Skills
Python, SQL, JavaScript, HTML/CSS, PHP, PowerBI, Tableau, Excel, Pandas, NumPy, Statistical Analysis, Stakeholder Communication, Healthcare Interoperability, System Optimization, Team Leadership, Predictive Analytics, Problem-Solving, HL7 Integration, FHIR, Rhapsody Integration Engine, eLink Integration Engine, Philips IntelliBridge Enterprise, Capsule, MDIP, Sunrise EMR, Sunrise Clinical Manager, EMR Workflows, Clinical Data Exchange, MySQL, AWS, Database Optimization, Git, Bootstrap, System Integration, Interface Validation, Data Transformation.

Certifications
HL7 Essentials, Philips, Issued January 2026
Rhapsody 6.x Core, Philips, Issued January 2026
HL7 FHIR, Philips, Issued June 2026
Power Programmer Virtual Experience Program
PowerBI Virtual Case Experience
Building Your Personal Brand Virtual Experience Programme
Spoken English Course by GTU (19+ hours): https://drive.google.com/file/d/1z-a9Vcz-veINbEqe2KuqE2Wo7kiScP-z/view?usp=sharing

Key Achievements
- Recognized as Top Performer Q3'24 at Altera Digital Health with multiple monthly awards for exceptional project execution.
- Successfully delivered multiple HL7 integration projects for healthcare clients with consistent positive feedback.
- Published an ecommerce Android application on Google Play Store during a 21-day intensive internship program.`
    };

    function initLoader() {
        const loader = $("#siteLoader");
        if (!loader) return;

        const hide = () => loader.classList.add("is-hidden");
        window.addEventListener("load", () => setTimeout(hide, 450), { once: true });
        setTimeout(hide, 1800);
    }

    let modeToastTimer = null;

    function showModeToast({ icon, emoji, title, text, tone = "cyan" }) {
        let toast = $("#modeToast");

        if (!toast) {
            toast = document.createElement("aside");
            toast.id = "modeToast";
            toast.className = "mode-toast";
            toast.setAttribute("role", "status");
            toast.setAttribute("aria-live", "polite");
            toast.innerHTML = `
                <span class="mode-toast-icon" aria-hidden="true"><i></i></span>
                <span class="mode-toast-copy">
                    <strong></strong>
                    <small></small>
                </span>
                <span class="mode-toast-emoji" aria-hidden="true"></span>
            `;
            document.body.appendChild(toast);
        }

        const iconNode = $("i", toast);
        const titleNode = $("strong", toast);
        const textNode = $("small", toast);
        const emojiNode = $(".mode-toast-emoji", toast);

        toast.hidden = false;
        toast.className = `mode-toast tone-${tone}`;
        if (iconNode) iconNode.className = icon;
        if (titleNode) titleNode.textContent = title;
        if (textNode) textNode.textContent = text;
        if (emojiNode) emojiNode.textContent = emoji;

        window.clearTimeout(modeToastTimer);
        requestAnimationFrame(() => toast.classList.add("is-visible"));

        modeToastTimer = window.setTimeout(() => {
            toast.classList.remove("is-visible");
            window.setTimeout(() => {
                if (!toast.classList.contains("is-visible")) toast.hidden = true;
            }, 260);
        }, 2600);
    }

    function initTheme() {
        const stored = localStorage.getItem("portfolio-theme");
        const initial = stored === "light" ? "light" : "dark";
        root.dataset.theme = initial;

        $$("[data-theme-toggle]").forEach((button) => {
            button.addEventListener("click", () => {
                const next = root.dataset.theme === "light" ? "dark" : "light";
                root.dataset.theme = next;
                localStorage.setItem("portfolio-theme", next);
                showModeToast(next === "dark" ? {
                    icon: "fa-solid fa-code",
                    emoji: "💻",
                    title: "Coder mode on",
                    text: "Night workspace activated. Time to build in neon.",
                    tone: "cyan"
                } : {
                    icon: "fa-solid fa-sun",
                    emoji: "☀️",
                    title: "Coder mode off",
                    text: "Light mode restored. Clean, calm, recruiter-ready.",
                    tone: "gold"
                });
            });
        });
    }

    function initSoundDesign() {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        const navActions = $(".nav-actions");
        const stored = localStorage.getItem("portfolio-sound");
        let enabled = stored ? stored === "on" : true;
        let audioContext = null;
        let unlocked = false;
        let lastSoundAt = 0;

        if (navActions && !$("[data-sound-toggle]", navActions)) {
            const button = document.createElement("button");
            button.className = "icon-button magnetic sound-toggle";
            button.type = "button";
            button.dataset.soundToggle = "";
            button.innerHTML = '<i class="fa-solid fa-volume-high" aria-hidden="true"></i>';
            navActions.insertBefore(button, $("[data-theme-toggle]", navActions));
        }

        const buttons = $$("[data-sound-toggle]");

        const emitSoundMode = () => {
            window.dispatchEvent(new CustomEvent("portfolio:sound-mode", { detail: { enabled } }));
        };

        const syncButtons = () => {
            buttons.forEach((button) => {
                const icon = $("i", button);
                button.classList.toggle("is-muted", !enabled);
                button.setAttribute("aria-pressed", String(enabled));
                button.setAttribute("aria-label", enabled ? "Turn portfolio sound off" : "Turn portfolio sound on");
                if (icon) {
                    icon.className = enabled ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark";
                }
            });
        };

        const ensureContext = () => {
            if (!AudioContextClass) return null;
            if (!audioContext) audioContext = new AudioContextClass();
            return audioContext;
        };

        const patterns = {
            open: {
                master: 0.58,
                noise: { start: 0.01, duration: 0.09, gain: 0.006, pan: -0.15 },
                tones: [
                    { from: 277.18, to: 415.3, start: 0, duration: 0.16, gain: 0.018, type: "sine", pan: -0.28, filter: 2200, duo: 7 },
                    { from: 554.37, to: 659.25, start: 0.07, duration: 0.18, gain: 0.017, type: "triangle", pan: 0.18, filter: 3200, duo: -5 },
                    { from: 830.61, to: 987.77, start: 0.15, duration: 0.24, gain: 0.012, type: "sine", pan: 0.32, filter: 4200 }
                ]
            },
            click: {
                master: 0.42,
                tones: [
                    { from: 960, to: 1220, start: 0, duration: 0.055, gain: 0.013, type: "triangle", pan: -0.1, filter: 3600 },
                    { from: 1760, to: 1420, start: 0.018, duration: 0.045, gain: 0.006, type: "sine", pan: 0.16, filter: 5200 }
                ]
            },
            navigate: {
                master: 0.52,
                noise: { start: 0, duration: 0.07, gain: 0.005, pan: 0.2 },
                tones: [
                    { from: 329.63, to: 493.88, start: 0, duration: 0.14, gain: 0.017, type: "sine", pan: -0.28, filter: 2600, duo: 6 },
                    { from: 739.99, to: 987.77, start: 0.055, duration: 0.16, gain: 0.012, type: "triangle", pan: 0.24, filter: 4200 }
                ]
            },
            modal: {
                master: 0.5,
                noise: { start: 0.015, duration: 0.06, gain: 0.004, pan: -0.05 },
                tones: [
                    { from: 466.16, to: 698.46, start: 0, duration: 0.13, gain: 0.015, type: "triangle", pan: -0.16, filter: 2800, duo: -6 },
                    { from: 932.33, to: 1244.51, start: 0.065, duration: 0.16, gain: 0.01, type: "sine", pan: 0.26, filter: 5000 }
                ]
            },
            close: {
                master: 0.44,
                tones: [
                    { from: 830.61, to: 622.25, start: 0, duration: 0.075, gain: 0.012, type: "triangle", pan: 0.18, filter: 3400 },
                    { from: 415.3, to: 277.18, start: 0.035, duration: 0.11, gain: 0.01, type: "sine", pan: -0.22, filter: 1800 }
                ]
            },
            success: {
                master: 0.56,
                noise: { start: 0.13, duration: 0.1, gain: 0.004, pan: 0.1 },
                tones: [
                    { from: 523.25, to: 587.33, start: 0, duration: 0.1, gain: 0.016, type: "sine", pan: -0.25, filter: 3000, duo: 5 },
                    { from: 659.25, to: 783.99, start: 0.07, duration: 0.12, gain: 0.015, type: "triangle", pan: 0.08, filter: 3900 },
                    { from: 1046.5, to: 1318.51, start: 0.16, duration: 0.19, gain: 0.01, type: "sine", pan: 0.28, filter: 5200 }
                ]
            },
            error: {
                master: 0.42,
                tones: [
                    { from: 261.63, to: 233.08, start: 0, duration: 0.1, gain: 0.014, type: "triangle", pan: -0.18, filter: 1200 },
                    { from: 196, to: 174.61, start: 0.075, duration: 0.13, gain: 0.012, type: "sine", pan: 0.18, filter: 1000 }
                ]
            }
        };

        const createStereoPanner = (audio, value) => {
            if (!audio.createStereoPanner) return null;
            const panner = audio.createStereoPanner();
            panner.pan.value = value || 0;
            return panner;
        };

        const createNoiseBurst = (audio, destination, noise) => {
            const start = audio.currentTime + 0.012 + noise.start;
            const duration = noise.duration;
            const samples = Math.max(1, Math.floor(audio.sampleRate * duration));
            const buffer = audio.createBuffer(1, samples, audio.sampleRate);
            const data = buffer.getChannelData(0);

            for (let index = 0; index < samples; index += 1) {
                const fade = 1 - index / samples;
                data[index] = (Math.random() * 2 - 1) * fade;
            }

            const source = audio.createBufferSource();
            const filter = audio.createBiquadFilter();
            const gain = audio.createGain();
            const panner = createStereoPanner(audio, noise.pan);

            source.buffer = buffer;
            filter.type = "highpass";
            filter.frequency.value = 4200;
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(noise.gain, start + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

            source.connect(filter);
            filter.connect(gain);
            if (panner) {
                gain.connect(panner);
                panner.connect(destination);
            } else {
                gain.connect(destination);
            }

            source.start(start);
            source.stop(start + duration + 0.02);
        };

        const play = (name) => {
            if (!enabled) return;
            const audio = ensureContext();
            const pattern = patterns[name] || patterns.click;
            const now = performance.now();
            if (!audio || (audio.state === "suspended" && !unlocked)) return;
            if (now - lastSoundAt < (name === "click" ? 70 : 28)) return;
            lastSoundAt = now;

            const compressor = audio.createDynamicsCompressor();
            const master = audio.createGain();
            compressor.threshold.value = -24;
            compressor.knee.value = 16;
            compressor.ratio.value = 6;
            compressor.attack.value = 0.004;
            compressor.release.value = 0.12;
            master.gain.value = pattern.master || 0.5;
            master.connect(compressor);
            compressor.connect(audio.destination);

            if (pattern.noise) createNoiseBurst(audio, master, pattern.noise);

            pattern.tones.forEach((tone) => {
                const detunes = tone.duo ? [0, tone.duo] : [0];

                detunes.forEach((detune, index) => {
                    const oscillator = audio.createOscillator();
                    const filter = audio.createBiquadFilter();
                    const gain = audio.createGain();
                    const panner = createStereoPanner(audio, tone.pan);
                    const start = audio.currentTime + 0.012 + tone.start;
                    const end = start + tone.duration;
                    const attack = tone.attack || 0.012;
                    const decayStart = Math.min(end - 0.018, start + attack + (tone.decay || 0.055));
                    const voiceGain = tone.gain * (index ? 0.34 : 1);

                    oscillator.type = tone.type;
                    oscillator.detune.value = detune;
                    oscillator.frequency.setValueAtTime(tone.from, start);
                    oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, tone.to || tone.from), end);

                    filter.type = "lowpass";
                    filter.frequency.setValueAtTime(tone.filter || 3200, start);
                    filter.frequency.exponentialRampToValueAtTime(Math.max(320, (tone.filter || 3200) * 0.72), end);
                    filter.Q.value = 0.74;

                    gain.gain.setValueAtTime(0.0001, start);
                    gain.gain.exponentialRampToValueAtTime(voiceGain, start + attack);
                    gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, voiceGain * 0.32), decayStart);
                    gain.gain.exponentialRampToValueAtTime(0.0001, end);

                    oscillator.connect(filter);
                    filter.connect(gain);
                    if (panner) {
                        gain.connect(panner);
                        panner.connect(master);
                    } else {
                        gain.connect(master);
                    }

                    oscillator.start(start);
                    oscillator.stop(end + 0.03);
                });
            });
        };

        const unlock = () => {
            if (!enabled) return;
            const audio = ensureContext();
            if (!audio) return;

            audio.resume()
                .then(() => {
                    const firstUnlock = !unlocked;
                    unlocked = true;
                    if (firstUnlock) play("open");
                })
                .catch(() => undefined);
        };

        buttons.forEach((button) => {
            button.addEventListener("click", () => {
                if (enabled) {
                    play("close");
                    enabled = false;
                    localStorage.setItem("portfolio-sound", "off");
                    showModeToast({
                        icon: "fa-solid fa-volume-xmark",
                        emoji: "🔇",
                        title: "Sound off",
                        text: "Silent browsing enabled. Smooth moves, zero noise.",
                        tone: "violet"
                    });
                } else {
                    enabled = true;
                    localStorage.setItem("portfolio-sound", "on");
                    unlock();
                    window.setTimeout(() => play("success"), 80);
                    showModeToast({
                        icon: "fa-solid fa-volume-high",
                        emoji: "🔊",
                        title: "Sound on",
                        text: "Sonic UI feedback is live. Tiny clicks, big polish.",
                        tone: "lime"
                    });
                }
                syncButtons();
                emitSoundMode();
            });
        });

        document.addEventListener("pointerdown", unlock, { once: true, passive: true });
        document.addEventListener("keydown", unlock, { once: true });

        document.addEventListener("click", (event) => {
            const interactive = event.target.closest("a, button, [role='button']");
            if (!interactive || interactive.closest("[data-sound-toggle]")) return;
            play("click");
        }, { capture: true });

        window.addEventListener("load", () => {
            window.setTimeout(() => play("open"), 700);
        }, { once: true });

        syncButtons();
        window.portfolioAudio = { play, unlock, isEnabled: () => enabled };
        emitSoundMode();
    }

    function initHeader() {
        const header = $(".site-header");
        const navToggle = $(".nav-toggle");
        const navMenu = $(".nav-menu");
        if (!header || !navMenu) return;

        let lastY = window.scrollY;

        const setMenu = (open) => {
            navMenu.classList.toggle("is-open", open);
            body.classList.toggle("menu-open", open);
            if (navToggle) navToggle.setAttribute("aria-expanded", String(open));
        };

        if (navToggle) {
            navToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("is-open")));
        }

        $$(".nav-menu a").forEach((link) => {
            link.addEventListener("click", () => setMenu(false));
        });

        document.addEventListener("click", (event) => {
            if (!event.target.closest(".nav-shell")) setMenu(false);
        });

        window.addEventListener("scroll", () => {
            const y = window.scrollY;
            header.classList.toggle("is-scrolled", y > 20);
            header.classList.toggle("is-hidden", y > 520 && y > lastY && !navMenu.classList.contains("is-open"));
            lastY = y;
        }, { passive: true });
    }

    function initActiveNav() {
        const links = $$(".nav-menu a");
        const currentFile = location.pathname.split("/").pop() || "index.html";

        links.forEach((link) => {
            const href = link.getAttribute("href") || "";
            if (href.startsWith("#")) return;
            const linkFile = href.split("#")[0].split("/").pop() || "index.html";
            const active = linkFile === currentFile;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });

        const hashLinks = links.filter((link) => (link.getAttribute("href") || "").startsWith("#"));
        const sections = hashLinks
            .map((link) => $(link.getAttribute("href")))
            .filter(Boolean);

        if (!sections.length) return;

        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

            if (!visible) return;

            hashLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
            });
        }, {
            rootMargin: "-38% 0px -48% 0px",
            threshold: [0.05, 0.2, 0.45, 0.7]
        });

        sections.forEach((section) => observer.observe(section));
    }

    function initReveals() {
        const elements = $$(".reveal");
        if (!elements.length) return;

        if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
            window.gsap.registerPlugin(window.ScrollTrigger);
            elements.forEach((element, index) => {
                window.gsap.to(element, {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    ease: "power3.out",
                    delay: Math.min(index % 4, 3) * 0.05,
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%"
                    }
                });
            });
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

        elements.forEach((element) => observer.observe(element));
    }

    function initHeroScene() {
        const canvas = $("#heroCanvas");
        if (!canvas || prefersReducedMotion) return;

        if (window.THREE && initThreeScene(canvas)) return;
        initCanvasScene(canvas);
    }

    function initThreeScene(canvas) {
        try {
            const scene = new window.THREE.Scene();
            const camera = new window.THREE.PerspectiveCamera(55, 1, 0.1, 1000);
            const renderer = new window.THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
            const group = new window.THREE.Group();
            const particles = 780;
            const positions = new Float32Array(particles * 3);
            const colors = new Float32Array(particles * 3);
            const palette = [
                new window.THREE.Color("#3de7ff"),
                new window.THREE.Color("#9cff6e"),
                new window.THREE.Color("#ffd166"),
                new window.THREE.Color("#ff6b6b"),
                new window.THREE.Color("#a978ff")
            ];

            for (let i = 0; i < particles; i += 1) {
                const radius = 2.2 + Math.random() * 3.8;
                const angle = Math.random() * Math.PI * 2;
                const y = (Math.random() - 0.5) * 4.2;
                positions[i * 3] = Math.cos(angle) * radius;
                positions[i * 3 + 1] = y;
                positions[i * 3 + 2] = Math.sin(angle) * radius;

                const color = palette[i % palette.length];
                colors[i * 3] = color.r;
                colors[i * 3 + 1] = color.g;
                colors[i * 3 + 2] = color.b;
            }

            const geometry = new window.THREE.BufferGeometry();
            geometry.setAttribute("position", new window.THREE.BufferAttribute(positions, 3));
            geometry.setAttribute("color", new window.THREE.BufferAttribute(colors, 3));

            const material = new window.THREE.PointsMaterial({
                size: 0.035,
                vertexColors: true,
                transparent: true,
                opacity: 0.92
            });

            const points = new window.THREE.Points(geometry, material);
            group.add(points);

            const torus = new window.THREE.Mesh(
                new window.THREE.TorusKnotGeometry(1.45, 0.012, 160, 8),
                new window.THREE.MeshBasicMaterial({ color: 0x3de7ff, transparent: true, opacity: 0.28 })
            );
            group.add(torus);
            scene.add(group);
            camera.position.z = 7;

            const pointer = { x: 0, y: 0 };
            window.addEventListener("pointermove", (event) => {
                pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.42;
                pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.42;
            }, { passive: true });

            const resize = () => {
                const width = canvas.clientWidth || window.innerWidth;
                const height = canvas.clientHeight || window.innerHeight;
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
                renderer.setSize(width, height, false);
                camera.aspect = width / height;
                camera.updateProjectionMatrix();
            };

            resize();
            window.addEventListener("resize", resize, { passive: true });

            const animate = () => {
                group.rotation.y += 0.0018;
                group.rotation.x += 0.0008;
                group.rotation.y += (pointer.x - group.rotation.y * 0.04) * 0.002;
                group.rotation.x += (-pointer.y - group.rotation.x * 0.04) * 0.002;
                torus.rotation.x += 0.006;
                torus.rotation.y += 0.004;
                renderer.render(scene, camera);
                requestAnimationFrame(animate);
            };

            animate();
            return true;
        } catch (error) {
            console.warn("Three.js scene unavailable, using canvas fallback.", error);
            return false;
        }
    }

    function initCanvasScene(canvas) {
        const context = canvas.getContext("2d");
        if (!context) return;

        const state = {
            width: 0,
            height: 0,
            particles: [],
            pointer: { x: 0, y: 0 }
        };

        const colors = ["#3de7ff", "#9cff6e", "#ffd166", "#ff6b6b", "#a978ff"];

        const resize = () => {
            state.width = canvas.clientWidth || window.innerWidth;
            state.height = canvas.clientHeight || window.innerHeight;
            canvas.width = Math.floor(state.width * Math.min(window.devicePixelRatio || 1, 1.8));
            canvas.height = Math.floor(state.height * Math.min(window.devicePixelRatio || 1, 1.8));
            context.setTransform(canvas.width / state.width, 0, 0, canvas.height / state.height, 0, 0);

            const count = Math.min(140, Math.floor(state.width / 9));
            state.particles = Array.from({ length: count }, (_, index) => ({
                x: Math.random() * state.width,
                y: Math.random() * state.height,
                vx: (Math.random() - 0.5) * 0.38,
                vy: (Math.random() - 0.5) * 0.38,
                r: 1.2 + Math.random() * 2.3,
                color: colors[index % colors.length]
            }));
        };

        window.addEventListener("resize", resize, { passive: true });
        window.addEventListener("pointermove", (event) => {
            state.pointer.x = event.clientX;
            state.pointer.y = event.clientY;
        }, { passive: true });

        const draw = () => {
            context.clearRect(0, 0, state.width, state.height);
            context.globalCompositeOperation = "lighter";

            state.particles.forEach((particle, index) => {
                particle.x += particle.vx;
                particle.y += particle.vy;

                if (particle.x < -20) particle.x = state.width + 20;
                if (particle.x > state.width + 20) particle.x = -20;
                if (particle.y < -20) particle.y = state.height + 20;
                if (particle.y > state.height + 20) particle.y = -20;

                const dx = particle.x - state.pointer.x;
                const dy = particle.y - state.pointer.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 160) {
                    particle.x += dx * 0.002;
                    particle.y += dy * 0.002;
                }

                context.beginPath();
                context.fillStyle = particle.color;
                context.globalAlpha = 0.72;
                context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
                context.fill();

                for (let j = index + 1; j < state.particles.length; j += 1) {
                    const other = state.particles[j];
                    const lineDx = particle.x - other.x;
                    const lineDy = particle.y - other.y;
                    const lineDistance = Math.sqrt(lineDx * lineDx + lineDy * lineDy);
                    if (lineDistance < 115) {
                        context.beginPath();
                        context.strokeStyle = particle.color;
                        context.globalAlpha = (1 - lineDistance / 115) * 0.22;
                        context.lineWidth = 1;
                        context.moveTo(particle.x, particle.y);
                        context.lineTo(other.x, other.y);
                        context.stroke();
                    }
                }
            });

            context.globalAlpha = 1;
            context.globalCompositeOperation = "source-over";
            requestAnimationFrame(draw);
        };

        resize();
        draw();
    }

    function initTyping() {
        const target = $(".typewriter");
        if (!target) return;

        const words = (target.dataset.words || "").split("|").filter(Boolean);
        if (!words.length) return;

        let wordIndex = 0;
        let letterIndex = 0;
        let deleting = false;

        const tick = () => {
            const word = words[wordIndex];
            target.textContent = word.slice(0, letterIndex);

            if (!deleting && letterIndex < word.length) {
                letterIndex += 1;
            } else if (!deleting) {
                deleting = true;
                setTimeout(tick, 1200);
                return;
            } else if (letterIndex > 0) {
                letterIndex -= 1;
            } else {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }

            const delay = deleting ? 36 : 62;
            setTimeout(tick, delay);
        };

        tick();
    }

    function initCounters() {
        const counters = $$(".stat-value[data-count]");
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const element = entry.target;
                const target = Number(element.dataset.count || 0);
                const start = performance.now();
                const duration = 900;

                const animate = (now) => {
                    const progress = Math.min((now - start) / duration, 1);
                    const value = Math.round(target * progress);
                    element.textContent = `${value}+`;
                    if (progress < 1) requestAnimationFrame(animate);
                };

                requestAnimationFrame(animate);
                observer.unobserve(element);
            });
        }, { threshold: 0.6 });

        counters.forEach((counter) => observer.observe(counter));
    }

    function initJourney() {
        const detail = $("#journeyDetail");
        const nodes = $$(".journey-node");
        if (!detail || !nodes.length) return;

        nodes.forEach((node) => {
            node.addEventListener("click", () => {
                const index = Number(node.dataset.journey || 0);
                const item = portfolioData.journey[index];
                if (!item) return;

                nodes.forEach((candidate) => candidate.classList.toggle("active", candidate === node));
                detail.innerHTML = `<span>${item.date}</span><h3>${item.title}</h3><p>${item.body}</p>`;
            });
        });
    }

    function initExperienceCards() {
        $$(".experience-card").forEach((card) => {
            const button = $(".experience-summary", card);
            if (!button) return;

            button.addEventListener("click", () => {
                const next = card.dataset.expanded !== "true";
                card.dataset.expanded = String(next);
                button.setAttribute("aria-expanded", String(next));
            });
        });
    }

    function initProjectFilters() {
        const search = $("#projectSearch");
        const chips = $$(".filter-chip");
        const cards = $$(".project-card");
        if (!cards.length) return;

        let active = "all";

        const update = () => {
            const query = (search && search.value || "").trim().toLowerCase();

            cards.forEach((card) => {
                const matchesFilter = active === "all" || card.dataset.category === active;
                const searchable = `${card.dataset.search || ""} ${card.textContent || ""}`.toLowerCase();
                const matchesQuery = !query || searchable.includes(query);
                card.classList.toggle("is-hidden", !(matchesFilter && matchesQuery));
            });
        };

        chips.forEach((chip) => {
            chip.addEventListener("click", () => {
                active = chip.dataset.filter || "all";
                chips.forEach((candidate) => candidate.classList.toggle("active", candidate === chip));
                update();
            });
        });

        if (search) search.addEventListener("input", update);
    }

    function initSkillLab() {
        const readout = $("#skillReadout");
        if (!readout) return;

        $$("[data-skill-focus]").forEach((button) => {
            button.addEventListener("click", () => {
                const title = button.dataset.skillFocus || "Healthcare Interoperability";
                const bodyText = portfolioData.skills[title] || portfolioData.skills["Healthcare Interoperability"];
                $$("[data-skill-focus]").forEach((candidate) => candidate.classList.toggle("active", candidate === button));
                readout.innerHTML = `<span>Focused Strength</span><h3>${title}</h3><p>${bodyText}</p>`;
            });
        });

        $$(".skill-pills span").forEach((pill) => {
            pill.style.setProperty("--level", pill.dataset.level || "70");
        });
    }

    function initStackExplorer() {
        const view = $("#stackView");
        const tabs = $$(".stack-tab");
        if (!view || !tabs.length) return;

        tabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                const key = tab.dataset.stack || "clinical";
                const item = portfolioData.stack[key] || portfolioData.stack.clinical;

                tabs.forEach((candidate) => {
                    const active = candidate === tab;
                    candidate.classList.toggle("active", active);
                    candidate.setAttribute("aria-selected", String(active));
                });

                view.innerHTML = `
                    <span>${item.label}</span>
                    <h3>${item.title}</h3>
                    <p>${item.body}</p>
                    <div class="stack-meter">
                        <strong>Portfolio signal</strong>
                        <span style="--meter: ${item.meter}"></span>
                    </div>
                `;
            });
        });
    }

    function initCertificates() {
        const modal = $("#certificateModal");
        const image = $("#certificateModal img");
        const title = $("#certificateTitle");
        if (!modal || !image || !title) return;

        const open = (src, text) => {
            image.src = src;
            image.alt = `${text} certificate`;
            title.textContent = text;
            modal.hidden = false;
            body.classList.add("modal-open");
            window.portfolioAudio?.play("modal");
            $("[data-modal-close]", modal)?.focus();
        };

        const close = () => {
            modal.hidden = true;
            body.classList.remove("modal-open");
            image.removeAttribute("src");
            window.portfolioAudio?.play("close");
        };

        $$("[data-certificate]").forEach((button) => {
            button.addEventListener("click", () => open(button.dataset.certificate, button.dataset.title || "Certificate"));
        });

        $$("[data-modal-close]").forEach((button) => button.addEventListener("click", close));
        modal.addEventListener("click", (event) => {
            if (event.target === modal) close();
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && !modal.hidden) close();
        });
    }

    function initPortfolioSource() {
        if (!window.PORTFOLIO_SOURCE) return;

        const form = $("#contactForm");
        const endpoint = formspreeSource.endpoint;
        if (form && endpoint) {
            form.action = endpoint;
            form.dataset.formspreeEndpoint = endpoint;
        }

        const resumePdf = resumeSource.file;
        const resumeFileName = resumeSource.downloadName;
        const download = $("#downloadResume");
        if (download && resumePdf) {
            download.href = resumePdf;
            if (resumeFileName) download.download = resumeFileName;
        }

        const updateLinkedText = (anchor, value) => {
            const strong = anchor.querySelector("strong");
            if (strong) {
                strong.textContent = value;
                return;
            }

            if (anchor.childElementCount === 0) anchor.textContent = value;
        };

        $$('a[href^="mailto:"]').forEach((anchor) => {
            anchor.href = `mailto:${ownerEmail}`;
            updateLinkedText(anchor, ownerEmail);
        });

        $$('a[href^="tel:"]').forEach((anchor) => {
            anchor.href = `tel:${ownerPhoneHref}`;
            updateLinkedText(anchor, ownerPhone);
        });

        $$('a[href*="linkedin.com/in/"]').forEach((anchor) => {
            anchor.href = linkedinUrl;
            updateLinkedText(anchor, linkedinDisplay);
        });

        $$('a[href*="github.com/"]').forEach((anchor) => {
            anchor.href = githubUrl;
            updateLinkedText(anchor, githubDisplay);
        });

        const githubActivity = $("#githubActivity");
        if (githubActivity && socialSource.githubUsername) {
            githubActivity.dataset.githubUser = socialSource.githubUsername;
        }

        const currentCompanyNode = $(".resume-current-company");
        if (currentCompanyNode) {
            currentCompanyNode.textContent = `Current Company: ${currentCompany}`;
        }
    }

    function initResumeActions() {
        const download = $("#downloadResume");
        const print = $("#printResume");
        const resumePdf = resumeSource.file || download?.getAttribute("href") || "";
        const resumeFileName = resumeSource.downloadName || download?.getAttribute("download") || "resume.pdf";

        const triggerResumeDownload = (href, preservePage = false) => {
            const anchor = document.createElement("a");
            anchor.href = href;
            anchor.download = resumeFileName;
            anchor.rel = "noopener";
            if (preservePage) anchor.target = "_blank";
            anchor.style.display = "none";
            document.body.appendChild(anchor);
            anchor.click();
            window.setTimeout(() => anchor.remove(), 0);
        };

        if (download) {
            download.addEventListener("click", async (event) => {
                event.preventDefault();
                if (download.dataset.loading === "true") return;

                const originalHtml = download.innerHTML;
                download.dataset.loading = "true";
                download.setAttribute("aria-busy", "true");
                download.innerHTML = '<span>Preparing PDF</span><i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i>';

                try {
                    if (!window.fetch || !window.URL?.createObjectURL) throw new Error("Blob downloads are not supported.");

                    const response = await fetch(resumePdf, { cache: "no-store" });
                    if (!response.ok) throw new Error(`Resume returned HTTP ${response.status}`);

                    const blob = await response.blob();
                    const pdfBlob = blob.type === "application/pdf"
                        ? blob
                        : new Blob([blob], { type: "application/pdf" });
                    const objectUrl = URL.createObjectURL(pdfBlob);

                    triggerResumeDownload(objectUrl);
                    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 2400);
                    window.portfolioAudio?.play("success");
                } catch (error) {
                    console.warn("Falling back to direct resume download.", error);
                    triggerResumeDownload(resumePdf, true);
                    window.portfolioAudio?.play("click");
                } finally {
                    download.dataset.loading = "false";
                    download.setAttribute("aria-busy", "false");
                    download.innerHTML = originalHtml;
                }
            });
        }

        if (print) {
            print.addEventListener("click", () => window.print());
        }
    }

    function initAssistant() {
        const form = $("#aiForm");
        const thread = $("#aiThread");
        const input = $("#aiInput");
        if (!form || !thread || !input) return;

        const chat = $("#aiChat");
        const hint = $("#aiHint");
        const suggest = $("#aiSuggest");
        const meter = $("#aiMeter");
        const pool = [...new Set($$("[data-prompt]").map((button) => button.dataset.prompt))];
        const starters = ["Give me the TL;DR", "Tell me about Philips", "What is HL7?", "Why should we hire you?"];
        const bot = () => window.shriBot;
        let activeIndex = -1;
        let busy = false;

        const scrollThread = () => { thread.scrollTop = thread.scrollHeight; };

        const makeLink = (container, link) => {
            if (link.prompt || link.action) {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.className = "agent-link";
                chip.textContent = link.label;
                chip.addEventListener("click", () => (link.prompt ? run(link.prompt) : bot()?.startContact()));
                container.appendChild(chip);
                return;
            }
            const anchor = document.createElement("a");
            anchor.href = link.href;
            anchor.className = "agent-link";
            anchor.textContent = link.label;
            container.appendChild(anchor);
        };

        const addBubble = (type, text, links = []) => {
            const message = document.createElement("article");
            message.className = `agent-message ${type}`;
            const bubble = document.createElement("div");
            bubble.className = "agent-bubble";
            if (type === "user" || !bot()) bubble.textContent = text;
            else bot().render(bubble, text);
            message.appendChild(bubble);
            if (links.length) {
                const row = document.createElement("div");
                row.className = "agent-links";
                links.forEach((link) => makeLink(row, link));
                message.appendChild(row);
            }
            thread.appendChild(message);
            scrollThread();
        };

        const addFollow = (list, asked = "") => {
            thread.querySelectorAll(".agent-follow").forEach((node) => node.remove());
            const picks = (list && list.length ? list : starters).filter((item) => item.toLowerCase() !== asked.toLowerCase()).slice(0, 3);
            const row = document.createElement("div");
            row.className = "agent-follow";
            const label = document.createElement("span");
            label.textContent = "Try next";
            row.appendChild(label);
            picks.forEach((item) => {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.textContent = item;
                chip.addEventListener("click", () => run(item));
                row.appendChild(chip);
            });
            thread.appendChild(row);
            scrollThread();
        };

        function run(question) {
            const clean = (question || "").trim();
            if (!clean || busy) return;
            busy = true;
            thread.querySelectorAll(".agent-follow").forEach((node) => node.remove());
            addBubble("user", clean);
            input.value = "";
            update();
            window.portfolioAudio?.play("click");

            const engine = bot();
            if (!engine) {
                addBubble("agent", "Give me a second to wake up, then try again.");
                busy = false;
                return;
            }

            if (engine.wantsContact(clean)) {
                addBubble("agent", "On it. Opening the quick contact form in the chat bubble at the bottom right.");
                window.setTimeout(() => { engine.startContact(); busy = false; }, 250);
                return;
            }

            const answer = engine.answer(clean);
            const typing = document.createElement("article");
            typing.className = "agent-message agent agent-typing";
            typing.innerHTML = '<div class="agent-bubble"><span class="typing-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>';
            thread.appendChild(typing);
            scrollThread();
            window.setTimeout(() => {
                typing.remove();
                addBubble("agent", answer.message, answer.links);
                addFollow(answer.follow, clean);
                window.portfolioAudio?.play("success");
                busy = false;
            }, prefersReducedMotion ? 60 : Math.min(900, 340 + answer.message.length * 2));
        }

        function renderSuggestions(items) {
            suggest.innerHTML = "";
            activeIndex = -1;
            items.forEach((text, index) => {
                const option = document.createElement("button");
                option.type = "button";
                option.setAttribute("role", "option");
                option.id = `aiOption${index}`;
                option.textContent = text;
                option.addEventListener("click", () => run(text));
                suggest.appendChild(option);
            });
        }

        function update() {
            const value = input.value.trim();
            const lower = value.toLowerCase();
            const words = lower.split(/\s+/).filter(Boolean);
            const engine = bot();
            const matched = Boolean(value.length >= 3 && engine && engine.answer(value).matched);
            const shaped = /^(what|why|how|who|where|tell|give|show|explain|list|any|are|can|do|fun|message)\b/.test(lower) || value.endsWith("?");

            meter.querySelector('[data-pip="topic"]').classList.toggle("is-on", matched);
            meter.querySelector('[data-pip="detail"]').classList.toggle("is-on", words.length >= 3);
            meter.querySelector('[data-pip="shape"]').classList.toggle("is-on", shaped && words.length >= 2);

            if (!value) {
                hint.textContent = "Tip: topic + detail + shape. Try \"What happens in an ICU install?\"";
                renderSuggestions(starters);
                return;
            }

            const tokens = words.filter((word) => word.length > 1);
            const ranked = pool
                .map((text) => ({ text, score: tokens.filter((token) => text.toLowerCase().includes(token)).length }))
                .filter((item) => item.score > 0 && item.text.toLowerCase() !== lower)
                .sort((first, second) => second.score - first.score)
                .slice(0, 4)
                .map((item) => item.text);
            renderSuggestions(ranked.length ? ranked : starters);

            if (value.length < 3) hint.textContent = "Keep typing...";
            else if (!matched) hint.textContent = "Not sure about that yet. Add a topic like Philips, HL7, skills, certs or contact.";
            else if (words.length < 3) hint.textContent = "I know this one. Add a detail to get sharper answers.";
            else hint.textContent = "Strong prompt. Hit enter.";
        }

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const options = suggest.querySelectorAll("button");
            if (activeIndex >= 0 && options[activeIndex]) {
                run(options[activeIndex].textContent);
                return;
            }
            run(input.value);
        });

        input.addEventListener("input", update);
        input.addEventListener("keydown", (event) => {
            const options = suggest.querySelectorAll("button");
            if (!options.length || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
            event.preventDefault();
            activeIndex = (activeIndex + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
            options.forEach((option, index) => {
                option.classList.toggle("is-active", index === activeIndex);
                option.setAttribute("aria-selected", String(index === activeIndex));
            });
            input.setAttribute("aria-activedescendant", options[activeIndex].id);
        });

        $$("[data-fill]").forEach((button) => {
            button.addEventListener("click", () => {
                const text = button.dataset.fill;
                if (text.endsWith(" ")) {
                    input.value = text;
                    input.focus();
                    input.setSelectionRange(text.length, text.length);
                    update();
                } else {
                    run(text);
                }
            });
        });

        $$("[data-prompt]").forEach((button) => {
            button.addEventListener("click", () => {
                chat.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
                run(button.dataset.prompt);
            });
        });

        const greet = () => {
            addBubble("agent", "Yo, welcome to the playground. Ask me anything about Shriyansh's work, or pick a prompt from the coach and the examples. Short and specific wins.", [{ label: "Message Shriyansh", action: "start-contact" }]);
            addFollow(starters);
        };

        // The agent engine is created on load; wait for it before greeting
        let tries = 0;
        const boot = () => {
            if (bot() || tries++ > 40) { greet(); update(); return; }
            window.setTimeout(boot, 50);
        };
        boot();
    }

    function initFloatingAgent() {
        if ($("#agentWidget")) return;

        const widget = document.createElement("aside");
        widget.className = "agent-widget";
        widget.id = "agentWidget";
        widget.innerHTML = `
            <button class="agent-launcher magnetic" type="button" aria-label="Open Ask Shri portfolio agent" aria-expanded="false" aria-controls="agentPanel">
                <span class="agent-cube" aria-hidden="true">
                    <i class="fa-solid fa-wand-magic-sparkles"></i>
                </span>
                <span class="agent-launch-text">
                    <strong>Ask Shri</strong>
                    <small>ask me anything</small>
                </span>
            </button>
            <section class="agent-panel" id="agentPanel" aria-label="Portfolio agent chat" hidden>
                <header class="agent-header">
                    <div>
                        <span class="agent-status"><i aria-hidden="true"></i>ShriBot online</span>
                        <strong>Resume-aware, zero fluff</strong>
                    </div>
                    <button class="agent-close" type="button" aria-label="Close portfolio agent">
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </header>
                <div class="agent-messages" id="agentMessages" aria-live="polite"></div>
                <div class="agent-prompts" aria-label="Suggested questions">
                    <button type="button" data-agent-prompt="Give me the TL;DR"><i class="fa-solid fa-bolt" aria-hidden="true"></i>TL;DR</button>
                    <button type="button" data-agent-prompt="Tell me about Philips"><i class="fa-solid fa-hospital" aria-hidden="true"></i>Philips</button>
                    <button type="button" data-agent-prompt="What are the top skills?"><i class="fa-solid fa-layer-group" aria-hidden="true"></i>Skills</button>
                    <button type="button" data-agent-prompt="What projects should I see?"><i class="fa-solid fa-diagram-project" aria-hidden="true"></i>Projects</button>
                    <button type="button" data-agent-prompt="What certifications do you have?"><i class="fa-solid fa-certificate" aria-hidden="true"></i>Certs</button>
                    <button type="button" data-agent-prompt="Fun fact"><i class="fa-solid fa-dice" aria-hidden="true"></i>Fun fact</button>
                    <button type="button" data-agent-prompt="How can I contact you?"><i class="fa-solid fa-at" aria-hidden="true"></i>Contact</button>
                    <button type="button" data-agent-action="start-contact"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i>Form</button>
                </div>
                <form class="agent-form" id="agentForm">
                    <label class="sr-only" for="agentInput">Ask the portfolio agent</label>
                    <input id="agentInput" type="text" autocomplete="off" placeholder="Ask about Philips, HL7, skills..." maxlength="160">
                    <button type="submit" aria-label="Send question">
                        <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
                    </button>
                </form>
            </section>
        `;

        document.body.appendChild(widget);

        const launcher = $(".agent-launcher", widget);
        const panel = $(".agent-panel", widget);
        const closeButton = $(".agent-close", widget);
        const messages = $("#agentMessages", widget);
        const form = $("#agentForm", widget);
        const input = $("#agentInput", widget);

        if (!launcher || !panel || !closeButton || !messages || !form || !input) return;

        const contactEndpoint = formspreeSource.endpoint || "";
        const contactEmail = ownerEmail;
        const defaultPlaceholder = input.getAttribute("placeholder") || "Ask about Philips, HL7, skills...";
        const defaultMaxLength = Number(input.getAttribute("maxlength")) || 160;
        const minimumSubmitDelayMs = formspreeSource.minimumSubmitDelayMs || 1200;
        let contactFlow = null;
        let contactSubmitting = false;

        const contactSteps = [
            {
                key: "name",
                label: "Name",
                prompt: "What name should I see on the message?",
                placeholder: "Your name",
                maxLength: 80,
                validate: (value) => value.trim().length >= 2,
                error: "Drop at least 2 characters for the name."
            },
            {
                key: "email",
                label: "Email",
                prompt: "Where should I reply?",
                placeholder: "you@example.com",
                maxLength: 120,
                validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
                error: "That email does not look right yet."
            },
            {
                key: "subject",
                label: "Subject",
                prompt: "What is the subject of the message?",
                placeholder: "Role, project, collaboration...",
                maxLength: 120,
                validate: (value) => value.trim().length >= 3,
                error: "Give me a slightly clearer subject."
            },
            {
                key: "message",
                label: "Message",
                prompt: "What should the message say?",
                placeholder: "Share the role, project, or reason for reaching out...",
                maxLength: 700,
                validate: (value) => value.trim().length >= 10,
                error: "Add a little more detail so the message is useful."
            }
        ];

        const resetAgentInput = () => {
            input.disabled = false;
            input.placeholder = defaultPlaceholder;
            input.maxLength = defaultMaxLength;
        };

        const addLink = (container, link) => {
            if (link.prompt) {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.className = "agent-link";
                chip.textContent = link.label;
                chip.addEventListener("click", () => ask(link.prompt));
                container.appendChild(chip);
                return;
            }

            if (link.action) {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "agent-link";
                button.textContent = link.label;
                button.dataset.agentAction = link.action;
                button.addEventListener("click", () => handleAgentAction(link.action));
                container.appendChild(button);
                return;
            }

            const anchor = document.createElement("a");
            anchor.href = link.href;
            anchor.className = "agent-link";
            anchor.textContent = link.label;
            container.appendChild(anchor);
        };

        const appendAgentContent = (bubble, text, type) => {
            if (type === "user") {
                bubble.textContent = text;
                return;
            }

            const rawLines = text.split("\n").map((line) => line.trim()).filter(Boolean);
            const firstLine = rawLines[0] || text;
            const titleMatch = firstLine.match(/^([^:]{2,34}):$/) || firstLine.match(/^([^:]{2,34}):\s+(.+)$/);
            const hasStructuredLines = rawLines.length > 1;
            let contentLines = rawLines;

            if (titleMatch) {
                const title = document.createElement("strong");
                title.className = "agent-bubble-title";
                title.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>';
                title.append(document.createTextNode(titleMatch[1]));
                bubble.appendChild(title);
                contentLines = titleMatch[2] ? [titleMatch[2], ...rawLines.slice(1)] : rawLines.slice(1);
            }

            if (hasStructuredLines || titleMatch) {
                const facts = document.createElement("div");
                facts.className = "agent-facts";

                contentLines.forEach((line) => {
                    const rowMatch = line.match(/^([^:]{2,22}):\s*(.+)$/);
                    if (rowMatch) {
                        const row = document.createElement("div");
                        row.className = "agent-fact-row";

                        const label = document.createElement("span");
                        label.textContent = rowMatch[1];

                        const value = document.createElement("strong");
                        value.textContent = rowMatch[2];

                        row.append(label, value);
                        facts.appendChild(row);
                        return;
                    }

                    const note = document.createElement("p");
                    note.className = "agent-note";
                    note.textContent = line;
                    facts.appendChild(note);
                });

                bubble.appendChild(facts);
                return;
            }

            const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((sentence) => sentence.trim()).filter(Boolean) || [text];
            const intro = document.createElement("p");
            intro.className = "agent-note";
            intro.textContent = sentences[0];
            bubble.appendChild(intro);

            if (sentences.length > 1) {
                const facts = document.createElement("div");
                facts.className = "agent-facts compact";
                sentences.slice(1).forEach((sentence) => {
                    const note = document.createElement("p");
                    note.className = "agent-note";
                    note.textContent = sentence;
                    facts.appendChild(note);
                });
                bubble.appendChild(facts);
            }
        };

        const addMessage = (type, text, links = []) => {
            const message = document.createElement("article");
            message.className = `agent-message ${type}`;

            const bubble = document.createElement("div");
            bubble.className = "agent-bubble";
            appendAgentContent(bubble, text, type);
            message.appendChild(bubble);

            if (links.length) {
                const linkRow = document.createElement("div");
                linkRow.className = "agent-links";
                links.forEach((link) => addLink(linkRow, link));
                message.appendChild(linkRow);
            }

            messages.appendChild(message);
            messages.scrollTop = messages.scrollHeight;
        };

        const defaultFollow = ["Give me the TL;DR", "Tell me about Philips", "What are the top skills?", "Why should we hire you?", "Fun fact"];

        const clearFollow = () => messages.querySelectorAll(".agent-follow").forEach((node) => node.remove());

        const addFollow = (list, asked = "") => {
            clearFollow();
            const askedKey = normalizeQuestion(asked);
            const picks = (list && list.length ? list : defaultFollow)
                .filter((item) => normalizeQuestion(item) !== askedKey)
                .slice(0, 3);
            if (!picks.length) return;
            const row = document.createElement("div");
            row.className = "agent-follow";
            const label = document.createElement("span");
            label.textContent = "Try next";
            row.appendChild(label);
            picks.forEach((item) => {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.textContent = item;
                chip.addEventListener("click", () => ask(item));
                row.appendChild(chip);
            });
            messages.appendChild(row);
            messages.scrollTop = messages.scrollHeight;
        };

        const showTyping = () => {
            const typing = document.createElement("article");
            typing.className = "agent-message agent agent-typing";
            typing.setAttribute("aria-label", "ShriBot is typing");
            typing.innerHTML = '<div class="agent-bubble"><span class="typing-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>';
            messages.appendChild(typing);
            messages.scrollTop = messages.scrollHeight;
            return typing;
        };

        const setContactStatus = (message, type = "info") => {
            const status = contactFlow?.status;
            if (!status) return;

            status.textContent = message;
            status.dataset.type = type;
        };

        const readContactValues = (miniForm) => ({
            name: miniForm.elements.name?.value.trim() || "",
            email: miniForm.elements.email?.value.trim() || "",
            subject: miniForm.elements.subject?.value.trim() || "",
            message: miniForm.elements.message?.value.trim() || ""
        });

        const setMiniFieldError = (miniForm, key, message = "") => {
            const field = miniForm.elements[key];
            const error = miniForm.querySelector(`[data-contact-error="${key}"]`);

            if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
            if (error) error.textContent = message;
        };

        const validateContactValues = (miniForm, values) => {
            let valid = true;

            contactSteps.forEach((step) => {
                const fieldValid = step.validate(values[step.key] || "");
                setMiniFieldError(miniForm, step.key, fieldValid ? "" : step.error);
                valid = valid && fieldValid;
            });

            setContactStatus(valid ? "Ready when you are." : "Fix the highlighted fields.", valid ? "info" : "error");
            return valid;
        };

        const setContactCardLoading = (miniForm, loading) => {
            const submitButton = miniForm.querySelector('[data-contact-submit]');
            contactSubmitting = loading;

            miniForm.classList.toggle("is-loading", loading);
            Array.from(miniForm.elements).forEach((field) => {
                field.disabled = loading;
            });

            if (!submitButton) return;
            if (!submitButton.dataset.originalHtml) submitButton.dataset.originalHtml = submitButton.innerHTML;
            submitButton.innerHTML = loading
                ? '<span>Sending</span><i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i>'
                : submitButton.dataset.originalHtml;
        };

        const createContactField = ({ key, label, placeholder, maxLength }) => {
            const fieldWrap = document.createElement("label");
            fieldWrap.className = "agent-contact-field";

            const labelText = document.createElement("span");
            labelText.textContent = label;

            const error = document.createElement("small");
            error.dataset.contactError = key;
            error.setAttribute("aria-live", "polite");

            const field = key === "message"
                ? document.createElement("textarea")
                : document.createElement("input");

            field.name = key;
            field.placeholder = placeholder;
            field.maxLength = maxLength;
            field.required = true;
            field.setAttribute("aria-invalid", "false");
            if (key === "email") field.type = "email";
            if (key !== "message") field.type = field.type || "text";
            if (key === "message") field.rows = 3;

            fieldWrap.append(labelText, field, error);
            return fieldWrap;
        };

        const renderContactMiniForm = () => {
            const message = document.createElement("article");
            message.className = "agent-message agent agent-message-wide";

            const bubble = document.createElement("div");
            bubble.className = "agent-bubble agent-contact-bubble";

            const title = document.createElement("strong");
            title.className = "agent-bubble-title";
            title.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i>';
            title.append(document.createTextNode("Quick contact"));

            const helper = document.createElement("p");
            helper.className = "agent-note";
            helper.textContent = "Fill this tiny card and I will send it without leaving the page.";

            const miniForm = document.createElement("form");
            miniForm.className = "agent-contact-form";
            miniForm.noValidate = true;
            contactSteps.forEach((step) => miniForm.appendChild(createContactField(step)));

            const status = document.createElement("p");
            status.className = "agent-contact-status";
            status.dataset.type = "info";
            status.textContent = "Private details go only to the contact form.";

            const actions = document.createElement("div");
            actions.className = "agent-contact-actions";
            actions.innerHTML = `
                <button type="submit" data-contact-submit>
                    <span>Send</span>
                    <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
                </button>
                <button type="button" data-contact-clear>Clear</button>
            `;

            miniForm.append(status, actions);
            bubble.append(title, helper, miniForm);
            message.appendChild(bubble);
            messages.appendChild(message);
            messages.scrollTop = messages.scrollHeight;

            contactFlow = {
                values: {},
                startedAt: Date.now(),
                card: message,
                form: miniForm,
                status
            };

            miniForm.addEventListener("input", (event) => {
                const field = event.target;
                if (!field.name || field.getAttribute("aria-invalid") !== "true") return;

                const step = contactSteps.find((item) => item.key === field.name);
                if (step && step.validate(field.value)) setMiniFieldError(miniForm, step.key);
            });

            miniForm.addEventListener("submit", (event) => {
                event.preventDefault();
                submitContactFlow();
            });

            miniForm.querySelector("[data-contact-clear]")?.addEventListener("click", () => {
                miniForm.reset();
                contactSteps.forEach((step) => setMiniFieldError(miniForm, step.key));
                setContactStatus("Cleared. Start fresh whenever.", "info");
                miniForm.elements.name?.focus();
            });

            window.setTimeout(() => miniForm.elements.name?.focus(), 80);
        };

        const startContactFlow = () => {
            if (contactSubmitting) return;

            if (contactFlow?.card?.isConnected) {
                setContactStatus("Already open. Fill the card below.", "info");
                contactFlow.card.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion ? "auto" : "smooth" });
                contactFlow.form?.elements.name?.focus();
                return;
            }

            input.value = "";
            resetAgentInput();
            renderContactMiniForm();
        };

        const cancelContactFlow = () => {
            if (contactFlow?.card?.isConnected) contactFlow.card.remove();
            contactFlow = null;
            resetAgentInput();
            input.value = "";
            addMessage(
                "agent",
                "Contact card closed:\nStatus: Nothing was submitted",
                [{ label: "Open form", action: "start-contact" }, { label: "Contact page", href: "contact.html" }]
            );
        };

        const sendAgentContact = async (values = contactFlow?.values) => {
            if (!values || !window.fetch) {
                throw new Error("Browser fetch is unavailable right now.");
            }

            if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(contactEndpoint)) {
                throw new Error("Formspree endpoint is not configured.");
            }

            const elapsed = Date.now() - contactFlow.startedAt;
            if (elapsed < minimumSubmitDelayMs) {
                await new Promise((resolve) => window.setTimeout(resolve, minimumSubmitDelayMs - elapsed));
            }

            const data = new FormData();
            data.append("name", window.__clean(values.name, 80));
            data.append("email", window.__clean(values.email, 120));
            data.append("_replyto", window.__clean(values.email, 120));
            data.append("subject", window.__clean(values.subject, 120));
            data.append("_subject", `Portfolio inquiry: ${window.__clean(values.subject, 120)}`);
            data.append("message", window.__clean(values.message, 2000));
            data.append("page_url", window.location.href);
            data.append("sent_from", `${siteSource.name || "Shriyansh.io"} Ask Shri chatbot`);
            data.append("started_at", String(contactFlow.startedAt));

            const response = await fetch(contactEndpoint, {
                method: "POST",
                body: data,
                headers: {
                    Accept: "application/json"
                }
            });

            const contentType = response.headers.get("content-type") || "";
            const payload = contentType.includes("application/json")
                ? await response.json()
                : {};

            if (!response.ok) {
                const fieldError = Array.isArray(payload.errors)
                    ? payload.errors.map((error) => error.message || error.field).filter(Boolean).join(" ")
                    : "";
                throw new Error(fieldError || payload.error || `Formspree returned HTTP ${response.status}`);
            }

            return payload;
        };

        const submitContactFlow = async () => {
            if (!contactFlow || contactSubmitting) return;

            const miniForm = contactFlow.form;
            const values = miniForm ? readContactValues(miniForm) : contactFlow.values;
            if (miniForm && !validateContactValues(miniForm, values)) {
                window.portfolioAudio?.play("error");
                return;
            }

            const cooldown = window.__sendGuard?.wait?.() || 0;
            if (cooldown) {
                setContactStatus(`Easy there. Give it ${cooldown}s before sending another message.`, "error");
                window.portfolioAudio?.play("error");
                return;
            }

            contactFlow.values = values;
            setContactCardLoading(miniForm, true);
            setContactStatus("Sending to my inbox...", "info");

            try {
                await sendAgentContact(values);
                window.__sendGuard?.mark?.();
                const firstName = (values.name || "").trim().split(/\s+/)[0].replace(/[^\p{L}\p{N}'\-]/gu, "");
                const greetName = firstName ? firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase() : "there";
                setContactStatus(`Hey ${greetName}, your message just landed in my inbox. I'll get back to you soon. Talk soon!`, "success");
                miniForm.classList.remove("is-loading");
                const submitButton = miniForm.querySelector("[data-contact-submit]");
                if (submitButton) {
                    submitButton.innerHTML = '<span>Sent</span><i class="fa-solid fa-check" aria-hidden="true"></i>';
                }
                Array.from(miniForm.elements).forEach((field) => {
                    field.disabled = true;
                });
                contactSubmitting = false;
                contactFlow = null;
                window.portfolioAudio?.play("success");
            } catch (error) {
                setContactStatus(`Could not send. Use ${contactEmail || "the contact page"} if this keeps happening.`, "error");
                console.error("Ask Shri contact submission failed.", error);
                window.portfolioAudio?.play("error");
            } finally {
                if (contactFlow) setContactCardLoading(miniForm, false);
            }
        };

        const handleContactInput = (clean) => {
            if (!contactFlow) return false;

            const command = clean.toLowerCase().trim();
            if (["cancel", "stop", "exit", "never mind", "nevermind"].includes(command)) {
                cancelContactFlow();
                return true;
            }

            if (["form", "contact form", "edit", "restart", "start over", "redo"].includes(command)) {
                startContactFlow();
                return true;
            }

            if (["send", "submit", "yes", "y", "go", "send now"].includes(command)) {
                submitContactFlow();
                return true;
            }

            return false;
        };

        function handleAgentAction(action) {
            if (action === "start-contact" || action === "restart-contact") {
                window.portfolioAudio?.play("click");
                startContactFlow();
                return;
            }

            if (action === "submit-contact") {
                window.portfolioAudio?.play("click");
                submitContactFlow();
            }
        }

        const normalizeQuestion = (value) => {
            const corrections = {
                experiance: "experience",
                experince: "experience",
                expereince: "experience",
                expreience: "experience",
                exp: "experience",
                yoe: "years of experience",
                certificiate: "certificate",
                certficate: "certificate",
                certs: "certifications",
                rresume: "resume",
                infromation: "information",
                phillips: "philips",
                banglore: "bangalore",
                bengalore: "bangalore"
            };

            return Object.entries(corrections).reduce((text, [wrong, right]) => {
                const pattern = new RegExp(`\\b${wrong}\\b`, "g");
                return text.replace(pattern, right);
            }, value.toLowerCase()
                .replace(/&/g, " and ")
                .replace(/[^a-z0-9+#.]+/g, " ")
                .replace(/\s+/g, " ")
                .trim());
        };

        const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const keywordScore = (question, key) => {
            const normalizedKey = normalizeQuestion(key);
            if (!normalizedKey) return 0;

            const wordCount = normalizedKey.split(" ").length;
            const phrasePattern = new RegExp(`\\b${escapeRegExp(normalizedKey)}\\b`);
            if (!phrasePattern.test(question)) return 0;

            return wordCount * 8 + Math.min(normalizedKey.length, 32);
        };

        const getAnswer = (question) => {
            const normalized = normalizeQuestion(question);
            const answer = portfolioData.chatAgent
                .map((item) => ({
                    ...item,
                    score: item.keys.reduce((total, key) => total + keywordScore(normalized, key), 0)
                }))
                .filter((item) => item.score > 0)
                .sort((first, second) => second.score - first.score)[0];

            if (answer) {
                const message = answer.variants ? answer.variants[Math.floor(Math.random() * answer.variants.length)] : answer.message;
                return { ...answer, message, matched: true };
            }

            return {
                matched: false,
                message: "Hmm, that one is not in my brain yet. Try a topic word like Philips, HL7, skills, projects, certs or contact, or tap a chip below. Want to ask Shriyansh directly? I can send the message for you.",
                links: [
                    { label: "Message Shriyansh", action: "start-contact" },
                    { label: "Experience", href: "experience.html" },
                    { label: "Resume", href: "resume.html" }
                ],
                follow: ["Give me the TL;DR", "Tell me about Philips", "What can you do?"]
            };
        };

        const wantsContactForm = (question) => {
            const normalized = normalizeQuestion(question);
            return /\b(fill|submit|send|start|open)\b.*\b(contact )?form\b/.test(normalized) ||
                /\b(send|submit|write|draft)\b.*\b(message|email|note)\b/.test(normalized) ||
                /\bmessage\b.*\b(shri|shriyansh|him)\b/.test(normalized);
        };

        const ask = (question) => {
            const clean = question.trim();
            if (!clean) return;

            if (panel.hidden) open();
            clearFollow();
            addMessage("user", clean);
            input.value = "";
            window.portfolioAudio?.play("click");

            if (contactFlow && handleContactInput(clean)) {
                return;
            }

            if (wantsContactForm(clean)) {
                window.setTimeout(startContactFlow, 220);
                return;
            }

            const answer = getAnswer(clean);
            const typing = showTyping();
            const delay = prefersReducedMotion ? 60 : Math.min(950, 360 + answer.message.length * 2);
            window.setTimeout(() => {
                typing.remove();
                addMessage("agent", answer.message, answer.links);
                addFollow(answer.follow, clean);
                window.portfolioAudio?.play("success");
            }, delay);
        };

        const open = () => {
            panel.hidden = false;
            launcher.setAttribute("aria-expanded", "true");
            body.classList.add("agent-open");
            window.portfolioAudio?.play("modal");

            if (!messages.childElementCount) {
                addMessage(
                    "agent",
                    "Yo, I am ShriBot. Ask me about Shriyansh's hospital device rollouts at Philips, HL7 and FHIR, projects, certs or how to reach him. Short and specific questions work best. I can even send a message to him for you.",
                    [{ label: "Prompt tips", href: "assistant.html" }, { label: "Message Shriyansh", action: "start-contact" }]
                );
                addFollow(["Give me the TL;DR", "Tell me about Philips", "Why should we hire you?"]);
            }

            window.setTimeout(() => input.focus(), 80);
        };

        const close = () => {
            panel.hidden = true;
            launcher.setAttribute("aria-expanded", "false");
            body.classList.remove("agent-open");
            window.portfolioAudio?.play("close");
            launcher.focus();
        };

        launcher.addEventListener("click", () => {
            panel.hidden ? open() : close();
        });

        closeButton.addEventListener("click", close);

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            ask(input.value);
        });

        $$("[data-agent-prompt]", widget).forEach((button) => {
            button.addEventListener("click", () => ask(button.dataset.agentPrompt || button.textContent));
        });

        $$("[data-agent-action]", widget).forEach((button) => {
            button.addEventListener("click", () => handleAgentAction(button.dataset.agentAction));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && !panel.hidden) close();
        });

        window.shriBot = {
            ask,
            open: () => { if (panel.hidden) open(); },
            answer: getAnswer,
            render: (container, text) => appendAgentContent(container, text, "agent"),
            link: addLink,
            wantsContact: wantsContactForm,
            startContact: () => handleAgentAction("start-contact")
        };
    }

    function initGitHubActivity() {
        const container = $("#githubActivity");
        if (!container || !window.fetch) return;
        if (location.protocol === "file:") return;

        const username = container.dataset.githubUser || socialSource.githubUsername;
        if (!username) return;

        const renderFallback = () => undefined;

        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=3`, {
            headers: { Accept: "application/vnd.github+json" }
        })
            .then((response) => {
                if (!response.ok) throw new Error("GitHub activity unavailable");
                return response.json();
            })
            .then((events) => {
                if (!Array.isArray(events) || !events.length) return renderFallback();
                const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
                container.innerHTML = events.slice(0, 3).map((event) => {
                    const repo = event.repo && event.repo.name ? event.repo.name : "GitHub";
                    const type = event.type ? event.type.replace(/Event$/, "") : "Activity";
                    const date = event.created_at ? new Date(event.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "Recent";
                    return `<article class="activity-card reveal is-visible"><span>${esc(date)}</span><h3>${esc(type)}</h3><p>${esc(repo)}</p></article>`;
                }).join("");
            })
            .catch(renderFallback);
    }

    function initDynamicPage() {
        initActiveNav();
        initReveals();
        initHeroScene();
        initTyping();
        initCounters();
        initJourney();
        initExperienceCards();
        initProjectFilters();
        initSkillLab();
        initStackExplorer();
        initCertificates();
        initPortfolioSource();
        initResumeActions();
        initAssistant();
        window.initPortfolioContactForm?.();
        initGitHubActivity();
        initMagneticElements();
        initTiltCards();
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }

    const updateDocumentMeta = (nextDocument) => {
        document.title = nextDocument.title || document.title;

        const nextDescription = nextDocument.querySelector('meta[name="description"]');
        const currentDescription = document.querySelector('meta[name="description"]');
        if (nextDescription && currentDescription) {
            currentDescription.setAttribute("content", nextDescription.getAttribute("content") || "");
        }

        const nextCanonical = nextDocument.querySelector('link[rel="canonical"]');
        const currentCanonical = document.querySelector('link[rel="canonical"]');
        if (nextCanonical && currentCanonical) {
            currentCanonical.setAttribute("href", nextCanonical.getAttribute("href") || "");
        }

        body.dataset.page = nextDocument.body?.dataset.page || body.dataset.page || "";
    };

    const softNavigate = async (target, options = {}) => {
        if (!location.protocol.startsWith("http")) return false;

        const url = new URL(target, window.location.href);
        if (url.origin !== window.location.origin) return false;
        if (!url.pathname.endsWith(".html") && url.pathname !== "/") return false;

        const response = await fetch(url.href, {
            headers: { "X-Portfolio-Navigation": "soft" }
        });
        if (!response.ok) return false;

        const html = await response.text();
        const nextDocument = new DOMParser().parseFromString(html, "text/html");
        const nextMain = nextDocument.querySelector("#main");
        const currentMain = $("#main");
        if (!nextMain || !currentMain) return false;

        currentMain.replaceWith(document.importNode(nextMain, true));
        updateDocumentMeta(nextDocument);

        if (options.replace) history.replaceState({ portfolioSoftNav: true }, "", url.href);
        else history.pushState({ portfolioSoftNav: true }, "", url.href);

        body.classList.remove("menu-open", "is-transitioning");
        $(".nav-menu")?.classList.remove("is-open");
        $(".nav-toggle")?.setAttribute("aria-expanded", "false");

        initDynamicPage();

        if (url.hash) {
            $(url.hash)?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
        } else {
            window.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        }

        return true;
    };

    function navigateWithTransition(target, options = {}) {
        if (!target) return;

        if (target.startsWith("#")) {
            const section = $(target);
            section?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
            return;
        }

        window.portfolioAudio?.play("navigate");

        const transition = $(".page-transition");
        const go = () => {
            softNavigate(target, options)
                .then((handled) => {
                    if (!handled) window.location.href = target;
                })
                .catch(() => {
                    window.location.href = target;
                });
        };

        if (!transition || prefersReducedMotion) {
            go();
            return;
        }

        body.classList.add("is-transitioning");
        window.setTimeout(go, 260);
    }

    function initPageTransitions() {
        window.addEventListener("pageshow", () => body.classList.remove("is-transitioning"));
        history.replaceState({ portfolioSoftNav: true }, "", window.location.href);

        window.addEventListener("popstate", () => {
            softNavigate(window.location.href, { replace: true })
                .then((handled) => { if (!handled) window.location.reload(); })
                .catch(() => window.location.reload());
        });

        document.addEventListener("click", (event) => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const anchor = event.target.closest("a[href]");
            if (!anchor || anchor.target || anchor.hasAttribute("download")) return;

            const rawHref = anchor.getAttribute("href");
            if (!rawHref || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:") || rawHref.startsWith("javascript:")) return;

            if (rawHref.startsWith("#")) {
                window.portfolioAudio?.play("click");
                return;
            }

            let url;
            try {
                url = new URL(rawHref, window.location.href);
            } catch {
                return;
            }

            const sameFileOrigin = url.protocol === "file:" && window.location.protocol === "file:";
            if (url.origin !== window.location.origin && !sameFileOrigin) return;

            if (url.pathname === window.location.pathname && url.hash) return;
            if (url.href === window.location.href) return;

            event.preventDefault();
            navigateWithTransition(url.href);
        });
    }

    function initCommandPalette() {
        const palette = $("#commandPalette");
        const input = $("#commandInput");
        if (!palette || !input) return;

        const open = () => {
            palette.hidden = false;
            body.classList.add("palette-open");
            input.value = "";
            filter("");
            setTimeout(() => input.focus(), 40);
        };

        const close = () => {
            palette.hidden = true;
            body.classList.remove("palette-open");
        };

        const filter = (query) => {
            const normalized = query.trim().toLowerCase();
            $$("[data-command-target]", palette).forEach((button) => {
                button.hidden = normalized && !button.textContent.toLowerCase().includes(normalized);
            });
        };

        $$("[data-command-open]").forEach((button) => button.addEventListener("click", open));
        $$("[data-command-close]").forEach((button) => button.addEventListener("click", close));

        input.addEventListener("input", () => filter(input.value));

        $$("[data-command-target]", palette).forEach((button) => {
            button.addEventListener("click", () => {
                const target = button.dataset.commandTarget;
                close();
                navigateWithTransition(target);
            });
        });

        document.addEventListener("keydown", (event) => {
            const commandKey = event.ctrlKey || event.metaKey;
            if (commandKey && event.key.toLowerCase() === "k") {
                event.preventDefault();
                palette.hidden ? open() : close();
            }

            if (event.key === "Escape" && !palette.hidden) close();
        });
    }

    function initMagneticElements() {
        if (prefersReducedMotion || isCoarsePointer) return;

        $$(".magnetic").forEach((element) => {
            element.addEventListener("pointermove", (event) => {
                const rect = element.getBoundingClientRect();
                const x = event.clientX - rect.left - rect.width / 2;
                const y = event.clientY - rect.top - rect.height / 2;
                element.style.transform = `translate(${x * 0.14}px, ${y * 0.14}px)`;
            });

            element.addEventListener("pointerleave", () => {
                element.style.transform = "";
            });
        });
    }

    function initTiltCards() {
        if (prefersReducedMotion || isCoarsePointer) return;

        $$(".tilt-card").forEach((card) => {
            card.addEventListener("pointermove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 6}deg) translateY(-3px)`;
            });

            card.addEventListener("pointerleave", () => {
                card.style.transform = "";
            });
        });
    }

    function initCursor() {
        if (prefersReducedMotion || isCoarsePointer) return;

        const dot = $(".cursor-dot");
        const ring = $(".cursor-ring");
        if (!dot || !ring) return;

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;

        window.addEventListener("pointermove", (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;
            dot.style.opacity = "1";
            ring.style.opacity = "1";
            dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
        }, { passive: true });

        const animate = () => {
            ringX += (mouseX - ringX) * 0.18;
            ringY += (mouseY - ringY) * 0.18;
            ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
            requestAnimationFrame(animate);
        };
        animate();

        $$("a, button, input, textarea, .tilt-card").forEach((element) => {
            element.addEventListener("pointerenter", () => ring.classList.add("is-active"));
            element.addEventListener("pointerleave", () => ring.classList.remove("is-active"));
        });
    }

    function initEasterEgg() {
        const sequence = ["s", "h", "r", "i"];
        let index = 0;

        document.addEventListener("keydown", (event) => {
            if (event.key.toLowerCase() === sequence[index]) {
                index += 1;
                if (index === sequence.length) {
                    index = 0;
                    body.classList.add("signature-mode");
                    setTimeout(() => body.classList.remove("signature-mode"), 1200);
                }
            } else {
                index = 0;
            }
        });
    }

    function initPwa() {
        if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
            window.addEventListener("load", () => {
                navigator.serviceWorker.register("sw.js")
                    .then((registration) => {
                        registration.update().catch(() => undefined);
                        if (registration.waiting) {
                            registration.waiting.postMessage("SKIP_WAITING");
                        }
                    })
                    .catch(() => undefined);
            });
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        initLoader();
        initTheme();
        initSoundDesign();
        initHeader();
        initActiveNav();
        initPageTransitions();
        initReveals();
        initHeroScene();
        initTyping();
        initCounters();
        initJourney();
        initExperienceCards();
        initProjectFilters();
        initSkillLab();
        initStackExplorer();
        initCertificates();
        initPortfolioSource();
        initResumeActions();
        initAssistant();
        initFloatingAgent();
        initGitHubActivity();
        initCommandPalette();
        initMagneticElements();
        initTiltCards();
        initCursor();
        initEasterEgg();
        initPwa();
    });
})();
