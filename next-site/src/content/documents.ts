/**
 * Content used only by the résumé (/resume) and CV (/cv). Experience, case
 * studies and projects come from ./profile.ts so all three stay in step.
 *
 * Sources: Priyadharshini_Arumugam_Resume.pdf and the earlier cv.html, both
 * written by the owner. Wording is tightened; no new facts are added.
 */

export const documentContact = {
  phone: "+91 95971 86254",
  olibr: "https://olibr.com/resume/priyadharshini-arumugam-e201f2",
  headline: "Software Engineer · Backend & Full-Stack · PHP, Laravel, Node.js, MySQL",
  location: "Puducherry, India · open to global remote roles",
};

export const resumeSummary =
  "Backend-focused full-stack engineer with nearly 7 years of production experience: MySQL schema design, Laravel and Node.js REST APIs, and the CI/CD that ships them. Led 3 live framework migrations with zero breaking changes for API consumers, built a shared subscription service that unifies Google Play, App Store and Stripe billing, and currently ships products serving 10,000+ active subscribers. Works remote-first with Australian teams in Agile, pull-request-based workflows, using AI-assisted development and LLM agent patterns daily.";

export const cvSummary =
  "Full-stack software engineer with nearly 7 years taking features from specification to production: schema design, REST APIs and the interfaces on top of them, in PHP (Laravel, CodeIgniter, Symfony), Node.js and MySQL. Led 3 production migrations of live services between frameworks with API contracts preserved. Treats access control as a first-class design constraint for sensitive records: RBAC, consent-gated access, clinical and student data. Current work serves 10,000+ active subscribers; an earlier platform handled 6,000+ student records a year across 13 school branches. Builds with AI-assisted development and LLM agent patterns, holds generated code to the same review bar, and owns the CI/CD release automation that ships it.";

export const keyAchievements = [
  "Unified 3 billing sources (Google Play, App Store, Stripe) behind one entitlement model in a shared subscription service used by 2 products.",
  "Shipped 3 live framework migrations (CodeIgniter to Laravel, Laravel 6 to 8) with zero breaking changes for API consumers.",
  "Drove a ~75% lift in a client's transaction volume by rebuilding a freight tool into a multi-carrier international rate estimator.",
  "Reduced manual release-note writing to zero with an automated, non-blocking changelog pipeline.",
  "Architected 2 platforms from scratch: a dental EMR and a manufacturing ERP.",
];

/** Compact, ATS-friendly skill lines. */
export const skillLines: Array<[string, string]> = [
  ["Languages", "PHP, JavaScript (ES6+), TypeScript, SQL, Python, Dart, HTML5, CSS3"],
  ["Backend", "Laravel, CodeIgniter, Symfony, Node.js, Express.js, Eloquent ORM, MVC, OOP"],
  ["APIs & architecture", "REST API design, API versioning, backward-compatible contracts, internal API services, RBAC, token-based auth, webhooks"],
  ["Data", "MySQL, Redis, schema design, indexing, query optimisation, migrations, caching, queues"],
  ["Payments", "RevenueCat, Stripe, Google Play Billing, App Store in-app purchases, entitlement logic, cross-platform state sync"],
  ["Delivery", "Git, GitHub Actions, CI/CD, Docker, Railway, Cloudflare Workers, Linux, Jira, Confluence, Agile/Scrum"],
  ["Quality", "PHPUnit, unit and integration testing, code review, debugging, production support"],
  ["Frontend & mobile", "React, Next.js, Flutter, responsive UI, Bootstrap, jQuery, Figma to HTML"],
  ["AI engineering", "LLM agent patterns (classification, tool calling, structured output); Claude, GitHub Copilot, OpenAI Codex"],
];

export const certifications: Array<{ title: string; detail: string; href?: string }> = [
  {
    title: "HackerRank Orchestrate, December 2026",
    detail: "Final rank #604 of 4,459 (top 14%); built and deployed an AI agent.",
  },
  { title: "Employee of the Month", detail: "eSales Software Solutions LLP." },
  {
    title: "HackerRank Software Engineer",
    detail: "Role certificate: problem solving, SQL, REST API.",
    href: "https://www.hackerrank.com/certificates/db8485a931e5",
  },
  {
    title: "HackerRank SQL (Intermediate)",
    detail: "Skill certificate.",
    href: "https://www.hackerrank.com/certificates/726606d007d0",
  },
  {
    title: "HackerRank SQL (Basic)",
    detail: "Skill certificate.",
    href: "https://www.hackerrank.com/certificates/8ffbdbacf3cb",
  },
  {
    title: "HackerRank JavaScript (Basic)",
    detail: "Skill certificate.",
    href: "https://www.hackerrank.com/certificates/bf101a3593e7",
  },
  {
    title: "HackerRank Problem Solving (Basic)",
    detail: "Skill certificate.",
    href: "https://www.hackerrank.com/certificates/d471ba444775",
  },
  {
    title: "GeeksforGeeks × OpenAI: Build with Codex",
    detail: "Certificate of completion.",
    href: "https://media.geeksforgeeks.org/auth-certificates/1795977000/4eaa538bbd850835bddebc554d96c25d.png",
  },
];

export const otherProjects = [
  ["TopAlliance", "Location-based tourist event-discovery and booking REST APIs."],
  ["Sri Sathya Sai Balvikas", "Core PHP to WordPress migration of hundreds of pages, plus the e-card feature."],
] as const;

/** Generated by `npm run pdf` from /resume and /cv (see scripts/build-pdf.mjs). */
export const documentFiles = {
  resume: { href: "/Priyadharshini_Arumugam_Resume.pdf", filename: "Priyadharshini_Arumugam_Resume.pdf" },
  cv: { href: "/Priyadharshini_Arumugam_CV.pdf", filename: "Priyadharshini_Arumugam_CV.pdf" },
};
