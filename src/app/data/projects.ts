export interface CaseStudy {
  overview: string;
  problem: string;
  build: string[];
  impact: string;
  role: string;
}

export interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  gradient: string;
  borderColor: string;
  url: string | null;
  featured?: boolean;
  slug?: string;
  image?: string;
  galleryCount?: number;
  caseStudy?: CaseStudy;
  /** Drawn in code until a real screenshot exists. */
  placeholder?: "clips" | "storyboard" | "data";
}

export const projects: Project[] = [
  {
    title: "HullaWave",
    category: "AI video SaaS",
    description: "Turns Twitch, Kick and YouTube streams into short clips by finding the moments where chat spikes. Creators drop in a long VOD and get clips they can edit and post to Instagram and TikTok.",
    technologies: ["Video processing workers", "ffmpeg", "AI clip planning", "Stripe", "Dodo Payments", "PostHog", "Instagram and TikTok APIs"],
    features: [
      "Intake for long VODs from Twitch, Kick and YouTube",
      "AI clip planning from chat activity",
      "Clip editor and creator kits",
      "Posting to Instagram and TikTok",
      "Stripe and Dodo billing in several currencies, with credits and refunds",
      "Admin with funnel and failure charts"
    ],
    gradient: "from-fuchsia-500/20 to-violet-500/20",
    borderColor: "border-fuchsia-500/50",
    url: "https://hullawave.com/",
    featured: true,
    slug: "hullawave",
    image: "/projects/hullawave/main.png",
    galleryCount: 2,
    caseStudy: {
      overview:
        "A SaaS for streamers that turns a long stream into short clips ready for social media. Built for 8x.",
      problem:
        "The best moments of a stream are buried in hours of footage. Cutting them by hand takes longer than the stream itself.",
      build: [
        "Video processing workers that take in long VODs from Twitch, Kick and YouTube.",
        "AI clip planning that finds the moments where chat spikes, and a clip editor to adjust the cut.",
        "Creator kits and posting straight to Instagram and TikTok.",
        "Stripe and Dodo billing in several currencies, with credits and refunds.",
        "Translated legal pages, consent-aware PostHog analytics and an admin dashboard with funnel and failure charts.",
      ],
      impact:
        "A complete product from upload to posted clip, with billing and an admin to run it.",
      role: "Sole developer: video workers, clip editor, social posting, billing and admin.",
    }
  },
  {
    title: "Kahlo",
    category: "AI video SaaS",
    description: "Turns an idea into a narrated, animated video. I took over the product and rebuilt the landing page, the create flow and the customer portal.",
    technologies: ["AI video generation", "Multi-voice narration", "Billing and refunds", "Feature flags"],
    features: [
      "Rebuilt landing page, create flow and customer portal",
      "Multi-voice narration",
      "Billing kill switch and refund clawback",
      "Feature-flag admin",
      "Platform security hardening"
    ],
    gradient: "from-amber-500/20 to-rose-500/20",
    borderColor: "border-amber-500/50",
    url: "https://www.kahlomotion.com/",
    featured: true,
    slug: "kahlo",
    image: "/projects/kahlo/main.png",
    galleryCount: 3,
    caseStudy: {
      overview:
        "An 8x product that turns a written idea into a narrated, animated video.",
      problem:
        "The product worked, but the landing page, create flow and portal needed rebuilding, and billing and security needed tightening.",
      build: [
        "Rebuilt the landing page, the create flow and the customer portal.",
        "Added multi-voice narration.",
        "Added a billing kill switch and refund clawback.",
        "Built a feature-flag admin.",
        "Fixed security issues across the platform.",
      ],
      impact:
        "The product now runs on a rebuilt front end, with safer billing and security fixes in place.",
      role: "Sole developer since December 2026.",
    }
  },
  {
    title: "8x Scout",
    category: "SaaS Product",
    description: "A 3-week cohort for people with a network, run by 8x, the creator network behind organic video for consumer brands. Scouts introduce brands they know to 8x and earn when 8x wins the deal; the best scouts get hired. Tracking who brought in which brand honestly is the whole job, so the right scout gets paid.",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Prisma", "PostgreSQL", "Supabase Auth", "TanStack Query", "next-intl"],
    features: [
      "Personal referral link and code, with click tracking that ignores link-preview bots",
      "Brand submissions reviewed by 8x before they become a scout's lead",
      "Strict link-or-code attribution, with a human review queue for anything unclear",
      "Deal pipeline (booked, held, won/lost) that creates commissions automatically",
      "Commission ledger (pending, approved, payable, paid) and a scout wallet",
      "Season leaderboard that counts every booked call and won deal",
      "Role-based admin console with a full audit log",
      "Scout portal to follow every step of an introduction"
    ],
    gradient: "from-orange-500/20 to-rose-500/20",
    borderColor: "border-orange-500/50",
    url: "https://8x-scout.vercel.app",
    featured: true,
    slug: "8x-scout",
    image: "/projects/scout/main.png",
    galleryCount: 3,
    caseStudy: {
      overview:
        "A 3-week scout cohort for 8x: 20 hand-picked scouts introduce brands to 8x, follow every step from their portal, and earn when the deal is won. The platform tracks which scout brought in which brand, so the right person gets paid.",
      problem:
        "8x wanted outside referrers to source brands, but attribution that guesses will eventually pay the wrong person and cost the scouts' trust.",
      build: [
        "Multi-file Prisma schema split by domain (identity, claims, bookings, money, onboarding, authz, ops) with CI-generated migrations.",
        "Link-or-code attribution with bot-filtered click tracking, replacing weaker matching (email domain, saved contacts) with a human review queue.",
        "A commission state machine (pending, approved, payable, paid) triggered when a deal is marked won, with every admin change written to the audit log.",
        "Custom RBAC on top of Supabase Auth, staff invites, scheduled cron jobs, and English/Turkish localisation through next-intl.",
      ],
      impact:
        "A live cohort platform where every payout can be traced back to a link, a code, or a human decision.",
      role: "Main developer: data model, attribution logic, scout dashboard and admin console.",
    }
  },
  {
    title: "Sync",
    category: "Video meetings",
    description: "The meeting platform for remote and hybrid teams. Video meetings that record, transcribe every voice and hand everyone the minutes, on your own server.",
    technologies: ["Python", "Flask", "LiveKit", "Gemini", "Cloudflare R2", "Next.js", "Stripe", "Prisma"],
    features: [
      "Each client gets their own server, set up automatically after purchase",
      "Every person recorded on a separate track, so each line is attributed to the right speaker",
      "Transcripts in each speaker's own language, plus minutes and action items",
      "Stripe checkout and usage billing per meeting hour"
    ],
    gradient: "from-sky-500/20 to-indigo-500/20",
    borderColor: "border-sky-500/50",
    url: "https://www.gosynced.com/",
    featured: true,
    slug: "sync",
    image: "/projects/sync/main.png",
    galleryCount: 2,
    caseStudy: {
      overview:
        "Sync is the meeting platform for remote and hybrid teams: video meetings that record, transcribe every voice and hand everyone the minutes, on the client's own server. Built for 8x.",
      problem:
        "Teams want their meetings recorded and searchable without sending every call through a third-party bot, and some want it all on a server they control.",
      build: [
        "The client app: video calls on LiveKit, with each person recorded on a separate track.",
        "Recordings turned into a video, a speaker-labelled multilingual transcript and minutes by Gemini.",
        "Buying a plan sets up the client's server automatically (VPS, LiveKit, storage keys and nginx), with a live build-progress page.",
        "Stripe checkout and usage billing per meeting hour.",
      ],
      impact: "Live at gosynced.com.",
      role: "Sole developer of the client app, and co-developer of the sales site.",
    }
  },
  {
    title: "TransWord",
    category: "SaaS Product",
    description: "AI translation for documents, audio and video in 100+ languages. I am the lead developer; revenue grew 3x over the period I led development.",
    technologies: ["Python", "Django", "Next.js", "TypeScript", "OpenAI", "ElevenLabs", "SafePay", "Paddle", "AWS", "GCP"],
    features: [
      "PDF, Word and PowerPoint translation that keeps the layout, tables and right-to-left text",
      "OCR for scanned pages",
      "PDF Studio: an in-browser PDF editor with AI editing and redaction",
      "Video dubbing with speaker detection and batch uploads",
      "Credit-based billing with SafePay and Paddle"
    ],
    gradient: "from-teal-500/20 to-cyan-500/20",
    borderColor: "border-teal-500/50",
    url: "https://transword.ai/home",
    featured: true,
    slug: "transword",
    image: "/projects/transword/main.png",
    galleryCount: 3,
    caseStudy: {
      overview:
        "An AI translation platform that converts text, PDFs, images, audio, and video across 100+ languages, built on a Django REST Framework backend with a Next.js frontend.",
      problem:
        "Free translators fail on real documents and media. People need accurate translation of certificates, statements, and audio or video, not just single sentences.",
      build: [
        "PDF, Word and PowerPoint translation in Python that keeps the original layout, tables and right-to-left text, plus OCR for scanned pages.",
        "PDF Studio, an in-browser PDF editor with AI editing, ask-this-page, redaction and page tools.",
        "Video dubbing with speaker detection (ElevenLabs) and batch uploads.",
        "Credit-based billing with SafePay and Paddle, metered to the second.",
      ],
      impact:
        "Revenue grew 3x over the period I led development.",
      role: "Lead developer across the Django backend and Next.js frontend.",
    }
  },
  {
    title: "ilmVault for Institutions",
    category: "EdTech / AI SaaS",
    description: "Institutional version of the ilmVault AI reading coach for schools, universities, and training organisations. Each institution gets its own workspace with admin, teacher, and student roles. Students \"think first\" on assigned reading, the AI coaches and scores their reasoning across five lenses, and teachers review the evidence and build a Thinking Profile for each student.",
    technologies: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Drizzle ORM", "Better Auth", "Vercel AI SDK", "Gemini / Claude / OpenAI", "Cloudflare R2"],
    features: [
      "Multi-tenant workspaces with super-admin, school admin, teacher, and student dashboards",
      "Email invites, class groups, and subjects",
      "Think First assignments built from 11 thinking techniques, with AI-generated questions",
      "Understanding Checks with a secure fullscreen mode that logs integrity events",
      "AI coach grounded in the assigned book, scoring answers 0-4 on five lenses",
      "Teacher review queue with follow-ups, revision requests, and AI Understanding Reports",
      "Guided learning paths: diagnostic, milestones, then assessments",
      "Built-in PDF/EPUB reader with highlights and per-subject \"Ask\" chat"
    ],
    gradient: "from-emerald-500/20 to-green-500/20",
    borderColor: "border-emerald-500/50",
    url: "https://institute.ilmvault.ai",
    featured: true,
    slug: "ilmvault",
    image: "/projects/ilmvault/main.png",
    galleryCount: 2,
    caseStudy: {
      overview:
        "A multi-tenant, institution-facing version of the ilmVault AI reading coach, letting schools run classes, assignments, and evidence-based assessment of student thinking on the same coaching engine.",
      problem:
        "In an AI-rich classroom a polished assignment says little. Schools need students to show real understanding of what they read, and teachers need structured, reviewable evidence rather than a general chatbot.",
      build: [
        "A tenancy and role layer (institution memberships, admin/teacher/student checks) that sits outside the existing coaching engine instead of forking it.",
        "Roughly 100 Postgres tables across 10 Drizzle schema modules: institutions, subject vaults, assignments, guided learning, reading coach, reader, invitations, and AI.",
        "A Thinking Assignments system: 11 techniques with per-technique Zod schemas, AI question generation with validation and repair, an AI job queue, and secure fullscreen checks.",
        "A model registry across four AI providers, RAG retrieval grounded in the book text, answer guardrails, and speech-to-text for spoken answers.",
      ],
      impact:
        "Live at institute.ilmvault.ai, giving teachers rubric-scored evidence of how each student reasons about assigned reading.",
      role: "Sole developer from the first commit: architecture, schema, AI pipeline, full-stack build and deployment.",
    }
  },
  {
    title: "Rislix GRC (R-Trax)",
    category: "Compliance SaaS",
    description: "Multi-tenant governance, risk, and compliance portal that Rislix uses to track its customers against frameworks such as ISO 27001, SOC 2, PCI DSS, and ISO 9001. Built by forking the source-available Fair TPRM platform, then rebranding and extending it with per-organisation tenancy, a client-specified RBAC model, a redesigned UI, and a threat-intelligence module, deployed on AWS.",
    technologies: ["PHP 8", "MariaDB", "Apache + ModSecurity", "Docker", "AWS EC2", "Nginx", "Cloudflare", "GitHub Actions"],
    features: [
      "Separate database per customer organisation, with provisioning and decommission scripts",
      "7-role RBAC built from the client's role-by-page matrix",
      "Departments with per-record \"read assigned\" visibility scoping",
      "Evidence library with review workflow and assigned reviewers",
      "3x3 risk register with heatmap and residual scoring",
      "Per-organisation branding, colours, and module toggles",
      "In-app and email notifications, plus magic-link sign-in",
      "Threat intelligence: advisory feeds, leaked-password checks and supplier leak monitoring"
    ],
    gradient: "from-indigo-600/20 to-emerald-500/20",
    borderColor: "border-indigo-500/50",
    url: "https://rislix.com/trax/",
    featured: true,
    slug: "rislix",
    image: "/projects/rislix/main.png",
    galleryCount: 0,
    caseStudy: {
      overview:
        "Rislix sells GRC services and needed a portal where each customer organisation tracks its own compliance. Rather than build from scratch, an existing GRC engine was adapted into a branded multi-tenant product.",
      problem:
        "Fair TPRM had a solid compliance engine but was single-tenant, centred on vendor risk, and had no role model matching how Rislix's clients work.",
      build: [
        "Chose one database per organisation over a tenant column, with provisioning, migrate-all, and decommission scripts around a central registry.",
        "Implemented the client's 7-role RBAC matrix across 40+ SQL migrations, splitting \"read all\" from \"read assigned\", with shell test suites for RBAC and security.",
        "Wrote a native multi-arch Dockerfile and tuned the stack to run on a small AWS instance behind Nginx and Cloudflare.",
        "Added a redesigned UI kit, a 3x3 risk register, an evidence review workflow, notifications, magic links, and a threat-intel feed module.",
      ],
      impact:
        "Live at rislix.com/trax, set up so each customer organisation can be onboarded independently.",
      role: "Sole freelance developer. Forked and extended the Fair TPRM platform (whose core assessment engine is upstream), adding multi-tenancy, RBAC, the redesign, new modules, and the AWS deployment.",
    }
  },
  {
    title: "8x Signals",
    category: "Internal Tool / Lead Intelligence",
    description: "Lead engine that finds companies showing buying intent (LinkedIn posts, Meta ads, App Store reviews, job posts, Reddit and X) and turns them into a deduplicated lead pool for each 8x product. Sales reps claim, qualify, and hand leads over to the 8x CRM from a keyboard-driven web app or from an AI client over MCP.",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Prisma", "PostgreSQL", "Supabase", "Groq LLMs", "MCP + OAuth (jose)", "Vercel Cron"],
    features: [
      "Intent signals per product: UGC need, Meta ads, hiring, product friction, announcements",
      "Staged pipeline: fetch, free rule filters, one cheap AI read, route, enrich, dedupe",
      "Cross-product cascade: one company, keyed on domain, can be a lead for several products",
      "App-review signal only fires when 3+ distinct reviews raise the same complaint",
      "Website analyzer that grades a company's site and turns its flaws into a pitch opener",
      "Claim/release, statuses, not-a-fit reasons, notes, and CRM handover checks",
      "Keyboard-first lead queue with filters by ICP, signal, route, country, and product",
      "MCP server with per-person OAuth: search, read, and claim leads from an AI client"
    ],
    gradient: "from-slate-500/20 to-gray-500/20",
    borderColor: "border-slate-400/50",
    url: null,
    featured: true,
    slug: "8x-signals",
    image: "/projects/8x-signals/main.png",
    galleryCount: 2,
    caseStudy: {
      overview:
        "A standalone app that sources and qualifies intent-based leads for six 8x products and feeds them to the 8x Global CRM.",
      problem:
        "The CRM did no sourcing of its own and signal alerts were scattered across Slack. Sales needed one place to find, qualify, and route buyers for each product.",
      build: [
        "A staged pipeline (plan, search, classify, extract, enrich, route, backfill, hand over) where only fetch and enrich cost credits, with per-step cost tracked.",
        "Groq model calls, logged to an ai_usage table, that extract company, country, and buying intent after free rule filters remove the noise.",
        "A domain-keyed company model so one company can be a lead in several products while staying a single row, with dedupe per company per product.",
        "An MCP server where the app is its own OAuth authorization server, so every AI-client call is tied to one person.",
      ],
      impact:
        "Gives the sales team one deduplicated lead pool per product, sourced on a schedule and reachable from the web UI or an AI client.",
      role: "Built most of it: scrapers, pipeline, UI and MCP server.",
    }
  },
  {
    title: "8x Referral",
    category: "SaaS Product",
    description: "B2B partner programme for consultants, agency owners, and founders who introduce brands to 8x. Partners share a personal link; when a brand books a call through it and signs, they earn 2% of the first three monthly payments. Covers every 8x vertical, with a partner portal, an admin console, and an MCP server so managers can work bookings straight from Claude.",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Prisma", "Supabase Auth", "Model Context Protocol", "GSAP", "Slack API"],
    features: [
      "Referral links that credit the partner and open a booking page for the brand",
      "Partner portal with link and QR code, referral statuses, and payments",
      "Admin console for partners, bookings, commissions, earnings, team, and audit",
      "Booking slots pulled live from each manager's Sync availability",
      "Slack bot that posts each booking and threads every update under it",
      "Signed payout webhook from the 8x payout gateway",
      "MCP server with OAuth sign-in from claude.ai and hashed personal API keys",
      "Scroll-driven GSAP story that follows one introduction from link to payout"
    ],
    gradient: "from-zinc-500/20 to-neutral-500/20",
    borderColor: "border-zinc-400/50",
    url: "https://8x-referral.vercel.app",
    featured: true,
    slug: "8x-referral",
    image: "/projects/8x-referral/main.png",
    galleryCount: 2,
    caseStudy: {
      overview:
        "The B2B sibling of 8x Scout. It reuses the same attribution and commission core, and covers all 8x verticals (Social, LinkedIn, Research, Sales, Hiring).",
      problem:
        "8x needed one programme where external partners could refer brands to any product, with bookings, manager handoffs, partner updates, and payouts handled without manual tracking.",
      build: [
        "An MCP server over Streamable HTTP with its own OAuth endpoints and per-key rate limiting, so managers can find, claim, assign, and update bookings from Claude.",
        "MCP writes go through the same booking service as the admin UI, so stage rules, audit rows, commissions, and partner emails behave the same whichever way an update arrives.",
        "Integration with the Sync MCP server for live availability and scheduling, with encrypted per-manager tokens and a fixed-slot fallback.",
        "Slack threaded booking alerts, Resend email templates, Google Meet OAuth, and a signed payout webhook feeding an outbox delivery service.",
      ],
      impact:
        "Managers can work bookings from the admin console or directly from Claude, and partners are kept informed by email at each stage.",
      role: "Built most of it: partner portal, admin console, booking flow, integrations and MCP server.",
    }
  },
  {
    title: "Deelmap",
    category: "SaaS Product",
    description: "A wholesale real-estate marketplace with a buyer portal, seller app, admin panel and React Native app, deployed as 5+ services with CI/CD. AI reads incoming emails and texts and turns them into listings.",
    technologies: ["Next.js", "TypeScript", "React", "Supabase", "Cloudflare Workers", "AI APIs (Groq/OpenAI)", "DigitalOcean Spaces", "NextAuth"],
    features: [
      "Automated email processing via Cloudflare Email Routing",
      "AI-powered property data extraction from emails",
      "Intelligent image classification and filtering",
      "Real-time property marketplace dashboard",
      "Auto-listing with approval workflow",
      "Address verification and property lookup integration",
      "Scheduled URL import and processing",
      "Multi-user support with secure authentication",
      "Property history tracking and duplicate detection"
    ],
    gradient: "from-indigo-500/20 to-blue-500/20",
    borderColor: "border-indigo-500/50",
    url: "https://deelmap.com/",
    featured: true,
    slug: "deelmap",
    image: "/projects/deelmap/main.png",
    galleryCount: 21,
    caseStudy: {
      overview:
        "A wholesale real-estate marketplace ecosystem: a buyer marketplace, a seller SaaS portal, an admin dashboard, and a React Native mobile app, backed by a shared Supabase/PostgreSQL data layer and 5+ services on Railway.",
      problem:
        "Wholesale property deals are scattered across emails, texts, and dozens of listing sites. Investors waste hours hunting for deals, and sellers have no unified place to list, negotiate, and close.",
      build: [
        "Buyer marketplace with real-time Google Maps (clustering and boundary filters), advanced search, and financial tooling including a DSCR calculator with PDF export.",
        "Seller SaaS with listings, subscriptions, team workspaces, role-based permissions, and a Stripe Connect referral payout system.",
        "AI deal-ingestion pipelines that read inbound email and SMS (Telnyx), extract structured data with Groq LLMs, and auto-select images with Google Vision on scheduled Railway cron workers.",
        "Stripe payments and subscriptions, DocuSeal e-signature contracts, and real-time messaging with offer negotiation.",
      ],
      impact:
        "A single platform that fills itself with deals automatically and lets buyers discover, negotiate, sign, and pay end to end.",
      role: "Full stack developer at Airosofts: web, mobile, backend services and AI pipelines.",
    }
  },
  {
    title: "DataHighOnLikes",
    category: "Data product, BitBash",
    description: "An influencer data platform with 9.5M+ profiles (160GB+) in PostgreSQL and TimescaleDB, collected by parallel Python workers. Built at BitBash.",
    technologies: ["Python", "PostgreSQL", "TimescaleDB", "Parallel workers"],
    features: [
      "9.5M+ profiles, 160GB+ of data",
      "Parallel Python collection workers",
      "Fault-tolerant pipelines"
    ],
    gradient: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/50",
    url: null,
    featured: true,
    slug: "datahighonlikes",
    placeholder: "data",
    caseStudy: {
      overview:
        "An influencer data platform built at BitBash, holding 9.5M+ profiles (160GB+) in PostgreSQL and TimescaleDB.",
      problem:
        "Influencer data has to be collected continuously and kept queryable as it grows into millions of rows.",
      build: [
        "Parallel Python workers that collect profiles into PostgreSQL and TimescaleDB.",
        "Fault-tolerant pipelines.",
        "A Django REST analytics platform over millions of rows.",
        "FastAPI and React dashboards on TikTok Shop data.",
      ],
      impact: "9.5M+ profiles and 160GB+ of data in one platform.",
      role: "Full stack developer at BitBash.",
    }
  },
  {
    title: "ScraperGlass",
    category: "Data product, BitBash",
    description: "Instagram data extraction and analysis with bulk jobs, filtering and a live tracking dashboard.",
    technologies: ["Next.js", "TypeScript", "React", "Python", "Backend APIs"],
    features: [
      "Bulk Instagram extraction jobs",
      "Real-time tracking dashboard",
      "Advanced filtering and search",
      "Multi-user support with secure authentication",
      "Automated data storage and processing"
    ],
    gradient: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/50",
    url: "https://www.scraperglass.com/",
    featured: true,
    slug: "scraperglass",
    image: "/projects/scraperglass/main.png",
    galleryCount: 1,
    caseStudy: {
      overview:
        "An Instagram scraper built at BitBash: bulk extraction jobs, filtering and a live tracking dashboard.",
      problem:
        "Teams need large-scale social data for lead generation and market analysis, but manual collection does not scale.",
      build: [
        "Bulk Instagram data extraction with a real-time tracking dashboard.",
        "Advanced filtering and search across large datasets.",
        "Multi-user support with secure authentication and automated storage and processing.",
      ],
      impact: "Live at scraperglass.com.",
      role: "Full stack developer at BitBash.",
    }
  },
  {
    title: "Commerce Social",
    category: "Data product, BitBash",
    description: "FastAPI and React dashboards for TikTok Shop partners: finance analytics, inventory alerts and creator management. Built at BitBash.",
    technologies: ["FastAPI", "Python", "React", "JavaScript", "TikTok Shop APIs"],
    features: [
      "Shop registration and account management",
      "Finance analytics and reporting",
      "Inventory alerts and management",
      "Creator and sample management",
      "Responsive and efficient user interface"
    ],
    gradient: "from-orange-500/20 to-red-500/20",
    borderColor: "border-orange-500/50",
    url: "https://dashboard.commercesocial.co/",
    featured: true,
    slug: "commercesocial",
    image: "/projects/commercesocial/main.png",
    galleryCount: 0,
    caseStudy: {
      overview:
        "A platform for TikTok Shop partners to register and manage shop operations, integrated directly with TikTok Shop APIs.",
      problem:
        "TikTok Shop partners lack a single place to manage finances, inventory, and creators across their operations.",
      build: [
        "Shop registration and account management.",
        "Finance analytics, inventory alerts, and creator and sample management.",
        "A FastAPI and React application integrating TikTok Shop APIs for real-time reporting.",
      ],
      impact: "Live at dashboard.commercesocial.co.",
      role: "Full stack developer at BitBash: FastAPI backend and React frontend.",
    }
  },
  {
    title: "ilmVault Thinking Agents",
    category: "EdTech / AI",
    description: "Twelve AI study tools inside ilmVault (mind maps, timelines, cause and effect and more) that check their answers against the source text.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "LLM agents"],
    features: [
      "12 AI study tools",
      "Every claim checked against the source text",
      "Thinkatoo, the in-app thinking coach"
    ],
    gradient: "from-emerald-500/20 to-green-500/20",
    borderColor: "border-emerald-500/50",
    url: null,
    featured: true
  },
  {
    title: "8x Global",
    category: "Internal sales platform",
    description: "The 8x sales-ops platform. I worked on bringing the lead pipeline into the CRM: inbound lead routing, ICPs and hiring roundups.",
    technologies: ["Next.js", "Supabase", "Prisma", "OpenAI"],
    features: [
      "Lead pipeline inside the CRM",
      "Inbound lead routing and ICPs",
      "Hiring roundups"
    ],
    gradient: "from-zinc-500/20 to-neutral-500/20",
    borderColor: "border-zinc-400/50",
    url: null,
    featured: false
  },
  {
    title: "Fiscal - Smart Financial Freedom Advisor",
    category: "Full Stack Web Application",
    description: "A personal finance app that gives advice based on the user's own numbers. Django REST backend with a React frontend.",
    technologies: ["Python", "Django (DRF)", "React", "PostgreSQL", "JWT Authentication"],
    features: [
      "Personalized financial advice engine",
      "Secure JWT authentication system",
      "Financial data analysis and recommendations",
      "User-friendly dashboard interface"
    ],
    gradient: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/50",
    url: null,
    featured: false
  },
  {
    title: "Stock Price Prediction Platform",
    category: "AI/ML Web Application",
    description: "Next-day stock price prediction with LSTM and linear regression models on time series data. A university project.",
    technologies: ["Flask", "Python", "LSTM", "Linear Regression", "Pandas", "AI/ML"],
    features: [
      "Next-day stock price prediction",
      "LSTM neural network model",
      "Linear Regression model",
      "Time series analysis",
      "Feature engineering and data processing"
    ],
    gradient: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/50",
    url: null,
    featured: false
  },
  {
    title: "SMS Ableman Tool (SMS Monday)",
    category: "SaaS / Internal Tool",
    description: "Modern SMS campaign management platform integrated with Monday.com and OpenPhone. Enables teams to manage SMS campaigns, configurations, and workspace collaboration with real-time dashboards.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion", "Monday.com API", "OpenPhone API"],
    features: [
      "Real-time dashboard for campaigns and statistics",
      "Monday.com and OpenPhone API configuration management",
      "Workspace support for shared campaigns",
      "Responsive UI with professional seller platform patterns",
      "CRUD operations for configurations and campaigns"
    ],
    gradient: "from-amber-500/20 to-orange-500/20",
    borderColor: "border-amber-500/50",
    url: null,
    featured: false
  },
  {
    title: "Deelmap Admin Portal",
    category: "Web Application",
    description: "Next.js admin portal for the Deelmap real estate platform. Manages listings, users, and platform configuration with a streamlined admin experience.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Listing and user management",
      "Platform configuration",
      "Admin dashboard",
      "Integrated with Deelmap backend"
    ],
    gradient: "from-indigo-500/20 to-blue-500/20",
    borderColor: "border-indigo-500/50",
    url: null,
    featured: false
  },
  {
    title: "Seller Dashboard (Deelmap)",
    category: "Web Application",
    description: "Seller portal for Deelmap allowing sellers to manage their listings, view analytics, and handle inquiries through a dedicated Next.js dashboard.",
    technologies: ["Next.js", "React", "TypeScript"],
    features: [
      "Seller listing management",
      "Analytics and insights",
      "Inquiry management",
      "Portal-specific workflows"
    ],
    gradient: "from-indigo-500/20 to-blue-500/20",
    borderColor: "border-indigo-500/50",
    url: null,
    featured: false
  },
  {
    title: "Call and SMS (Deelmap)",
    category: "Web Application",
    description: "Next.js application for SMS and call integration with property extraction workflows. Integrates Telnyx WebRTC, Stripe, Supabase, and AI (Groq) for lead and property handling.",
    technologies: ["Next.js", "React", "Supabase", "Telnyx", "Stripe", "Groq SDK", "Tailwind CSS"],
    features: [
      "SMS and call integration",
      "Property extraction from conversations",
      "Stripe payments integration",
      "AI-powered extraction with Groq"
    ],
    gradient: "from-violet-500/20 to-purple-500/20",
    borderColor: "border-violet-500/50",
    url: null,
    featured: false
  },
  {
    title: "GHL Dashboard",
    category: "Full Stack Web Application",
    description: "Professional dashboard with GoHighLevel (GHL) API integration. Displays business metrics through interactive charts and analytics with a modern React and Node.js stack.",
    technologies: ["React", "TypeScript", "Vite", "Node.js", "Express", "Tailwind CSS", "Recharts", "Framer Motion"],
    features: [
      "GoHighLevel API integration",
      "Interactive bar, donut, and line charts",
      "Responsive design",
      "Smooth animations and modern UI"
    ],
    gradient: "from-emerald-500/20 to-teal-500/20",
    borderColor: "border-emerald-500/50",
    url: null,
    featured: false
  },
  {
    title: "DSCR Calculator",
    category: "Mobile Application",
    description: "Flutter mobile app for calculating Debt Service Coverage Ratio (DSCR). Helps real estate and lending professionals quickly compute DSCR for loan and investment decisions.",
    technologies: ["Flutter", "Dart", "iOS", "Android"],
    features: [
      "DSCR calculation",
      "Cross-platform iOS and Android",
      "Clean, focused UI",
      "Real estate and lending use cases"
    ],
    gradient: "from-cyan-500/20 to-blue-500/20",
    borderColor: "border-cyan-500/50",
    url: null,
    featured: false
  },
  {
    title: "Skillens (ML Recommendation)",
    category: "AI/ML Research & Application",
    description: "Machine learning project for recommendation and cold-start scenarios. Uses scikit-learn, LightGBM, sentence transformers, and SHAP for model training, evaluation, and explainability.",
    technologies: ["Python", "scikit-learn", "LightGBM", "sentence-transformers", "SHAP", "Streamlit", "Pandas", "Plotly"],
    features: [
      "Recommendation and cold-start modeling",
      "Model evaluation and ablation",
      "Explainability with SHAP",
      "Streamlit-based visualization"
    ],
    gradient: "from-rose-500/20 to-pink-500/20",
    borderColor: "border-rose-500/50",
    url: null,
    featured: false
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const nonFeaturedProjects = projects.filter((p) => !p.featured);
