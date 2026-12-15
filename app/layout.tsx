import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import "./globals.css";

// Self-hosted fonts (app/fonts) — no Google Fonts request at build/runtime.
const inter = localFont({
  src: [
    { path: "./fonts/Inter-400.woff2", weight: "400" },
    { path: "./fonts/Inter-500.woff2", weight: "500" },
    { path: "./fonts/Inter-600.woff2", weight: "600" },
    { path: "./fonts/Inter-700.woff2", weight: "700" },
  ],
  variable: "--font-inter", display: "swap",
});
const jetbrains = localFont({
  src: [
    { path: "./fonts/JetBrainsMono-500.woff2", weight: "500" },
    { path: "./fonts/JetBrainsMono-600.woff2", weight: "600" },
    { path: "./fonts/JetBrainsMono-700.woff2", weight: "700" },
    { path: "./fonts/JetBrainsMono-800.woff2", weight: "800" },
  ],
  variable: "--font-jetbrains", display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.name} — ${site.role}`, template: `%s | ${site.name}` },
  description: site.intro,
  metadataBase: new URL("https://tusar.netlify.app"),
  openGraph: {
    title: `${site.name} — ${site.role}`, description: site.intro, type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.role}`, description: site.intro, images: ["/og.png"] },
};

// Applies saved Dark/White choice before first paint (no flash).
const themeScript = `try{document.documentElement.dataset.mode=localStorage.getItem('theme-mode')||'dark'}catch(e){document.documentElement.dataset.mode='dark'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: site.name,
    jobTitle: site.role, email: site.email,
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    sameAs: [site.socials.linkedin, site.socials.github],
  };
  return (
    <html lang="en" data-mode="dark" suppressHydrationWarning className={`${inter.variable} ${jetbrains.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      {/* suppressHydrationWarning: browser extensions (e.g. Bitdefender)
          inject bis_* attributes on <body> before React hydrates.
          This only silences attribute diffs on <body> itself, not children. */}
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:px-4 focus:py-2 focus:font-semibold" style={{ background: "var(--accent-btn)", color: "var(--on-accent)" }}>Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Link href="/contact" aria-label="Contact Tusar"
          className="fixed right-5 bottom-5 z-50 flex h-[52px] w-[52px] items-center justify-center rounded-full transition hover:scale-105"
          style={{ background: "var(--accent-btn)", color: "var(--on-accent)", boxShadow: "var(--shadow)" }}>
          <MessageCircle size={24} />
        </Link>
      </body>
    </html>
  );
}
