import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Store } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { featuredProjects, getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: `${p.title} — ${p.category} website developed by Tusar Ali at ${p.company}.` } : {};
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const others = featuredProjects.filter((f) => f.slug !== p.slug).slice(0, 3);
  return (
    <section className="wrap pt-32 pb-24" style={{ maxWidth: 960 }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/projects" className="btn-ghost !h-10 px-4 text-sm"><ArrowLeft size={16} /> Back to Projects</Link>
        <div className="flex gap-2">
          {p.featured && <span className="chip" style={{ borderColor: "var(--border-accent)", color: "var(--accent)" }}>Featured</span>}
          <span className="chip">{p.status}</span>
        </div>
      </div>
      <h1 className="font-mono2 mt-8 text-4xl leading-tight font-bold sm:text-5xl">{p.title}</h1>
      <p className="muted mt-3">{p.category} · Developed at {p.company}</p>
      <div className="card relative mt-8 aspect-[16/10] overflow-hidden" style={{ borderRadius: 24 }}>
        {p.image ? (
          <Image src={p.image} alt={`${p.title} website screenshot`} fill priority sizes="(max-width:960px) 100vw, 896px" className="object-cover object-top" />
        ) : (
          <span className="font-mono2 accent flex h-full items-center justify-center text-4xl font-bold" style={{ background: "var(--bg-soft)" }}>{p.title}</span>
        )}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
      <div className="mt-6 flex flex-wrap gap-3">
        {p.live && <a className="btn-primary" href={p.live} target="_blank" rel="noreferrer">Live Site <ExternalLink size={16} /></a>}
        {p.marketplace && <a className="btn-ghost" href={p.marketplace} target="_blank" rel="noreferrer"><Store size={16} /> Marketplace</a>}
        {p.github && <a className="btn-ghost" href={p.github} target="_blank" rel="noreferrer"><GithubIcon size={16} /> View Repository</a>}
      </div>
      <div className="mt-12">
        <h2 className="font-mono2 text-2xl font-bold">Project <span className="accent">Overview</span></h2>
        <p className="muted mt-4 leading-[1.8]">
          {p.title} is a {p.category.toLowerCase()} website developed at {p.company} using {p.tech.join(", ")}.
          The UI/Figma design was provided by the company/design team; my contribution was the complete
          development through to publishing.
        </p>
        <h3 className="font-mono2 mt-8 text-lg font-bold">What I built</h3>
        <ul className="muted mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Full {p.tech.join(" + ")} development from the provided design, pixel-perfect and responsive on all screen sizes.</li>
          <li>Clean, maintainable structure (Client-First naming on Webflow builds) so the site stays easy to update.</li>
          <li>Interactions and animation tuned for a premium feel without hurting load performance.</li>
          <li>Cross-device QA and publishing — the live site linked above is the shipped result.</li>
        </ul>
        <p className="faint mt-6 text-sm">Template ownership belongs to {p.company}; shown here as development work.</p>
      </div>
      <div className="hairline mt-16 pt-12">
        <h2 className="font-mono2 text-2xl font-bold">Other Featured <span className="accent">Projects</span></h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => <Reveal key={o.slug}><ProjectCard project={o} /></Reveal>)}
        </div>
      </div>
    </section>
  );
}
