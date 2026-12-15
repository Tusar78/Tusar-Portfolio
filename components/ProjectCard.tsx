import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/types";

// One project card, used on Home, /projects and detail "other featured".
export default function ProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1" style={{ boxShadow: "none" }}>
      <Link href={`/projects/${p.slug}`} className="relative block aspect-[2/1] overflow-hidden" aria-label={`${p.title} case study`}>
        {p.image ? (
          <Image src={p.image} alt={`${p.title} website screenshot`} fill sizes="(max-width:768px) 100vw, 352px"
            className="object-cover object-top transition duration-500 group-hover:scale-105" />
        ) : (
          <span className="font-mono2 flex h-full items-center justify-center text-3xl font-bold" style={{ background: "var(--bg-soft)", color: "var(--accent)" }}>{p.title}</span>
        )}
        <span className="chip absolute top-3 left-3" style={{ background: "rgba(0,0,0,.65)", color: "#fff", borderColor: "transparent" }}>
          {p.featured ? "Featured" : p.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono2 faint text-[11px] tracking-wider uppercase">{p.category} · Developed at {p.company}</p>
        <h3 className="font-mono2 mt-2 text-[17px] font-bold leading-snug">
          <Link href={`/projects/${p.slug}`} className="hover:underline">{p.title}</Link>
        </h3>
        <p className="muted mt-2 line-clamp-2 text-sm leading-relaxed">
          {p.category} website developed in {p.tech.join(", ")} — full development through to publishing.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="mt-auto flex items-center justify-between pt-5">
          <Link href={`/projects/${p.slug}`} className="accent flex items-center gap-1 text-sm font-semibold">View project <ArrowUpRight size={16} /></Link>
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live site`} className="icon-btn !h-10 !w-10"><ExternalLink size={15} /></a>
          )}
        </div>
      </div>
    </article>
  );
}
