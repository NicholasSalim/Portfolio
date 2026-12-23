import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CertificationsGrid } from "@/components/certifications-section";
import { Reveal } from "@/components/motion-primitives";
import { certifications } from "@/content/certifications";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Verified certifications and credentials.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsIndex() {
  return (
    <div className="relative">
      <div className="bg-kinetic-grid pointer-events-none absolute inset-x-0 top-0 h-80 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-24 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ocean-bright"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back
        </Link>

        <Reveal direction="from-top" once>
          <h1 className="mt-5 font-display text-[clamp(38px,5vw,68px)] leading-none font-bold tracking-tight text-fg">
            Certifications
          </h1>
          <p className="mt-3 max-w-[48ch] text-base text-muted">
            A few accomplishments and credentials from my dev journey.
          </p>
        </Reveal>

        <div className="mt-12">
          <CertificationsGrid items={certifications} />
        </div>
      </div>
    </div>
  );
}
