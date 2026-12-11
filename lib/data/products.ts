export type ProductCategory =
  | "Business"
  | "Creator tools"
  | "Productivity"
  | "Health & habits"
  | "On the go";

export interface ProductItem {
  id: string;
  name: string;
  tag: string;
  category: ProductCategory;
  description: string;
  highlights?: string[];
  platforms: string[];
  url: string;
  ctaLabel: string;
  featured?: boolean;
  accent: string;
}

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: "mediaextractr",
    name: "Mediaextractr",
    tag: "Media tools",
    category: "Creator tools",
    description:
      "Free, no-signup tool that downloads videos, reels and images from links on YouTube, Instagram, TikTok and more.",
    highlights: [
      "No signup needed",
      "Videos, reels and images",
      "YouTube, Instagram, TikTok and more",
    ],
    platforms: ["Web", "Mobile app"],
    url: "https://www.mediaextractr.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-featured",
    ctaLabel: "Visit mediaextractr.com",
    featured: true,
    accent: "#3b82f6",
  },
  {
    id: "spendixai",
    name: "SpendixAI",
    tag: "Personal finance",
    category: "Business",
    description:
      "India-focused app that imports bank statements, sorts transactions into categories and links receipts to spending.",
    highlights: [
      "Imports bank statements",
      "Auto-categorises transactions",
      "Links receipts to spending",
    ],
    platforms: ["Web", "Mobile app"],
    url: "https://www.spendixai.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-featured",
    ctaLabel: "Visit spendixai.com",
    featured: true,
    accent: "#5b6cf9",
  },
  {
    id: "sociquza",
    name: "Sociquza",
    tag: "Social media",
    category: "Creator tools",
    description:
      "Plans, schedules and auto-publishes social posts across channels such as Instagram and LinkedIn.",
    highlights: [
      "Plan your content calendar",
      "Schedule posts ahead",
      "Auto-publish to Instagram and LinkedIn",
    ],
    platforms: ["Web"],
    url: "https://www.sociquza.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-featured",
    ctaLabel: "Visit sociquza.com",
    featured: true,
    accent: "#0ea5e9",
  },
  {
    id: "snipora",
    name: "Snipora",
    tag: "Productivity",
    category: "Productivity",
    description:
      "Clipboard manager that keeps copied text, links and files for later reuse across desktop and mobile.",
    highlights: [
      "Instant snippet history",
      "Cross-device sync",
      "Keyboard-first lookup",
    ],
    platforms: ["Web", "Mac", "iOS", "Android"],
    url: "https://snipora.kriva.studio/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-featured",
    ctaLabel: "Visit snipora.kriva.studio",
    featured: true,
    accent: "#6366f1",
  },
  {
    id: "voxnote",
    name: "VoxNote",
    tag: "Text to speech",
    category: "Productivity",
    description:
      "Mobile app that turns text and documents into natural speech using free offline voices.",
    highlights: [
      "Natural offline voices",
      "Document & article import",
      "Zero cloud audio latency",
    ],
    platforms: ["Web", "iOS", "Android"],
    url: "https://voxnote.kriva.studio/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-featured",
    ctaLabel: "Visit voxnote.kriva.studio",
    featured: true,
    accent: "#f59e0b",
  },
  {
    id: "keycrew",
    name: "Keycrew",
    tag: "Security",
    category: "Business",
    description:
      "Shared authenticator vault where teams control who sees each live 2FA code, with full activity logs.",
    highlights: [
      "Shared 2FA vault",
      "Control who sees each code",
      "Full activity logs",
    ],
    platforms: ["Web", "Mobile app"],
    url: "https://www.try2facrew.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-featured",
    ctaLabel: "Visit try2facrew.com",
    featured: true,
    accent: "#10b981",
  },
];

