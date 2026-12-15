// Shared TypeScript types for the editable data files in /data.
export type Project = {
  slug: string; title: string; company: string; category: string;
  tech: string[]; status: string; marketplace: string | null;
  live: string | null; github: string | null;
  featured: boolean; image: string | null; imageSource: string;
};
export type Experience = {
  company: string; role: string; period: string; logo: string;
  points: string[];
};
