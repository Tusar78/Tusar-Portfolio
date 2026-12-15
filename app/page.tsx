import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import Link from "next/link";
import {
  ArrowRight, ChevronRight, Code2, Database, Gauge, LayoutTemplate,
  Mail, Rocket, Sparkles,
} from "lucide-react";
import ProofCard from "@/components/ProofCard";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { site } from "@/data/site";
import { expertise, marqueeSkills } from "@/data/skills";
import { featuredProjects } from "@/data/projects";
import CountUp from "@/components/CountUp";
import Testimonials from "@/components/Testimonials";

const icons: Record<string, React.ReactNode> = {
  LayoutTemplate: <LayoutTemplate size={24} />, Database: <Database size={24} />,
  Sparkles: <Sparkles size={24} />, Gauge: <Gauge size={24} />,
  Code2: <Code2 size={24} />, Rocket: <Rocket size={24} />,
};

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="glow-bg relative flex items-center pt-32 pb-24 lg:min-h-screen lg:pt-16 lg:pb-20">
        <div className="wrap grid grid-cols-1 w-full items-center gap-20 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <div>
            <span className="chip !h-8 px-3.5" style={{ borderColor: "var(--border-accent)", color: "var(--accent)" }}>
              <span className="pulse-dot mr-2 inline-block h-2 w-2 rounded-full" style={{ background: "var(--accent)" }} />
              {site.availability}
            </span>
            <h1 className="font-mono2 mt-7 text-[44px] leading-[1.08] font-bold sm:text-6xl lg:text-7xl">
              {site.firstName} <span className="accent">{site.lastName}</span>
            </h1>
            <p className="font-mono2 mt-6 max-w-xl text-lg leading-snug font-bold sm:text-xl">
              {site.role} crafting <span className="accent">high-converting</span> &amp; elegant digital experiences.
            </p>
            <p className="muted mt-4 max-w-[540px] text-base leading-[1.75] sm:text-[17px]">{site.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/projects" className="btn-primary">View Projects <ArrowRight size={17} /></Link>
              <Link href="/contact" className="btn-ghost">Get in Touch</Link>
            </div>
            <div className="mt-8 flex gap-3">
              <a className="icon-btn !h-11 !w-11" href={site.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon size={18} /></a>
              <a className="icon-btn !h-11 !w-11" href={site.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon size={18} /></a>
              <a className="icon-btn !h-11 !w-11" href={`mailto:${site.email}`} aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>
          <ProofCard />
        </div>
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex" aria-hidden>
          <span className="font-mono2 faint text-[10px] tracking-[.25em] uppercase">Scroll</span>
          <span className="scroll-line block h-10 w-px" style={{ background: "var(--accent)" }} />
        </div>
      </section>

      {/* ---------- SKILLS MARQUEE ---------- */}
      <div className="hairline overflow-hidden py-5" style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }} aria-label="Skills">
        <div className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
            <span key={i} className="font-mono2 muted flex items-center gap-10 text-[15px] whitespace-nowrap">
              {s} <span className="accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ---------- ABOUT PREVIEW ---------- */}
      <section className="wrap grid grid-cols-1 items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <Reveal>
          <p className="eyebrow">About Me</p>
          <h2 className="font-mono2 mt-3 max-w-md text-[32px] leading-[1.18] font-bold text-balance sm:text-4xl">
            Building the web, one layer <span className="accent">at a time</span>
          </h2>
          <p className="muted mt-6 text-base leading-[1.75] sm:text-[17px]">
            I&apos;m a frontend developer based in Dhaka, Bangladesh, specialising in Webflow development
            and modern JavaScript interfaces. For four years at Basecom and project-based work at Onixlab,
            I turned provided UI/Figma designs into published, client-ready websites.
          </p>
          <p className="muted mt-4 text-base leading-[1.75] sm:text-[17px]">
            From pixel-perfect layouts and CMS structures to GSAP animation and 90+ Lighthouse performance —
            I care about clean structure, honest communication and shipping work that holds up in production.
          </p>
          <Link href="/about" className="accent font-mono2 mt-6 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4">
            More about me <ChevronRight size={16} />
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            {site.stats.map((s) => (
              <div key={s.label} className="card p-5 transition hover:-translate-y-1 sm:p-6">
                <p className="font-mono2 accent text-[32px] leading-none font-bold sm:text-4xl">
                  <CountUp value={s.value} />
                </p>
                <p className="muted mt-2.5 text-[13px] leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------- EXPERTISE ---------- */}
      <section className="hairline">
        <div className="wrap py-24 lg:py-28">
          <Reveal><SectionHeader eyebrow="What I Do" title="My" accentWord="Expertise" center /></Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.05}>
                <article className="card flex h-full flex-col p-7 transition hover:-translate-y-1" style={{ minHeight: 264 }}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl accent"
                    style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)" }}>{icons[e.icon]}</span>
                  <h3 className="font-mono2 mt-5 text-lg font-bold">{e.title}</h3>
                  <p className="muted mt-2.5 flex-1 text-sm leading-relaxed">{e.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{e.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED PROJECTS ---------- */}
      <section className="hairline">
        <div className="wrap py-24 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader eyebrow="Portfolio" title="Featured" accentWord="Projects" />
            <Link href="/projects" className="accent font-mono2 flex items-center gap-1.5 text-sm font-semibold">
              All projects <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.slice(0, 6).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.05}><ProjectCard project={p} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIAL ---------- */}
      <section className="hairline">
        <div className="wrap py-24 lg:py-28">
          <SectionHeader eyebrow="Testimonials" title="What Clients" accentWord="Say" center />
          <Testimonials />
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="hairline">
        <div className="wrap py-24 lg:py-28">
          <Reveal>
            <div className="card glow-bg mx-auto max-w-[900px] px-6 py-14 text-center sm:px-10" style={{ borderRadius: 24, borderColor: "var(--border-accent)" }}>
              <span className="chip" style={{ borderColor: "var(--border-accent)", color: "var(--accent)" }}>Let&apos;s build something</span>
              <h2 className="font-mono2 mx-auto mt-5 max-w-xl text-[32px] leading-[1.18] font-bold text-balance sm:text-5xl">
                Have a project in mind? <span className="accent">Let&apos;s make it real.</span>
              </h2>
              <p className="muted mx-auto mt-4 max-w-xl leading-relaxed">
                I&apos;m open to Webflow builds, frontend projects and agency collaboration.
              </p>
              <Link href="/contact" className="btn-primary mt-8 !h-14 px-8">Start a conversation <ArrowRight size={17} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
