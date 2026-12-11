export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    description: string;
  }[];
}

export const SITE_INFO = {
  name: "Lasya AI Tech",
  tagline: "AI Agents, Mobile Apps & Web Apps We Deliver",
  location: "HITEC City, Hyderabad, India",
  email: "hello@lasyaaitech.com",
  replySla: "Under 1 business day",
  copyright: "Copyright © 2026 Lasya AI Tech",
  socials: {
    linkedin: "https://www.linkedin.com/company/lasya-aitech/",
    instagram: "https://www.instagram.com/lasya_aitech/",
    facebook: "https://www.facebook.com/p/Lasya-Ai-Tech-61588287567320/",
    email: "mailto:hello@lasyaaitech.com",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "AI Agent Development",
        href: "/services#ai-agent-development",
        description: "Autonomous agents with guardrails, MCP & tool actions",
      },
      {
        label: "Web Development",
        href: "/services#web-development",
        description: "SaaS platforms, portals, APIs & enterprise dashboards",
      },
      {
        label: "Mobile App Development",
        href: "/services#mobile-app-development",
        description: "Native iOS, Android & cross-platform Flutter apps",
      },
      {
        label: "AI/ML Solutions",
        href: "/services#ai-ml-solutions",
        description: "Forecasting, NLP, RAG pipelines & computer vision",
      },
      {
        label: "IoT Development",
        href: "/services#iot-development",
        description: "Connected sensors, telemetry & digital twin systems",
      },
      {
        label: "UI/UX Design",
        href: "/services#ui-ux-design",
        description: "Wireframes, interactive prototypes & design systems",
      },
      {
        label: "Startup Services",
        href: "/services#startup-services",
        description: "Rapid MVPs, technical architecture & dedicated pods",
      },
    ],
  },
  { label: "Products", href: "/products" },
  { label: "Process", href: "/process" },
  { label: "Case Studies", href: "/casestudies" },
  { label: "Blogs", href: "/blog" },
];

export const CLIENT_METRICS = [
  { value: 35, suffix: "", label: "Projects in our portfolio" },
  { value: 26, suffix: "+", label: "Products we built and run" },
  { value: 24, suffix: "Hours", label: "To a first working AI agent" },
  { value: 7, suffix: "", label: "Core engineering disciplines" },
];

export const CLARITY_PROBLEMS = [
  {
    id: "time",
    tag: "Time Problem",
    title: "Skilled people. Repetitive work.",
    timeRows: [
      { team: "Finance team", detail: "Invoice entry, 9h a week", status: "Manual" },
      { team: "Support team", detail: "Ticket triage, 14h a week", status: "Backlog" },
      { team: "Operations", detail: "Reporting, 4h a week", status: "Copied" },
    ],
  },
  {
    id: "response",
    tag: "Response Problem",
    title: "Always replying. Never caught up.",
    emailTo: "support@company.com",
    emailSubject: "Where is my order update?",
    emailBody:
      "Hi team, I wrote last week about my order and have not heard back. Can someone check...",
    badge: "Waiting on a person",
  },
  {
    id: "cost",
    tag: "Cost Problem",
    title: "Busy weeks. Hours quietly lost.",
    stats: [
      { value: "33h", label: "Manual / week", tone: "neutral" as const },
      { value: "1.5h", label: "With agents", tone: "indigo" as const },
      { value: "31.5h", label: "Returned / week", tone: "red" as const },
    ],
  },
  {
    id: "tool",
    tag: "Tool Problem",
    title: "Apps everywhere. Work done by hand.",
    toolRows: [
      { label: "Hand-offs across CRM, ERP & email", status: "Manual" },
      { label: "Compliance & approval tracking", status: "None" },
      { label: "Audit Trail", status: "Missing" },
    ],
  },
];

export const OUR_POV = [
  {
    icon: "activity",
    title: "Long discovery is a stall",
    description:
      "Months of workshops are not progress. Scope one clear job, build it, test it on your real cases and put it live. Then take on the next one.",
  },
  {
    icon: "sparkles",
    title: "AI should admit doubt",
    description:
      "An agent that guesses is a liability. Ours stop and hand over to a person when they are unsure, with a short summary of the case attached.",
  },
  {
    icon: "database",
    title: "Lock-in is a choice",
    description:
      "The code, prompts and spec sheet should belong to you. We hand them over, so you keep what was built even if you stop working with us.",
  },
];

export const COMPARISON_DATA = {
  leftTitle: "Typical Vendors",
  leftItems: [
    "Start building before measuring the work.",
    "Spend many months in open-ended discovery.",
    "Keep the code and prompts on their side.",
    "Let software guess when it is not sure.",
    "Hand over at launch, with little follow-up.",
  ],
  rightTitle: "Lasya AI Tech",
  rightItems: [
    "Measure the manual work before we build.",
    "A fixed four-stage build, live in 21 days.",
    "Code, prompts and spec sheet are yours.",
    "Agents hand off to a person when unsure.",
    "Go-live, team training and 30 days of tuning.",
  ],
};

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Discovery Call",
    duration: "30 Minutes",
    description:
      "We look at your workflow, challenge your assumptions, and tell you honestly what is worth building first.",
  },
  {
    step: 2,
    title: "Setting the foundation",
    duration: "Days 1 to 14",
    description:
      "Spec, data access and guardrails agreed, quote fixed. Then we build and test it on your real cases.",
    deliverables: [
      "Agent spec",
      "Data access",
      "Guardrails",
      "Fixed quote",
      "Hand-off rules",
      "Model selection",
      "Prompts and checks",
      "Tool connections",
      "Your own stack",
      "Human approval",
      "Real test cases",
      "Edge cases",
      "Test report",
      "Working agent",
      "Audit log",
    ],
  },
  {
    step: 3,
    title: "Product Goes Live",
    duration: "Week 3",
    description:
      "Your software goes live. We train your team, tune it for 30 days, and you sign off when the numbers hold.",
    stats: [
      { value: "21", label: "Days to go live" },
      { value: "30", label: "Day tuning window" },
    ],
  },
];

