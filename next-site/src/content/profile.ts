/**
 * Single source of portfolio content.
 *
 * Source of truth: Priyadharshini_Arumugam_Resume.pdf, with supporting detail
 * from the earlier portfolio (index.html / README.md) written by the owner.
 * Nothing here should be added without a source. Unconfirmed facts use
 * "[EDIT: ...]" placeholders, which only render in development.
 */
import type {
  CaseStudy,
  Highlight,
  Link,
  MoreWorkItem,
  Principle,
  Recognition,
  Repo,
  Role,
  SkillGroup,
} from "./types";

export const person = {
  name: "Priyadharshini Arumugam",
  shortName: "Priya",
  initials: "PA",
  designation: "Software Engineer · Backend & Full-Stack",
  headline: "I build backends that hold up in production, and migrate them without breaking anyone.",
  summary:
    "Full-stack engineer with nearly 7 years of production experience, strongest on the backend: MySQL schema design, Laravel and Node.js REST APIs, and the CI/CD that ships them. I work remotely with Australian teams in Agile, pull-request-based workflows, and own products end to end, from the schema to production support.",
  location: "Puducherry, India",
  timezone: "IST · UTC+05:30",
  availability: "Open to global opportunities",
  email: "priyadharshiniarumugam52@gmail.com",
  resume: {
    href: "/Priyadharshini_Arumugam_Resume.pdf",
    filename: "Priyadharshini_Arumugam_Resume.pdf",
  },
  photo: { src: "/profile.webp", width: 640, height: 800 },
  domains: ["wellness", "healthcare", "education", "manufacturing", "logistics"],
};

export const social = {
  github: { label: "GitHub", handle: "Priya-MRN", href: "https://github.com/Priya-MRN" },
  linkedin: {
    label: "LinkedIn",
    handle: "priyadharshini-arumugam",
    href: "https://www.linkedin.com/in/priyadharshini-arumugam-a43973229",
  },
  hackerrank: {
    label: "HackerRank",
    handle: "priyadharshin782",
    href: "https://www.hackerrank.com/profile/priyadharshin782",
  },
} as const;

export const nav: Link[] = [
  { label: "Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Approach", href: "#approach" },
  { label: "Open source", href: "#open-source" },
  { label: "Contact", href: "#contact" },
];

