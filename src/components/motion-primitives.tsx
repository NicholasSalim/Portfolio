"use client";

import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export type RevealDirection =
  | "from-left"
  | "from-right"
  | "from-top"
  | "from-bottom"
  | "pop-in"
  | "none";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  once?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "from-bottom",
  once = false,
}: RevealProps) {
  const reduced = useReducedMotion();

  const initialTransform =
    reduced || direction === "none"
      ? "translate3d(0px, 0px, 0px) scale(1)"
      : direction === "from-left"
        ? "translate3d(-88px, 0px, 0px) scale(0.98)"
        : direction === "from-right"
          ? "translate3d(88px, 0px, 0px) scale(0.98)"
          : direction === "from-top"
            ? "translate3d(0px, -56px, 0px) scale(0.97)"
            : direction === "pop-in"
              ? "translate3d(0px, 36px, 0px) scale(0.88)"
              : "translate3d(0px, 68px, 0px) scale(0.97)";

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, transform: initialTransform }}
      whileInView={{ opacity: 1, transform: "translate3d(0px, 0px, 0px) scale(1)" }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: reduced ? 0.18 : 0.72, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

type SpotlightAccent = "ocean" | "cobalt" | "aqua";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  accent?: SpotlightAccent;
};

const accentGlow: Record<SpotlightAccent, string> = {
  ocean: "rgba(29, 116, 232, 0.16)",
  cobalt: "rgba(59, 108, 246, 0.16)",
  aqua: "rgba(14, 165, 233, 0.16)",
};

export function SpotlightCard({ children, className = "", accent = "ocean" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onPointerLeave={() => setPos((p) => (p.active ? { ...p, active: false } : p))}
      className={`bento-card overflow-hidden rounded-[22px] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, ${accentGlow[accent]}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
