export default function PageHero({ eyebrow, title, accentWord, sub }: {
  eyebrow: string; title: string; accentWord?: string; sub: string;
}) {
  return (
    <section className="glow-bg px-5 pt-32 pb-12 text-center sm:px-6 sm:pt-40 sm:pb-14">
      <span className="chip !min-h-9 px-4 tracking-[.18em] uppercase" style={{ borderColor: "var(--border-accent)", color: "var(--accent)" }}>{eyebrow}</span>
      <h1 className="font-mono2 mt-6 text-[36px] font-bold leading-[1.15] text-balance sm:text-5xl">
        {title} {accentWord && <span className="accent">{accentWord}</span>}
      </h1>
      <p className="muted mx-auto mt-4 max-w-xl text-base leading-relaxed">{sub}</p>
    </section>
  );
}
