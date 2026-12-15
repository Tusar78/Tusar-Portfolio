"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpDown, Filter, Search } from "lucide-react";
import type { Project } from "@/lib/types";
import ProjectCard from "./ProjectCard";

const PAGE = 6; // projects revealed per "Load More" click

// Search + technology filter + sort + load-more for /projects,
// with smooth layout animations when the list changes.
// Technology chips are derived from the projects' own tech data,
// ordered by how many projects use each technology.
export default function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [tech, setTech] = useState("All");
  const [sort, setSort] = useState("featured");
  const [shown, setShown] = useState(PAGE);
  const reduce = useReducedMotion();

  const technologies = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.tech.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [
      { name: "All", count: projects.length },
      ...[...counts.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([name, count]) => ({ name, count })),
    ];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = projects.filter((p) =>
      (tech === "All" || p.tech.includes(tech)) &&
      (!q || (p.title + " " + p.category + " " + p.company + " " + p.tech.join(" ")).toLowerCase().includes(q)));
    if (sort === "az") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") list = [...list].sort((a, b) => b.title.localeCompare(a.title));
    if (sort === "featured") list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    return list;
  }, [projects, query, tech, sort]);

  const reset = () => setShown(PAGE);
  const visible = filtered.slice(0, shown);
  const remaining = filtered.length - visible.length;

  return (
    <div>
      <div className="card p-4 sm:p-6" style={{ borderRadius: 20 }}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative min-w-0 flex-1">
            <Search size={17} className="faint absolute top-1/2 left-4 -translate-y-1/2" />
            <input className="field !min-h-12 !rounded-xl !pl-11" placeholder="Search projects or tech…"
              value={query} onChange={(e) => { setQuery(e.target.value); reset(); }}
              aria-label="Search projects" />
          </label>
          <label className="relative min-w-0 sm:w-72 sm:shrink-0">
            <ArrowUpDown size={15} className="accent absolute top-1/2 left-4 -translate-y-1/2" />
            <select className="field !min-h-12 !rounded-xl !pl-11 font-medium" value={sort}
              aria-label="Sort projects" onChange={(e) => { setSort(e.target.value); reset(); }}>
              <option value="featured">Sort by: Featured First</option>
              <option value="az">Sort by: Name A–Z</option>
              <option value="za">Sort by: Name Z–A</option>
            </select>
          </label>
        </div>
        <p className="font-mono2 faint mt-5 flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase">
          <Filter size={13} className="accent" /> Filter by Technology:
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by technology">
          {technologies.map(({ name, count }) => (
            <button key={name} onClick={() => { setTech(name); reset(); }} aria-pressed={tech === name}
              className="chip !min-h-10 px-4 !text-xs font-semibold transition hover:-translate-y-0.5"
              style={tech === name
                ? { background: "var(--accent-btn)", color: "var(--on-accent)", borderColor: "transparent" }
                : { color: "var(--muted)" }}>
              {name}
              <span className="ml-1.5 opacity-70">{count}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="muted mt-7 text-sm" role="status">
        Showing{" "}
        <span className="accent font-mono2 font-bold">{visible.length}</span>
        {" of "}
        <span className="accent font-mono2 font-bold">{filtered.length}</span>
        {" projects"}
        {filtered.length !== projects.length && (
          <span className="faint"> (filtered from {projects.length})</span>
        )}
      </p>

      {filtered.length === 0 ? (
        <p className="muted card mt-6 p-10 text-center">No projects match your search. Try another keyword or technology.</p>
      ) : (
        <motion.div layout={!reduce} className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.div key={p.slug} layout={!reduce} className="h-full min-w-0"
                initial={reduce ? false : { opacity: 0, scale: 0.94, y: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.94, y: 12, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {remaining > 0 && (
        <div className="mt-12 text-center">
          <button className="btn-ghost w-full max-w-sm justify-center sm:w-auto sm:min-w-72"
            onClick={() => setShown(shown + PAGE)}>
            Load More Projects
            <span className="accent font-mono2 text-sm font-bold">({remaining} remaining)</span>
          </button>
        </div>
      )}
    </div>
  );
}
