"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/data/site";

// No backend: submitting opens the visitor's email app with the
// message pre-filled (mailto). Nothing is faked or stored.
export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${f.name}\nEmail: ${f.email}\n\n${f.message}`;
    window.location.href =
      `mailto:${site.email}?subject=${encodeURIComponent(f.subject || "Project inquiry")}&body=${encodeURIComponent(body)}`;
  };
  const label = "mb-2 block text-sm font-medium";
  return (
    <form onSubmit={submit} className="card p-6 sm:p-8" style={{ borderRadius: 20 }} aria-label="Contact form">
      <h2 className="font-mono2 text-xl font-bold">Send a Message</h2>
      <p className="muted mt-1.5 text-sm">Fill out the form below and I&apos;ll get back to you within 24 hours.</p>
      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block"><span className={label}>Name *</span>
          <input required className="field !min-h-12" value={f.name} onChange={set("name")}
            placeholder="John Doe" autoComplete="name" /></label>
        <label className="block"><span className={label}>Email *</span>
          <input required type="email" className="field !min-h-12" value={f.email} onChange={set("email")}
            placeholder="john@example.com" autoComplete="email" /></label>
      </div>
      <label className="mt-5 block"><span className={label}>Subject</span>
        <input className="field !min-h-12" value={f.subject} onChange={set("subject")}
          placeholder="Project Collaboration / Freelance Work" /></label>
      <label className="mt-5 block"><span className={label}>Message *</span>
        <textarea required rows={6} className="field resize-y" value={f.message} onChange={set("message")}
          placeholder="Tell me about your project details, timeline, or idea…" /></label>
      <button type="submit"
        className="font-mono2 mt-7 flex h-14 w-full items-center justify-center gap-2.5 rounded-xl text-sm font-bold tracking-[.14em] uppercase transition hover:brightness-110 active:scale-[.99]"
        style={{ background: "var(--accent-btn)", color: "var(--on-accent)" }}>
        <Send size={16} /> Send Message
      </button>
      <p className="faint mt-3.5 text-center text-xs">Opens your email app addressed to {site.email}</p>
    </form>
  );
}
