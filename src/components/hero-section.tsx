"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, MapPin } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { MedanGlobe } from "./medan-globe";
import { Reveal } from "./motion-primitives";

const TYPEWRITER_TEXT = "Here to help build and scale web apps.";

function HeroTypewriter() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;

    let delay = deleting ? 32 : 58;
    if (!deleting && count === TYPEWRITER_TEXT.length) {
      delay = 1800;
    } else if (deleting && count === 0) {
      delay = 450;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (count < TYPEWRITER_TEXT.length) {
          setCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (count > 0) {
        setCount((c) => c - 1);
      } else {
        setDeleting(false);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [count, deleting, reduced]);

  const displayed = reduced ? TYPEWRITER_TEXT : TYPEWRITER_TEXT.slice(0, count);

  return (
    <p
      className="mt-5 min-h-[1.75em] font-mono text-base tracking-tight text-muted sm:text-lg"
      aria-label={TYPEWRITER_TEXT}
    >
      <span>{displayed}</span>
      {!reduced && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] animate-pulse bg-ocean-bright"
        />
      )}
    </p>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* Architectural dot grid */}
      <div
        aria-hidden="true"
        className="bg-kinetic-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_50%_30%,black_40%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-8 sm:pt-20 sm:pb-20 lg:px-12 lg:pt-28 lg:pb-24">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          {/* Left column — Clean Identity */}
          <div className="max-w-xl lg:col-span-6">
            <Reveal direction="from-left" delay={0}>
              <h1 className="font-display text-[clamp(38px,4.8vw,64px)] leading-[1.1] font-bold tracking-tight text-fg">
                Hi, I&apos;m {site.name},{" "}
                <span className="text-ocean-bright">a Full Stack Developer</span>
              </h1>
            </Reveal>

            <Reveal direction="from-left" delay={0.08}>
              <HeroTypewriter />
            </Reveal>

            <Reveal direction="from-left" delay={0.16}>
              <div className="mt-9 inline-flex items-center gap-2 font-mono text-sm text-muted">
                <MapPin className="size-4 text-ocean-bright" aria-hidden="true" />
                <span>{site.location}</span>
              </div>
            </Reveal>
          </div>

          {/* Right column — Interactive 3D Medan Globe */}
          <Reveal
            direction="from-right"
            delay={0.1}
            className="w-full lg:col-span-6 lg:flex lg:justify-end"
          >
            <MedanGlobe />
          </Reveal>
        </div>

        {/* Scroll cue */}
        <div className="mt-12 flex justify-center sm:mt-16">
          <Link
            href="/#about"
            aria-label="About Me"
            className="inline-flex p-2 text-ocean-bright transition-opacity hover:opacity-80"
          >
            <ArrowDown className="animate-scroll-nudge size-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
