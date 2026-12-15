// Skills marquee + expertise cards on the home page.
export const marqueeSkills = [
  "Webflow", "Webflow CMS", "Client-First", "Finsweet Attributes", "Figma to Webflow",
  "GSAP", "JavaScript ES6+", "React", "Next.js", "Tailwind CSS", "HTML5", "CSS3",
  "Responsive Design", "Web Performance", "WCAG Accessibility", "Technical SEO", "Git & GitHub",
];

export const expertise = [
  { icon: "LayoutTemplate", title: "Figma to Webflow", text: "Pixel-perfect conversion of Figma designs into responsive, production-ready Webflow websites.", tags: ["Webflow", "Client-First", "Responsive"] },
  { icon: "Database", title: "Webflow CMS & Filtering", text: "Structured CMS collections with Finsweet Attributes filtering, sorting and search that clients can manage easily.", tags: ["Webflow CMS", "Finsweet", "Filtering"] },
  { icon: "Sparkles", title: "GSAP Animations", text: "Scroll-triggered animations, micro-interactions and page transitions that feel premium without hurting performance.", tags: ["GSAP", "ScrollTrigger", "Interactions"] },
  { icon: "Gauge", title: "Speed & Accessibility", text: "90+ Lighthouse scores, WCAG-minded markup and technical SEO basics baked into every build.", tags: ["Performance", "WCAG", "SEO"] },
  { icon: "Code2", title: "React Frontend", text: "Modern React interfaces with Tailwind CSS — components, state and clean, maintainable code.", tags: ["React", "Tailwind CSS", "JavaScript"] },
  { icon: "Rocket", title: "Launch & Support", text: "From first build to publishing: QA across devices, launch checklist and post-launch fixes.", tags: ["QA", "Publishing", "Support"] },
];

// Grouped skills shown on the About page. Edit freely.
export const skillGroups = [
  {
    icon: "LayoutTemplate",
    title: "Webflow Development",
    text: "Production Webflow builds from provided Figma designs, structured for easy client editing.",
    skills: ["Webflow", "Webflow CMS", "Client-First", "Finsweet Attributes", "Figma to Webflow"],
  },
  {
    icon: "Code2",
    title: "Frontend Engineering",
    text: "Modern JavaScript interfaces with animation and component-driven structure.",
    skills: ["JavaScript ES6+", "React", "Next.js", "Tailwind CSS", "GSAP", "HTML5", "CSS3"],
  },
  {
    icon: "Gauge",
    title: "Quality & Growth",
    text: "Fast, accessible, search-ready pages measured against real scores.",
    skills: ["Web Performance", "WCAG Accessibility", "Technical SEO", "GA4", "GTM", "Responsive Design"],
  },
  {
    icon: "Wrench",
    title: "Tools & Workflow",
    text: "The everyday toolkit behind clean handover and reliable launches.",
    skills: ["Git & GitHub", "Figma", "Vercel", "Firebase", "Postman", "VS Code"],
  },
];