export const highlights: Highlight[] = [
  {
    value: "3",
    label: "live framework migrations shipped with API contracts intact",
    source: "CodeIgniter → Laravel · Laravel 6 → 8",
  },
  {
    value: "3 → 1",
    label: "billing sources reconciled into one entitlement model",
    source: "Google Play · App Store · Stripe",
  },
  {
    value: "10,000+",
    label: "active subscribers on the B2B Teams portal I ship and maintain",
    source: "JKZ · Interconnected",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "uspp",
    title: "USPP: one subscription service for two products",
    kicker: "Platform service · Payments",
    org: "Interconnected Pty Ltd",
    period: "2025 – present",
    status: "In production",
    summary:
      "An independently deployed internal API service that owns subscriptions, user access and web/mobile state sync for Practice Self-Compassion and JKZ.",
    metric: { value: "3 → 1", label: "billing sources behind one entitlement model" },
    problem:
      "Two products each needed subscriptions, user access and state that stay consistent between web and mobile. Building that inside each product would duplicate the logic, and the two copies would drift apart.",
    constraints: [
      "Three billing sources, each with its own purchase model: Google Play, the Apple App Store and Stripe.",
      "Web and mobile clients of both products must read the same access state.",
      "[EDIT: Any migration constraint, e.g. existing subscribers that had to move across without losing access?]",
    ],
    decisions: [
      {
        decision: "Run it as its own service, released independently of both products and called over HTTP.",
        why: "Entitlements and user state live in exactly one place instead of being copied per project.",
        tradeoff: "One more deployable to run and version, accepted in exchange for a single source of truth.",
      },
      {
        decision: "Reconcile the three stores through RevenueCat, then map them onto one entitlement model.",
        why: "Products ask one question, \"does this user have access?\", regardless of where the purchase happened.",
      },
    ],
    role: [
      "Built the service: subscriptions, user access and web/mobile state sync.",
      "Integrated RevenueCat to reconcile Google Play, App Store and Stripe.",
    ],
    outcomes: [
      "A purchase on any platform unlocks access on all of them.",
      "Both products read the same entitlement truth instead of maintaining their own.",
      "[EDIT: Any measurable result, e.g. support tickets about access, subscribers served, or time to add a product?]",
    ],
    stack: ["Laravel", "REST API", "RevenueCat", "Stripe", "Google Play Billing", "App Store IAP"],
    diagram: {
      kind: "layers",
      caption: "Three stores in, one source of truth out",
      layers: [
        {
          label: "Billing sources",
          nodes: [{ title: "Google Play" }, { title: "App Store" }, { title: "Stripe" }],
        },
        {
          label: "Reconciliation",
          nodes: [{ title: "RevenueCat", detail: "one view of every subscription" }],
        },
        {
          label: "Service I built",
          nodes: [
            {
              title: "USPP",
              detail: "entitlements · user access · web/mobile state sync",
              tone: "core",
            },
          ],
        },
        {
          label: "Products",
          nodes: [{ title: "Practice Self-Compassion" }, { title: "JKZ Meditations" }],
        },
      ],
    },
  },
  {
    slug: "release-automation",
    title: "Release notes that write themselves on every deploy",
    kicker: "CI/CD · Developer experience",
    org: "Interconnected Pty Ltd",
    period: "2025 – present",
    status: "In production",
    summary:
      "A GitHub Actions pipeline that turns every production deploy into a changelog on Confluence and a team notification, without ever sitting on the deploy's critical path.",
    metric: { value: "0", label: "changelogs written by hand since launch" },
    problem:
      "Release notes were written by hand or skipped, so support and non-technical stakeholders had no reliable record of what had shipped.",
    constraints: [
      "The deploy is the critical path: documentation must never block or delay a release.",
      "It should run only for production releases, not for every environment.",
      "External calls (Confluence, notifications) can fail and must not fail silently.",
    ],
    decisions: [
      {
        decision: "Treat the changelog as a non-blocking side effect of the deploy.",
        why: "A Confluence outage should never stop code from shipping.",
        tradeoff:
          "A release can go out before its notes do. Retries and alerting make that visible instead of trying to prevent it.",
      },
      {
        decision: "Build the changelog from commits since the last successful production release tag.",
        why: "The tag marks what users actually have, so the notes describe exactly what changed for them.",
      },
      {
        decision: "Publish to a living Confluence \"Releases\" page through its REST API.",
        why: "The team gets a searchable release history in the tool stakeholders already read.",
      },
    ],
    role: [
      "Built the pipeline end to end: GitHub Action, Confluence integration and Cloudflare Worker notification.",
      "Made it environment-aware, with retries and alerting.",
    ],
    outcomes: [
      "Manual changelog writing went to zero.",
      "A searchable release history in Confluence.",
      "Stakeholders can see what went live without asking engineering.",
    ],
    stack: ["GitHub Actions", "Confluence REST API", "Cloudflare Workers", "Railway"],
    diagram: {
      kind: "pipeline",
      caption: "The deploy never waits on the documentation",
      trigger: [
        { title: "Merge to main" },
        { title: "GitHub Action", detail: "production only" },
      ],
      criticalPath: {
        label: "Critical path",
        nodes: [{ title: "Railway deploy", detail: "never blocked", tone: "core" }],
      },
      sideEffect: {
        label: "Side effect · best effort",
        nodes: [
          { title: "Collect commits", detail: "since last release tag" },
          { title: "Format changelog", detail: "grouped by type" },
          { title: "Confluence", detail: "\"Releases\" page via REST" },
          { title: "Cloudflare Worker", detail: "notify the team" },
        ],
        note: "retries · alerts on failure",
      },
    },
  },
  {
    slug: "myoffice-migration",
    title: "MyOffice: rebuilt underneath, unchanged on top",
    kicker: "Legacy modernisation",
    org: "Crontus Pty Ltd",
    period: "2024 – 2025",
    status: "Shipped",
    summary:
      "Led the migration of a nested, multi-package CodeIgniter codebase to Laravel, re-implementing business logic that several internal projects depended on.",
    metric: { value: "0", label: "breaking changes for dependent projects" },
    problem:
      "Business logic was shared across several internal projects through nested packages. A straight port would have quietly broken the projects that depended on it.",
    constraints: [
      "Several internal projects depended on the shared logic and had to keep working.",
      "The Flutter mobile app had to keep working with no new mobile release.",
      "Feature work and production support continued in Agile sprints during the migration.",
    ],
    decisions: [
      {
        decision: "Map package boundaries before moving any code.",
        why: "Separating genuinely shared logic from copied code decided what had to be re-implemented once, carefully.",
      },
      {
        decision: "Hold the REST API contract fixed and treat it as the migration boundary.",
        why: "Consumers, including the mobile app, never see the change, so no mobile release was needed.",
        tradeoff: "Existing response shapes are carried forward as-is; reshaping them is a separate, later decision.",
      },
      {
        decision: "Re-implement the shared logic in Laravel, keeping behaviour identical for every dependant.",
        why: "Dependants keep working while structure, query performance and testing readiness improve.",
      },
    ],
    role: [
      "Led the migration and re-implemented the shared business logic in Laravel.",
      "Balanced the migration with feature work and production support.",
    ],
    outcomes: [
      "Shipped to production with zero breaking changes for dependent projects.",
      "No mobile release required.",
      "Better structure, query performance and testing readiness.",
    ],
    stack: ["Laravel", "CodeIgniter", "Eloquent ORM", "MySQL", "REST API"],
    note: "I used the same contract-first approach to move the Practice Self-Compassion backend from CodeIgniter to Laravel at Interconnected, with data and API contracts preserved.",
    diagram: {
      kind: "layers",
      caption: "The contract stays put while the implementation moves",
      layers: [
        {
          label: "Consumers",
          nodes: [{ title: "Flutter app", detail: "no release needed" }, { title: "Dependent internal projects" }],
        },
        {
          label: "Boundary",
          nodes: [{ title: "REST API contract", detail: "held unchanged", tone: "locked" }],
        },
        {
          label: "Implementation",
          transition: true,
          nodes: [
            { title: "CodeIgniter", detail: "nested packages", tone: "muted" },
            { title: "Laravel", detail: "same behaviour, cleaner structure", tone: "core" },
          ],
        },
      ],
    },
  },
  {
    slug: "clinoa",
    title: "Clinoa: a dental EMR with one access model across three clients",
    kicker: "Architecture from scratch · Healthcare",
    org: "MRN Technologies",
    period: "2022 – 2024",
    status: "Live",
    summary:
      "Architected a dental EMR from scratch: the MySQL schema, Laravel admin and marketing sites, and the REST APIs behind separate patient and doctor Flutter apps.",
    metric: { value: "3", label: "clients sharing one RBAC model" },
    problem:
      "A dental practice needed one system serving administrators, patients and doctors. All three read the same clinical data, and each must see only its own part of it.",
    constraints: [
      "Three clients with different users: an admin panel, a patient app and a doctor app.",
      "Clinical data (patients, appointments, treatment records) related over time.",
      "[EDIT: Any compliance or privacy requirement the system had to meet?]",
    ],
    decisions: [
      {
        decision: "One role-based permission model, enforced identically across all three clients.",
        why: "A single definition of who sees what avoids three slightly different answers to the same question.",
      },
      {
        decision: "Design the APIs alongside the Flutter work, not hand them over afterwards.",
        why: "The endpoints fit how the apps actually use the data.",
      },
    ],
    role: [
      "Owned the architecture: MySQL schema and the clinical data model.",
      "Built the Laravel admin and marketing sites, and the REST APIs for the Flutter apps.",
    ],
    outcomes: [
      "A live EMR running the practice's daily scheduling and records.",
      "One access model across three clients.",
      "[EDIT: Scale, e.g. number of clinics, patients or appointments handled?]",
    ],
    stack: ["Laravel", "MySQL", "REST API", "RBAC", "Flutter"],
    diagram: {
      kind: "layers",
      caption: "Three clients, one permission model",
      layers: [
        {
          label: "Clients",
          nodes: [{ title: "Admin panel" }, { title: "Patient app" }, { title: "Doctor app" }],
        },
        {
          label: "Access",
          nodes: [{ title: "RBAC", detail: "one model, enforced the same everywhere", tone: "locked" }],
        },
        {
          label: "Backend I architected",
          nodes: [{ title: "Laravel REST API", detail: "admin & marketing sites", tone: "core" }],
        },
        {
          label: "Data",
          nodes: [{ title: "MySQL", detail: "patients · appointments · treatment records" }],
        },
      ],
    },
  },
];

