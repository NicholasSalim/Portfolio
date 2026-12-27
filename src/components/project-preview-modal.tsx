"use client";

import Image from "next/image";
import { useEffect } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/content/projects";
import { EASE_OUT } from "./motion-primitives";

export function ProjectPreviewModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/85 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, transform: "scale(0.92)" }}
            animate={{ opacity: 1, transform: "scale(1)" }}
            exit={{ opacity: 0, transform: "scale(0.94)" }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[86vh] w-full max-w-[min(46rem,calc((86vh-4.5rem)*1.6))] flex-col overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-2xl"
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 py-3">
              <div>
                <h3 className="font-display text-base font-bold text-fg">{project.name}</h3>
                <p className="font-mono text-xs text-muted">{project.kind}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-ocean-bright/50 hover:text-fg"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-16/10 w-full bg-bg">
              <Image
                src={project.screenshot}
                alt={`${project.name} full preview`}
                fill
                sizes="(min-width: 768px) 736px, 100vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
