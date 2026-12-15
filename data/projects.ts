import type { Project } from "@/lib/types";
import raw from "./projects.json";

// All listed projects live in data/projects.json (edit that file to
// add/change a project — see README-BANGLA.md for an example entry).
export const projects = raw as Project[];
export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
