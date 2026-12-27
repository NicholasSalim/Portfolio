"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  featuredCertifications,
  type Certification,
} from "@/content/certifications";
import { EASE_OUT, Reveal, SpotlightCard } from "./motion-primitives";

export function CertificationsGrid({ items }: { items: Certification[] }) {
  const [preview, setPreview] = useState<Certification | null>(null);

  useEffect(() => {
    if (!preview) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [preview]);

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((cert, i) => (
          <li key={cert.slug}>
            <Reveal
              direction={i % 3 === 0 ? "from-left" : i % 3 === 1 ? "pop-in" : "from-right"}
              delay={i * 0.08}
              className="h-full"
            >
              <SpotlightCard
                accent={i % 3 === 0 ? "ocean" : i % 3 === 1 ? "cobalt" : "aqua"}
                className="group flex h-full flex-col transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1.5"
              >
                <button
                  type="button"
                  onClick={() => setPreview(cert)}
                  aria-label={`View ${cert.title} certificate`}
                  className="relative aspect-[10/7] w-full overflow-hidden border-b border-line bg-bg/90 text-left focus-visible:outline-none"
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-1.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-bg/35 opacity-0 backdrop-blur-[1.5px] transition-opacity duration-200 group-hover:opacity-100">
                    <span className="inline-flex size-10 items-center justify-center rounded-full border border-ocean-bright/50 bg-bg/85 text-ocean-bright shadow-lg">
                      <Maximize2 className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-ocean-bright">
                    <span className="truncate">{cert.issuer}</span>
                    <span className="shrink-0 text-muted">{cert.date}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-fg">
                    {cert.title}
                  </h3>
                </div>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Lightbox preview modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={preview.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, transform: "scale(0.92)" }}
              animate={{ opacity: 1, transform: "scale(1)" }}
              exit={{ opacity: 0, transform: "scale(0.94)" }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[86vh] w-full max-w-[min(46rem,calc((86vh-4.5rem)*10/7))] flex-col overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
                <div>
                  <h3 className="font-display text-base font-bold text-fg">{preview.title}</h3>
                  <p className="font-mono text-xs text-muted">
                    {preview.issuer} · {preview.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-ocean-bright/50 hover:text-fg"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
              <div className="relative aspect-[10/7] w-full bg-bg">
                <Image
                  src={preview.image}
                  alt={`${preview.title} certificate full preview`}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="scroll-mt-24 py-16 sm:py-24">
      <Reveal direction="from-left" className="mb-12">
        <h2 className="font-display text-[clamp(32px,4.2vw,52px)] leading-tight font-bold tracking-tight text-fg">
          Certifications
        </h2>
        <p className="mt-3 max-w-[48ch] text-base text-muted">
          A few accomplishments and credentials from my dev journey.
        </p>
      </Reveal>

      <CertificationsGrid items={featuredCertifications} />

      <Reveal direction="from-bottom" delay={0.1} className="mt-10 flex justify-center">
        <Link
          href="/certifications"
          className="btn-kinetic group inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel/80 px-6 py-3 text-sm font-medium text-fg backdrop-blur-md hover:border-ocean-bright/60 hover:text-ocean-bright"
        >
          View more certifications
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </Reveal>
    </section>
  );
}
