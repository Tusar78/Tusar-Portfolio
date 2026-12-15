import Image from "next/image";
import { Quote } from "lucide-react";
import Reveal from "./Reveal";
import { testimonials } from "@/data/testimonial";

// Testimonial cards (data/testimonial.ts). No star ratings —
// only the words and names Tusar provided.
export default function Testimonials() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
      {testimonials.map((t, i) => (
        <Reveal key={t.name + t.company} delay={i * 0.08} className="h-full min-w-0">
          <figure className="card flex h-full w-full min-w-0 flex-col p-6 transition hover:-translate-y-1 sm:p-7"
            style={{ borderColor: "var(--border)" }}>
            <Quote size={24} className="accent" aria-hidden />
            <blockquote className="muted mt-4 flex-1 text-[15px] leading-[1.75]">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t pt-5" style={{ borderColor: "var(--border)" }}>
              <Image src={t.logo} alt={`${t.company} logo`} width={44} height={44}
                className="h-11 w-11 shrink-0 rounded-lg object-cover" />
              <span className="min-w-0">
                <span className="font-mono2 block truncate text-[15px] font-bold">{t.name}</span>
                <span className="muted block truncate text-[13px]">
                  {t.role}{t.role.includes(t.company) ? "" : ` at ${t.company}`}
                </span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
