"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";

// Round Dark/White toggle: icon rotates/fades smoothly on click.
// Choice saved in localStorage; layout script applies it pre-paint.
export default function ThemeToggle() {
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const reduce = useReducedMotion();
  useEffect(() => {
    setMode(document.documentElement.dataset.mode === "light" ? "light" : "dark");
  }, []);
  const toggle = () => {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.dataset.mode = next;
    localStorage.setItem("theme-mode", next);
  };
  return (
    <button onClick={toggle} aria-label={mode === "dark" ? "Switch to white mode" : "Switch to dark mode"}
      aria-pressed={mode === "light"}
      className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border transition hover:scale-105"
      style={{ borderColor: "var(--border-accent)", background: "color-mix(in srgb, var(--accent) 10%, transparent)", color: "var(--accent)" }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={mode} className="flex"
          initial={reduce ? false : { opacity: 0, rotate: -70, scale: 0.6, y: 6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, rotate: 70, scale: 0.6, y: -6 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}>
          {mode === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
