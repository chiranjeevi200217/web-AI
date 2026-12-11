export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_CATEGORIES = [
  "All",
  "AI Agents",
  "Mobile Apps",
  "Web Development",
  "Product Design",
  "Automation",
  "SaaS",
  "Cloud & Security",
  "Startups",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "what-are-ai-agents-and-how-businesses-use-them",
    category: "AI Agents",
    title: "What Are AI Agents, and How Do Businesses Actually Use Them?",
    excerpt:
      "AI agents read a task, decide what to do and act across your tools. Here is what that means in practice, with real examples.",
    date: "Nov 18, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "From chatbot to agent",
        paragraphs: [
          "A chatbot answers questions. An AI agent finishes work. It reads an incoming task, decides the next step, uses your software on its own and reports back.",
          "The difference matters because agents remove steps people repeat all day: copying data between tools, sorting email, chasing approvals.",
        ],
      },
      {
        heading: "Where agents pay off first",
        paragraphs: [
          "The best first projects are repetitive, rule-heavy and tied to a clear result: support triage, lead routing, document processing and report building.",
          "Start with one workflow that costs your team hours every week. Measure it before and after.",
        ],
      },
      {
        heading: "Keep a human in the loop",
        paragraphs: [
          "Good agents ask for approval when something looks unusual. Design that handoff early so people stay in control of money, contracts and customer promises.",
        ],
      },
      {
        heading: "Real examples you can copy",
        paragraphs: [
          "A support agent reads each new ticket, finds the customer's order, drafts a reply and escalates only the hard cases. A sales agent scores new leads, enriches them with company data and routes them to the right owner with context.",
        ],
      },
    ],
  },
  {
    slug: "mvp-app-development-cost-india-2026",
    category: "Mobile Apps",
    title: "How Much Does It Cost to Build an MVP App in India in 2026?",
    excerpt:
      "A realistic look at MVP budgets, what drives the price up or down, and how to launch in 8 to 12 weeks without waste.",
    date: "Nov 14, 2026",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "What actually drives MVP cost",
        paragraphs: [
          "Scope—not hourly rate—determines your final budget. Every extra role, payment integration, or custom admin screen adds design, build, and QA cycles.",
          "A focused single-platform or Flutter MVP with 6 to 8 core screens typically ships in 4 to 10 weeks when decisions are made upfront.",
        ],
      },
      {
        heading: "How to cut waste before writing code",
        paragraphs: [
          "Write down your core user journey and definition of done on one page. Review clickable wireframes with real users before engineering starts.",
        ],
      },
    ],
  },
  {
    slug: "flutter-vs-native-choosing-the-right-stack",
    category: "Mobile Apps",
    title: "Flutter vs Native: Choosing the Right Stack for Your App",
    excerpt:
      "Speed, cost, performance and hiring: how to decide between Flutter and native iOS and Android development.",
    date: "Nov 10, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "When Flutter wins",
        paragraphs: [
          "If you need iOS and Android simultaneously with one senior team, shared business logic, and fast iteration cycles, Flutter cuts delivery time by roughly 35–40%.",
        ],
      },
      {
        heading: "When Swift and Kotlin make more sense",
        paragraphs: [
          "Heavy background Bluetooth/IoT telemetry, custom Metal/GPU video pipelines, or deep OS-level integrations still shine with dedicated native Swift and Kotlin modules.",
        ],
      },
    ],
  },
  {
    slug: "ux-design-mistakes-that-cost-you-customers",
    category: "Product Design",
    title: "7 UX Design Mistakes That Quietly Cost You Customers",
    excerpt:
      "Slow screens, confusing forms and unclear buttons lose users. Here are the most common mistakes and quick fixes.",
    date: "Nov 2, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "Clarity beats cleverness",
        paragraphs: [
          "Users abandon flows when they cannot tell what happens after clicking a button, why a form field errored, or how long onboarding will take.",
        ],
      },
      {
        heading: "Fix the highest-friction screens first",
        paragraphs: [
          "Audit your signup, checkout, and core workflow screens on a 375px mobile viewport before adding new features.",
        ],
      },
    ],
  },
  {
    slug: "automating-business-workflows-with-ai",
    category: "Automation",
    title: "Automating Business Workflows With AI: A Practical Starter Guide",
    excerpt:
      "Pick the right process, connect your tools and measure results. A simple path to your first automation.",
    date: "Oct 28, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "Measure the manual hours first",
        paragraphs: [
          "Before picking a model or framework, count how many tasks your team handles per week and how many minutes each takes by hand.",
        ],
      },
      {
        heading: "Design guardrails and test replays",
        paragraphs: [
          "Replay 200+ historical cases against your agent before letting it touch live customer or financial records.",
        ],
      },
    ],
  },
  {
    slug: "data-dashboards-that-teams-actually-use",
    category: "SaaS",
    title: "Building Data Dashboards That Teams Actually Use",
    excerpt:
      "Good dashboards answer real questions fast. Learn what to show, what to hide and how to keep data trusted.",
    date: "Oct 24, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "Start from decisions, not charts",
        paragraphs: [
          "Every metric on a dashboard should correspond to a weekly decision or alert threshold. Anything else adds noise.",
        ],
      },
    ],
  },
  {
    slug: "web-app-security-checklist-for-startups",
    category: "Cloud & Security",
    title: "Web App Security Checklist for Startups",
    excerpt:
      "Ten practical checks to protect user data, from login and permissions to backups and monitoring.",
    date: "Oct 20, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "Ten essentials before launch",
        paragraphs: [
          "Enforce least-privilege RBAC, validate every API payload server-side, rotate secrets, enable automated encrypted backups, and log every admin action.",
        ],
      },
    ],
  },
  {
    slug: "choosing-cloud-hosting-for-your-product",
    category: "Cloud & Security",
    title: "Choosing Cloud Hosting for Your Product: A Simple Guide",
    excerpt:
      "Compare managed platforms, containers and servers so you pay for what you need and scale when you must.",
    date: "Oct 16, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "Match infrastructure complexity to team size",
        paragraphs: [
          "Managed platforms and containerized services on AWS or Azure let small senior teams ship reliably without full-time DevOps overhead.",
        ],
      },
    ],
  },
  {
    slug: "from-idea-to-launch-first-90-days-of-a-startup-product",
    category: "Startups",
    title: "From Idea to Launch: The First 90 Days of a Startup Product",
    excerpt:
      "A week-by-week outline for validating, building and shipping your first version with a small team.",
    date: "Oct 12, 2026",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "Weeks 1–3: Scope, wireframes & architecture",
        paragraphs: [
          "Lock the core problem, design clickable screens, and validate with five target customers before writing production code.",
        ],
      },
      {
        heading: "Weeks 4–12: Build, pilot & tune",
        paragraphs: [
          "Ship weekly staging builds, onboard your first pilot cohort, and measure retention and task completion daily.",
        ],
      },
    ],
  },
  {
    slug: "custom-website-development-process-hyderabad",
    category: "Web Development",
    title: "Custom Website Development: Our Process, From Idea to Launch",
    excerpt:
      "What actually happens between a first call and a live website: discovery, design, development, testing and launch, from our studio in HITEC City, Hyderabad.",
    date: "Aug 26, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=75",
    sections: [
      {
        heading: "How we work from HITEC City, Hyderabad",
        paragraphs: [
          "Every engagement starts with a clear written scope, UI/UX wireframes, responsive engineering across desktop, tablet and mobile, and rigorous pre-launch testing.",
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug);
}
