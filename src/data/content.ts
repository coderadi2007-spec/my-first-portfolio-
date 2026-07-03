export const profile = {
  name: "Aditya Kumar Shakya",
  firstName: "Aditya",
  lastName: "Kumar Shakya",
  role: "Full-Stack Developer",
  location: "India",
  email: "hello@adityashakya.dev",
  phone: "+91 98765 43210",
  availability: "Open to Q3 / Q4 engagements",
  yearsCoding: "5+",
  firstProject: "2020",
  age: "24",
};

export const heroStats = [
  { value: "5.0", label: "Client rating · 20+ reviews" },
  { value: "40+", label: "Products shipped" },
  { value: "100", label: "Avg. Lighthouse score" },
];

export const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "GraphQL",
  "Tailwind CSS",
  "Docker",
  "AWS",
  "Redis",
  "Prisma",
  "tRPC",
  "Kubernetes",
];

export const disciplines = [
  {
    index: "01",
    title: "Frontend Engineering",
    description:
      "Fast, accessible interfaces built with React and Next.js — pixel-accurate, animated and built to scale with the product.",
    tags: ["React & Next.js", "TypeScript", "Design Systems", "Framer Motion"],
  },
  {
    index: "02",
    title: "Backend & APIs",
    description:
      "Reliable services and APIs that hold up under real traffic — REST, GraphQL and event-driven systems designed for clarity.",
    tags: ["Node.js & Express", "REST & GraphQL", "Auth & Security", "Queues & Webhooks"],
  },
  {
    index: "03",
    title: "Databases & Infra",
    description:
      "Schema design, query performance and cloud infrastructure that keeps the product fast as data and users grow.",
    tags: ["PostgreSQL & MongoDB", "Docker & CI/CD", "AWS", "Caching & Redis"],
  },
  {
    index: "04",
    title: "Product Engineering",
    description:
      "From a rough idea to a shipped MVP — technical scoping, architecture decisions and pragmatic trade-offs along the way.",
    tags: ["MVP & Prototyping", "Architecture", "Performance", "Testing & QA"],
  },
];

export const process = [
  {
    index: "01/04",
    title: "Discover",
    description:
      "Understand the problem, the users and the constraints. Requirements, edge cases and success metrics get defined before a line of code is written.",
    tags: ["Requirements", "User Flows", "Tech Scoping", "Timeline"],
  },
  {
    index: "02/04",
    title: "Architect",
    description:
      "Data models, API contracts and system architecture — the decisions that are expensive to change later get made deliberately, early.",
    tags: ["System Design", "Database Schema", "API Contracts", "Tooling"],
  },
  {
    index: "03/04",
    title: "Build",
    description:
      "Iterative development on a modern stack — TypeScript end to end, componentized frontend, tested backend, reviewed in small increments.",
    tags: ["Frontend & Backend", "Testing", "Code Review", "CI/CD"],
  },
  {
    index: "04/04",
    title: "Ship & Support",
    description:
      "Deployment, monitoring and iteration. Bugs get triaged fast and the product keeps improving after launch, not just up to it.",
    tags: ["Deployment", "Monitoring", "Bug Fixes", "Iteration"],
  },
];

