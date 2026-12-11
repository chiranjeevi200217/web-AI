export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  timeline: string;
  summary: string;
  capabilities: string[];
  approach: {
    approach: string;
    delivery: string;
    timeline: string;
    support: string;
  };
  stack: string[];
}

export interface SystemTab {
  id: string;
  tabLabel: string;
  stepLabel: string;
  headline: string;
  bullets: string[];
  serviceSlug: string;
}

export const SYSTEM_TABS: SystemTab[] = [
  {
    id: "ai-agents",
    tabLabel: "AI Agents & ML",
    stepLabel: "STEP 1",
    headline: "Scope and build AI agents & ML pipelines grounded in your real data.",
    bullets: [
      "Autonomous agents that read, decide, and act across 150+ tools",
      "Written guardrails, confidence thresholds & human-in-the-loop handoff",
      "Custom RAG, forecasting, NLP, and computer vision models",
    ],
    serviceSlug: "/services#ai-agent-development",
  },
  {
    id: "web-mobile",
    tabLabel: "Web & Mobile Apps",
    stepLabel: "STEP 2",
    headline: "Build web and mobile apps that fit how your business actually works.",
    bullets: [
      "Web apps, SaaS platforms, HRMS, CRM, ERP, and client portals",
      "Native iOS (Swift), Android (Kotlin), and cross-platform Flutter apps",
      "Clean TypeScript, React, Next.js, .NET, and PostgreSQL architecture",
    ],
    serviceSlug: "/services#web-development",
  },
  {
    id: "iot-integrations",
    tabLabel: "IoT & Integrations",
    stepLabel: "STEP 3",
    headline: "Connect IoT telemetry, MCP servers, and enterprise APIs securely.",
    bullets: [
      "Real-time IoT sensor ingestion, digital twins & edge alerts",
      "Model Context Protocol (MCP) bridges for CRM, ERP & databases",
      "Edge cases tested against 200+ real replays before anything ships",
    ],
    serviceSlug: "/services#iot-development",
  },
  {
    id: "uiux-startups",
    tabLabel: "UI/UX & Startups",
    stepLabel: "STEP 4",
    headline: "Design intuitive interfaces and ship startup MVPs with zero lock-in.",
    bullets: [
      "Wireframes, clickable prototypes & cohesive product design systems",
      "Dedicated startup MVP pods built to validate and scale fast",
      "Full code, prompts, and documentation handed over to you",
    ],
    serviceSlug: "/services#ui-ux-design",
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "ai-agent-development",
    code: "OP-01",
    title: "AI Agent Development",
    timeline: "24hrs – 18 days",
    summary:
      "Put AI to work with autonomous agents that read incoming tasks, reason over your policies, and act safely across your CRM, ticketing, email, and internal databases via APIs and MCP.",
    capabilities: [
      "Custom AI Agent Development & Multi-Agent Swarms",
      "Model Context Protocol (MCP) Server Integrations",
      "AI Chatbots, Support Triage & Lead Qualification",
      "Human-in-the-Loop Guardrails & Full Audit Logs",
    ],
    approach: {
      approach: "Workflow survey first",
      delivery: "Working agent + test suite",
      timeline: "24hr prototype / 21-day build",
      support: "30-day tuning window",
    },
    stack: ["OpenAI API", "Claude", "Python", "MCP", "LangGraph"],
  },
  {
    id: "web-development",
    code: "OP-02",
    title: "Web Development",
    timeline: "14 days",
    summary:
      "Comprehensive end-to-end web application solutions—from high-converting marketing sites and SaaS dashboards to mission-critical HRMS, CRM, ERP, and e-commerce platforms.",
    capabilities: [
      "Custom Web Application & SaaS Development",
      "React, Next.js & TypeScript Frontend Engineering",
      "Scalable .NET, Python & Node.js Backends",
      "Legacy Web App Modernization & Cloud Migration",
    ],
    approach: {
      approach: "Discovery first",
      delivery: "Working software",
      timeline: "Agreed upfront",
      support: "Post-launch care",
    },
    stack: ["Next.js", "React", "TypeScript", ".NET", "PostgreSQL"],
  },
  {
    id: "mobile-app-development",
    code: "OP-03",
    title: "Mobile App Development",
    timeline: "21 days",
    summary:
      "Bring your mobile app idea to life with precision. We engineer high-performance consumer and enterprise apps for iOS and Android with smooth offline support and native feel.",
    capabilities: [
      "Android App Development (Kotlin)",
      "iOS App Development (Swift)",
      "Cross-Platform Development (Flutter & React Native)",
      "App Store & Play Store Deployment & Telemetry",
    ],
    approach: {
      approach: "Discovery first",
      delivery: "Staging & store builds",
      timeline: "Agreed upfront",
      support: "Post-launch care",
    },
    stack: ["Flutter", "Swift", "Kotlin", "Firebase", "REST/GraphQL"],
  },
  {
    id: "ai-ml-solutions",
    code: "OP-04",
    title: "AI/ML Solutions",
    timeline: "18 days",
    summary:
      "Production machine learning systems built on your operational data—from demand forecasting and document intelligence to policy-accurate enterprise RAG search.",
    capabilities: [
      "Enterprise RAG & Policy-Grounded Knowledge Retrieval",
      "Demand Forecasting & Predictive Analytics",
      "LLM Document Summarization & Extraction",
      "Computer Vision & Quality Inspection Pipelines",
    ],
    approach: {
      approach: "Data audit first",
      delivery: "Evaluated ML pipelines",
      timeline: "Agreed upfront",
      support: "Monitoring & retraining",
    },
    stack: ["Python", "PyTorch", "Elasticsearch", "AWS", "Vector DB"],
  },
  {
    id: "iot-development",
    code: "OP-05",
    title: "IoT Development",
    timeline: "18 days",
    summary:
      "Connected hardware-to-cloud platforms combining IoT sensor telemetry, real-time digital twins, and automated operational alerts across logistics and manufacturing.",
    capabilities: [
      "Sensor Telemetry & MQTT/Edge Ingestion",
      "Digital Twin Dashboards & Real-Time Tracking",
      "Predictive Maintenance & Anomaly Alerts",
      "Manufacturing Traceability & Fleet Monitoring",
    ],
    approach: {
      approach: "Architecture first",
      delivery: "End-to-end telemetry",
      timeline: "Agreed upfront",
      support: "24/7 fleet monitoring",
    },
    stack: ["IoT / MQTT", "Azure IoT", "AWS", "PostgreSQL", "Docker"],
  },
  {
    id: "ui-ux-design",
    code: "OP-06",
    title: "UI/UX Design",
    timeline: "12 days",
    summary:
      "Transform product ideas into intuitive, high-craft digital experiences. We pair clean visual hierarchy with usability testing so complex workflows feel effortless.",
    capabilities: [
      "Information Architecture & Wireframing",
      "Interactive Figma Prototype Design",
      "Web & Mobile Product Design Systems",
      "UX Audits & Conversion Optimization",
    ],
    approach: {
      approach: "User journeys first",
      delivery: "Figma system & specs",
      timeline: "12-day sprint",
      support: "Design QA handoff",
    },
    stack: ["Figma", "Design Systems", "Prototyping", "Accessibility"],
  },
  {
    id: "startup-services",
    code: "OP-07",
    title: "Startup Services",
    timeline: "14 – 21 days",
    summary:
      "Built for founders moving from idea to traction. One senior engineering and product squad takes you from validated scope and clickable prototype to launched MVP—with full IP ownership.",
    capabilities: [
      "Rapid MVP Scoping & Architecture Blueprint",
      "Full-Stack Launch in Weeks, Not Quarters",
      "Technical Co-Builder & Dedicated Product Pods",
      "Clean IP Handover & Investor-Ready Telemetry",
    ],
    approach: {
      approach: "Outcome scoped",
      delivery: "Production MVP",
      timeline: "Fixed sprint cadence",
      support: "Scale-up advisory",
    },
    stack: ["Next.js", "Flutter", "Python", "AWS", "OpenAI API"],
  },
];

export const STANDARD_DELIVERABLES = [
  {
    code: "D.01",
    title: "Process map",
    description:
      "Your workflow drawn as-is and to-be, signed off before a line of code.",
  },
  {
    code: "D.02",
    title: "Details",
    description:
      "Inputs, outputs, tools and limits for every system, in plain language.",
  },
  {
    code: "D.03",
    title: "Test suite",
    description:
      "200+ real cases replayed on every change, before anything ships.",
  },
  {
    code: "D.04",
    title: "Guardrails",
    description:
      "Approval steps, spend limits and a full audit log from day one.",
  },
  {
    code: "D.05",
    title: "Live dashboard",
    description:
      "Volume, accuracy and hours returned, updated in real time.",
  },
  {
    code: "D.06",
    title: "Runbook",
    description:
      "Everything your team needs to own it — or we operate it for you.",
  },
];
