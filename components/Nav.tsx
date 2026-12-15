"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/data/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
      style={{ background: "var(--nav)", borderColor: "var(--border)" }}>
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label="Tusar Ali home">
          <span className="font-mono2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
            style={{ background: "var(--accent-btn)", color: "var(--on-accent)" }}>T</span>
          <span className="font-mono2 truncate text-lg font-bold">{site.firstName}<span className="accent">.</span></span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href}
              aria-current={active(l.href) ? "page" : undefined}
              className="relative flex min-h-11 items-center text-[15px] font-medium transition"
              style={{ color: active(l.href) ? "var(--text)" : "var(--muted)" }}>
              {l.label}
              {active(l.href) && (
                <motion.span layoutId="nav-underline" className="absolute bottom-1.5 left-0 h-0.5 w-full rounded"
                  style={{ background: "var(--accent)" }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />
              )}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <ThemeToggle />
          <Link href="/contact"
            className="hidden h-11 items-center gap-1.5 rounded-xl px-5 text-sm font-semibold transition hover:brightness-110 sm:inline-flex"
            style={{ background: "var(--accent-btn)", color: "var(--on-accent)" }}>
            Hire Me <ArrowRight size={15} />
          </Link>
          <button className="icon-btn !h-11 !w-11 !rounded-full lg:hidden" onClick={() => setOpen(!open)}
            aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="wrap overflow-hidden pb-5 lg:hidden" aria-label="Mobile" style={{ background: "var(--bg)" }}
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
            <div className="flex flex-col gap-1 pt-1">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium"
                  style={{
                    color: active(l.href) ? "var(--accent)" : "var(--text)",
                    background: active(l.href) ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "transparent",
                  }}>
                  {l.label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setOpen(false)}
                className="mt-2 flex h-12 items-center justify-center gap-2 rounded-xl text-[15px] font-semibold"
                style={{ background: "var(--accent-btn)", color: "var(--on-accent)" }}>
                Hire Me <ArrowRight size={16} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
