"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

// Animated number counter: counts up when scrolled into view.
// Accepts values like "4+", "63", "90+".
export default function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) { ref.current.textContent = value; return; }
    const controls = animate(0, target, {
      duration: 1.4, ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`; },
    });
    return () => controls.stop();
  }, [inView, reduce, target, suffix, value]);

  return <span ref={ref} className={className}>{reduce ? value : `0${suffix}`}</span>;
}
