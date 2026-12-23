export const personal = {
  name: "Bhavya Darji",
  title: "B.Tech AI & Data Science '28 · Full-Stack & AI Engineer · Building Velaar",
  tagline: "Crafting digital experiences that feel effortless.",
  email: "bhavyadarji462@gmail.com",
  phone: "+91 8433791241",
  location: "Mumbai, India",
  profileImage: "/bhavya.png",
  heroSubtitle: "Full-Stack & AI Engineer",
  origin: "Mumbai, India",
  workingWith: "Working with India & beyond",
  techStack: "B.Tech AI & Data Science '28",
  animations: "Full-Stack & AI Engineer · Building Velaar",
  summary:
    "I'm a full-stack and AI engineer building production-ready web, mobile, and AI-powered products. I've built a RAG-based edtech platform for engineering colleges, rebuilt the public website for a solar company in Australia, and shipped cross-platform mobile apps for restaurants and healthcare. Currently building Velaar alongside my B.Tech.",
  profileSummary:
    "Whether shipping solo as a founder or collaborating in agile teams, I approach every build the same way: understand the real problem first, then pick the right tools. Proficient in React, React Native, Next.js, TypeScript, Python, Node.js, and Supabase, with hands-on experience building RAG pipelines, AI integrations, payment gateways, real-time GPS tracking, and multi-tenant role-based architectures. I've worked across the full delivery cycle, from system design and user interviews through to deployment, structured Git workflows, and cross-device testing.",
  social: {
    email: "mailto:bhavyadarji462@gmail.com",
    phone: "tel:+918433791241",
    linkedin: "https://www.linkedin.com/in/bhavya-darji-181573242/",
  },
};

export const experience = [
  {
    company: "SunMac Solar (Ecomac Energy Pty Ltd)",
    role: "Founder's Office Intern",
    period: "Sep 2026 – Present",
    type: "Internship",
    highlights: [
      "Support operational software systems and web engineering in the Founder's Office for an Australian B2B solar energy provider.",
      "Rebuilt and deployed the company's public corporate website (sunmacsolar.com.au) in Next.js with responsive layouts and clean SEO structure.",
    ],
  },
  {
    company: "Optisoft Vision",
    role: "Junior React Developer",
    period: "Jun 2026",
    type: "Internship",
    letterId: "optisoft",
    letterLabel: "Recommendation Letter",
    letterUrl: "/letters/bhavya-optisoft-vision-recommendation-letter.pdf",
    highlights: [
      "Built modular React and Vite components across three web portals (EyeCloud, Lensoui, and HelpHub).",
      "Connected frontend views to REST APIs with asynchronous state handling and error boundaries.",
      "Fixed cross-browser compatibility defects and shipped production updates across agile sprint cycles.",
    ],
  },
  {
    company: "Vinayak Soft Solutions",
    role: "App Development Intern",
    period: "Nov 2024 – Mar 2025",
    type: "Internship",
    letterId: "vinayak",
    letterLabel: "Recommendation Letter",
    letterUrl: "/letters/bhavya-vinayak-soft-solutions-recommendation-letter.pdf",
    highlights: [
      "Developed cross-platform mobile apps in React Native and Expo in an agile product environment.",
      "Built an offline-first restaurant point-of-sale app that keeps taking orders reliably without continuous connectivity.",
      "Built a live business analytics app displaying real-time sales, purchase, and operational performance figures.",
      "Optimized app bundle structure and touch-interface responsiveness across Android and iOS.",
    ],
  },
  {
    company: "WebGyor Technologies",
    role: "Web Development Intern",
    period: "Jun 2022 – Aug 2022",
    type: "Internship",
    letterId: "webgyor",
    letterLabel: "Recommendation Letter",
    letterUrl: "/letters/bhavya-webgyor-technologies-recommendation-letter.pdf",
    highlights: [
      "Built responsive client web portals (Portfolio Analyst, Employee Track) using WordPress, HTML, CSS, and Bootstrap.",
      "Handled front-end and back-end integration across internal account and tracking portals.",
      "Improved asset delivery and caching configurations across internal web tools.",
    ],
  },
  {
    company: "Ayika Foundation",
    role: "IT Intern",
    period: "Aug 2022 – Aug 2023",
    type: "Internship",
    letterId: "ayika",
    letterLabel: "Appointment Letter",
    letterUrl: "/letters/bhavya-ayika-offer-letter.pdf",
    highlights: [
      "Selected through a competitive evaluation process to lead digital operations supporting environmental advocacy.",
      "Administered digital content architecture and distribution workflows reaching 10,000+ community members across channels.",
      "Streamlined platform operations and digital publishing schedules for environmental advocacy campaigns.",
    ],
  },
];

