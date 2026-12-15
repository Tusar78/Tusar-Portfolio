export default function SectionHeader({ eyebrow, title, accentWord, center = false }: {
  eyebrow: string; title: string; accentWord?: string; center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-mono2 mt-3 text-3xl font-bold leading-tight sm:text-4xl">
        {title} {accentWord && <span className="accent">{accentWord}</span>}
      </h2>
      {center && <span className="mx-auto mt-4 block h-0.5 w-10 rounded" style={{ background: "var(--accent)" }} />}
    </div>
  );
}
