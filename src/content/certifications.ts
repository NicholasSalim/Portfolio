// Every certification on the site. To add or replace one: drop an image in
// public/certificates/<slug>.png (or .jpg/.webp/.svg) and update the entry below.
// The first FEATURED_COUNT entries appear on the home page; all appear on /certifications.

export type Certification = {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
};

const FEATURED_COUNT = 3;

export const certifications: Certification[] = [
  {
    slug: "freecodecamp-backend-apis",
    title: "Back-End Development and APIs",
    issuer: "freeCodeCamp",
    date: "Dec 2026",
    image: "/certificates/freecodecamp-backend.png",
  },
  {
    slug: "vercel-nextjs-app-router",
    title: "Next.js App Router Fundamentals",
    issuer: "Vercel",
    date: "Oct 2026",
    image: "/certificates/vercel-nextjs.svg",
  },
  {
    slug: "gcp-cloud-sql-postgresql",
    title: "Create and Manage Cloud SQL for PostgreSQL Instances",
    issuer: "Google Cloud",
    date: "Skill Badge",
    image: "/certificates/gcp-cloud-sql.jpg",
  },
  {
    slug: "gcp-cloud-storage-apis",
    title: "Use APIs to work with Cloud Storage",
    issuer: "Google Cloud",
    date: "Skill Badge",
    image: "/certificates/gcp-cloud-storage.png",
  },
  {
    slug: "vercel-react-foundations",
    title: "React Foundations for Next.js",
    issuer: "Vercel",
    date: "Dec 2026",
    image: "/certificates/vercel-react-foundations.svg",
  },
];

export const featuredCertifications = certifications.slice(0, FEATURED_COUNT);
