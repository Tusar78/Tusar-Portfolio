"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { Experience } from "@/lib/types";

// Professional Journey timeline.
// Desktop: alternating cards around a center line that fills with
// accent as you scroll. Mobile: same effect on a left rail.
//
// Active state: an item turns active once its top passes a trigger
// line at 68% of the viewport height and STAYS active while it is
// above that line (i.e. after you scroll past it). It only turns
// off again when you scroll back up above the trigger — so the
// highlight always matches scroll position in both directions.
// (The old whileInView band deactivated items as soon as they left
// the middle of the screen, which looked like a flicker/revert.)
const TRIGGER = 0.68;

function usePassedTrigger<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      setActive(el.getBoundingClientRect().top <= window.innerHeight * TRIGGER);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return { ref, active };
}

function TimelineItem({ job, index }: { job: Experience; index: number }) {
  const reduce = useReducedMotion();
  const { ref, active } = usePassedTrigger<HTMLDivElement>();
  const left = index % 2 === 0;
  const on = reduce || active;
  return (
    <div ref={ref} data-timeline-item data-active={on} className="relative">
      {/* node dot */}
      <span
        aria-hidden
        className="absolute top-8 left-[11px] z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full transition-all duration-350 md:left-[calc(50%-9px)]"
        style={{
          background: on ? "var(--accent)" : "var(--bg-soft)",
          transform: `scale(${on ? 1 : 0.55})`,
          border: "3px solid var(--bg)",
          boxShadow: on
            ? "0 0 0 5px color-mix(in srgb, var(--accent) 22%, transparent), 0 0 16px var(--glow)"
            : "0 0 0 3px color-mix(in srgb, var(--accent) 10%, transparent)",
        }}
      />
      <motion.div
        className={`pl-14 md:w-1/2 md:pl-0 ${left ? "md:pr-14" : "md:ml-auto md:pl-14"}`}
        initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <article
          className="card w-full p-6 transition-all duration-350 sm:p-7"
          style={
            on
              ? {
                  borderColor: "var(--border-accent)",
                  boxShadow: "var(--shadow)",
                }
              : { borderColor: "var(--border)", boxShadow: "none" }
          }
        >
          <div className="flex items-center gap-3.5">
            <Image
              src={job.logo}
              alt={`${job.company} logo`}
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0">
              <h3 className="font-mono2 truncate text-[17px] font-bold">
                {job.company}
              </h3>
              <p className="muted text-[13px] leading-snug">{job.role}</p>
            </div>
          </div>
          <span
            className="chip mt-4"
            style={{
              borderColor: "var(--border-accent)",
              color: "var(--accent)",
            }}
          >
            {job.period}
          </span>
          <ul className="muted mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {job.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </article>
      </motion.div>
    </div>
  );
}

export default function Timeline({ items }: { items: Experience[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Fill reaches the last dot as the timeline end approaches the
  // trigger line, and un-fills symmetrically scrolling back up.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 68%", "end 68%"],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  return (
    <div ref={ref} className="relative mt-14">
      {/* track */}
      <span
        aria-hidden
        className="absolute top-0 bottom-0 left-5 w-[3px] -translate-x-1/2 rounded-full md:left-1/2"
        style={{ background: "var(--border)" }}
      />
      {/* accent fill driven by scroll */}
      <motion.span
        aria-hidden
        data-timeline-fill
        className="absolute top-0 bottom-0 left-5 w-[3px] -translate-x-1/2 origin-top rounded-full md:left-1/2"
        style={{
          scaleY: reduce ? 1 : fill,
          background: "linear-gradient(var(--accent-strong), var(--accent))",
          boxShadow: "0 0 14px var(--glow)",
        }}
      />
      <div className="space-y-8 md:space-y-12">
        {items.map((job, i) => (
          <TimelineItem key={job.company} job={job} index={i} />
        ))}
      </div>
    </div>
  );
}