export const education = [
  {
    school: "KJ Somaiya Institute of Technology",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    period: "2025 – 2028",
    score: "CGPA: 8.7 / 10.0 (Current)",
  },
  {
    school: "Shri Bhagubhai Mafatlal Polytechnic",
    degree: "Diploma in Information Technology",
    period: "2022 – 2025",
    score: "Aggregate: 85.73%",
  },
  {
    school: "Parle Tilak Vidyalaya",
    degree: "Secondary Education (Class 10)",
    period: "2010 – 2020",
    score: "Aggregate: 93.50%",
  },
];

export const projects = [
  {
    title: "Velaar",
    link: "https://velaar.vercel.app/",
    category: "AI EdTech · Flagship Platform",
    status: "In Development · Live Demo",
    accent: "indigo",
    isFlagship: true,
    tagline: "An AI platform built for engineering colleges and universities. Automate lesson plans, exams, attendance, and academic reporting in one place.",
    description:
      "Faculty at engineering colleges spend hours every week writing lesson plans, formatting question papers, managing attendance on paper, and compiling reports for accreditation. Velaar automates all of it. It uses Google Gemini and a RAG (Retrieval-Augmented Generation) pipeline built on Supabase so that every generated lesson plan or exam paper is grounded in the institution's own uploaded syllabus, not made up.",
    caseStudy: {
      problem:
        "Engineering college faculty spend significant time outside class on repetitive admin work: writing lesson plans by hand, building exam papers manually, tracking attendance on registers, and compiling reports for NBA and NAAC accreditation. All of this takes time away from actual teaching.",
      whyRagAndGemini:
        "Generic AI models make up content or pull from the wrong syllabus. To prevent this, I built a RAG pipeline that stores the institution's own uploaded syllabus documents in Supabase using vector search (pgvector). When a faculty member requests a lesson plan or exam paper, Google Gemini retrieves context directly from those uploaded documents before generating anything.",
      whatIsBuilt: [
        "Lesson plan generator aligned to Bloom's Taxonomy with one-click export to official college Word documents",
        "Exam paper builder for Term Test and End Semester exams, formatted to university standards with marking rubrics",
        "QR-based live attendance system with session timers to prevent proxy attendance",
        "42 Supabase Postgres tables behind row-level security and 110 automated test files (unit, DB, security, and Playwright) running in CI on every PR",
      ],
      whatIsNext: [
        "Expanding support for more university affiliations like Mumbai University, VTU, and SPPU",
        "Pilot trials with engineering colleges in Mumbai",
      ],
    },
    highlights: [
      "RAG pipeline grounds every AI output in the institution's own uploaded syllabus, preventing hallucinations",
      "42 Supabase Postgres tables with row-level security and automated route-protection tests in CI",
      "QR-based live attendance sessions that remove paper registers and flag proxy patterns",
      "Hierarchical dashboards for Teachers, HOD, Principal, Admin, and read-only Parent portals",
    ],
    tags: ["React 19", "TypeScript", "Google Gemini", "RAG Pipeline", "Supabase", "Express 5", "pgvector"],
  },
  {
    title: "Handwrite",
    link: "",
    category: "Past Venture · Founder Journey",
    status: "Shut Down · 180+ users",
    accent: "teal",
    isPastVenture: true,
    tagline: "A micro-SaaS that converted typed text into realistic-looking handwritten PDFs.",
    description:
      "Built to solve a common problem in Indian engineering colleges: mandatory handwritten assignments. Students would type their text and the app would render a PDF in the browser that looked genuinely handwritten. It grew to 180+ users and generated 1,200+ pages before I stopped working on it because students wouldn't pay enough to keep it going.",
    founderReflection: {
      whatWorked:
        "It spread entirely through word-of-mouth across Mumbai engineering colleges with zero ad spend. Students appreciated the realistic ink jitter and natural line spacing. Razorpay prepaid credit packs made the payment flow smooth and low-friction.",
      whyShutDown:
        "Even though pages rendered efficiently in the browser using HTML5 Canvas, willingness to pay among college students was too low to sustain ongoing support, hosting, and growth. I shut it down cleanly rather than keep maintaining an unsustainable micro-SaaS.",
      whatLearned:
        "The biggest lesson was to validate willingness to pay and customer price sensitivity before investing months into consumer student tools. That lesson directly shapes how I build and price B2B software today.",
    },
    highlights: [
      "180+ users acquired through college word-of-mouth with zero ad spend",
      "1,200+ print-ready assignment pages generated with custom margins and ruled paper styles",
      "Razorpay payment gateway integration with prepaid credit packs",
      "Custom client-side HTML5 Canvas rendering engine with natural stroke variation, ink jitter, and paper textures",
    ],
    tags: ["React 19", "Micro-SaaS", "Razorpay", "PDF Engine", "Founder Journey"],
  },
  {
    title: "SunMac Solar — Corporate Website",
    link: "https://sunmacsolar.com.au/",
    category: "Commercial Web Engineering · Australia",
    status: "Delivered",
    accent: "amber",
    tagline: "Redesigned and rebuilt the official Next.js web platform for an Australian commercial solar provider.",
    description:
      "Rebuilt the public corporate website for SunMac Solar (Ecomac Energy Pty Ltd) in Australia using Next.js and TypeScript, focusing on clean responsive design, structured commercial service pages, and strong SEO fundamentals.",
    highlights: [
      "Rebuilt sunmacsolar.com.au from scratch in Next.js App Router and TypeScript",
      "Designed mobile-responsive commercial solar service pages and clear inquiry flows",
      "Implemented semantic metadata, clean routing, and optimized image delivery for production deployment",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "SEO", "Commercial Web"],
  },
  {
    title: "Remora",
    link: "https://remoraheart.vercel.app/",
    category: "College Project · Image & Video Processing",
    status: "Completed",
    accent: "violet",
    isRemora: true,
    tagline: "Measure your heart rate in real time. No wearable, no sensor, just your webcam.",
    description:
      "Built for my college Image and Video Processing course, Remora estimates real-time heart rate through an ordinary webcam by extracting subtle pixel colour changes in facial skin.",
    highlights: [
      "Real-time contactless pulse estimation from standard webcam video feeds using remote photoplethysmography (rPPG)",
      "Benchmarks 3 rPPG algorithms (POS, CHROM, Green Channel) across customizable facial tracking zones",
      "Extracts continuous telemetry including pulse rate, breathing rate, pulse stability (HRV), and optical SNR",
      "Dual-engine architecture running via a Python FastAPI + MediaPipe backend or in-browser via WebAssembly",
    ],
    tags: ["Python", "FastAPI", "React 19", "Vite", "MediaPipe", "OpenCV", "WebSockets", "WASM", "Signal Processing", "Computer Vision"],
  },
  {
    title: "Freelance Client Work",
    link: "https://atm.promo/",
    category: "Client Engineering · 2 Projects",
    status: "Delivered",
    accent: "amber",
    isFreelanceGroup: true,
    tagline: "Commercial client web platforms engineered and delivered for growth marketing and B2B tech teams.",
    description:
      "Delivered responsive, fast-loading production websites for international clients across growth marketing and B2B technology.",
    clientProjects: [
      {
        name: "ATM Promo",
        role: "Lead Web Developer",
        url: "https://atm.promo/",
        type: "Growth Agency",
        metrics: "Mobile-first layout and structured B2B lead capture funnels",
        details:
          "Built the growth marketing agency's website focusing on clean typography, responsive layouts, and conversion-focused lead capture forms.",
      },
      {
        name: "Barter Tech",
        role: "Front-End Developer",
        url: "https://www.barter.tech/",
        type: "B2B Technology Services (Singapore)",
        metrics: "Responsive grid layout and modular service pages",
        details:
          "Built a responsive company website to showcase enterprise tech services with clean navigation and structured service pages.",
      },
    ],
    highlights: [
      "ATM Promo: Mobile-first agency website with clean lead capture funnels",
      "Barter Tech (Singapore): Responsive B2B website with semantic HTML and modular service sections",
      "Delivered with reusable components, optimized assets, and cross-device testing",
    ],
    tags: ["WordPress", "Bootstrap", "Client Work", "SEO", "Lead Generation"],
  },
  {
    title: "Hasslefree Drive",
    link: "https://www.hasslefreedrive.com/",
    websiteLink: "https://www.hasslefreedrive.com/",
    androidLink: "https://play.google.com/store/apps/details?id=com.hasslefreedrive.app",
    iosLink: "",
    category: "Mobile Application",
    status: "Completed",
    accent: "cyan",
    tagline: "Book a verified professional driver on demand. Hourly, one-way, or outstation trips.",
    description:
      "A two-sided marketplace that connects car owners with vetted professional drivers. The app includes live GPS tracking of the driver, automatic fare calculation based on trip type, and a REST API backend.",
    highlights: [
      "Cross-platform Flutter app with real-time GPS driver tracking via Google Maps",
      "REST API backend with JWT authentication, role-based access control, and webhooks",
      "Dynamic fare engine that calculates pricing for hourly, round-trip, and outstation trips",
      "Driver verification flow and payment processing ready for production rollout",
    ],
    tags: ["Flutter", "Dart", "Google Maps", "REST API", "Real-Time Tracking"],
  },
  {
    title: "Medway",
    link: "",
    category: "Healthcare Application",
    status: "Completed",
    accent: "sky",
    tagline: "A health monitoring and emergency response app built for senior citizens and their caregivers.",
    description:
      "A healthcare mobile app designed for senior citizens and caregivers. It continuously reads health data from wearable sensors, lets users send an emergency SOS with one tap to dispatch an ambulance, and includes features for doctor appointments and medication reminders.",
    highlights: [
      "Wearable sensor integration for continuous live vitals monitoring and anomaly detection",
      "One-tap SOS button that broadcasts real-time location to trigger ambulance dispatch",
      "Caregiver dashboard with real-time Firebase sync and automated push notifications",
      "Doctor appointment booking, digital prescriptions, and medication reminder scheduling",
    ],
    tags: ["Flutter", "Health Tech", "IoT Sensors", "Firebase", "Emergency SOS"],
  },
];

