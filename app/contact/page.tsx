import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Sparkles } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: `Contact ${site.name} for Webflow and frontend projects.` };

function InfoCard({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const inner = (
    <>
      <span className="accent flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
        style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)" }}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="font-mono2 faint block text-[11px] font-semibold tracking-[.18em] uppercase">{label}</span>
        <span className="mt-0.5 block truncate font-semibold">{value}</span>
      </span>
      {href && <ArrowUpRight size={17} className="faint shrink-0" />}
    </>
  );
  const cls = "card flex min-h-[76px] items-center gap-4 p-4 transition hover:-translate-y-0.5 sm:p-5";
  return href
    ? <a href={href} className={cls} style={{ borderRadius: 16 }}>{inner}</a>
    : <div className={cls} style={{ borderRadius: 16 }}>{inner}</div>;
}

export default function Contact() {
  return (
    <>
      <section className="glow-bg px-5 pt-32 pb-12 text-center sm:px-6 sm:pt-40">
        <Reveal>
          <span className="chip !min-h-9 px-4 tracking-[.18em] uppercase"
            style={{ borderColor: "var(--border-accent)", color: "var(--accent)" }}>Get in Touch</span>
          <h1 className="font-mono2 mt-6 text-[40px] leading-tight font-bold sm:text-[56px]">
            Let&apos;s <span className="accent">Talk</span>
          </h1>
          <p className="muted mx-auto mt-4 max-w-xl text-base leading-relaxed sm:text-[17px]">
            Have a project in mind or want to collaborate? Send me a message and
            I&apos;d be happy to discuss further.
          </p>
        </Reveal>
      </section>

      <section className="wrap grid grid-cols-1 items-start gap-10 pb-24 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <Reveal from="left">
          <div>
            <span className="inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-semibold"
              style={{ borderColor: "var(--border-accent)", color: "var(--accent)", background: "color-mix(in srgb, var(--accent) 10%, transparent)" }}>
              <span className="pulse-dot mr-2.5 inline-block h-2 w-2 rounded-full" style={{ background: "var(--accent)" }} />
              Available for new opportunities
            </span>

            <p className="font-mono2 faint mt-9 text-xs font-bold tracking-[.2em] uppercase">Contact Info</p>
            <div className="mt-4 space-y-4">
              <InfoCard icon={<Mail size={20} />} label="Email Me" value={site.email} href={`mailto:${site.email}`} />
              <InfoCard icon={<MapPin size={20} />} label="Location" value={site.location} />
            </div>

            <p className="font-mono2 faint mt-9 text-xs font-bold tracking-[.2em] uppercase">Connect Online</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <a href={site.socials.github} target="_blank" rel="noreferrer"
                className="card flex min-h-[68px] items-center gap-3 p-4 font-semibold transition hover:-translate-y-0.5" style={{ borderRadius: 16 }}>
                <span className="accent flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)" }}><GithubIcon size={18} /></span>
                GitHub <ArrowUpRight size={15} className="faint ml-auto" />
              </a>
              <a href={site.socials.linkedin} target="_blank" rel="noreferrer"
                className="card flex min-h-[68px] items-center gap-3 p-4 font-semibold transition hover:-translate-y-0.5" style={{ borderRadius: 16 }}>
                <span className="accent flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)" }}><LinkedinIcon size={18} /></span>
                LinkedIn <ArrowUpRight size={15} className="faint ml-auto" />
              </a>
            </div>

            <div className="mt-6 rounded-2xl border p-6"
              style={{ borderColor: "var(--border-accent)", background: "color-mix(in srgb, var(--accent) 7%, var(--card))" }}>
              <p className="font-mono2 accent flex items-center gap-2 text-sm font-bold tracking-wider uppercase">
                <Sparkles size={16} /> Open for Hire
              </p>
              <p className="muted mt-3 text-sm leading-relaxed">
                Whether it&apos;s a full-time position, freelance project, or a technical
                consultation — feel free to reach out anytime!
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal from="right" delay={0.08}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
