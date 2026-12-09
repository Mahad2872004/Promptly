/**
 * Verified against the supplied live sites on 30 October 2026. LeadFlow was
 * re-checked against its repository, verification ledger and live workspace on
 * 10 December 2026. Never add invented customers, metrics or prices.
 */
export interface ProductScreen {
  id: string;
  /** Short tab label. */
  label: string;
  title: string;
  text: string;
  src: string;
  /** 640w + full-width WebP. */
  srcSet: string;
  alt: string;
  width: number;
  height: number;
  /** Path shown in the mock address bar. */
  path?: string;
}

/** How we built one of our own products. Facts only, each traceable to the product's repository. */
export interface ProductCaseStudy {
  summary: string;
  facts: { label: string; value: string }[];
  /** Real, countable figures from the repository and its test runs. */
  stats: { value: number; suffix?: string; label: string }[];
  brief: { text: string; goals: string[] };
  principles: { title: string; text: string }[];
  timeline: { dates: string; milestones: string; title: string; text: string }[];
  stack: { group: string; items: string[] }[];
  quality: { text: string; points: string[] };
  outcome: { text: string; points: string[] };
}

export interface ProductDefinition {
  id: string;
  name: string;
  category: string;
  audience: string;
  description: string;
  detail: string;
  problem: string;
  status: string;
  availability: string;
  url: string;
  path: string;
  features: { title: string; text: string }[];
  /** Channels/platforms named in the product's own copy. */
  integrations?: ("whatsapp" | "instagram" | "facebook" | "shopify")[];
  /** The public demo can be embedded in the page (no frame-blocking headers). */
  embeddableDemo?: boolean;
  preview: {
    src: string;
    /** 640w + full-width WebP; pair with a `sizes` that matches the slot. */
    srcSet: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  /** Screen gallery for the product page's preview section. */
  screens?: ProductScreen[];
  caseStudy?: ProductCaseStudy;
}

const shot = (name: string) => ({
  src: `/images/products/${name}.webp`,
  srcSet: `/images/products/${name}-640.webp 640w, /images/products/${name}.webp 1440w`,
  width: 1440,
  height: 900,
});

export const products: ProductDefinition[] = [
  {
    id: "leadflow",
    name: "LeadFlow",
    category: "Lead management",
    audience: "For agencies, consultants, and service businesses",
    description: "Keep every inquiry moving forward.",
    detail:
      "One workspace from the first inquiry to approved work: capture and research leads, run your sales pipeline, onboard clients, deliver projects, and automate the repetitive steps.",
    problem:
      "New inquiries get lost between a website form, an inbox, and a reminder, and won work scatters across onboarding forms, project boards, and email threads. LeadFlow keeps the whole journey, from the first hello to an approved deliverable, in one place.",
    status: "Live workspace",
    availability:
      "Leads, discovery, business reports, the sales pipeline, clients, projects, the client portal, and automations are live. Apollo, website analysis, and AI drafting run on your own API keys. Zapier, Make, and n8n connect through guided HTTP setups rather than native apps.",
    url: "https://leadflowglobal.vercel.app/",
    path: "/products/leadflow",
    features: [
      {
        title: "Capture the first hello",
        text: "Collect inquiries through hosted or embedded forms, or an authenticated inbound API, with service interest and source.",
      },
      {
        title: "See the next step",
        text: "Move leads through New, Contacted, Qualified, Converted, and Lost stages, with search and filters.",
      },
      {
        title: "Build a follow-up routine",
        text: "Schedule tasks, review what is due, mark follow-ups complete, and keep a history of lead activity.",
      },
    ],
    preview: {
      ...shot("leadflow"),
      srcSet: "/images/products/leadflow-640.webp 640w, /images/products/leadflow.webp 1440w",
      alt: "LeadFlow overview with lead counts, a pipeline snapshot, follow-ups due today, and recent leads, using fictional sample data",
      caption: "LeadFlow workspace · Overview with fictional sample data",
    },
    screens: [
      {
        id: "overview",
        label: "Overview",
        title: "Start the day with what needs you.",
        text: "Lead counts, a pipeline snapshot, and the follow-ups due today, with a suggested next step and the latest activity in the workspace.",
        ...shot("leadflow"),
        alt: "LeadFlow overview: five lead counters, a pipeline snapshot by stage, a next best action panel, and a table of recent fictional leads",
        path: "/app",
      },
      {
        id: "leads",
        label: "Leads",
        title: "Every inquiry on one board.",
        text: "Leads from forms, imports, and discovery move through New, Contacted, Qualified, Converted, and Lost, in a table or on a board, with search and filters.",
        ...shot("leadflow-leads"),
        alt: "LeadFlow leads board with fictional leads in New, Contacted, Qualified, Converted, and Lost columns",
        path: "/app",
      },
      {
        id: "discovery",
        label: "Discovery",
        title: "Find businesses worth contacting.",
        text: "Search a business directory by niche and location, import a CSV with duplicate review, or search people and companies with your own Apollo account. Nothing is added until you choose.",
        ...shot("leadflow-discovery"),
        alt: "LeadFlow lead discovery form with business type, locations, and refine options, plus Apollo, CSV import, and search history tabs",
        path: "/app",
      },
      {
        id: "report",
        label: "Business report",
        title: "Know the business before the first call.",
        text: "Analyze a lead's public website: performance, SEO basics, contact options, and technology. Every finding links to its evidence and is matched to the services you offer.",
        ...shot("leadflow-report"),
        alt: "LeadFlow business report for a fictional dental practice, with mobile and desktop performance scores, findings, and top opportunities",
        path: "/app",
      },
      {
        id: "pipeline",
        label: "Sales pipeline",
        title: "Deals, from first contact to won.",
        text: "Drag deals across your own stages with value, probability, and expected close dates. A stage changes only when a person moves it.",
        ...shot("leadflow-pipeline"),
        alt: "LeadFlow sales pipeline board with open deal totals and fictional deals in New prospect, Qualified, and Contacted stages",
        path: "/app",
      },
      {
        id: "deal",
        label: "Deal",
        title: "The whole deal in one place.",
        text: "Value, weighted value, stage history, the business behind it, follow-ups, meetings, and outreach drafts, with explicit won and lost steps.",
        ...shot("leadflow-deal"),
        alt: "LeadFlow deal window for a fictional website redesign, showing value, probability, stage controls, and business details",
        path: "/app",
      },
      {
        id: "analytics",
        label: "Analytics",
        title: "See what is working.",
        text: "Win rate, pipeline value per currency, why deals were lost, and what is closing soon, calculated from your own deals. Currencies are never mixed.",
        ...shot("leadflow-analytics"),
        alt: "LeadFlow sales analytics with open and weighted pipeline, win rate, open deals by stage, and results for the period",
        path: "/app",
      },
      {
        id: "automations",
        label: "Automations",
        title: "Automate the repetitive steps.",
        text: "Build workflows from real events, with branches, delays, versioned publishing, dry runs, and step-level history. Decisions stay with people.",
        ...shot("leadflow-automations"),
        alt: "LeadFlow automation builder with a client feedback trigger, a branch with three paths, task actions, and an owner notification",
        path: "/app",
      },
    ],
    caseStudy: {
      summary:
        "LeadFlow is our own product: a workspace that takes a service business from the first inquiry to delivered, client-approved work. We designed and built it in six weeks and shipped it in verified milestones, growing a simple lead list into a sales pipeline, a client portal, and a workflow engine.",
      facts: [
        { label: "Client", value: "Promptly (our own product)" },
        { label: "Timeline", value: "18 Oct – 28 Nov 2026" },
        { label: "Our role", value: "Product, design, engineering, and testing" },
        { label: "Status", value: "Live since 27 Nov 2026" },
      ],
      stats: [
        { value: 6, label: "weeks from the first commit to the automation engine" },
        { value: 18, label: "server functions for intake, analysis, the portal, and automation" },
        { value: 22, label: "database migrations, from the first lead table to the workflow engine" },
        { value: 64, label: "browser tests passing on the production build" },
      ],
      brief: {
        text: "Agencies and service businesses rarely lose work because of the work itself. They lose it in the gaps: an inquiry left in an inbox, a follow-up nobody scheduled, a won deal whose onboarding lives in someone's email, an approval buried in a chat thread.",
        goals: [
          "Capture inquiries from any website and keep their context.",
          "Help the team find, research, and contact the right businesses.",
          "Carry a won deal into onboarding, delivery, and client approval without re-typing it.",
          "Automate the repetitive steps without handing decisions to software.",
        ],
      },
      principles: [
        {
          title: "Ship in verified milestones",
          text: "Each milestone was built and tested locally, then rolled out to the hosted database, server functions, and frontend. A verification ledger records what passed and what is not done yet.",
        },
        {
          title: "People make the decisions",
          text: "AI and automations draft, suggest, and remind. No workflow sends outreach, marks a deal won or lost, confirms scope, or approves on a client's behalf.",
        },
        {
          title: "Show the evidence",
          text: "Report findings link to the page they came from, discovery results show their source and freshness, and Apollo credits are shown before they are spent.",
        },
        {
          title: "Keep every workspace separate",
          text: "Row-level security in Postgres keeps each workspace's records apart, API keys stay on the server, and clients see only what the agency chooses to share.",
        },
      ],
      timeline: [
        {
          dates: "18–20 Oct",
          milestones: "M1–M4",
          title: "Foundation",
          text: "Leads, follow-ups, and history on Postgres with row-level security; website inquiry forms protected by Turnstile and quotas, with an email outbox; the public marketing site; and shared workspaces.",
        },
        {
          dates: "19–25 Oct",
          milestones: "M5–M6A",
          title: "Research and client onboarding",
          text: "Desk research and a competitive comparison set the direction. Then onboarding for marketing agencies: service templates, per-client checklists, and a private, expiring client link.",
        },
        {
          dates: "31 Oct – 19 Nov",
          milestones: "M6–M8",
          title: "Find and understand leads",
          text: "Discovery from a business directory, CSV, or manual entry; Apollo search with a credit ledger; website business reports with PageSpeed measurements; and contact research with outreach drafts that LeadFlow never sends itself.",
        },
        {
          dates: "23–26 Nov",
          milestones: "M9–M11",
          title: "Sell and deliver",
          text: "A sales pipeline with deal timelines and analytics; won deals converted into clients with onboarding and scope confirmation; and projects with milestones, deliverables, a timeline view, and an optional AI assistant.",
        },
        {
          dates: "27–28 Nov",
          milestones: "M12–M13",
          title: "Collaborate and automate",
          text: "A client portal where clients approve or request changes on each deliverable version, and a server-side workflow engine with triggers, branches, delays, versioned publishing, and step-level history.",
        },
      ],
      stack: [
        { group: "Frontend", items: ["React", "TypeScript", "Vite", "Vercel"] },
        {
          group: "Backend",
          items: ["Supabase Postgres", "Row-level security", "Supabase Auth", "Edge Functions", "Cron worker", "Private storage"],
        },
        {
          group: "Services",
          items: ["Resend", "Cloudflare Turnstile", "Apollo", "PageSpeed Insights", "Apify", "Gemini"],
        },
      ],
      quality: {
        text: "Every milestone ended with the same checks, run against simulated outside services, so nothing was sent, billed, or exposed while testing.",
        points: [
          "64 Playwright browser tests, all passing on the production build.",
          "14 database test suites covering access rules, grants, and migration rollbacks.",
          "Type checks, lint with no warnings, and a server-function check before each release.",
          "The screens on this page come from the same test harness, filled with fictional sample data.",
        ],
      },
      outcome: {
        text: "LeadFlow has been live since 27 November 2026. It shows the standard we build to: a real interface on a persistent database, clear access boundaries, validated input, integrations, and notifications that recover from failure.",
        points: [
          "Leads, discovery, sales, clients, projects, the client portal, and automations are in the live workspace.",
          "Apollo, website analysis, and AI drafting run on your own API keys; without them, LeadFlow says what is not set up.",
          "Zapier, Make, and n8n connect through guided HTTP setups; native CRM sync is planned, not built.",
        ],
      },
    },
  },
];
