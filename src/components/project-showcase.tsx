"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import type { Project } from "@/content/projects";
import { featuredProjects } from "@/content/projects";
import { Reveal, SpotlightCard } from "./motion-primitives";
import { ProjectPreviewModal } from "./project-preview-modal";

function CompactProjectCard({
  project,
  index,
  once,
  headingLevel = "h3",
  onPreview,
}: {
  project: Project;
  index: number;
  once?: boolean;
  headingLevel?: "h2" | "h3";
  onPreview: (project: Project) => void;
}) {
  const direction = index % 3 === 0 ? "from-left" : index % 3 === 1 ? "pop-in" : "from-right";
  const Heading = headingLevel;

  return (
    <Reveal direction={direction} delay={index * 0.08} once={once} className="h-full">
      <SpotlightCard
        accent={project.accent}
        className="group flex h-full flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5"
      >
        <button
          type="button"
          onClick={() => onPreview(project)}
          aria-label={`View ${project.name} preview`}
          className="relative block aspect-16/10 w-full cursor-zoom-in overflow-hidden border-b border-line bg-bg text-left focus-visible:outline-none"
        >
          <Image
            src={project.screenshot}
            alt={`${project.name} preview`}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-bg/35 opacity-0 backdrop-blur-[1.5px] transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex size-10 items-center justify-center rounded-full border border-ocean-bright/50 bg-bg/85 text-ocean-bright shadow-lg">
              <Maximize2 className="size-4" aria-hidden="true" />
            </span>
          </div>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <p className="font-mono text-xs text-ocean-bright">{project.kind}</p>
          <Heading className="mt-1.5 font-display text-2xl font-bold tracking-tight text-fg">
            {project.name}
          </Heading>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{project.blurb}</p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/live inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-bright transition-colors hover:underline"
            >
              <span>Live site</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <Link
              href={`/work/${project.slug}`}
              className="btn-kinetic group/detail inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-bg/65 px-4 py-1.5 text-xs font-semibold text-fg hover:border-ocean-bright/65 hover:text-ocean-bright"
            >
              <span>Details</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-200 group-hover/detail:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}

export function ProjectGrid({
  items,
  once,
  headingLevel = "h3",
}: {
  items: Project[];
  once?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const [preview, setPreview] = useState<Project | null>(null);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((project, index) => (
          <CompactProjectCard
            key={project.slug}
            project={project}
            index={index}
            once={once}
            headingLevel={headingLevel}
            onPreview={setPreview}
          />
        ))}
      </div>

      <ProjectPreviewModal project={preview} onClose={() => setPreview(null)} />
    </>
  );
}

export function ProjectShowcase() {
  return (
    <section id="work" className="scroll-mt-24 py-16 sm:py-24">
      <Reveal direction="from-top" className="mb-12">
        <h2 className="font-display text-[clamp(32px,4.2vw,52px)] leading-tight font-bold tracking-tight text-fg">
          What came out
        </h2>
        <p className="mt-3 max-w-[48ch] text-base text-muted">
          Here are some projects I&apos;ve worked on.
        </p>
      </Reveal>

      <ProjectGrid items={featuredProjects} />

      <Reveal direction="from-bottom" delay={0.08} className="mt-10 flex justify-center">
        <Link
          href="/work"
          className="btn-kinetic group inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel/80 px-6 py-3 text-sm font-medium text-fg backdrop-blur-md hover:border-ocean-bright/60 hover:text-ocean-bright"
        >
          View all projects
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </Reveal>
    </section>
  );
}