export const moreWork: MoreWorkItem[] = [
  {
    title: "Practice Self-Compassion platform",
    org: "Interconnected",
    years: "2025 –",
    description:
      "Migrated the backend from CodeIgniter to Laravel with data and API contracts preserved, then grew the frontend into a full course-creation and course-study platform.",
    stack: ["Laravel", "MySQL", "REST API"],
  },
  {
    title: "Feature systems, proof of concept to production",
    org: "Interconnected",
    years: "2025 –",
    description: "Delivered courseware, meetings, articles and practices, from proof of concept to production release.",
    metric: "4 systems",
    stack: ["Laravel", "MySQL"],
  },
  {
    title: "Fishball ERP",
    org: "MRN Technologies",
    years: "2022 – 24",
    description:
      "Architected a manufacturing ERP across five supply-chain stages (raw materials, storage, production, packaging, delivery), with B2B and B2C apps and driver tracking.",
    metric: "5 stages",
    stack: ["Laravel", "MySQL"],
  },
  {
    title: "GroceryMart & Service get4Fix",
    org: "MRN Technologies",
    years: "2022 – 24",
    description:
      "Upgraded two platforms from Laravel 6 to Laravel 8, adding a consent-gated privacy model between customers and service agents.",
    stack: ["Laravel"],
  },
  {
    title: "SchoolSoftERP marks module",
    org: "eSales",
    years: "2018 – 20",
    description:
      "Owned exams, question papers, marks and pivot reports for two years. Redesigned the schema and foreign keys on a live platform; role-based access for 4 user types.",
    metric: "13 branches · 6,000+ records/yr",
    stack: ["PHP", "MySQL", "REST API", "Firebase"],
  },
  {
    title: "Rate Shopper",
    org: "eSales",
    years: "2018 – 20",
    description:
      "Rebuilt into a multi-carrier international shipping-rate estimator, integrating 4 carrier APIs (FedEx, DHL, USPS and others) and normalising their responses.",
    metric: "~75% transaction lift",
    stack: ["PHP", "Carrier APIs"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & frameworks",
    evidence: "Laravel since 2022; PHP since 2018.",
    items: ["PHP", "JavaScript (ES6+)", "TypeScript", "SQL", "Python", "Dart", "Laravel", "CodeIgniter", "Symfony", "Node.js", "Express.js"],
  },
  {
    title: "Backend & API engineering",
    evidence: "REST APIs behind web, Flutter and internal consumers; contracts held through migrations.",
    items: ["REST API design", "API versioning", "RBAC", "Token-based auth", "Webhooks", "Eloquent ORM", "MVC", "OOP"],
  },
  {
    title: "Databases & system design",
    evidence: "Schema design for an EMR, an ERP and a live school platform.",
    items: ["MySQL", "Redis", "Schema design", "Indexing", "Query optimisation", "Migrations", "Caching", "Queues"],
  },
  {
    title: "Payments & integrations",
    evidence: "USPP reconciles three billing sources through RevenueCat.",
    items: ["RevenueCat", "Stripe", "Google Play Billing", "App Store IAP", "Firebase", "Carrier APIs"],
  },
  {
    title: "Cloud, CI/CD & DevOps",
    evidence: "Release automation across GitHub Actions, Confluence and Cloudflare Workers.",
    items: ["GitHub Actions", "CI/CD", "Docker", "Railway", "Cloudflare Workers", "Linux", "Git"],
  },
  {
    title: "Frontend & mobile",
    evidence: "Admin panels, marketing sites and a Flutter app upgrade across major versions.",
    items: ["React", "Next.js", "Flutter", "Responsive UI", "Bootstrap", "jQuery", "Figma to HTML"],
  },
  {
    title: "Testing & quality",
    evidence: "Production support alongside feature work in Agile sprints.",
    items: ["PHPUnit", "Unit testing", "Integration testing", "Code review", "Debugging", "Production support"],
  },
  {
    title: "AI engineering",
    evidence: "Built and deployed an AI agent in HackerRank Orchestrate (Dec 2026).",
    items: ["LLM agent patterns", "Classification", "Tool calling", "Structured output", "Claude", "GitHub Copilot", "OpenAI Codex"],
  },
];

export const roles: Role[] = [
  {
    title: "PHP / Full Stack Developer",
    company: "Interconnected Pty Ltd",
    location: "Remote · Australia",
    period: "May 2025 – Present",
    scope:
      "Own 3 production products end to end for a meditation and mindfulness company: MySQL schema, Laravel REST APIs, UI, deployment and production support.",
    points: [
      "Built USPP, an independently deployed API service that owns subscriptions, user access and web/mobile state sync for 2 products. Reconciled 3 billing sources (Google Play, App Store, Stripe) through RevenueCat into one entitlement model, so a purchase on any platform unlocks access everywhere.",
      "Migrated the Practice Self-Compassion backend from CodeIgniter to Laravel with data and API contracts preserved, then grew the frontend from a minimal shell into a full course-creation and course-study platform.",
      "Eliminated manual changelog writing by automating release notes on every production deploy (GitHub Actions, Confluence REST API, Cloudflare Workers); non-blocking by design, with retries and alerting.",
      "Ship and maintain the JKZ B2B Teams subscription portal and marketing site, serving 10,000+ active subscribers.",
      "Took 4 feature systems (courseware, meetings, articles and practices) from proof of concept to production release.",
      "Upgraded the Hjärnfokus Flutter app across major version boundaries, replacing deprecated packages.",
    ],
    detail: [
      "Moved Practice Self-Compassion onto 2 shared services (authentication and subscription sync), putting identity and entitlements on a common service layer.",
      "The release pipeline collects commits since the last production release tag, groups them by type, publishes them to a living Confluence \"Releases\" page and notifies the team, without ever blocking the Railway deploy.",
      "Work remote-first with Australian stakeholders in a Git pull-request workflow, using Agile and AI-assisted development daily.",
    ],
    stack: ["Laravel", "MySQL", "RevenueCat", "GitHub Actions", "Cloudflare Workers", "Railway", "Flutter"],
  },
  {
    title: "PHP Developer",
    company: "Crontus Pty Ltd",
    location: "Remote · Australia",
    period: "Apr 2024 – Apr 2025",
    scope: "Led the migration of MyOffice, a nested multi-package CodeIgniter codebase, to Laravel.",
    points: [
      "Re-implemented business logic shared across several internal projects, after mapping package boundaries to separate shared code from copied code.",
      "Shipped to production with zero breaking changes for dependent projects and no mobile release, by holding the REST API contract fixed as the migration boundary.",
      "Improved structure, query performance and testing readiness as part of the migration, not as a follow-up, while balancing feature work and production support in Agile sprints.",
    ],
    stack: ["Laravel", "CodeIgniter", "Eloquent", "MySQL"],
  },
  {
    title: "Web Developer",
    company: "MRN Technologies Pvt. Ltd.",
    location: "India",
    period: "Jun 2022 – Apr 2024",
    scope: "Architected two platforms from scratch and owned both through production support; modernised two more.",
    points: [
      "Architected Clinoa, a dental EMR: MySQL clinical schema, one RBAC model enforced identically across 3 clients (admin panel, patient app, doctor app), Laravel admin and marketing sites, and REST APIs for the Flutter apps.",
      "Architected Fishball ERP across 5 supply-chain stages (raw materials, storage, production, packaging, delivery), with separate B2B and B2C apps and driver tracking.",
      "Upgraded GroceryMart and Service get4Fix from Laravel 6 to 8, adding a consent-gated privacy model between customers and service agents.",
      "Built location-based event-discovery and booking REST APIs for TopAlliance.",
    ],
    detail: [
      "Designed Clinoa's APIs alongside the Flutter work rather than handing them over afterwards; the EMR runs the practice's daily scheduling and records.",
    ],
    stack: ["Laravel", "MySQL", "REST API", "Flutter"],
  },
  {
    title: "Career break",
    company: "Maternity leave & other work",
    location: "India",
    period: "Oct 2020 – Jun 2022",
    scope:
      "Maternity leave, freelance tutoring through Airmath (AIRM), and a Process Executive role at Arxt Labs Pvt. Ltd., Bangalore.",
    points: [],
    stack: [],
  },
  {
    title: "Software Engineer",
    company: "eSales Software Solutions LLP",
    location: "India",
    period: "Jun 2018 – Oct 2020",
    scope: "Owned SchoolSoftERP's flagship marks module for two years, plus client rebuilds.",
    points: [
      "Owned the marks module (exams, question papers, marks and pivot reports) used by teachers across 13 school branches, handling 6,000+ student records a year.",
      "Redesigned the schema and foreign keys under a live platform, then built the REST APIs, mobile backend and full admin frontend on it, with role-based access for 4 user types.",
      "Drove a ~75% lift in client transaction volume by rebuilding Rate Shopper into a multi-carrier international shipping-rate estimator that integrates and normalises 4 carrier APIs (FedEx, DHL, USPS and others).",
      "Launched the platform's first Firebase push notifications; named Employee of the Month.",
      "Migrated hundreds of pages from Core PHP to WordPress with custom templates for Sri Sathya Sai Balvikas.",
    ],
    detail: [
      "The 4 user types were teachers, management, admin and superadmin, with parents reading results through the mobile app.",
      "For Sri Sathya Sai Balvikas, also shipped the e-card feature and ran the live launch.",
    ],
    stack: ["PHP", "MySQL", "REST API", "Firebase", "WordPress"],
  },
];

export const principles: Principle[] = [
  {
    title: "Architecture ownership",
    body: "I design systems from the schema up and own them after launch, including the parts nobody assigned.",
    evidence: "Architected Clinoa and Fishball ERP from scratch; built USPP as an independent service.",
  },
  {
    title: "Migrations that break nobody",
    body: "I treat the API contract as the boundary. Consumers shouldn't be able to tell the implementation moved.",
    evidence: "3 live framework migrations; MyOffice shipped with zero breaking changes and no mobile release.",
  },
  {
    title: "Reliability on the critical path",
    body: "Side effects stay off the critical path: non-blocking, retried and alerted, so an integration failure never stops a deploy.",
    evidence: "Release automation runs on every production deploy without ever blocking it.",
  },
  {
    title: "End-to-end product delivery",
    body: "I take features from a proof of concept through design, build, release and production support.",
    evidence: "3 production products owned end to end; 4 feature systems taken from PoC to production.",
  },
  {
    title: "Distributed, review-driven teamwork",
    body: "I work asynchronously across time zones in pull-request-based workflows, with Jira and Confluence as the shared record.",
    evidence: "Remote with Australian teams since 2024, in Agile sprints.",
  },
  {
    title: "Mentoring & technical leadership",
    body: "[EDIT: Have you mentored, onboarded or reviewed work for other engineers? Add a sentence here, or remove this card.]",
    evidence: "[EDIT: Supporting example]",
  },
];

export const repos: Repo[] = [
  {
    name: "jira-autopilot",
    description: "Watches AI coding sessions and auto-creates Jira tasks and worklogs, with a responsive today/this-week dashboard.",
    language: "Python",
    href: "https://github.com/Priya-MRN/jira-autopilot",
  },
  {
    name: "support-navigator",
    description: "A guided customer-support chatbot: pick a topic, get step-by-step help, and escalate to a human when needed.",
    language: "Python",
    href: "https://github.com/Priya-MRN/support-navigator",
  },
  {
    name: "word-rocket",
    description: "A multilingual (English and Tamil) word game with a CLI and a responsive Flask web UI.",
    language: "Python",
    href: "https://github.com/Priya-MRN/word-rocket",
  },
];

export const recognition: Recognition[] = [
  {
    kind: "Competition · Dec 2026",
    title: "HackerRank Orchestrate: #604 of 4,459",
    detail: "Top 14%. Built and deployed an AI agent.",
  },
  {
    kind: "Award",
    title: "Employee of the Month",
    detail: "eSales Software Solutions, for the marks module and the platform's first push notifications.",
  },
  {
    kind: "Role certificate",
    title: "HackerRank Software Engineer",
    detail: "Problem solving, SQL and REST API.",
    href: "https://www.hackerrank.com/certificates/db8485a931e5",
  },
  {
    kind: "Skill certificate",
    title: "HackerRank SQL (Intermediate)",
    detail: "Also SQL (Basic).",
    href: "https://www.hackerrank.com/certificates/726606d007d0",
  },
  {
    kind: "Skill certificate",
    title: "HackerRank JavaScript (Basic)",
    detail: "Core JavaScript language skills.",
    href: "https://www.hackerrank.com/certificates/bf101a3593e7",
  },
  {
    kind: "Skill certificate",
    title: "HackerRank Problem Solving (Basic)",
    detail: "Data structures and algorithms fundamentals.",
    href: "https://www.hackerrank.com/certificates/d471ba444775",
  },
  {
    kind: "Completion",
    title: "GeeksforGeeks × OpenAI: Build with Codex",
    detail: "Certificate of completion.",
    href: "https://media.geeksforgeeks.org/auth-certificates/1795977000/4eaa538bbd850835bddebc554d96c25d.png",
  },
];

export const education = {
  degree: "B.Tech, Biomedical Engineering",
  school: "Rajiv Gandhi College of Engineering & Technology, Puducherry",
  years: "2014 – 2018",
  languages: "English (professional) · Tamil (native)",
};