export const ALL_PRODUCTS: ProductItem[] = [
  {
    id: "trysignkit",
    name: "TrySignKit",
    tag: "E-signature",
    category: "Business",
    description:
      "Secure e-signature platform to send, sign and store legally binding agreements from any device.",
    highlights: ["Send and sign agreements", "Secure document storage", "Works from any device"],
    platforms: ["Web", "Mobile app"],
    url: "https://dev-krivatech-docusign.vercel.app/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "View preview build",
    accent: "#3b82f6",
  },
  {
    id: "tryqrkit",
    name: "TryQRKit",
    tag: "QR codes",
    category: "Business",
    description:
      "QR code generator with free static codes and editable dynamic codes for print and marketing.",
    highlights: ["Free static QR codes", "Editable dynamic codes", "Print-ready output"],
    platforms: ["Web", "Mobile app"],
    url: "https://www.qrforj.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit qrforj.com",
    accent: "#5b6cf9",
  },
  {
    id: "tryurlkit",
    name: "TryURLKit",
    tag: "Link shortener",
    category: "Business",
    description:
      "URL shortener with branded domains, QR codes, click analytics and earnings from link visits.",
    platforms: ["Web"],
    url: "https://www.urto.in/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit urto.in",
    accent: "#0ea5e9",
  },
  {
    id: "billforge",
    name: "BillForge",
    tag: "Invoicing",
    category: "Business",
    description:
      "Free browser tool to make PDF invoices, quotations and receipts without signing up.",
    platforms: ["Web"],
    url: "https://dev-krivatech-billforge-web.vercel.app/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "View preview build",
    accent: "#6366f1",
  },
  {
    id: "formbee",
    name: "FormBee",
    tag: "Forms & surveys",
    category: "Business",
    description:
      "Form and survey software for small teams; tracks responses, uploads and approvals on a drag-and-drop board.",
    platforms: ["Web"],
    url: "https://dev-kriva-tech-form-bee.vercel.app/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "View preview build",
    accent: "#f59e0b",
  },
  {
    id: "livedemo",
    name: "LiveDemo",
    tag: "Sales tools",
    category: "Business",
    description:
      "Records your web app once and turns it into a clickable live-HTML product demo.",
    highlights: ["Record your app once", "Clickable live demo", "Shareable HTML"],
    platforms: ["Web", "Chrome"],
    url: "https://livedemo.kriva.studio/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit livedemo.kriva.studio",
    accent: "#3b82f6",
  },
  {
    id: "calcylator",
    name: "Calcylator",
    tag: "Calculators",
    category: "Creator tools",
    description:
      "Free site with thousands of online calculators and unit converters for finance, health and everyday use.",
    highlights: ["Thousands of calculators", "Finance, health & everyday", "Unit converters"],
    platforms: ["Web", "Android", "iOS"],
    url: "https://www.calcylator.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit calcylator.com",
    accent: "#5b6cf9",
  },
  {
    id: "trypdfkit",
    name: "TryPDFKit",
    tag: "PDF tools",
    category: "Creator tools",
    description:
      "Free browser-based toolkit to merge, compress, convert and sign PDFs and documents.",
    highlights: ["Merge and compress PDFs", "Convert documents", "Sign PDFs"],
    platforms: ["Web"],
    url: "https://www.trypdfkit.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit trypdfkit.com",
    accent: "#ef4444",
  },
  {
    id: "tryimgkit",
    name: "TryImgKit",
    tag: "Image tools",
    category: "Creator tools",
    description:
      "Image tools kit from the TryPDFKit family, built to edit and convert images in the browser.",
    platforms: ["Web"],
    url: "https://www.tryimgkit.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit tryimgkit.com",
    accent: "#0ea5e9",
  },
  {
    id: "tryvideokit",
    name: "TryVideoKit",
    tag: "Video tools",
    category: "Creator tools",
    description:
      "Video tools kit from the TryPDFKit family, built to work with video files in the browser.",
    platforms: ["Web"],
    url: "https://www.tryvideokit.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit tryvideokit.com",
    accent: "#8b5cf6",
  },
  {
    id: "tryaudiokit",
    name: "TryAudioKit",
    tag: "Audio tools",
    category: "Creator tools",
    description:
      "Audio tools kit from the TryPDFKit family, built to work with audio files in the browser.",
    highlights: ["Audio tools", "Format conversion", "Browser based"],
    platforms: ["Web"],
    url: "https://www.tryaudiokit.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit tryaudiokit.com",
    accent: "#10b981",
  },
  {
    id: "tintly",
    name: "Tintly",
    tag: "Design tools",
    category: "Creator tools",
    description:
      "Free browser toolkit for colour palettes, contrast checks, gradients and brand kits.",
    highlights: ["Colour palettes", "Contrast checks", "Gradients"],
    platforms: ["Web", "Mobile", "Tablet"],
    url: "https://dev-krivatech-tintly-colors-web.vercel.app/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "View preview build",
    accent: "#ec4899",
  },
  {
    id: "onetap-life",
    name: "OneTap Life",
    tag: "Productivity",
    category: "Productivity",
    description:
      "Turns screenshots, documents or voice notes into clear next steps.",
    highlights: ["Screenshots to next steps", "Documents and voice notes", "Clear actionable tasks"],
    platforms: ["Web", "iOS", "Android", "Mac"],
    url: "https://onetaplife.kriva.studio/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit onetaplife.kriva.studio",
    accent: "#5b6cf9",
  },
  {
    id: "sayloom",
    name: "Sayloom",
    tag: "Voice to text",
    category: "Productivity",
    description:
      "Voice-to-text app (Mac-first, in development) with local dictation and writing tools.",
    platforms: ["Web", "Mac", "Mobile app"],
    url: "https://sayloom.kriva.studio/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit sayloom.kriva.studio",
    accent: "#6366f1",
  },
  {
    id: "mycaretrack",
    name: "Mycaretrack",
    tag: "Health",
    category: "Health & habits",
    description:
      "Health records app that scans lab reports and prescriptions and explains them in plain language.",
    platforms: ["Web", "Mobile app"],
    url: "https://mycaretrackai.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit mycaretrackai.com",
    accent: "#16a34a",
  },
  {
    id: "fastly",
    name: "Fastly",
    tag: "Health & wellness",
    category: "Health & habits",
    description:
      "Free offline fasting timer and private journal; records stay on the device.",
    highlights: ["Fasting timer", "Private journal", "Works offline"],
    platforms: ["Web", "iOS", "Android"],
    url: "https://fastly.kriva.studio/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit fastly.kriva.studio",
    accent: "#0ea5e9",
  },
  {
    id: "gridhabit",
    name: "GridHabit",
    tag: "Habits",
    category: "Health & habits",
    description:
      "Free private habit tracker with grid view, calendar, insights and on-device reminders.",
    highlights: ["Grid and calendar views", "Insights", "On-device reminders"],
    platforms: ["Web", "iOS", "Android"],
    url: "https://gridhabit.kriva.studio/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit gridhabit.kriva.studio",
    accent: "#10b981",
  },
  {
    id: "warranty",
    name: "Warranty",
    tag: "Tracking",
    category: "On the go",
    description:
      "Warranty tracking app that keeps your purchases and their warranty dates in one place.",
    platforms: ["Mobile app"],
    url: "https://www.expiriyo.com/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit expiriyo.com",
    accent: "#f59e0b",
  },
  {
    id: "navtrielle",
    name: "Navtrielle",
    tag: "Navigation",
    category: "On the go",
    description:
      "Free, ad-free phone app showing GPS speed and trip distance, with compass directions back to saved places.",
    platforms: ["Web", "iOS", "Android"],
    url: "https://navtrielle.kriva.studio/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit navtrielle.kriva.studio",
    accent: "#3b82f6",
  },
  {
    id: "roadready",
    name: "RoadReady",
    tag: "Education",
    category: "On the go",
    description:
      "Offline driving-theory study app with practice questions and 200 original guides; no account needed.",
    platforms: ["Web", "iOS", "Android"],
    url: "https://roadready.kriva.studio/?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=products-grid",
    ctaLabel: "Visit roadready.kriva.studio",
    accent: "#5b6cf9",
  },
];

export const HOME_PRODUCT_STRIP = [
  { name: "SpendixAI", url: "https://www.spendixai.com/", hasCase: true },
  { name: "TryPDFKit", url: "https://www.trypdfkit.com/", hasCase: false },
  { name: "Sociquza", url: "https://www.sociquza.com/", hasCase: true },
  { name: "Calcylator", url: "https://www.calcylator.com/", hasCase: false },
  { name: "Snipora", url: "https://snipora.kriva.studio/", hasCase: false },
  { name: "VoxNote", url: "https://voxnote.kriva.studio/", hasCase: false },
  { name: "OneTap Life", url: "https://onetaplife.kriva.studio/", hasCase: true },
  { name: "Mediaextractr", url: "https://www.mediaextractr.com/", hasCase: false },
  { name: "TryQRKit", url: "https://www.qrforj.com/", hasCase: false },
  { name: "TryURLKit", url: "https://www.urto.in/", hasCase: false },
  { name: "FormBee", url: "https://dev-kriva-tech-form-bee.vercel.app/", hasCase: false },
  { name: "Mycaretrack", url: "https://mycaretrackai.com/", hasCase: true },
];