export const TECH_STACK_ROW_1 = [
  { name: "Python", category: "AI & Backend", short: "Py", color: "#3776AB" },
  { name: "Next.js", category: "Web Apps", short: "Nx", color: "#111111" },
  { name: "React", category: "Frontend", short: "Re", color: "#0ea5e9" },
  { name: "Flutter", category: "Mobile Apps", short: "Fl", color: "#02569B" },
  { name: "Swift", category: "iOS Native", short: "Sw", color: "#F05138" },
  { name: "Kotlin", category: "Android Native", short: "Kt", color: "#7F52FF" },
  { name: ".NET", category: "Enterprise", short: ".N", color: "#512BD4" },
];

export const TECH_STACK_ROW_2 = [
  { name: "PostgreSQL", category: "Database", short: "Pg", color: "#336791" },
  { name: "AWS", category: "Cloud Infra", short: "AW", color: "#FF9900" },
  { name: "Azure", category: "Enterprise Cloud", short: "Az", color: "#0078D4" },
  { name: "Docker", category: "Containers", short: "Dk", color: "#2496ED" },
  { name: "OpenAI API", category: "LLM & Agents", short: "AI", color: "#10a37f" },
  { name: "MCP", category: "Tool Protocol", short: "MC", color: "#5b6cf9" },
  { name: "IoT & MQTT", category: "Edge & Sensors", short: "Io", color: "#16a34a" },
];

export const STUDIO_PRINCIPLES = {
  eyebrow: "How We Work",
  heading: "Four rules we hold every project we build to",
  body: "Lasya AI Tech is a studio in Hyderabad, India. One senior team designs, builds and runs AI agents, mobile apps, web applications and custom software on any technology. The same four rules apply to a two-week build and a two-year partnership, and we reply to every enquiry in under one business day.",
  stats: [
    { value: "24hrs", label: "To a first working agent" },
    { value: "21days", label: "Fixed four-stage build" },
    { value: "Senior team", label: "Design, build and run" },
  ],
  rules: [
    {
      title: "Learning & Sharing",
      subtitle: "Keep learning, share what we know",
      role: "Engineering Culture",
    },
    {
      title: "Customer First",
      subtitle: "Client needs come first on every project",
      role: "Delivery Standard",
    },
    {
      title: "Teamwork & Empathy",
      subtitle: "Open communication and mutual support",
      role: "Studio Collaboration",
    },
    {
      title: "Discipline & Delivery",
      subtitle: "High ethical standards, high benchmarks",
      role: "Production Rigor",
    },
  ],
};

export const FAQS = [
  {
    question: "Do we need engineers on our side?",
    answer:
      "No. We handle build, integrations and hosting. You need one process owner for about two hours a week.",
  },
  {
    question: "Where does our data live?",
    answer:
      "In your region, on infrastructure we document on the spec sheet. Model providers are contracted for zero retention, and nothing trains on your data.",
  },
  {
    question: "What happens when an agent is unsure?",
    answer:
      "It stops and hands over. Every agent has written thresholds, such as an amount, a confidence score or a customer type, where a person approves with a summary attached.",
  },
  {
    question: "Which tools do you integrate with?",
    answer:
      "HubSpot, Salesforce, Slack, Teams, Gmail, Outlook, Zendesk, Intercom, Notion, Google Drive, Stripe, Shopify and 150+ more through API, webhooks and MCP.",
  },
  {
    question: "Can we cancel an Operate plan?",
    answer:
      "Yes, with 30 days’ notice. You keep the agents, the runbook and the test suite. Everything we built is yours.",
  },
  {
    question: "What stacks do you support for web, mobile, AI/ML, and IoT?",
    answer:
      "We choose the stack that fits your team—Next.js, React, .NET, Python, Flutter, Swift, Kotlin, PostgreSQL, AWS, Azure, Docker, OpenAI/Claude, MCP servers, and MQTT/edge IoT telemetry.",
  },
];

export const CLIENT_QUOTES = [
  {
    quote:
      "You see a working agent at the end of week two, and you only sign off when the numbers hold.",
    author: "Lasya AI Tech Delivery Guarantee",
    role: "Live in 21 days · Fixed four-stage build",
    metric: "21 Days",
  },
  {
    quote:
      "Lasya AI Tech scaled our global hospitality exchange to 37 international markets and 1,000 searches per second with zero downtime.",
    author: "Hospitality Marketplace Team",
    role: "iWTX Platform · 2+ Year Partnership",
    metric: "37 Markets",
  },
  {
    quote:
      "From iOS and Android apps to MCP-powered internal AI assistants, their senior team ships clean architecture without lock-in.",
    author: "Enterprise Product Partner",
    role: "Mobile & AI Agent Delivery · 400K+ Downloads",
    metric: "400K+ Users",
  },
];