export type Project = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "orbitpay",
    index: "01",
    name: "OrbitPay",
    tagline: "Multi-tenant billing platform",
    category: "SaaS · Full-Stack",
    year: "2026",
    description:
      "A subscription billing platform for SaaS companies — usage-based pricing, invoicing, dunning and a merchant dashboard, built to handle multi-tenant workloads at scale.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Redis", "AWS"],
    highlights: [
      "Usage-based billing engine processing 2M+ events/day",
      "Multi-tenant architecture with row-level security",
      "Merchant dashboard with real-time revenue analytics",
    ],
    liveUrl: "#",
    repoUrl: "#",
    gradient: "from-[#7CFFB2] to-[#3AA6FF]",
  },
  {
    slug: "fleetsync",
    index: "02",
    name: "FleetSync",
    tagline: "Real-time logistics dashboard",
    category: "Web App · Full-Stack",
    year: "2025",
    description:
      "A live fleet-tracking dashboard for logistics operators — GPS ingestion, route optimization and alerting, streaming updates to hundreds of concurrent dispatchers.",
    stack: ["React", "Node.js", "MongoDB", "WebSockets", "Docker", "AWS"],
    highlights: [
      "Sub-second GPS updates over WebSockets at 10k concurrent devices",
      "Route optimization saving 18% average fuel cost",
      "Role-based dashboards for dispatchers, drivers and admins",
    ],
    liveUrl: "#",
    repoUrl: "#",
    gradient: "from-[#FFD27C] to-[#FF7C7C]",
  },
  {
    slug: "gradely",
    index: "03",
    name: "Gradely",
    tagline: "Learning management system",
    category: "EdTech · Full-Stack",
    year: "2025",
    description:
      "A learning platform for coding bootcamps — course authoring, auto-graded assignments, an in-browser code runner and cohort analytics for instructors.",
    stack: ["Next.js", "tRPC", "PostgreSQL", "Prisma", "Docker"],
    highlights: [
      "Sandboxed in-browser code execution for 6 languages",
      "Auto-grading pipeline cutting instructor review time by 60%",
      "Cohort analytics dashboard used by 40+ instructors",
    ],
    liveUrl: "#",
    repoUrl: "#",
    gradient: "from-[#B27CFF] to-[#7CD4FF]",
  },
  {
    slug: "marketpulse",
    index: "04",
    name: "MarketPulse",
    tagline: "Inventory & sales intelligence",
    category: "E-Commerce · Full-Stack",
    year: "2024",
    description:
      "An inventory and demand-forecasting tool for multi-channel sellers — syncing stock across marketplaces and predicting reorder points before they run out.",
    stack: ["React", "Express", "MongoDB", "GraphQL", "AWS Lambda"],
    highlights: [
      "Synced inventory across 5 sales channels in near real-time",
      "Demand-forecasting model reducing stockouts by 34%",
      "Serverless ingestion pipeline handling marketplace webhooks",
    ],
    liveUrl: "#",
    repoUrl: "#",
    gradient: "from-[#7CFFEA] to-[#7C9BFF]",
  },
  {
    slug: "loopdesk",
    index: "05",
    name: "LoopDesk",
    tagline: "Customer support helpdesk",
    category: "SaaS · Full-Stack",
    year: "2024",
    description:
      "A lightweight helpdesk for small support teams — shared inbox, canned responses, SLA timers and a satisfaction-rating widget, built as a fast Intercom alternative.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis"],
    highlights: [
      "Shared inbox with real-time collaboration and assignment",
      "SLA timers and escalation rules cut first-response time by 40%",
      "Embeddable widget with under 30kb footprint",
    ],
    liveUrl: "#",
    repoUrl: "#",
    gradient: "from-[#FF9C7C] to-[#FFD27C]",
  },
  {
    slug: "pixelvault",
    index: "06",
    name: "PixelVault",
    tagline: "Digital asset management",
    category: "Web App · Full-Stack",
    year: "2024",
    description:
      "A digital asset manager for design teams — versioned uploads, smart tagging, shareable galleries and fine-grained access control on top of S3.",
    stack: ["React", "Node.js", "PostgreSQL", "AWS S3", "Docker"],
    highlights: [
      "Versioned asset storage with automatic image optimization",
      "Smart tagging pipeline using metadata extraction",
      "Granular sharing permissions down to individual folders",
    ],
    liveUrl: "#",
    repoUrl: "#",
    gradient: "from-[#7CA0FF] to-[#B67CFF]",
  },
];

export const experience = [
  {
    period: "2024 — Present",
    role: "Freelance Full-Stack Developer",
    org: "Self-employed",
    description:
      "Designing and building full-stack products for startups and small teams — from technical scoping through deployment and post-launch support.",
  },
  {
    period: "2022 — 2024",
    role: "Full-Stack Developer",
    org: "Product Engineering Team",
    description:
      "Owned features end to end across a Next.js frontend and a Node.js/PostgreSQL backend, working directly with design and product on a B2B SaaS platform.",
  },
  {
    period: "2020 — 2022",
    role: "Frontend Developer",
    org: "Early-stage startup",
    description:
      "Built and maintained the customer-facing web app in React, working closely with a two-person team to ship weekly.",
  },
];

export const results = [
  { value: "40+", label: "Products shipped" },
  { value: "99.9%", label: "Avg. uptime maintained" },
  { value: "2.1M+", label: "API requests handled/mo" },
  { value: "+38%", label: "Avg. performance gain" },
];

export const faqs = [
  {
    question: "What does a project with you typically cost?",
    answer:
      "It depends on scope. A focused web app or MVP is usually quoted as a fixed price after a short discovery call. Ongoing feature work is billed at a day rate. Either way, you know the number before work starts.",
  },
  {
    question: "How long does a typical build take?",
    answer:
      "A landing page or marketing site: 1–2 weeks. A full-stack MVP: 4–8 weeks depending on scope. Ongoing product work runs in weekly sprints with visible progress throughout.",
  },
  {
    question: "What does your default stack look like?",
    answer:
      "TypeScript across the board. Next.js and React on the frontend, Node.js/Express on the backend, PostgreSQL or MongoDB for data, Tailwind CSS for styling, and AWS or Vercel for hosting — adjusted to fit the project.",
  },
  {
    question: "Do you work solo or with a team?",
    answer:
      "I work solo on most engagements and plug directly into your existing team when needed — no account manager, no hand-offs. You talk to the person actually writing the code.",
  },
  {
    question: "Do I get the source code and full ownership?",
    answer:
      "Yes. Once a project is complete, full source code, documentation and repository access are handed over. No lock-in.",
  },
  {
    question: "Are you available for long-term or contract roles?",
    answer:
      "Yes — I take on both project-based freelance work and longer contract engagements. Get in touch with your timeline and I'll let you know current availability.",
  },
];
