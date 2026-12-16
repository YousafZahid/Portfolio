// Every claim here comes from Yousaf's resume (D:\Work\cv) or facts he confirmed. Do not add metrics, clients or
// quotes that are not in those sources.

export const positioning = {
  lead: "Full stack developer who owns products and grows them.",
  body: "Sole developer of four products, and lead developer on a translation platform whose revenue grew 3x.",
  tail: "I learn a new codebase in days, simplify how the product works for its users, and keep the business numbers in view.",
};

export const heroStats = [
  { value: "2+ yrs", label: "Shipping production software" },
  { value: "3x", label: "Revenue growth at TransWord" },
  { value: "15+", label: "Products worked on" },
  { value: "4", label: "Products as sole developer" },
];

export const clients = ["TransWord", "8x", "ilmMind", "Rislix", "Airosofts", "BitBash"];

export const meta = [
  { label: "Currently", value: "Freelance, remote clients" },
  { label: "Previously", value: "Airosofts, BitBash" },
  { label: "Based in", value: "Lahore, Pakistan. Open to remote" },
];

export type Spread = {
  slug: string;
  title: string;
  line: string;
  role: string;
  client: string;
  stack: string;
  image?: string;
  placeholder?: "clips" | "storyboard" | "data";
  big: { value: string; label: string };
  second?: { value: string; label: string };
  brief: [string, string, string]; // before, highlighted, after
  built: string[];
};

export const spreads: Spread[] = [
  {
    slug: "transword",
    title: "TransWord",
    line: "AI translation for documents, audio and video",
    role: "Lead developer",
    client: "TransWord",
    stack: "Python, Django, Next.js",
    image: "/projects/transword/main.png",
    big: { value: "3x", label: "Revenue growth over the period I led development" },
    second: { value: "100+", label: "Languages" },
    brief: ["I lead development across the Django backend and the Next.js frontend. ", "Revenue grew 3x", " over the period I led it."],
    built: [
      "PDF, Word and PowerPoint translation that keeps layout, tables and right-to-left text",
      "PDF Studio, an in-browser PDF editor with AI editing and redaction",
      "Video dubbing with speaker detection and batch uploads",
      "Credit-based billing with SafePay and Paddle",
    ],
  },
  {
    slug: "hullawave",
    title: "HullaWave",
    line: "Long streams in, short clips out",
    role: "Sole developer",
    client: "8x",
    stack: "Video workers, ffmpeg, Stripe",
    placeholder: "clips",
    big: { value: "3", label: "Streaming platforms in: Twitch, Kick and YouTube" },
    second: { value: "Solo", label: "Every part of it, from workers to billing" },
    brief: ["Streamers drop in a long VOD and get clips cut at the moments ", "where chat spikes", ", ready to edit and post to Instagram and TikTok."],
    built: [
      "Video processing workers for long VODs",
      "AI clip planning and a clip editor",
      "Posting to Instagram and TikTok",
      "Stripe and Dodo billing in several currencies, with an admin",
    ],
  },
  {
    slug: "kahlo",
    title: "Kahlo",
    line: "An idea in, a narrated animated video out",
    role: "Sole developer",
    client: "8x",
    stack: "AI video, multi-voice narration",
    placeholder: "storyboard",
    big: { value: "2 wks", label: "To take it over and rebuild it, December 5 to 16, 2026" },
    brief: ["I took over the product and ", "rebuilt the landing page, the create flow and the customer portal", " in two weeks."],
    built: [
      "Multi-voice narration",
      "Billing kill switch and refund clawback",
      "Feature-flag admin",
      "Security fixes across the platform",
    ],
  },
  {
    slug: "ilmvault",
    title: "ilmVault",
    line: "AI learning platforms for students and schools",
    role: "Sole developer of ilmVault for Institutions",
    client: "ilmMind",
    stack: "Next.js, PostgreSQL, Drizzle",
    image: "/projects/ilmvault/main.png",
    big: { value: "12", label: "AI study tools I built for ilmVault" },
    second: { value: "0 to 1", label: "ilmVault for Institutions, from its first commit" },
    brief: ["The study tools ", "check every answer against the source text", ". For schools I built the institutions platform on my own: onboarding, teacher and student roles, AI questions reviewed by teachers."],
    built: [
      "Mind maps, timelines, cause and effect and more",
      "School onboarding from the school's own spreadsheets",
      "Teacher and student roles",
      "Per-student learning plans and AI spend per school",
    ],
  },
  {
    slug: "rislix",
    title: "Rislix",
    line: "A compliance platform for security teams",
    role: "Sole developer",
    client: "Rislix",
    stack: "PHP, MariaDB, Docker, AWS",
    image: "/projects/rislix/main.png",
    big: { value: "3", label: "Frameworks tracked: ISO 27001, SOC 2 and PCI DSS" },
    brief: ["I am the only developer on the platform. I added ", "threat intelligence", ": security advisory feeds, leaked-password checks and supplier leak monitoring."],
    built: [
      "One database per customer organisation",
      "Seven user roles from the client's own role matrix",
      "Risk register and evidence review",
      "Runs on Docker on AWS behind Nginx and Cloudflare",
    ],
  },
  {
    slug: "datahighonlikes",
    title: "DataHighOnLikes",
    line: "Influencer data at scale",
    role: "Full stack developer",
    client: "BitBash",
    stack: "Python, PostgreSQL, TimescaleDB",
    placeholder: "data",
    big: { value: "9.5M+", label: "Influencer profiles" },
    second: { value: "160GB+", label: "In PostgreSQL and TimescaleDB" },
    brief: ["An influencer data platform ", "collected by parallel Python workers", " into PostgreSQL and TimescaleDB."],
    built: [
      "Parallel Python collection workers",
      "Fault-tolerant pipelines",
      "A Django REST analytics platform over millions of rows",
      "FastAPI and React dashboards on TikTok Shop data",
    ],
  },
];

