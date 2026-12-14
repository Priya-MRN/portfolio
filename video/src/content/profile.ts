// All on-screen text lives here. Every fact is taken from the portfolio
// (index.html, cv.html, resume.html, README.md) — edit here, not in the scenes.

export const profile = {
  name: "Priyadharshini Arumugam",
  title: "Full-Stack Software Engineer",
  stack: ["PHP", "Laravel", "JavaScript", "MySQL"],
  statement: "I build backends that don't keep you up at night.",
  prompt: "~/portfolio $ whoami",
};

export const journey = {
  eyebrow: "// journey",
  heading: "6+ years of production ownership",
  steps: [
    { when: "2014 — 2018", role: "B.Tech, Biomedical Engineering", where: "Rajiv Gandhi College of Engineering & Technology" },
    { when: "2018", role: "Software Engineer", where: "eSales Software Solutions" },
    { when: "2022", role: "Web Developer", where: "MRN Technologies" },
    { when: "2024", role: "PHP Developer", where: "Crontus Pty Ltd" },
    { when: "2025", role: "PHP / Full Stack Developer", where: "Interconnected Pty Ltd" },
  ],
  quote:
    "Formally trained in biomedical engineering, which mostly taught me to be suspicious of systems that look like they're working.",
};

export const tech = {
  eyebrow: "// my technical world",
  heading: "Tools I reach for",
  groups: [
    { label: "backend", accent: "violet", items: ["PHP", "Laravel", "Node.js", "REST APIs"] },
    { label: "data", accent: "green", items: ["MySQL", "Redis", "Eloquent ORM", "Schema design"] },
    { label: "payments", accent: "orange", items: ["Stripe", "RevenueCat", "In-app purchases", "Webhooks"] },
    { label: "delivery", accent: "violet", items: ["Docker", "GitHub Actions", "Railway", "PHPUnit"] },
  ],
} as const;

export const build = {
  eyebrow: "// what I build",
  heading: "From schema to shipped UI",
  items: [
    { kind: "SaaS platforms", example: "JKZ Teams portal — B2B subscriptions, 10,000+ active subscribers" },
    { kind: "API services & integrations", example: "USPP — one shared service, called over HTTP by two products" },
    { kind: "Subscription & payment systems", example: "RevenueCat across Google Play, the App Store and Stripe" },
    { kind: "Dynamic web applications", example: "A dental EMR, a manufacturing ERP, a school ERP" },
    { kind: "Learning & course platforms", example: "Practice Self-Compassion — course creation and course study" },
  ],
};

export type Project = {
  name: string;
  tagline: string;
  status: string;
  problem: string;
  contribution: string;
  stack: string[];
  /** Shown as an animated flow when no screenshot is set. */
  flow: string[];
  /** Optional: a file in public/screenshots/, e.g. "psc.png". */
  screenshot?: string;
};

export const projects: Project[] = [
  {
    name: "Practice Self-Compassion",
    tagline: "Meditation & course platform",
    status: "in active development",
    problem: "A meditation platform on a legacy CodeIgniter backend, with only a minimal frontend shell.",
    contribution:
      "Rebuilt the backend in Laravel end to end — full API and schema migration — then grew the frontend into a complete course-creation and course-study platform.",
    stack: ["Laravel", "MySQL", "REST API", "Railway"],
    flow: ["CodeIgniter API", "Laravel API + schema", "Courses · Blogs · Audio practices"],
  },
  {
    name: "USPP",
    tagline: "Shared subscription & access service",
    status: "internal service",
    problem: "Two products and their mobile apps needed subscriptions, access and user state to stay consistent — not duplicated per project.",
    contribution:
      "Built an independently deployed API service, called over HTTP, with RevenueCat reconciling three billing sources behind a single entitlement model.",
    stack: ["RevenueCat", "Stripe", "REST API", "Webhooks"],
    flow: ["Google Play · App Store · Stripe", "RevenueCat", "USPP", "Practice Self-Compassion · JKZ"],
  },
  {
    name: "Automated Changelog Pipeline",
    tagline: "Release notes on every deploy",
    status: "in production",
    problem: "Release notes were written by hand, or skipped — leaving no reliable record of what shipped.",
    contribution:
      "A GitHub Action builds a grouped changelog from commits, writes it to Confluence, notifies the team via a Cloudflare Worker — then the Railway deploy runs. Non-blocking by design.",
    stack: ["GitHub Actions", "Confluence API", "Cloudflare Workers", "Railway"],
    flow: ["merge to main", "GitHub Action", "Confluence page", "Cloudflare Worker", "Railway deploy"],
  },
  {
    name: "Clinoa",
    tagline: "Dental EMR & scheduling",
    status: "live",
    problem: "A dental practice needed one system where doctors, patients and admins each see only their own surface of the data.",
    contribution:
      "Owned the architecture and UI/UX: admin site, marketing site, and the REST APIs behind patient and doctor Flutter apps — one role-based permission model across all three.",
    stack: ["Laravel", "MySQL", "RBAC", "Flutter"],
    flow: ["Clinical data model", "RBAC + REST API", "Admin · Patient app · Doctor app"],
  },
  {
    name: "MyOffice",
    tagline: "Legacy platform migration",
    status: "shipped",
    problem: "A nested, multi-package CodeIgniter codebase with logic shared across several internal projects.",
    contribution:
      "Mapped package boundaries, re-implemented the shared logic in Laravel preserving behaviour, and held the API contract so the Flutter client needed no release.",
    stack: ["Laravel", "CodeIgniter → Laravel", "Eloquent"],
    flow: ["Nested CodeIgniter packages", "Mapped shared logic", "Laravel — same API contract"],
  },
];

export const closing = {
  line: "Let's build something.",
  sub: "Always happy to talk backend architecture, API design, or a legacy codebase that needs a careful rebuild.",
  links: [
    { label: "portfolio", value: "priya-mrn.github.io/portfolio" },
    { label: "github", value: "github.com/Priya-MRN" },
    { label: "linkedin", value: "linkedin.com/in/priyadharshini-arumugam-a43973229" },
    { label: "email", value: "priyadharshiniarumugam52@gmail.com" },
  ],
};
