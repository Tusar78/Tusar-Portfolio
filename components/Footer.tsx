import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
} from "@/components/BrandIcons";
import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/data/site";

const connectBtn =
  "inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition hover:-translate-y-0.5";

export default function Footer() {
  return (
    <footer className="hairline" style={{ background: "var(--bg-soft)" }}>
      <div className="wrap grid grid-cols-1 gap-12 py-16 md:grid-cols-[2fr_1fr_1.4fr]">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5"
            aria-label="Tusar Ali home"
          >
            <span
              className="font-mono2 flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold"
              style={{
                background: "var(--accent-btn)",
                color: "var(--on-accent)",
              }}
            >
              T
            </span>
            <span className="font-mono2 text-lg font-bold">
              {site.firstName}
              <span className="accent">.</span>
            </span>
          </Link>
          <p className="muted mt-4 max-w-sm text-sm leading-relaxed">
            {site.role} specializing in crafting modern, high-converting &amp;
            pixel-perfect web experiences.
          </p>
          <span
            className="mt-5 inline-flex min-h-9 items-center rounded-full border px-4 text-[13px] font-semibold"
            style={{
              borderColor: "var(--border-accent)",
              color: "var(--accent)",
              background: "color-mix(in srgb, var(--accent) 10%, transparent)",
            }}
          >
            <span
              className="pulse-dot mr-2 inline-block h-2 w-2 rounded-full"
              style={{ background: "var(--accent)" }}
            />
            {site.availability}
          </span>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono2 text-xs font-bold tracking-[.2em] uppercase">
            Navigation
          </p>
          <ul className="mt-4 space-y-1 text-sm">
            {[
              ["/", "Home"],
              ["/projects", "Projects"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([h, l]) => (
              <li key={h}>
                <Link
                  href={h}
                  className="muted flex min-h-10 items-center transition hover:translate-x-1"
                >
                  <span className="hover:text-[var(--accent)]">{l}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono2 text-xs font-bold tracking-[.2em] uppercase">
            Connect
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              className={connectBtn}
              style={{
                borderColor: "var(--border)",
                background: "var(--card)",
              }}
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon size={16} /> GitHub
            </a>
            <a
              className={connectBtn}
              style={{
                borderColor: "var(--border)",
                background: "var(--card)",
              }}
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a
              className={connectBtn}
              style={{
                borderColor: "var(--border)",
                background: "var(--card)",
              }}
              href={site.socials.facebook}
              target="_blank"
              rel="noreferrer"
            >
              <FacebookIcon size={16} /> Facebook
            </a>
            <a
              className={connectBtn}
              style={{
                borderColor: "var(--border)",
                background: "var(--card)",
              }}
              href={`mailto:${site.email}`}
            >
              <Mail size={16} /> Email
            </a>
          </div>
          <p className="muted mt-4 text-sm break-all">{site.email}</p>
        </div>
      </div>
      <div className="hairline">
        <div className="wrap muted flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-[13px]">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>
            Crafted with{" "}
            <span className="font-semibold" style={{ color: "var(--accent)" }}>
              Next.js
            </span>
            {" & "}
            <span className="font-semibold" style={{ color: "#38bdf8" }}>
              Tailwind CSS
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
