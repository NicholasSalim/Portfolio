"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Code2, Compass, FileSearch, Rocket } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { EASE_OUT, Reveal } from "./motion-primitives";

const processSteps = [
  { id: "plan", label: "Plan", icon: Compass },
  { id: "analyze", label: "Analyze", icon: FileSearch },
  { id: "dev", label: "Dev", icon: Code2 },
  { id: "test", label: "Test", icon: CheckCircle2 },
  { id: "deploy", label: "Deploy", icon: Rocket },
];

function BuildProcessTrack() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % processSteps.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  const progressPct = (active / (processSteps.length - 1)) * 100;

  return (
    <div
      className="relative py-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Development process: Plan, Analyze, Dev, Test, Deploy"
    >
      {/* Background rail + animated ocean progress beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[28px] right-5 left-5 h-0.5 rounded-full bg-line sm:top-[34px] sm:right-7 sm:left-7"
      >
        <motion.div
          className="h-full origin-left rounded-full bg-gradient-to-r from-ocean via-ocean-bright to-aqua-bright shadow-[0_0_14px_rgba(77,166,255,0.85)]"
          animate={{ scaleX: reduced ? 1 : progressPct / 100 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        />
      </div>

      <ol className="relative grid grid-cols-5 gap-1.5 sm:gap-2">
        {processSteps.map((step, i) => {
          const Icon = step.icon;
          const isCurrent = i === active;
          const isReached = i <= active;

          return (
            <li
              key={step.id}
              onMouseEnter={() => setActive(i)}
              className="flex flex-col items-center text-center"
            >
              <motion.div
                animate={{
                  transform: isCurrent && !reduced ? "scale(1.1)" : "scale(1)",
                }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className={`relative flex size-11 items-center justify-center rounded-xl border backdrop-blur-md transition-colors duration-200 sm:size-14 sm:rounded-2xl ${
                  isCurrent
                    ? "border-ocean-bright bg-ocean/20 text-ocean-bright shadow-[0_0_28px_-4px_rgba(77,166,255,0.75)]"
                    : isReached
                      ? "border-ocean-bright/40 bg-panel/90 text-ocean-bright/85"
                      : "border-line bg-panel/75 text-muted"
                }`}
              >
                {isCurrent && !reduced && (
                  <motion.span
                    layoutId="process-active-ring"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="pointer-events-none absolute -inset-1 rounded-[18px] border border-ocean-bright/45"
                  />
                )}
                <Icon className="size-5" aria-hidden="true" />
              </motion.div>

              <span
                className={`mt-3 font-mono text-[11px] font-medium tracking-tight transition-colors duration-200 sm:text-xs ${
                  isCurrent ? "text-ocean-bright" : isReached ? "text-fg/85" : "text-muted"
                }`}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <Reveal direction="from-top">
        <h2 className="font-display text-[clamp(32px,4.2vw,52px)] leading-tight font-bold tracking-tight text-fg">
          About Me
        </h2>
      </Reveal>

      <div className="mt-6 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal direction="from-left" delay={0.08} className="lg:col-span-7">
          <p className="max-w-[54ch] text-lg leading-relaxed text-muted sm:text-xl">
            Hey, my name is <span className="font-semibold text-fg">{site.name}</span> — an IT
            graduate who&apos;s passionate about building and scaling web applications from the
            ground up. I enjoy turning ideas into reliable full-stack products, from interfaces and
            APIs to data modeling, security, and production deploys. Also experienced in agentic
            coding workflows to build faster without compromising code quality.
          </p>
        </Reveal>

        <Reveal direction="from-right" delay={0.14} className="lg:col-span-5">
          <BuildProcessTrack />
        </Reveal>
      </div>
    </section>
  );
}
