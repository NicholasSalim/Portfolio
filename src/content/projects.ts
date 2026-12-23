// Every project on the site. To add one: add an entry here and drop a
// 1440x900 screenshot in public/work/<slug>.png. The order here is the order
// on the site; the first FEATURED_COUNT appear on the home page.

export type ProjectAccent = "ocean" | "cobalt" | "aqua";

export type ProjectTech = {
  name: string;
  detail: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  blurb: string;
  features: string[];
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
      "Structured condition reports: grading, inspection checks, battery health, warranty, and return window on every listing.",
      "Search and comparison: filter by category, brand, price, or condition, and compare up to 4 items side by side.",
      "Buyer-seller negotiation: send offers, chat directly, save favorites, and pin shipping addresses on a map.",
      "Escrow orders: payments are held safely until the buyer confirms the item, with returns, disputes, and refunds built in.",
      "Seller & admin portals: seller verification badges, payout requests, listing moderation, and dispute handling.",
      "Multi-language support: available in Indonesian and English with Rupiah pricing.",
    ],
    tech: [
      {
        name: "Next.js, React & TypeScript",
        detail: "Powers the bilingual storefront, seller dashboard, and backend APIs.",
      },
      {
        name: "PostgreSQL & Prisma",
        detail: "Stores product listings, condition reports, escrow orders, messages, and payouts.",
      },
      {
        name: "Midtrans",
        detail: "Handles online checkout payments and order settlement.",
      },
      {
        name: "Leaflet",
        detail: "Powers the interactive map for pinning and managing shipping addresses.",
      },
      {
        name: "Supabase Storage & Sharp",
        detail: "Optimizes and stores uploaded product photos and seller verification documents.",
      },
      {
        name: "Google OAuth & Nodemailer",
        detail: "Supports Google sign-in, email verification codes, and order notifications.",
      },
      {
        name: "Tailwind CSS & Zod",
        detail: "Delivers a responsive interface and validates all user submissions.",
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
      "Flexible inputs: summarize YouTube links, pasted text, or uploaded video, audio, PDF, and image files.",
      "Structured summaries: choose from three lengths with key points, timestamps or page references, and a quick verdict.",
      "Listen aloud: play summaries using built-in device voices or natural AI voices when signed in.",
      "Multi-language summaries: read in English, the video's original language, or translate into other languages.",
      "Public & private sharing: share YouTube summaries via a link while keeping uploaded files and text private.",
      "Guest access & history: try immediately without an account, or sign in with Google for higher daily limits and saved history.",
    ],
    tech: [
      {
        name: "Next.js, React & TypeScript",
        detail: "Runs the web interface, summary pages, and server APIs.",
      },
      {
        name: "Google Gemini",
        detail: "Analyzes videos, files, and text to generate structured summaries and translations.",
      },
      {
        name: "YouTube Data API",
        detail: "Checks video length and availability before generating a summary.",
      },
      {
        name: "ElevenLabs",
        detail: "Generates natural-sounding AI voice narration for audio playback.",
      },
      {
        name: "Supabase",
        detail: "Manages Google sign-in, saved summary history, and temporary private file uploads.",
      },
      {
        name: "Tailwind CSS, Base UI & Motion",
        detail: "Creates a clean, accessible interface with smooth transitions.",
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
      "Inbound workflows: purchase orders, delivery logging, receiving checks, discrepancy handling, GRN confirmation, and rack putaway.",
      "Outbound workflows: sales orders with stock reservation, pick lists, packing with labels, dispatch notes, and Proof of Delivery.",
      "Barcode verification: scan product and rack barcodes using a camera or USB/Bluetooth scanner, with manual fallback.",
      "Inventory control: stock adjustments with approval, stock opname (cycle counts), location transfers, quarantine, and returns.",
      "Warehouse & role management: manage warehouses, storage zones, products, suppliers, customers, and role-based employee access.",
      "Reports & audit trail: operational reports with CSV export, print views, and tamper-proof activity logs.",
      "Multi-language support: switch seamlessly between Indonesian and English.",
    ],
    tech: [
      {
        name: "Next.js, React & TypeScript",
        detail: "Powers the full warehouse dashboard, workflows, and backend APIs.",
      },
      {
        name: "PostgreSQL & Prisma",
        detail: "Tracks real-time stock balances, order workflows, and permanent movement and audit logs.",
      },
      {
        name: "ZXing",
        detail: "Enables barcode scanning directly through a phone or webcam during receiving and picking.",
      },
      {
        name: "Argon2id & Database Sessions",
        detail: "Secures employee accounts, login sessions, and warehouse-specific role permissions.",
      },
      {
        name: "Nodemailer & Sentry",
        detail: "Sends employee account activation and password reset emails, and monitors live errors.",
      },
      {
        name: "Tailwind CSS & Zod",
        detail: "Builds a clean operational UI and validates every warehouse transaction.",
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
      "Clan & player search: look up any clan or player instantly by tag or name.",
      "Clan war tracking: view live war status, Clan War League rounds, war logs, and capital raid weekends.",
      "Player profiles: inspect upgrade progress, recent battle armies, war stats, season standings, and achievements.",
      "Leaderboards: browse top global and regional clans and players.",
    ],
    tech: [
      {
        name: "Next.js, React & TypeScript",
        detail: "Renders fast server-side stats pages and connects securely to the official Clash of Clans API.",
      },
      {
        name: "Upstash Redis",
        detail: "Caches live game data so repeat searches load quickly and protects the app with rate limiting.",
      },
      {
        name: "Recharts",
        detail: "Visualizes war, raid, and player progress metrics with interactive charts.",
      },
      {
        name: "Tailwind CSS, Base UI & Zod",
        detail: "Provides a responsive dashboard layout and validates live API data.",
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
