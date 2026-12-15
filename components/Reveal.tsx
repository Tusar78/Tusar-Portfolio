"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

// Smooth scroll-reveal wrapper (disabled for reduced-motion users).
// `from` lets blocks slide in from the left/right on wide screens;
// on narrow screens the sideways offset would push cards past the
// viewport edge, so it becomes a gentle rise instead.
export default function Reveal({
  children, delay = 0, from = "up", className,
}: {
  children: ReactNode; delay?: number; from?: "up" | "left" | "right"; className?: string;
}) {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const offset = !wide || from === "up"
    ? { x: 0, y: 28 }
    : from === "left" ? { x: -36, y: 0 } : { x: 36, y: 0 };
  return (
    <motion.div className={className}
      initial={reduce ? false : { opacity: 0, ...offset, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
