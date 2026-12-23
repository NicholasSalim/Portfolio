import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { Reveal, SpotlightCard } from "@/components/motion-primitives";
import { getProjectBySlug, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.name,
    description: project.blurb,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="relative">
      <div className="bg-kinetic-grid pointer-events-none absolute inset-x-0 top-0 h-96 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <article className="relative mx-auto max-w-5xl px-4 pt-12 pb-24 sm:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ocean-bright"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back
        </Link>

        {/* Header */}
        <Reveal direction="from-top" once className="mt-6">
          <p className="font-mono text-xs font-medium text-ocean-bright">{project.kind}</p>
          <h1 className="mt-2 font-display text-[clamp(38px,5.2vw,68px)] leading-[1.04] font-bold tracking-tight text-fg">
            {project.name}
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted">{project.blurb}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic group inline-flex items-center gap-2 rounded-full bg-ocean px-6 py-3 text-sm font-semibold text-ocean-ink shadow-[0_8px_26px_-8px_rgba(29,116,232,0.75)]"
            >
              <span>Live site</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel/80 px-5 py-3 text-sm font-semibold text-fg hover:border-ocean-bright/60 hover:text-ocean-bright"
            >
              <GitHubIcon className="size-4" />
              <span>GitHub</span>
            </a>
          </div>
        </Reveal>

        {/* Preview Image */}
        <Reveal direction="pop-in" delay={0.08} once className="mt-10">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} live site`}
            className="bento-card group block overflow-hidden rounded-2xl p-3"
          >
            <div className="mb-2.5 flex items-center justify-between px-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-fg/20" />
                <span className="size-2.5 rounded-full bg-fg/20" />
                <span className="size-2.5 rounded-full bg-fg/20" />
              </div>
              <span className="truncate font-mono text-xs text-muted">
                {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </span>
              <ArrowUpRight className="size-3.5 text-muted" aria-hidden="true" />
            </div>
            <div className="relative aspect-16/10 overflow-hidden rounded-xl border border-line bg-bg">
              <Image
                src={project.screenshot}
                alt={`${project.name} application screenshot`}
                fill
                priority
                sizes="(min-width: 1024px) 960px, 100vw"
                className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
              />
            </div>
          </a>
        </Reveal>

        {/* Key Features & Tech Used */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal direction="from-left" delay={0.06} once>
            <SpotlightCard accent={project.accent} className="h-full p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
                Key Features
              </h2>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-fg/90">
                {project.features.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-ocean-bright"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          <Reveal direction="from-right" delay={0.1} once>
            <SpotlightCard accent={project.accent} className="h-full p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Cpu className="size-5 text-ocean-bright" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
                  Tech Used
                </h2>
              </div>
              <dl className="mt-5 space-y-4">
                {project.tech.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-line bg-bg/55 p-3.5"
                  >
                    <dt className="font-mono text-xs font-semibold text-ocean-bright">
                      {item.name}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </Reveal>
        </div>
      </article>
    </div>
  );
}