export const certificates = [
  {
    title: "AI-Machine Learning Engineer Certificate",
    issuer: "Reliance Foundation Skilling Academy",
    date: "Jul 2026",
    link: "/certificates/ai-ml-course.pdf",
  },
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    date: "2026",
    link: "/certificates/claude-ai-fluency.pdf",
  },
  {
    title: "AI Fluency for Students",
    issuer: "Anthropic",
    date: "2026",
    link: "/certificates/claude-ai-fluency-students.pdf",
  },
  {
    title: "AI Fluency for Small Businesses",
    issuer: "Anthropic & PayPal",
    date: "2026",
    link: "/certificates/claude-small-businesses.pdf",
  },
];

export const primarySkills = [
  { name: "React & Next.js", desc: "App Router, SSR/SSG, Server Components, State Management" },
  { name: "React Native & Expo", desc: "Cross-platform mobile architecture, native modules, gestures" },
  { name: "TypeScript & JavaScript", desc: "Strict typing, async runtime patterns, API contracts" },
  { name: "Python & RAG Pipelines", desc: "Vector embeddings, LangChain, Supabase pgvector, prompt design" },
  { name: "Node.js & Express", desc: "RESTful microservices, JWT auth, middleware architecture" },
  { name: "PostgreSQL & Supabase", desc: "pgvector, Row-Level Security (RLS), relational schemas" },
  { name: "Firebase & Cloud Services", desc: "Firestore, real-time sync, Auth, Cloud Functions" },
];

