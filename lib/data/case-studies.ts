export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyItem {
  slug: string;
  client: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  metrics: CaseStudyMetric[];
  industry: string;
  teamSize: string;
  duration: string;
  partnership?: string;
  location?: string;
  techStack: string[];
  challenge: string;
  solution: string;
  results: string[];
  deliverables: string[];
  featuredOnHome?: boolean;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "iwtx-global-hospitality-marketplace",
    client: "iWTX",
    category: "Web & Marketplace",
    title: "Illusions World Travel eXchange (iWTX) is leading hospitality marketplace",
    summary:
      "Used by hotel chains and DMCs to distribute products to tour operators and travel agencies across 37 international markets.",
    image: "/images/cases/iwtx.webp",
    metrics: [
      { value: "37", label: "International Markets" },
      { value: "+23K", label: "Client Hotels" },
      { value: "1000", label: "Searches per Second" },
    ],
    industry: "Hospitality",
    teamSize: "6 people",
    duration: "5 months (First launch)",
    partnership: "2+ years",
    location: "Global / EMEA",
    techStack: [".NET", "Elasticsearch", "Azure", "PostgreSQL", "RabbitMQ"],
    challenge:
      "Hotel chains and Destination Management Companies needed a real-time B2B exchange capable of handling complex multi-currency room availability, dynamic contracting rules, and high-concurrency search across global tour operators.",
    solution:
      "We engineered a distributed .NET and Elasticsearch marketplace architecture on Azure with RabbitMQ event pipelines and PostgreSQL inventory ledgers, enabling sub-second availability caching and automated partner distribution.",
    results: [
      "Scaled reliably across 37 international markets and +23K client hotels.",
      "Sustained 1,000 searches per second with consistent sub-second response times.",
      "Expanded into a 2+ year ongoing engineering partnership.",
    ],
    deliverables: [
      "B2B Supplier & Operator Portal",
      "High-Throughput Search Engine",
      "Dynamic Rate & Availability Sync",
      "Multi-Currency Settlement Module",
    ],
    featuredOnHome: true,
  },
  {
    slug: "keen-global-lifestyle-and-spiritual-guidance-application",
    client: "Keen",
    category: "Mobile Apps",
    title: "User-friendly and Responsive Life-Style Mobile App",
    summary:
      "An intuitive iOS and Android app that connects people with expert advisors by phone and real-time messaging platforms.",
    image: "/images/cases/keen.webp",
    metrics: [
      { value: "+400K", label: "App Downloads" },
      { value: "42M", label: "Conversations Conducted" },
      { value: "4+", label: "Rating on Each Platform" },
    ],
    industry: "Lifestyle",
    teamSize: "4 experts",
    duration: "12 months (First release)",
    partnership: "8 years",
    location: "United States",
    techStack: ["Flutter", "JavaScript", "iOS", "Android"],
    challenge:
      "Connecting hundreds of thousands of users with live advisors required crystal-clear call routing, real-time chat billing, push notifications, and consistent UX across iOS and Android.",
    solution:
      "Built cross-platform mobile experiences with real-time voice/chat integration, personalized advisor discovery, secure in-app wallet billing, and continuous performance tuning over an 8-year partnership.",
    results: [
      "Achieved +400K app downloads with 4+ star ratings on both App Store and Google Play.",
      "Powered over 42 million real-time advisor conversations.",
    ],
    deliverables: [
      "iOS & Android Mobile Applications",
      "Real-Time Voice & Chat Routing",
      "Advisor Discovery & Scheduling",
      "In-App Payments & Billing Ledger",
    ],
    featuredOnHome: true,
  },
  {
    slug: "downing-investment-management",
    client: "Downing",
    category: "Web & FinTech",
    title: "Sustainable investment managing platform that helps companies across industries.",
    summary:
      "Downing is a premier investment management platform specializing in renewable energy, infrastructure, property, and healthcare.",
    image: "/images/cases/downing.webp",
    metrics: [
      { value: "2x", label: "Revenue Growth" },
      { value: "£13M", label: "Funds Raised" },
    ],
    industry: "FinTech & Investment",
    teamSize: "5 engineers",
    duration: "8 months",
    techStack: ["React", ".NET", "Azure", "PostgreSQL"],
    challenge:
      "Modernize investor onboarding, compliance document workflows, and portfolio performance visibility for sustainable infrastructure funds.",
    solution:
      "Delivered a secure web investment portal with automated KYC/AML document verification, investor reporting dashboards, and resilient cloud deployment.",
    results: [
      "Supported 2x platform revenue growth and £13M in funds raised.",
      "Reduced manual investor onboarding turnaround significantly.",
    ],
    deliverables: [
      "Investor Portal & Onboarding",
      "Portfolio Reporting Dashboards",
      "Compliance Document Workflows",
    ],
  },
  {
    slug: "chip-saving-and-investment-app",
    client: "Chip",
    category: "AI/ML & Mobile",
    title: "Transforming Saving and Investment with Cutting-Edge CHIP Technology",
    summary:
      "Chip is an innovative mobile app that transforms saving and investing by leveraging AI to analyze users' spending patterns and income.",
    image: "/images/cases/chip.webp",
    metrics: [
      { value: "£45M", label: "Funds Raised" },
      { value: "500K", label: "Active Users" },
    ],
    industry: "FinTech",
    teamSize: "6 engineers",
    duration: "14 months",
    techStack: ["Python", "Swift", "Kotlin", "AWS", "Open Banking"],
    challenge:
      "Calculate safe automated micro-savings amounts for half a million users without causing overdrafts or friction.",
    solution:
      "Built predictive cashflow ML pipelines paired with native mobile experiences and Open Banking integrations.",
    results: [
      "Scaled cleanly to 500K active users across the UK.",
      "Helped power growth milestones through £45M in funding.",
    ],
    deliverables: [
      "Automated Savings ML Engine",
      "Native iOS & Android Experiences",
      "Open Banking Integration Layer",
    ],
  },
  {
    slug: "ai-driven-document-generation-on-aws-infrastructure",
    client: "Enterprise AI",
    category: "AI Agents & Cloud",
    title: "AI-driven Document Generation on AWS infrastructure",
    summary:
      "This solution leverages the power of AWS to automate intelligent document generation for enterprises.",
    image: "/images/cases/ai-doc.webp",
    metrics: [
      { value: "85%", label: "Faster Draft Turnaround" },
      { value: "100%", label: "Audit Traceability" },
    ],
    industry: "Enterprise Operations",
    teamSize: "4 engineers",
    duration: "3 months",
    techStack: ["Python", "AWS Bedrock", "Lambda", "PostgreSQL"],
    challenge:
      "Manual assembly of compliance-heavy client proposals and contracts consumed dozens of analyst hours weekly.",
    solution:
      "Deployed a serverless AWS document synthesis pipeline with template guardrails, citation tracing, and human approval checkpoints.",
    results: [
      "Cut proposal assembly time by 85% while keeping full human review.",
    ],
    deliverables: [
      "Serverless Document Pipeline",
      "Policy Guardrail Validators",
      "Audit Trail & Approval UI",
    ],
  },
  {
    slug: "hunkemoller-lingerie-app-development",
    client: "Hunkemöller",
    category: "Mobile & Commerce",
    title: "Seamless Shopping app, Personalized to Users",
    summary:
      "The Hunkemöller app transforms omnichannel retail shopping with personalized loyalty and mobile checkout.",
    image: "/images/cases/hunkemoller.webp",
    metrics: [
      { value: "+2M", label: "Active Users Worldwide" },
      { value: "2021", label: "Best App Award" },
    ],
    industry: "Retail & E-commerce",
    teamSize: "6 engineers",
    duration: "10 months",
    techStack: ["Swift", "Kotlin", "REST APIs", "Azure"],
    challenge:
      "Unify online loyalty cards, in-store barcode scanning, and personalized catalog browsing into a fast native app.",
    solution:
      "Engineered responsive native mobile experiences with personalized recommendations and frictionless omnichannel checkout.",
    results: [
      "Adopted by +2M active shoppers worldwide.",
      "Recognized with the 2021 Best App Award.",
    ],
    deliverables: [
      "iOS & Android Shopping App",
      "Loyalty & In-Store Scan",
      "Personalized Catalog Engine",
    ],
  },
  {
    slug: "athletic-platform",
    client: "Athletic platform (NDA)",
    category: "Web & Startup",
    title: "Prime Athletic Platform: evaluate. Develop. perform.",
    summary:
      "This innovative solution consolidates user data into a single database, generating dynamic performance rankings.",
    image: "/images/cases/athletic.png",
    metrics: [
      { value: "#1", label: "Service In The Market" },
      { value: "4 Months", label: "To Launch" },
    ],
    industry: "SportsTech",
    teamSize: "4 engineers",
    duration: "4 months",
    techStack: ["React", "Python", "PostgreSQL", "AWS"],
    challenge:
      "Athletes and scouts lacked unified performance telemetry and real-time benchmark rankings.",
    solution:
      "Built a multi-role web platform ingesting wearable and combine metrics into live ranking leaderboards.",
    results: [
      "Launched MVP in 4 months and grew into the #1 ranked service in its niche.",
    ],
    deliverables: ["Athlete Analytics Portal", "Dynamic Ranking Engine", "Coach Evaluation Tools"],
  },
  {
    slug: "eleven-crypto-digital-wallet",
    client: "Eleven",
    category: "Mobile & FinTech",
    title: "Safe Messaging App with Integrated Crypto Wallet",
    summary:
      "Eleven is an innovative messaging app that combines end-to-end encrypted chat with a built-in digital wallet.",
    image: "/images/cases/eleven.webp",
    metrics: [
      { value: "15 Months", label: "Duration" },
      { value: "17", label: "Team Size" },
    ],
    industry: "Web3 & Messaging",
    teamSize: "17 people",
    duration: "15 months",
    techStack: ["Swift", "Kotlin", "Web3", "PostgreSQL"],
    challenge:
      "Make peer-to-peer digital asset transfers as simple as sending a message without compromising key security.",
    solution:
      "Integrated non-custodial key storage, real-time encrypted messaging, and instant in-chat transfer confirmations.",
    results: [
      "Delivered unified encrypted chat and multi-asset wallet experience across iOS and Android.",
    ],
    deliverables: ["Encrypted Messaging Core", "Embedded Wallet Module", "Security Audit Controls"],
  },
  {
    slug: "vidby-call-translator",
    client: "Vidby",
    category: "AI Agents & Speech",
    title: "AI-Driven Bot for Real-Time Call Translations and Transcriptions",
    summary:
      "Vidby is an advanced translation tool designed to integrate with Google Meet and Zoom for live meeting translation.",
    image: "/images/cases/vidby.webp",
    metrics: [
      { value: "15+ Mo", label: "Duration" },
      { value: "9", label: "Team Size" },
    ],
    industry: "AI Speech & Collaboration",
    teamSize: "9 people",
    duration: "15+ months",
    techStack: ["Python", "WebRTC", "OpenAI API", "Docker", "AWS"],
    challenge:
      "Deliver low-latency speech-to-speech translation inside live Google Meet and Zoom calls across dozens of languages.",
    solution:
      "Built resilient media-stream bots, real-time diarization, neural translation pipelines, and post-meeting transcript summaries.",
    results: [
      "Enabled seamless multilingual video meetings with automated transcripts.",
    ],
    deliverables: ["Meeting Bot Integrations", "Low-Latency Audio Pipeline", "Transcript & Summary UI"],
  },
  {
    slug: "smart-brief-llm-based-document-summarizer-for-executive-reporting",
    client: "SmartBrief",
    category: "AI/ML Solutions",
    title: "SmartBrief: LLM-Based Document Summarizer for Executive Reporting",
    summary:
      "SmartBrief is a generative AI assistant built to help CXOs and business leaders quickly absorb critical updates across business units.",
    image: "/images/cases/smartbrief.jpg",
    metrics: [
      { value: "10x", label: "Faster Briefing" },
      { value: "100%", label: "Source Citations" },
    ],
    industry: "Enterprise AI",
    teamSize: "4 engineers",
    duration: "8 weeks",
    techStack: ["Python", "OpenAI API", "Next.js", "PostgreSQL"],
    challenge:
      "Executives spent hours sifting through lengthy departmental PDFs and spreadsheets before weekly reviews.",
    solution:
      "Created an automated executive briefing pipeline that extracts KPIs, risks, and action items with clickable citations back to source pages.",
    results: [
      "Cut executive report preparation time from hours to minutes.",
    ],
    deliverables: ["Document Ingestion Pipeline", "Citation-Grounded Summarizer", "Executive Digest UI"],
  },
  {
    slug: "ai-powered-customer-support-chatbot",
    client: "Enterprise Support",
    category: "AI Agent Development",
    title: "AI-Powered Customer Support Chatbot",
    summary:
      "An LLM-driven conversational agent that fields tier-1 inquiries, triages complex issues to live agents, and learns from every interaction.",
    image: "/images/cases/support-bot.jpg",
    metrics: [
      { value: "68%", label: "Tier-1 Deflection" },
      { value: "< 5s", label: "First Response" },
    ],
    industry: "E-Commerce",
    teamSize: "3 engineers",
    duration: "21 days",
    techStack: ["OpenAI API", "Python", "Zendesk", "MCP"],
    challenge:
      "Support queues spiked during seasonal peaks with repetitive order-status and return questions.",
    solution:
      "Built a tool-connected support agent that verifies order IDs, drafts policy-compliant answers, and escalates edge cases with full context.",
    results: [
      "Automated 68% of repetitive tier-1 inquiries with zero hallucinated refund promises.",
    ],
    deliverables: ["Conversational Support Agent", "Order API Integration", "Escalation Summary Feed"],
  },
  {
    slug: "secure-knowledge-retrieval-integration-for-policy-accurate-response",
    client: "Policy RAG",
    category: "AI/ML Solutions",
    title: "Secure Knowledge Retrieval Integration for Policy-Accurate Responses",
    summary:
      "Connects support and internal assistants to real-time HR and legal documentation so every answer is compliant and grounded.",
    image: "/images/cases/policy-rag.jpg",
    metrics: [
      { value: "99.2%", label: "Policy Grounding" },
      { value: "Zero", label: "Data Retention" },
    ],
    industry: "Compliance & HR",
    teamSize: "3 engineers",
    duration: "4 weeks",
    techStack: ["Python", "Vector DB", "Azure OpenAI", "RBAC"],
    challenge:
      "General chatbots risked quoting outdated policies or exposing restricted documents across departments.",
    solution:
      "Implemented role-aware RAG indexing with document versioning, strict citation enforcement, and zero-retention LLM contracts.",
    results: [
      "Delivered verifiable, access-controlled answers across HR and legal repositories.",
    ],
    deliverables: ["Role-Aware RAG Index", "Citation Verification Layer", "Admin Sync Dashboard"],
  },
  {
    slug: "whippy-ai-bot-customer-support",
    client: "Whippy",
    category: "AI Agents & SaaS",
    title: "AI-Powered Bot for Automating Customer Support Management",
    summary:
      "Whippy AI automates omnichannel marketing, sales follow-ups, and customer support workflows.",
    image: "/images/cases/whippy.webp",
    metrics: [
      { value: "2+ Yrs", label: "Partnership" },
      { value: "4", label: "Core Team" },
    ],
    industry: "SaaS & Communications",
    teamSize: "4 people",
    duration: "2+ years",
    techStack: ["React", "Python", "OpenAI API", "Webhooks"],
    challenge:
      "High-volume service businesses needed unified SMS, voice, and AI workflow automation in one inbox.",
    solution:
      "Built resilient campaign triggers, conversational AI routing, and CRM synchronization across customer touchpoints.",
    results: [
      "Sustained multi-year product expansion with high reliability across thousands of daily workflows.",
    ],
    deliverables: ["Omnichannel Inbox UI", "AI Workflow Builder", "CRM Webhook Connectors"],
  },
  {
    slug: "b2b2c-budgeting-solution",
    client: "Budgeting solution (NDA)",
    category: "Web & Mobile FinTech",
    title: "Comprehensive B2B2C Budgeting Solution for the Digital Economy",
    summary:
      "An all-in-one budgeting, invoicing, and tax-estimation app built for freelancers and independent workers.",
    image: "/images/cases/budgeting.png",
    metrics: [
      { value: "1 Year", label: "Duration" },
      { value: "6", label: "Team Size" },
    ],
    industry: "FinTech",
    teamSize: "6 people",
    duration: "1 year",
    techStack: ["Flutter", ".NET", "PostgreSQL", "AWS"],
    challenge:
      "Freelancers struggled to separate personal cashflow, tax reserves, and client invoices.",
    solution:
      "Shipped cross-platform mobile and web tools with automated bank feeds, tax buckets, and invoice tracking.",
    results: [
      "Delivered a complete B2B2C platform supporting both individual freelancers and partner banks.",
    ],
    deliverables: ["Cross-Platform App", "Automated Tax Buckets", "Partner Admin Portal"],
  },
  {
    slug: "cameo-video-editing-application",
    client: "Cameo",
    category: "Mobile Apps",
    title: "Mobile Video Editing App for Effortless Creation",
    summary:
      "A fast, user-friendly mobile video editing app built for creators on the go.",
    image: "/images/cases/cameo.webp",
    metrics: [
      { value: "6 Mo", label: "Duration" },
      { value: "6", label: "Team Size" },
    ],
    industry: "Creator Media",
    teamSize: "6 people",
    duration: "6 months",
    techStack: ["Swift", "Metal", "AVFoundation", "iOS"],
    challenge:
      "Mobile creators needed desktop-grade trimming, transitions, and filter rendering without lag.",
    solution:
      "Engineered GPU-accelerated timeline rendering and intuitive gesture-driven editing controls.",
    results: [
      "Shipped smooth 60fps mobile editing and instant social export.",
    ],
    deliverables: ["Mobile Timeline Editor", "GPU Filter Pipeline", "One-Tap Export Flow"],
  },
  {
    slug: "ai-based-demand-forecasting-case-study-parcel-delivery",
    client: "Logistics AI",
    category: "AI/ML Solutions",
    title: "AI-Based Demand Forecasting Case Study: Parcel Delivery",
    summary:
      "Demand forecasting system built for a national parcel delivery network to predict volumes across sorting hubs and delivery zones.",
    image: "/images/cases/parcel.webp",
    metrics: [
      { value: "94%", label: "Forecast Accuracy" },
      { value: "22%", label: "Route Cost Saved" },
    ],
    industry: "Logistics & Supply Chain",
    teamSize: "4 engineers",
    duration: "12 weeks",
    techStack: ["Python", "XGBoost", "PostgreSQL", "AWS"],
    challenge:
      "Unexpected regional parcel spikes caused sorting hub bottlenecks and underutilized fleet capacity.",
    solution:
      "Trained time-series and weather/holiday-aware forecasting models feeding directly into daily dispatch planners.",
    results: [
      "Improved hub volume prediction accuracy to 94% and lowered idle fleet routing costs.",
    ],
    deliverables: ["Forecasting ML Pipeline", "Hub Capacity Dashboard", "Dispatch API"],
  },
  {
    slug: "passenger-experience-ai-assistance-bot",
    client: "Aviation AI",
    category: "AI Agent Development",
    title: "Passenger Experience AI Assistance Bot",
    summary:
      "Real-time conversational assistant built specifically for airport and airline passengers across flight updates, gates, and baggage.",
    image: "/images/cases/passenger.webp",
    metrics: [
      { value: "24/7", label: "Live Concierge" },
      { value: "12+", label: "Languages" },
    ],
    industry: "Aviation & Travel",
    teamSize: "4 engineers",
    duration: "10 weeks",
    techStack: ["OpenAI API", "Python", "React", "WebSockets"],
    challenge:
      "Passengers faced long helpdesk queues during weather delays and gate changes.",
    solution:
      "Connected conversational AI directly to live flight status feeds, terminal maps, and rebooking workflows.",
    results: [
      "Provided instant multilingual assistance across web and mobile kiosks.",
    ],
    deliverables: ["Multilingual Concierge Bot", "Flight Feed Integration", "Terminal Wayfinding UI"],
  },
  {
    slug: "ai-luggage-tracking-digital-twin",
    client: "Airport IoT",
    category: "IoT & Digital Twin",
    title: "AI-Based Luggage Tracking System and Digital Twin",
    summary:
      "Combines computer vision, IoT sensors, and digital twin telemetry to modernize airport baggage flow monitoring.",
    image: "/images/cases/luggage-iot.webp",
    metrics: [
      { value: "99.4%", label: "Bag Traceability" },
      { value: "Real-Time", label: "3D Twin Alerts" },
    ],
    industry: "Aviation & IoT",
    teamSize: "5 engineers",
    duration: "14 weeks",
    techStack: ["Python", "IoT / MQTT", "Computer Vision", "Azure"],
    challenge:
      "Unscanned or misrouted bags on conveyor junctions triggered costly flight delays and manual searches.",
    solution:
      "Deployed edge camera recognition paired with RFID/IoT conveyor telemetry feeding a real-time digital twin alert console.",
    results: [
      "Achieved 99.4% continuous bag traceability and instant jam/misroute alerting.",
    ],
    deliverables: ["Edge Vision Pipeline", "IoT Telemetry Broker", "Digital Twin Ops Console"],
  },
  {
    slug: "smart-helpdesk-agent-swarm-for-sass-support",
    client: "Agent Architecture",
    category: "AI Agent Development",
    title: "Smart Helpdesk Agent Swarm for SaaS Support",
    summary:
      "Multi-agent helpdesk architecture coordinating triage, log inspection, and draft resolution for B2B SaaS support teams.",
    image: "/images/cases/agent-swarm.jpg",
    metrics: [
      { value: "3x", label: "Faster Resolution" },
      { value: "100%", label: "Human Sign-Off" },
    ],
    industry: "B2B SaaS",
    teamSize: "3 engineers",
    duration: "3 weeks",
    techStack: ["Python", "LangGraph", "MCP", "PostgreSQL"],
    challenge:
      "Engineers were pulled into repetitive support escalations to check tenant logs and billing state.",
    solution:
      "Orchestrated specialized triage, diagnostic, and reply-drafting agents with read-only log access and human approval gates.",
    results: [
      "Cut engineering escalation load by more than half while preserving strict safety.",
    ],
    deliverables: ["Multi-Agent Orchestrator", "Read-Only Log Tools", "Reviewer Approval Queue"],
  },
  {
    slug: "autonomous-financial-report-generator-agents",
    client: "Agent Architecture",
    category: "AI Agent Development",
    title: "Autonomous Financial Report Generator Agents",
    summary:
      "Coordinated AI agents that reconcile ledger exports, detect variances, and assemble monthly board-ready financial commentary.",
    image: "/images/cases/smartbrief.jpg",
    metrics: [
      { value: "4 Days", label: "Close Saved/Mo" },
      { value: "Zero", label: "Manual Copy-Paste" },
    ],
    industry: "Finance & Accounting",
    teamSize: "3 engineers",
    duration: "4 weeks",
    techStack: ["Python", "OpenAI API", "Excel/CSV", "PostgreSQL"],
    challenge:
      "Finance teams spent days every month-end copying numbers across ERPs into variance narratives.",
    solution:
      "Built deterministic calculation checks paired with LLM narrative agents that cite exact ledger lines.",
    results: [
      "Saved 4 full analyst days per monthly close cycle.",
    ],
    deliverables: ["Variance Detection Agent", "Narrative Generator", "Audit Reconciliation Sheet"],
  },
  {
    slug: "ai-based-product-traceability-in-manufacturing",
    client: "Manufacturing IoT",
    category: "IoT & AI/ML",
    title: "AI-Based Product Traceability in Manufacturing",
    summary:
      "Smart IoT and vision tracking platform monitoring every stage of the manufacturing production lifecycle in real time.",
    image: "/images/cases/manufacturing.webp",
    metrics: [
      { value: "100%", label: "Batch Lineage" },
      { value: "38%", label: "Fewer Defects" },
    ],
    industry: "Manufacturing",
    teamSize: "5 engineers",
    duration: "12 weeks",
    techStack: ["IoT / MQTT", "Python", "PostgreSQL", "Docker"],
    challenge:
      "Factory lines lacked unit-level genealogy connecting raw material lots, machine sensor telemetry, and QA inspections.",
    solution:
      "Connected PLC/IoT edge gateways and vision stations to an immutable batch traceability ledger.",
    results: [
      "Enabled instant root-cause recall tracing and cut downstream defect escapes by 38%.",
    ],
    deliverables: ["Edge Gateway Connectors", "Lot Genealogy Ledger", "Live Plant Floor UI"],
  },
  {
    slug: "support-chatbot-crm-tickets-mcp",
    client: "MCP",
    category: "AI Agent Development",
    title: "Customer support chatbot with unified ticket and CRM access",
    summary:
      "Enterprise-grade MCP-powered chatbot connecting seamlessly to CRM systems, ticketing platforms, and knowledge bases.",
    image: "/images/cases/mcp-crm.jpg",
    metrics: [
      { value: "8 Mo", label: "Duration" },
      { value: "4", label: "Team Size" },
    ],
    industry: "Enterprise Support",
    teamSize: "4 people",
    duration: "8 months",
    techStack: ["MCP", "OpenAI API", "HubSpot", "Zendesk"],
    challenge:
      "Support agents toggled between four separate tabs to verify account tier, open tickets, and policy docs.",
    solution:
      "Exposed CRM, ticketing, and KB tools through standardized Model Context Protocol (MCP) servers with fine-grained permissions.",
    results: [
      "Unified account context inside a single AI-assisted workspace.",
    ],
    deliverables: ["Custom MCP Servers", "Unified Support Assistant", "Permission Audit Log"],
  },
  {
    slug: "internal-llm-chatbot-for-enterprise-legal-and-hr-compliance",
    client: "InfoFlow",
    category: "AI/ML Solutions",
    title: "Internal LLM Chatbot for Legal & HR Compliance",
    summary:
      "Internal LLM assistant built so employees can quickly and securely query legal, HR, and compliance policies.",
    image: "/images/cases/infoflow.jpg",
    metrics: [
      { value: "100%", label: "On-Region Data" },
      { value: "< 3s", label: "Policy Lookup" },
    ],
    industry: "Legal & HR",
    teamSize: "3 engineers",
    duration: "6 weeks",
    techStack: ["Python", "Next.js", "PostgreSQL", "Azure"],
    challenge:
      "HR and legal teams answered hundreds of repetitive internal policy questions every week.",
    solution:
      "Deployed a private SSO-gated assistant citing exact clause numbers from approved company handbooks.",
    results: [
      "Eliminated internal policy lookup delays while keeping sensitive docs inside company VPC.",
    ],
    deliverables: ["SSO Internal Chat UI", "Clause Citation Engine", "Document Refresh Pipeline"],
  },
  {
    slug: "insight-genie-natural-language-query-engine-for-sales-and-ops-dashboards",
    client: "InsightGenie",
    category: "AI/ML & Analytics",
    title: "InsightGenie: Natural Language Query Engine for Sales & Ops Dashboards",
    summary:
      "NLQ-powered assistant helping business teams interpret sales and operations data without writing SQL.",
    image: "/images/cases/insightgenie.jpg",
    metrics: [
      { value: "0 SQL", label: "Required by Users" },
      { value: "5x", label: "Faster Ad-Hoc BI" },
    ],
    industry: "Business Intelligence",
    teamSize: "4 engineers",
    duration: "8 weeks",
    techStack: ["Python", "React", "PostgreSQL", "OpenAI API"],
    challenge:
      "Operations managers waited days on data analysts for simple cohort and revenue breakdowns.",
    solution:
      "Built a schema-aware text-to-SQL engine with read-only sandboxed execution and instant chart generation.",
    results: [
      "Empowered non-technical leads to self-serve trusted operational metrics in seconds.",
    ],
    deliverables: ["Schema-Aware NLQ Engine", "Interactive Chart Canvas", "Query Safety Sandbox"],
  },
  {
    slug: "content-workflow-cms-mcp",
    client: "MCP",
    category: "AI Agent Development",
    title: "AI‑Powered Content Workflow with CMS & Grammar Tools",
    summary:
      "AI assistant connected via MCP to content management systems, editorial style guides, and grammar-check APIs.",
    image: "/images/cases/mcp-crm.jpg",
    metrics: [
      { value: "3x", label: "Editorial Velocity" },
      { value: "100%", label: "Style Compliance" },
    ],
    industry: "Media & Publishing",
    teamSize: "3 engineers",
    duration: "4 weeks",
    techStack: ["MCP", "TypeScript", "Next.js", "OpenAI API"],
    challenge:
      "Content teams spent hours manually formatting drafts, verifying brand tone, and publishing across CMS entries.",
    solution:
      "Connected editorial MCP tools for live style validation, metadata generation, and one-click staging drafts.",
    results: [
      "Tripled weekly publishing throughput without sacrificing editorial voice.",
    ],
    deliverables: ["CMS MCP Bridge", "Style Guide Checker", "Staging Draft Publisher"],
  },
  {
    slug: "research-assistant-mcp",
    client: "MCP",
    category: "AI Agent Development",
    title: "Natural‑Language Research Assistant for Publication Databases",
    summary:
      "MCP agent linking researchers' LLM tools with academic databases, PDF repositories, and citation metadata.",
    image: "/images/cases/infoflow.jpg",
    metrics: [
      { value: "10x", label: "Faster Lit Review" },
      { value: "Verified", label: "DOI Citations" },
    ],
    industry: "Research & EdTech",
    teamSize: "3 engineers",
    duration: "5 weeks",
    techStack: ["MCP", "Python", "PostgreSQL", "PDF Parsing"],
    challenge:
      "Researchers needed synthesized literature answers without fabricated citations.",
    solution:
      "Built MCP connectors querying real publication indexes and returning verifiable DOI-linked excerpts.",
    results: [
      "Accelerated literature synthesis with 100% traceable citations.",
    ],
    deliverables: ["Publication Search MCP", "PDF Table Extractor", "Citation Verification UI"],
  },
  {
    slug: "ide-code-assistant-mcp",
    client: "MCP",
    category: "AI Agent Development",
    title: "Developer IDE helper with real-time code context",
    summary:
      "Coding assistant built on the Model Context Protocol integrating seamlessly into VS Code and IntelliJ.",
    image: "/images/cases/ide-mcp.jpg",
    metrics: [
      { value: "35%", label: "Faster PR Reviews" },
      { value: "Local", label: "Repo Context" },
    ],
    industry: "Developer Tools",
    teamSize: "3 engineers",
    duration: "6 weeks",
    techStack: ["MCP", "TypeScript", "Python", "Docker"],
    challenge:
      "Generic coding copilots missed internal microservice contracts and architectural standards.",
    solution:
      "Delivered a local MCP context server indexing internal schemas, OpenAPI specs, and test suites.",
    results: [
      "Improved code consistency and accelerated onboarding for new engineers.",
    ],
    deliverables: ["IDE Context MCP Server", "Schema Indexer", "PR Checklist Helper"],
  },
  {
    slug: "data-query-assistant-mcp",
    client: "MCP",
    category: "AI Agent Development",
    title: "Data query assistant over SQL and NoSQL databases",
    summary:
      "MCP-powered natural language data assistant connecting safely to MySQL, PostgreSQL, and MongoDB.",
    image: "/images/cases/data-mcp.jpg",
    metrics: [
      { value: "Read-Only", label: "Zero Mutation Risk" },
      { value: "3 DBs", label: "Unified Interface" },
    ],
    industry: "Data Engineering",
    teamSize: "3 engineers",
    duration: "4 weeks",
    techStack: ["MCP", "PostgreSQL", "MongoDB", "Python"],
    challenge:
      "Analysts had to write disparate queries across relational and document stores for cross-system debugging.",
    solution:
      "Built a unified read-only MCP query gateway with row-level limits and query plan inspection.",
    results: [
      "Cut cross-database investigation time from hours to minutes.",
    ],
    deliverables: ["Multi-DB MCP Gateway", "Row-Limit Guardrails", "Query Audit Log"],
  },
  {
    slug: "windows-file-explorer-mcp",
    client: "MCP",
    category: "AI Agent Development",
    title: "Windows file-system AI explorer in desktop apps",
    summary:
      "Desktop AI assistant powered by MCP providing conversational search and organization over local and cloud files.",
    image: "/images/cases/agent-swarm.jpg",
    metrics: [
      { value: "Local", label: "Privacy-First" },
      { value: "Instant", label: "File Indexing" },
    ],
    industry: "Desktop Productivity",
    teamSize: "3 engineers",
    duration: "5 weeks",
    techStack: ["MCP", ".NET", "TypeScript", "SQLite"],
    challenge:
      "Knowledge workers lost hours hunting across nested Windows shares and cloud drives.",
    solution:
      "Engineered a sandboxed desktop MCP file connector with permission prompts before any move or rename.",
    results: [
      "Enabled instant natural-language file discovery and batch organization.",
    ],
    deliverables: ["Desktop File MCP", "Local Semantic Index", "Safe Action Prompts"],
  },
  {
    slug: "customer-service-automation-with-dynamic-data-access",
    client: "MCP",
    category: "AI Agent Development",
    title: "Customer Service Automation with Dynamic Data Access",
    summary:
      "Customer service automation platform integrating dynamic live data access into every customer interaction workflow.",
    image: "/images/cases/cs-mcp.jpg",
    metrics: [
      { value: "58%", label: "Handle Time Drop" },
      { value: "Real-Time", label: "Account Sync" },
    ],
    industry: "Customer Operations",
    teamSize: "4 engineers",
    duration: "8 weeks",
    techStack: ["MCP", "Python", "React", "AWS"],
    challenge:
      "Static FAQ bots could not inspect live shipment status, billing state, or SLA tiers.",
    solution:
      "Connected dynamic read/write MCP connectors with strict approval rules for account-modifying actions.",
    results: [
      "Reduced average ticket handle time by 58% with full audit logging.",
    ],
    deliverables: ["Dynamic Data MCP", "Ticket Triage Engine", "Supervisor Override UI"],
  },
  {
    slug: "ai-powered-agile-project-manageer-for-engineering-teams",
    client: "Agent Architecture",
    category: "AI Agent Development",
    title: "AI-Powered Agile Project Manager for Engineering Teams",
    summary:
      "Multi-agent AI system supporting agile teams by automating standups, sprint tracking, blocker detection, and reporting.",
    image: "/images/cases/agile-agent.jpg",
    metrics: [
      { value: "5 hrs/wk", label: "Saved Per Lead" },
      { value: "Early", label: "Blocker Detection" },
    ],
    industry: "Software Engineering",
    teamSize: "3 engineers",
    duration: "5 weeks",
    techStack: ["Python", "GitHub API", "Jira", "Slack"],
    challenge:
      "Engineering leads spent hours chasing status updates across GitHub PRs, Jira tickets, and Slack threads.",
    solution:
      "Built automated sprint digest and blocker-flagging agents integrated directly with engineering tools.",
    results: [
      "Saved engineering managers 5+ hours weekly and surfaced stalled PRs early.",
    ],
    deliverables: ["Sprint Digest Agent", "PR & Ticket Correlator", "Slack Summary Bot"],
  },
  {
    slug: "enterprise-document-assistant-mcp",
    client: "MCP",
    category: "AI Agent Development",
    title: "Enterprise document assistant with secure MCP integration",
    summary:
      "MCP-powered assistant securely accessing and summarizing internal documents across PDF, Word, and Confluence.",
    image: "/images/cases/doc-mcp.jpg",
    metrics: [
      { value: "RBAC", label: "Scoped Access" },
      { value: "3 Formats", label: "PDF, Word, Wiki" },
    ],
    industry: "Enterprise Knowledge",
    teamSize: "4 engineers",
    duration: "6 weeks",
    techStack: ["MCP", "Python", "Azure", "PostgreSQL"],
    challenge:
      "Critical operational knowledge sat siloed across PDFs, Word shares, and Confluence spaces.",
    solution:
      "Built permission-preserving MCP connectors with semantic search and structured executive summaries.",
    results: [
      "Turned fragmented document silos into an auditable Q&A layer.",
    ],
    deliverables: ["Confluence & Drive MCP", "Permission Filter Layer", "Summary Export UI"],
  },
  {
    slug: "healthcare-data-summarizer-mcp",
    client: "MCP",
    category: "AI & HealthTech",
    title: "Secure Healthcare Data Summarizer",
    summary:
      "Enterprise-grade MCP assistant connecting securely to EHR systems, lab databases, and clinical platforms.",
    image: "/images/cases/health-mcp.jpg",
    metrics: [
      { value: "HIPAA", label: "Aligned Controls" },
      { value: "Zero", label: "Training on PHI" },
    ],
    industry: "HealthTech",
    teamSize: "4 engineers",
    duration: "10 weeks",
    techStack: ["MCP", "Python", "FHIR", "Azure"],
    challenge:
      "Clinicians needed rapid longitudinal summaries of patient labs and notes without manual chart digging.",
    solution:
      "Deployed zero-retention clinical summarization over FHIR/EHR MCP connectors with strict audit logging.",
    results: [
      "Cut pre-consultation chart review time while maintaining clinician sign-off.",
    ],
    deliverables: ["FHIR/EHR MCP Bridge", "Longitudinal Summary UI", "Compliance Audit Trail"],
  },
  {
    slug: "ai-powered-legal-research-agents",
    client: "Agent Architecture",
    category: "AI Agent Development",
    title: "AI-Powered Legal Research Agents",
    summary:
      "Intelligent legal research agents assisting law firms with case law search, precedent identification, and argument summarization.",
    image: "/images/cases/legal-agent.png",
    metrics: [
      { value: "70%", label: "Faster Case Prep" },
      { value: "100%", label: "Verified Citations" },
    ],
    industry: "LegalTech",
    teamSize: "4 engineers",
    duration: "8 weeks",
    techStack: ["Python", "OpenAI API", "Vector DB", "Next.js"],
    challenge:
      "Associates spent dozens of hours cross-referencing precedents and summarizing multi-hundred-page filings.",
    solution:
      "Built multi-step legal research agents with strict precedent citation verification and side-by-side brief comparison.",
    results: [
      "Accelerated initial case research by 70% with zero unverified citations.",
    ],
    deliverables: ["Precedent Search Agent", "Filing Summarizer", "Citation Verifier"],
  },
  {
    slug: "personalized-learning-assistant-agents-for-elearning-platform",
    client: "Agent Architecture",
    category: "AI & EdTech",
    title: "Personalized Learning Assistant Agents for eLearning Platform",
    summary:
      "Intelligent AI tutor and progress agents helping learners navigate content, test mastery, and improve retention.",
    image: "/images/cases/elearning.jpg",
    metrics: [
      { value: "+32%", label: "Course Completion" },
      { value: "Adaptive", label: "Study Paths" },
    ],
    industry: "EdTech",
    teamSize: "4 engineers",
    duration: "8 weeks",
    techStack: ["React", "Python", "OpenAI API", "PostgreSQL"],
    challenge:
      "Self-paced learners dropped off when stuck on difficult modules without personalized guidance.",
    solution:
      "Embedded Socratic tutor agents and adaptive quiz generators calibrated to each learner's progress.",
    results: [
      "Lifted module completion rates by 32% across active cohorts.",
    ],
    deliverables: ["Adaptive Tutor Agent", "Mastery Assessment Engine", "Learner Progress Analytics"],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
