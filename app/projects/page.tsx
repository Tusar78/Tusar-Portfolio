import type { Metadata } from "next";
import { FolderGit2, Sparkles } from "lucide-react";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Live Webflow and frontend projects developed by Tusar Ali at Basecom and Onixlab.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="glow-bg px-5 pt-32 pb-12 text-center sm:px-6 sm:pt-40 sm:pb-14">
        <Reveal>
          <span className="chip !min-h-9 px-4 tracking-[.18em] uppercase"
            style={{ borderColor: "var(--border-accent)", color: "var(--accent)" }}>
            <Sparkles size={14} className="mr-2" /> Featured Portfolio
            <span className="pulse-dot ml-2 inline-block h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
          </span>
          <h1 className="font-mono2 mx-auto mt-6 max-w-3xl text-[34px] leading-[1.16] font-bold text-balance sm:text-5xl lg:text-[56px]">
            Crafting Digital{" "}
            <span className="gradient-text">Experiences &amp; Solutions</span>
          </h1>
          <p className="muted mx-auto mt-5 max-w-xl text-base leading-relaxed sm:text-[17px]">
            Explore live Webflow templates and client websites — developed from provided
            designs through to publishing at Basecom and Onixlab.
          </p>
          <p className="font-mono2 mt-6 flex items-center justify-center gap-2 text-sm">
            <FolderGit2 size={17} className="accent" />
            <span className="accent font-bold">{projects.length}</span>
            <span className="muted">Live Projects</span>
          </p>
        </Reveal>
      </section>
      <section className="wrap pb-24">
        <ProjectsExplorer projects={projects} />
      </section>
    </>
  );
}
