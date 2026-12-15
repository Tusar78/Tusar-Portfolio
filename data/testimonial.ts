// ============================================================
// TESTIMONIALS — edit, add or remove quotes here.
// Permission to publish confirmed by Tusar (2026-12-15).
// ============================================================
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  logo: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Working with Tusar streamlined our entire launch timeline. He handled complex CMS structures and custom interactions effortlessly while maintaining top-tier performance scores. Truly a dependable frontend specialist.",
    name: "Rudra Ghosh",
    role: "Founder",
    company: "Basecom",
    logo: "/logos/basecom.png",
  },
  {
    quote:
      "Rarely do you find a developer who cares as much about visual polish as technical performance. Tusar delivered a scalable, well-documented Webflow build right on schedule with zero friction.",
    name: "Tawfiqul Emon",
    role: "Founder & CDO",
    company: "Onixlab",
    logo: "/logos/onixlab.png",
  },
  {
    quote:
      "Tusar served as a Computer Operator in our USG and Cardiology departments with exceptional accuracy and dedication. He managed high-volume diagnostic reporting and physician coordination seamlessly during peak hours, proving himself a dependable and disciplined team member.",
    name: "Branch Manager",
    role: "Popular Diagnostic Centre (Kushtia Branch)",
    company: "Popular Diagnostic Centre",
    logo: "/logos/popular.png",
  },
];