export const secondarySkills = [
  "Flutter & Dart",
  "Tailwind CSS",
  "Bootstrap",
  "Git & GitHub Workflows",
  "Docker",
  "Redis",
  "REST APIs",
  "MySQL",
  "Render",
  "Google Cloud Platform",
  "Java",
  "C/C++",
  "WordPress",
  "Adobe Photoshop",
];

export const technicalSkills = [
  ...primarySkills.map((s) => s.name),
  ...secondarySkills,
];

export const softSkills = [
  "Project Management",
  "Teamwork",
  "Time Management",
  "Leadership",
  "Effective Communication",
  "Critical Thinking",
];

export const leadershipExperience = [
  {
    title: "Founder & Product Lead",
    organization: "Velaar & Handwrite",
    period: "2025 – Present",
    description:
      "End-to-end founder ownership: conducted user interviews with 50+ students and educators, translated real-world friction into system architectures, and launched products from scratch.",
    tag: "Entrepreneurship",
  },
  {
    title: "Technical Mentoring & Peer Guidance",
    organization: "Collegiate & Developer Community",
    period: "2023 – Present",
    description:
      "Mentored junior engineering students in React Native, web fundamentals, and structured Git branching workflows. Conducted hands-on code reviews and debugging sessions.",
    tag: "Mentorship",
  },
  {
    title: "Digital Operations Lead",
    organization: "Ayika Foundation",
    period: "2022 – 2023",
    description:
      "Led digital outreach and web asset initiatives for climate advocacy, coordinating with co-founders on campaigns that engaged over 10,000 community members across channels.",
    tag: "Social Impact",
  },
  {
    title: "Hackathons & AI Innovation",
    organization: "Tech Events & Open Source",
    period: "2024 – Present",
    description:
      "Active participant in collegiate hackathons and local developer meetups in Mumbai, exploring cutting-edge LLM integration, agentic workflows, and RAG architectures.",
    tag: "Community",
  },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Fluent" },
  { name: "Gujarati", level: "Native" },
  { name: "Marathi", level: "Intermediate" },
];

