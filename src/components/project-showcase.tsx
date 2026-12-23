"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { featuredProjects } from "@/content/projects";
import { Reveal, SpotlightCard } from "./motion-primitives";

function CompactProjectCard({ project, index }: { project: Project; index: number }) {
  const direction = index % 3 === 0 ? "from-left" : index % 3 === 1 ? "pop-in" : "from-right";

  return (
    <Reveal direction={direction} delay={index * 0.08} className="h-full">
      <SpotlightCard
        accent={project.accent}
        className="group flex h-full flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5"
      >
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} live site`}
          className="relative block aspect-16/10 overflow-hidden border-b border-line bg-bg"
        >
          <Image
            src={project.screenshot}
            alt={`${project.name} preview`}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </a>

        <div className="flex flex-1 flex-col p-5">
          <p className="font-mono text-xs text-ocean-bright">{project.kind}</p>
          <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-fg">
            {project.name}
          </h3>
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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project, index) => (
          <CompactProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>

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
