"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BadgeCheck, ChevronLeft, ChevronRight, Gauge, Quote } from "lucide-react";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonial";

// Hero proof card: rotates the testimonials from data/testimonial.ts.
export default function ProofCard() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const t = testimonials[i % testimonials.length];

  useEffect(() => {
    if (paused || reduce || testimonials.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, [paused, reduce]);

  const step = (d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length);

  return (
    <div className="relative mx-auto w-full max-w-[432px]"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="card relative p-6 sm:p-7" style={{ borderRadius: 20, boxShadow: "var(--shadow)" }}>
        <div className="flex items-center gap-3">
          <Image src={t.logo} alt={`${t.company} logo`} width={48} height={48}
            className="h-12 w-12 shrink-0 rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="font-mono2 truncate font-bold">{t.name}</p>
            <p className="muted truncate text-[13px]">{t.role}{t.role.includes(t.company) ? "" : ` at ${t.company}`}</p>
          </div>
          <Quote size={22} className="accent ml-auto shrink-0 opacity-70" aria-hidden />
        </div>

        <div className="relative mt-5 min-h-[132px] sm:min-h-[118px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote key={i} className="muted text-[15px] leading-relaxed italic"
              initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
              “{t.quote}”
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
          {site.stats.slice(1).map((s) => (
            <div key={s.label} className="rounded-xl px-2 py-3 text-center" style={{ background: "var(--well)" }}>
              <p className="font-mono2 accent text-lg font-bold">{s.value}</p>
              <p className="font-mono2 faint mt-1 text-[10px] tracking-wider uppercase">
                {s.label.replace("Projects developed", "Projects").replace("Live websites", "Live sites").replace("Lighthouse scores", "Lighthouse")}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex gap-1.5" role="tablist" aria-label="Testimonials">
            {testimonials.map((x, d) => (
              <button key={x.name} onClick={() => setI(d)} aria-label={`Show testimonial from ${x.name}`}
                className="flex h-8 items-center px-0.5">
                <span className="block h-1.5 rounded-full transition-all duration-300"
                  style={{ width: d === i ? 18 : 6, background: d === i ? "var(--accent)" : "var(--border)" }} />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => step(-1)} aria-label="Previous testimonial" className="icon-btn !h-10 !w-10 !rounded-lg"><ChevronLeft size={17} /></button>
            <button onClick={() => step(1)} aria-label="Next testimonial" className="icon-btn !h-10 !w-10 !rounded-lg"><ChevronRight size={17} /></button>
          </div>
        </div>
      </div>

      <div className="card absolute -top-5 right-2 flex items-center gap-2.5 px-3.5 py-2.5 sm:-right-4"
        style={{ borderRadius: 12, boxShadow: "var(--shadow)" }}>
        <BadgeCheck size={20} className="accent shrink-0" />
        <span className="text-[13px] leading-tight font-semibold">
          <span className="block">40+ Marketplace</span>
          <span className="muted block font-normal">templates developed</span>
        </span>
      </div>
      <div className="card absolute -bottom-5 left-2 flex items-center gap-2.5 px-3.5 py-2.5 sm:-left-4"
        style={{ borderRadius: 12, boxShadow: "var(--shadow)" }}>
        <Gauge size={20} className="accent shrink-0" />
        <span className="text-[13px] leading-tight font-semibold">
          <span className="block">90+ Lighthouse</span>
          <span className="muted block font-normal">performance scores</span>
        </span>
      </div>
    </div>
  );
}
