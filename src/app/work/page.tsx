import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, SpotlightCard } from "@/components/motion-primitives";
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

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <li key={p.slug} className="h-full">
              <Reveal
                direction={i % 3 === 0 ? "from-left" : i % 3 === 1 ? "pop-in" : "from-right"}
                delay={i * 0.06}
                once
                className="h-full"
              >
                <SpotlightCard
                  accent={p.accent}
                  className="group flex h-full flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5"
                >
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${p.name} live site`}
                    className="relative block aspect-16/10 overflow-hidden border-b border-line bg-bg"
                  >
                    <Image
                      src={p.screenshot}
                      alt={`${p.name} screenshot`}
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </a>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-xs text-ocean-bright">{p.kind}</p>
                    <h2 className="mt-1.5 font-display text-2xl font-bold text-fg">{p.name}</h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{p.blurb}</p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                      <a
                        href={p.url}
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
                        href={`/work/${p.slug}`}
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
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
