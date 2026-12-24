"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  DEFAULT_THEME,
  THEME_ATTRIBUTE,
  THEME_STORAGE_KEY,
  syncFavicon,
  type Theme,
} from "@/lib/theme";
import { EASE_OUT } from "./motion-primitives";

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [THEME_ATTRIBUTE],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): Theme {
  const attr = document.documentElement.getAttribute(THEME_ATTRIBUTE);
  return attr === "light" ? "light" : "dark";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => DEFAULT_THEME);
  const isLight = theme === "light";

  function toggleTheme() {
    const next: Theme = isLight ? "dark" : "light";
    document.documentElement.setAttribute(THEME_ATTRIBUTE, next);
    syncFavicon(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="btn-kinetic relative inline-flex size-10 items-center justify-center rounded-full border border-line-strong bg-panel/85 text-fg shadow-sm backdrop-blur-md hover:border-ocean-bright/70 hover:text-ocean-bright"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isLight ? (
          <motion.span
            key="moon"
            initial={{ opacity: 0, transform: "rotate(-45deg) scale(0.7)" }}
            animate={{ opacity: 1, transform: "rotate(0deg) scale(1)" }}
            exit={{ opacity: 0, transform: "rotate(45deg) scale(0.7)" }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <Moon className="size-5 text-ocean-bright" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ opacity: 0, transform: "rotate(45deg) scale(0.7)" }}
            animate={{ opacity: 1, transform: "rotate(0deg) scale(1)" }}
            exit={{ opacity: 0, transform: "rotate(-45deg) scale(0.7)" }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <Sun className="size-5 text-ocean-bright" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
