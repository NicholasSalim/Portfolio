"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Reveal, SpotlightCard } from "./motion-primitives";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    if (!site.email) return;
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <Reveal direction="pop-in">
        <SpotlightCard accent="ocean" className="p-5 sm:p-11">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal direction="from-left" delay={0.08} className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-ocean-bright/35 bg-ocean/15 px-3 py-1 font-mono text-xs text-ocean-bright">
                <span className="size-1.5 rounded-full bg-ocean-bright" aria-hidden="true" />
                {site.availability}
              </div>

              <h2 className="mt-5 font-display text-[clamp(32px,4.5vw,56px)] leading-[1.04] font-bold tracking-tight text-fg">
                Get in touch
              </h2>

              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-muted">
                Open to work opportunities in Indonesia and remote. Feel free to reach out by email
                or connect on LinkedIn.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {site.email && (
                  <>
                    <a
                      href={`mailto:${site.email}`}
                      className="btn-kinetic group/mail inline-flex items-center gap-2 rounded-full bg-ocean px-5 py-3 text-sm font-semibold text-ocean-ink shadow-[0_8px_28px_-8px_rgba(29,116,232,0.75)] hover:shadow-[0_12px_34px_-6px_rgba(77,166,255,0.85)]"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                      Email me
                      <ArrowUpRight
                        className="size-4 transition-transform duration-200 group-hover/mail:translate-x-0.5 group-hover/mail:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="btn-kinetic inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg/60 px-4 py-3 font-mono text-xs text-fg hover:border-ocean-bright/60 hover:text-ocean-bright"
                    >
                      {copied ? (
                        <>
                          <Check className="size-3.5 text-ocean-bright" aria-hidden="true" />
                          Copied address
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5 text-muted" aria-hidden="true" />
                          {site.email}
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </Reveal>

            <Reveal direction="from-right" delay={0.14} className="lg:col-span-6">
              <ul className="divide-y divide-line border-y border-line">
                <li>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-ocean-bright"
                  >
                    <GitHubIcon className="size-5 shrink-0 text-fg transition-colors group-hover:text-ocean-bright sm:size-6" />
                    <span className="truncate text-sm text-muted transition-colors group-hover:text-ocean-bright sm:text-lg">
                      github.com/{site.githubHandle}
                    </span>
                  </a>
                </li>

                {site.linkedin && (
                  <li>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-ocean-bright"
                    >
                      <LinkedInIcon className="size-5 shrink-0 text-fg transition-colors group-hover:text-ocean-bright sm:size-6" />
                      <span className="truncate text-sm text-muted transition-colors group-hover:text-ocean-bright sm:text-lg">
                        linkedin.com/in/nicholas-salim
                      </span>
                    </a>
                  </li>
                )}
              </ul>
            </Reveal>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
