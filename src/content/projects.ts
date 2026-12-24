// Every project on the site. Add an entry here and drop a 1440x900 screenshot
// in public/work/<slug>.png. The first FEATURED_COUNT appear on the home page.

export type ProjectAccent = "ocean" | "cobalt" | "aqua";

export type ProjectFeature = {
  title: string;
  detail: string;
};

export type ProjectTech = {
  name: string;
  detail: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  blurb: string;
  features: ProjectFeature[];
  tech: ProjectTech[];
  url: string;
  repo: string;
  screenshot: string;
  accent: ProjectAccent;
};

const FEATURED_COUNT = 3;

export const projects: Project[] = [
  {
    slug: "regear",
    name: "ReGear",
    kind: "Marketplace MVP",
    blurb:
      "A marketplace for pre-owned electronics where every listing includes a structured condition report instead of vague descriptions.",
    features: [
      {
        title: "Structured condition reports",
        detail: "Grading, inspection checks, battery health, warranty, and return window on every listing.",
      },
      {
        title: "Search & side-by-side compare",
        detail: "Filter by category, brand, price, or grade and compare up to 4 items at once.",
      },
      {
        title: "Offers, chat & map pins",
        detail: "Send price offers, message sellers directly, and pin delivery addresses on a map.",
      },
      {
        title: "Escrow payments",
        detail: "Funds are held safely until buyer confirmation, with returns, disputes, and refunds built in.",
      },
      {
        title: "Seller & admin portals",
        detail: "Seller verification badges, payout requests, listing moderation, and dispute review.",
      },
      {
        title: "Multi-language support",
        detail: "Full Indonesian and English interface with Rupiah pricing.",
      },
    ],
    tech: [
      {
        name: "Next.js, React & TypeScript",
        detail: "Bilingual storefront, seller dashboard, and backend APIs.",
      },
      {
        name: "PostgreSQL & Prisma",
        detail: "Listings, condition reports, escrow orders, chat, and payouts.",
      },
      {
        name: "Midtrans",
        detail: "Online checkout payments and order settlement.",
      },
      {
        name: "Leaflet",
        detail: "Interactive map for pinning shipping addresses.",
      },
      {
        name: "Supabase Storage & Sharp",
        detail: "Image optimization and storage for photos and documents.",
      },
      {
        name: "Google OAuth & Nodemailer",
        detail: "Google sign-in, verification codes, and order emails.",
      },
    ],
    url: "https://regear-alpha.vercel.app/",
    repo: "https://github.com/NicholasSalim/ReGear",
    screenshot: "/work/regear.png",
    accent: "ocean",
  },
  {
    slug: "tldwatch",
    name: "TLDWatch",
    kind: "AI summarization app",
    blurb:
      "Paste a YouTube link, long text, or upload a file to get a clear summary you can read or listen to in about a minute.",
    features: [
      {
        title: "Flexible inputs",
        detail: "Summarize YouTube links, pasted text, or uploaded video, audio, PDF, and image files.",
      },
      {
        title: "Structured summaries",
        detail: "Three length options with key points, timestamps or page references, and a quick verdict.",
      },
      {
        title: "Listen aloud",
        detail: "Play summaries with built-in device voices or natural AI voices when signed in.",
      },
      {
        title: "Multi-language summaries",
        detail: "Read in English, the video's original language, or translate into other languages.",
      },
      {
        title: "Public & private sharing",
        detail: "Share YouTube summaries by link while keeping uploaded files and text private.",
      },
      {
        title: "Guest access & history",
        detail: "Try instantly without an account, or sign in with Google for higher limits and history.",
      },
    ],
    tech: [
      {
        name: "Next.js, React & TypeScript",
        detail: "Web interface, summary pages, and server APIs.",
      },
      {
        name: "Google Gemini",
        detail: "Processes videos, files, and text into summaries and translations.",
      },
      {
        name: "YouTube Data API",
        detail: "Checks video length and availability before summarizing.",
      },
      {
        name: "ElevenLabs",
        detail: "Natural-sounding AI voice narration for audio playback.",
      },
      {
        name: "Supabase",
        detail: "Google sign-in, summary history, and temporary private uploads.",
      },
      {
        name: "Tailwind CSS, Base UI & Motion",
        detail: "Responsive, accessible UI with smooth transitions.",
      },
    ],
    url: "https://tldwatch.vercel.app/",
    repo: "https://github.com/NicholasSalim/TLDWatch",
    screenshot: "/work/tldwatch.png",
    accent: "cobalt",
  },
  {
    slug: "swishwms",
    name: "SwishWMS",
    kind: "Warehouse Management System",
    blurb:
      "An internal warehouse operations platform for managing inbound receiving, outbound shipping, and real-time stock tracking.",
    features: [
      {
        title: "Inbound workflows",
        detail: "Purchase orders, delivery logs, receiving checks, discrepancies, GRNs, and rack putaway.",
      },
      {
        title: "Outbound fulfillment",
        detail: "Sales orders with stock reservation, pick lists, packing labels, dispatch, and POD.",
      },
      {
        title: "Barcode verification",
        detail: "Scan product and rack barcodes via camera or USB/Bluetooth scanner, with manual fallback.",
      },
      {
        title: "Inventory control",
        detail: "Approved stock adjustments, stock opname counts, location transfers, quarantine, and returns.",
      },
      {
        title: "Warehouses & role access",
        detail: "Manage warehouses, storage zones, products, suppliers, customers, and employee permissions.",
      },
      {
        title: "Reports, audit trail & bilingual UI",
        detail: "Operational reports with CSV export, tamper-proof activity logs, and Indonesian/English toggle.",
      },
    ],
    tech: [
      {
        name: "Next.js, React & TypeScript",
        detail: "Warehouse dashboard, workflows, and backend APIs.",
      },
      {
        name: "PostgreSQL & Prisma",
        detail: "Real-time stock balances and permanent movement and audit logs.",
      },
      {
        name: "ZXing",
        detail: "Camera barcode scanning during receiving and picking.",
      },
      {
        name: "Argon2id & DB Sessions",
        detail: "Employee login security and warehouse-scoped role permissions.",
      },
      {
        name: "Nodemailer & Sentry",
        detail: "Account activation emails and live production error tracking.",
      },
      {
        name: "Tailwind CSS & Zod",
        detail: "Operational UI styling and strict transaction validation.",
      },
    ],
    url: "https://swishwms.netlify.app/",
    repo: "https://github.com/NicholasSalim/SwishWMS",
    screenshot: "/work/swishwms.png",
    accent: "aqua",
  },
  {
    slug: "warroomstats",
    name: "WarRoomStats",
    kind: "API-driven stats dashboard",
    blurb:
      "A live stats viewer for Clash of Clans clans, wars, raid weekends, players, and leaderboards.",
    features: [
      {
        title: "Clan & player search",
        detail: "Look up any Clash of Clans clan or player instantly by tag or name.",
      },
      {
        title: "Clan war tracking",
        detail: "Live war status, Clan War League rounds, war logs, and capital raid weekends.",
      },
      {
        title: "Player profiles",
        detail: "Upgrade progress, recent battle armies, war stats, season standings, and achievements.",
      },
      {
        title: "Leaderboards",
        detail: "Browse top global and regional clans and players.",
      },
    ],
    tech: [
      {
        name: "Next.js, React & TypeScript",
        detail: "Fast server-rendered stat pages and official game API client.",
      },
      {
        name: "Upstash Redis",
        detail: "Caches live API responses and enforces per-IP rate limiting.",
      },
      {
        name: "Recharts",
        detail: "Interactive charts for war, raid, and progression metrics.",
      },
      {
        name: "Tailwind CSS, Base UI & Zod",
        detail: "Responsive dashboard layout and live API payload validation.",
      },
    ],
    url: "https://warroomstats-alpha.vercel.app/",
    repo: "https://github.com/NicholasSalim/WarRoomStats",
    screenshot: "/work/warroomstats.png",
    accent: "ocean",
  },
];

export const featuredProjects = projects.slice(0, FEATURED_COUNT);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
