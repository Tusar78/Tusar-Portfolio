import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { site } from "@/data/site";
import { education, experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import Timeline from "@/components/Timeline";
import { Code2, Gauge, LayoutTemplate, Wrench } from "lucide-react";

export const metadata: Metadata = { title: "About", description: `About ${site.name} — ${site.role} based in ${site.location}.` };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Me" title="About" accentWord="Tusar"
        sub="Four years of frontend and Webflow development, built on honest work and published results." />
      <section className="wrap pb-24" style={{ maxWidth: 1024 }}>
        {/* Profile card */}
        <Reveal>
          <div className="card grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-[280px_1fr]">
            <div className="relative">
              <Image src={site.photo} alt={`${site.name} portrait`} width={560} height={560}
                className="aspect-square w-full rounded-2xl object-cover" priority />
              <span className="chip absolute bottom-3 left-3" style={{ background: "rgba(0,0,0,.65)", color: "#fff", borderColor: "transparent" }}>
                <span className="pulse-dot mr-2 inline-block h-2 w-2 rounded-full" style={{ background: "#4ade80" }} />{site.availability}
              </span>
            </div>
            <div>
              <h2 className="font-mono2 text-3xl font-bold">{site.name}</h2>
              <p className="accent font-mono2 mt-1 font-semibold">{site.role}</p>
              <dl className="mt-5 space-y-2.5 text-sm">
                <div className="flex gap-2"><dt className="faint flex items-center gap-1.5"><MapPin size={15} /> Location</dt><dd className="font-medium">{site.location}</dd></div>
                <div className="flex gap-2"><dt className="faint flex items-center gap-1.5"><Briefcase size={15} /> Experience</dt><dd className="font-medium">4+ years · 64 projects · 39 live</dd></div>
                <div className="flex gap-2"><dt className="faint flex items-center gap-1.5"><Mail size={15} /> Email</dt>
                  <dd><a className="font-medium hover:underline" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              </dl>
              <p className="muted mt-5 leading-relaxed">
                I specialise in turning provided UI/Figma designs into fast, responsive, published websites —
                Webflow builds with CMS and Finsweet Attributes, GSAP animation, and React frontends.
                My contribution on portfolio projects is the full development through to publishing;
                design is provided by the company or design team.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-primary">Work with me <ArrowRight size={16} /></Link>
                <Link href="/projects" className="btn-ghost">View Projects</Link>
                <a className="icon-btn" href={site.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon size={18} /></a>
                <a className="icon-btn" href={site.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon size={18} /></a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Professional journey timeline */}
        <div className="mt-24">
          <SectionHeader eyebrow="Career" title="Professional" accentWord="Journey" center />
          <Timeline items={experience} />
        </div>

        {/* Skills */}
        <div className="mt-24">
          <SectionHeader eyebrow="Skills" title="Tools of" accentWord="the Trade" center />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={(i % 2) * 0.07} className="h-full">
                <article className="card h-full p-6 transition hover:-translate-y-1 sm:p-7">
                  <span className="accent flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)" }}>
                    {g.icon === "LayoutTemplate" ? <LayoutTemplate size={24} /> : g.icon === "Code2" ? <Code2 size={24} /> : g.icon === "Gauge" ? <Gauge size={24} /> : <Wrench size={24} />}
                  </span>
                  <h3 className="font-mono2 mt-5 text-lg font-bold">{g.title}</h3>
                  <p className="muted mt-2 text-sm leading-relaxed">{g.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {g.skills.map((sk) => (
                      <span key={sk} className="chip !min-h-8 px-3.5 !text-xs transition hover:-translate-y-0.5"
                        style={{ borderColor: "var(--border-accent)", color: "var(--text)" }}>{sk}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-24">
          <SectionHeader eyebrow="Education" title="Academic" accentWord="Background" center />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {education.map((e) => (
              <Reveal key={e.degree}>
                <article className="card flex h-full gap-4 p-6">
                  <span className="accent flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)" }}><GraduationCap size={24} /></span>
                  <div>
                    <h3 className="font-mono2 font-bold">{e.degree}</h3>
                    <p className="muted mt-1 text-sm">{e.school} · {e.note}</p>
                    <span className="chip mt-3">{e.period}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
