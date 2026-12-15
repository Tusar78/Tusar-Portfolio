import type { Experience } from "@/lib/types";

// Work history shown on the About page timeline. Newest first.
export const experience: Experience[] = [
  {
    company: "Basecom",
    role: "Frontend Developer (Full-time)",
    period: "Nov 2022 – Nov 2026",
    logo: "/logos/basecom.png",
    points: [
      "Developed 40+ official Webflow Marketplace templates from provided UI/Figma designs — full development through to publishing.",
      "Built responsive, CMS-driven websites with Client-First structure, Finsweet Attributes and custom JavaScript.",
      "Delivered 90+ Lighthouse performance with accessibility and technical SEO best practices.",
    ],
  },
  {
    company: "Onixlab",
    role: "Webflow Developer (Project-based)",
    period: "Feb 2024 – Sep 2026",
    logo: "/logos/onixlab.png",
    points: [
      "Developed 20 Webflow templates and client sites, including Healen, Finhero and NordHaven.",
      "Implemented GSAP scroll animations, micro-interactions and page transitions.",
      "Handled complete builds: responsive layouts, CMS collections, interactions and launch.",
    ],
  },
  {
    company: "Popular Diagnostic Centre",
    role: "Computer Operator — USG & Cardiology",
    period: "About 2 years (corporate experience)",
    logo: "/logos/popular.png",
    points: [
      "Worked in a fast-paced corporate healthcare environment handling patient data and reports with accuracy.",
      "Built strong discipline, attention to detail and deadline reliability that carry into development work.",
    ],
  },
];

export const education = [
  { degree: "B.Sc. in Computer Science", school: "BUBT", period: "2022 – 2026", note: "CGPA 3.53" },
  { degree: "Diploma in Computer Science", school: "Gurukul, Kushtia", period: "2016 – 2020", note: "CGPA 3.79" },
];