export const testimonials = [
  {
    id: "webgyor",
    author: "Saurabh Gupta",
    role: "Founder & Partner",
    company: "Webgyor Technologies",
    quote:
      "I highly recommend Bhavya Darji who has done an internship with us for 3 months. I can assure you that Bhavya has good work ethics and exemplary skills. Bhavya is a team player and very proactive. I strongly recommend Bhavya Darji as an excellent and professional member.",
  },
  {
    id: "vinayak",
    author: "Jatin Chauhan",
    role: "Founder",
    company: "Vinayak Soft Solutions",
    quote:
      "We have found Mr. Bhavya Darji to be a self-starter who is motivated, duty bound, and highly committed team player with strong conceptual knowledge. During his tenure with us as a Junior React JS Software Developer, we found him efficient, his character and conduct were good.",
  },
  {
    id: "ayika",
    author: "Siya Joshi & Litisha Bagadia",
    role: "Co-Founders",
    company: "Ayika Foundation",
    quote:
      "After a meticulous process of selection, we, the founders, take great privilege in appointing you as the IT Intern at Ayika Foundation. We are truly impressed with your work and are beyond excited to work with you... we are confident that you will play an instrumental role in furthering our mission.",
  },
];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Me" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Recommendations" },
  { href: "#skills", label: "Skills" },
  { href: "#leadership", label: "Leadership" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

export const footerTags = [
  "PIXEL-PERFECT",
  "SUPPORT ∞",
  "/CODE-QUALITY",
  "//HASSLE-FREE",
];

export const heroNavLinks = [
  { href: "#about", label: "About Me", hideOnMobile: true },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Approach", hideOnMobile: true },
  { href: "#leadership", label: "Leadership", hideOnMobile: true },
  { href: "#contact", label: "Let's Talk" },
  { href: "/Bhavya%20Darji%20%E2%80%94%20Resume.pdf", label: "Resume ↗" },
];