export const moreWork = ["8x-signals", "8x-scout", "8x-referral", "deelmap"];

export type StoryRow = {
  title: string;
  when: string;
  text: string;
  thumb?: string;
  poster?: string;
};

export const story: StoryRow[] = [
  {
    title: "Freelance, remote clients",
    when: "October 2024 to now",
    text: "Lead developer at TransWord. Sole developer of HullaWave and Kahlo for 8x, plus most of 8x Signals and 8x Referral, the main build of 8x Scout and Meets. Sole developer of ilmVault for Institutions and of Rislix.",
    thumb: "/projects/transword/main.png",
  },
  {
    title: "Airosofts",
    when: "December 2025 to June 2026",
    text: "Built Deelmap, a wholesale real-estate marketplace with a buyer portal, seller app, admin panel and React Native app, deployed as 5+ services. AI turns incoming emails and texts into listings.",
    thumb: "/projects/deelmap/main.png",
  },
  {
    title: "BitBash",
    when: "June 2025 to January 2026",
    text: "Built DataHighOnLikes, 9.5M+ profiles in PostgreSQL and TimescaleDB, a Django REST analytics platform over millions of rows, and FastAPI and React dashboards on TikTok Shop data.",
    thumb: "/projects/commercesocial/main.png",
  },
  {
    title: "WebDev Masters",
    when: "June to August 2024",
    text: "Web development intern. Built responsive client websites and improved page-load performance.",
    poster: "First client sites",
  },
  {
    title: "FAST NUCES",
    when: "2021 to 2025",
    text: "BS in Computer Science, Lahore.",
    poster: "BS computer science",
  },
];

export const toolbox = [
  { group: "Python", items: ["Django", "Django REST Framework", "FastAPI", "Flask", "Selenium", "Background workers"] },
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "React Native (Expo)", "Tailwind CSS"] },
  { group: "Data", items: ["PostgreSQL", "MySQL / MariaDB", "TimescaleDB", "MongoDB", "Redis", "Supabase", "Prisma", "Drizzle"] },
  { group: "Cloud", items: ["AWS", "GCP", "Docker", "GitHub Actions", "Vercel", "Railway", "Nginx", "Linux"] },
  { group: "AI", items: ["OpenAI", "Claude", "Gemini", "Groq", "Deepgram", "ElevenLabs", "Google Vision", "LLM agents", "OCR"] },
  { group: "Payments", items: ["Stripe", "Paddle", "SafePay", "Dodo Payments"] },
  { group: "Quality", items: ["Unit tests", "Playwright", "Sentry", "PostHog"] },
];

export const services = [
  { title: "Marketplaces and platforms", text: "Two-sided marketplaces and multi-service platforms with search, maps, payments, messaging and dashboards." },
  { title: "SaaS products", text: "Subscription products with sign-in, roles and permissions, billing and admin panels." },
  { title: "AI automation", text: "LLM features and pipelines that take over manual work: data extraction, document processing and outreach." },
  { title: "Taking over a product", text: "I learn an existing codebase in days, fix what hurts users, and keep shipping." },
];

export const faq = [
  { q: "Where are you based?", a: "Lahore, Pakistan (UTC+5). I work remotely with clients in other time zones." },
  { q: "Full-time or freelance?", a: "Both. I'm open to full-time roles and freelance projects." },
  { q: "What do you work in?", a: "Python (Django, FastAPI, Flask) and React/Next.js, taken to production on AWS with Docker and CI/CD." },
];

export const contact = {
  email: "yousaf.zhd3@gmail.com",
  phone: "+92 330 4390239",
  github: "https://github.com/YousafZahid",
  linkedin: "https://www.linkedin.com/in/yousaf-zhd/",
  cv: "/Yousaf-Zahid-CV.pdf",
};
