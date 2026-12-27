import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { ProjectGrid } from "@/components/project-showcase";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Works",
  description: "Every project, from idea to production.",
  alternates: { canonical: "/work" },
};

export default function WorkIndex() {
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
            All work
          </h1>
          <p className="mt-3 max-w-[44ch] text-base text-muted">
            Here are some projects I&apos;ve worked on.
          </p>
        </Reveal>

        <div className="mt-12">
          <ProjectGrid items={projects} once headingLevel="h2" />
        </div>
      </div>
    </div>
  );
}
