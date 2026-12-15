# তুষার আলী পোর্টফোলিও — বাংলা গাইড

এই গাইডটা তোমার জন্য, তুষার — যাতে ভবিষ্যতে তুমি নিজেই প্রজেক্টটা
বুঝে আপডেট/পরিবর্তন করতে পারো। Next.js শেখার পথে এটাই তোমার
সবচেয়ে ভালো প্র্যাকটিস প্রজেক্ট হবে।

## ১. প্রজেক্টটা কী দিয়ে বানানো

- **Next.js (App Router)** — React-এর ফ্রেমওয়ার্ক; প্রতিটা ফোল্ডারই একটা পেজ/রুট
- **TypeScript** — JavaScript-এর টাইপসহ সংস্করণ; ভুল ধরতে সাহায্য করে
- **Tailwind CSS** — ক্লাস দিয়ে স্টাইল (যেমন `mt-6`, `grid`, `text-sm`)
- **Framer Motion (`motion`)** — স্ক্রল অ্যানিমেশন
- **Lucide** — আইকন
- ফন্ট: **JetBrains Mono** (হেডিং) + **Inter** (বডি), `app/fonts/`-এ self-hosted

## ২. ফোল্ডার ম্যাপ

```
tusar-ali-portfolio-next/
├── app/                  ← সব পেজ (রুট)
│   ├── page.tsx          ← হোম পেজ (/)
│   ├── about/page.tsx    ← /about
│   ├── projects/page.tsx ← /projects (লিস্ট)
│   ├── projects/[slug]/page.tsx ← প্রতিটা প্রজেক্টের detail পেজ
│   ├── contact/page.tsx  ← /contact
│   ├── not-found.tsx     ← 404 পেজ
│   ├── layout.tsx        ← সব পেজের কমন কাঠামো (Nav + Footer + ফন্ট + SEO)
│   ├── globals.css       ← থিম রঙ + কমন স্টাইল
│   ├── sitemap.ts, robots.ts ← SEO ফাইল
│   └── fonts/            ← ফন্ট ফাইল
├── components/           ← ছোট ছোট পুনঃব্যবহারযোগ্য অংশ
│   ├── Nav.tsx           ← উপরের মেনু + মোবাইল hamburger
│   ├── Footer.tsx
│   ├── ThemeToggle.tsx   ← Dark/White বাটন
│   ├── ProjectCard.tsx   ← প্রজেক্ট কার্ড
│   ├── ProjectsExplorer.tsx ← search/filter/sort/load-more
│   ├── ProofCard.tsx     ← হিরোর ডান পাশের কার্ড
│   ├── ContactForm.tsx   ← কন্টাক্ট ফর্ম (mailto)
│   └── Reveal.tsx, SectionHeader.tsx, PageHero.tsx, CopyEmail.tsx, BrandIcons.tsx
├── data/                 ← ★ সব এডিট করার কনটেন্ট এখানে
│   ├── site.ts           ← নাম, ইমেইল, সোশ্যাল, হিরো লেখা, stats
│   ├── projects.json     ← সব প্রজেক্টের তালিকা
│   ├── projects.ts       ← projects.json পড়ার ছোট্ট helper
│   ├── experience.ts     ← চাকরির ইতিহাস + শিক্ষা
│   ├── skills.ts         ← skills marquee + expertise কার্ড
│   └── testimonial.ts    ← ক্লায়েন্ট রিভিউ (৩টা বসানো আছে)
├── lib/types.ts          ← TypeScript টাইপ (Project, Experience)
├── public/               ← ছবি (ব্রাউজারে সরাসরি পাওয়া যায়)
│   ├── profile.png       ← তোমার ছবি
│   ├── logos/            ← Basecom/Onixlab/Popular লোগো
│   ├── projects/         ← প্রতিটা প্রজেক্টের ছবি
│   └── og.png            ← সোশ্যাল শেয়ার ছবি
└── scripts/              ← প্রজেক্ট ছবি সংগ্রহের স্ক্রিপ্ট
```

**মূল নিয়ম:** কনটেন্ট বদলাতে চাইলে প্রথমে `data/` ফোল্ডারে যাও।
JSX-এর ভেতরে লেখা খুঁজতে হবে না।

## ৩. লোকালি চালানো

টার্মিনালে প্রজেক্ট ফোল্ডারে গিয়ে:

```bash
npm install     # প্রথমবারই (প্যাকেজ ডাউনলোড)
npm run dev     # ডেভেলপমেন্ট সার্ভার → http://localhost:3000
```

কোড বদলালে ব্রাউজার নিজে নিজে রিফ্রেশ হবে (hot reload)।
ডিপ্লয়ের আগে যাচাই:

```bash
npm run build   # প্রোডাকশন বিল্ড; error থাকলে এখানে ধরা পড়বে
npm start       # বিল্ড করা সাইট চালানো
```

## ৪. নতুন প্রজেক্ট যোগ করা

১. প্রজেক্টের ছবি রাখো `public/projects/` ফোল্ডারে, যেমন
   `public/projects/my-new-project.jpg` (স্ক্রিনশট বা og:image, 1200×600 ভালো)।
২. `data/projects.json` খুলে তালিকার যেকোনো জায়গায় এই এন্ট্রিটা
   কপি-পেস্ট করে মান বদলে দাও (আগের এন্ট্রির পরে কমা `,` দিতে ভুলো না):

```json
{
  "slug": "my-new-project",
  "title": "My New Project",
  "company": "Basecom",
  "category": "Agency",
  "tech": ["Webflow", "GSAP"],
  "status": "Live",
  "marketplace": "https://webflow.com/templates/html/my-template",
  "live": "https://my-project.webflow.io/",
  "github": null,
  "featured": false,
  "image": "/projects/my-new-project.jpg",
  "imageSource": "manual"
}
```

- `slug` = URL-এর অংশ (`/projects/my-new-project`) — ছোট হাতের, হাইফেন দিয়ে
- `featured: true` দিলে হোম পেজের Featured সেকশনে আসবে
- `marketplace`/`github` না থাকলে `null` রাখো
- ব্যাস! লিস্ট পেজ, detail পেজ, sitemap — সব নিজে নিজে তৈরি হবে

প্রজেক্ট এডিট/মুছতেও একই ফাইল — এন্ট্রি বদলাও বা মুছে দাও।

## ৫. Testimonial বদলানো / যোগ করা

সব testimonial আছে `data/testimonial.ts` ফাইলে — এখন ৩টা বসানো আছে
(Basecom, Onixlab, Popular)। প্রতিটা এন্ট্রি এমন:

```ts
{
  quote: "রিভিউয়ের লেখা…",
  name: "আসল নাম",
  role: "Founder",
  company: "Company Name",
  logo: "/logos/company.png",   // public/logos/ ফোল্ডারে ছবি রাখো
},
```

নতুন যোগ করতে একটা এন্ট্রি কপি করে বদলে দাও; মুছতে এন্ট্রিটা
মুছে দাও। হোমপেজের কার্ড আর Testimonials সেকশন নিজে নিজে আপডেট হবে।

⚠️ নতুন কারো রিভিউ যোগ করলে আগে তাঁর অনুমতি নিয়ে নাও। যিনি
বলেননি, তাঁর নামে কোনো উক্তি বসিয়ো না।

## ৬. থিম রঙ বদলানো

`app/globals.css`-এর একদম উপরে রঙের ভ্যারিয়েবল আছে:

```css
:root, [data-mode="dark"] {
  --accent: #7aa7ff;      /* মূল রঙ (Royal Blue) */
  --accent-btn: #6f9dff;  /* বাটনের রঙ */
  --bg: #05070d;          /* ব্যাকগ্রাউন্ড */
  ...
}
[data-mode="light"] { ... }  /* White মোডের রঙ */
```

শুধু `--accent` আর `--accent-btn`-এর hex বদলালেই পুরো সাইটের
রঙ বদলে যাবে। Dark আর White — দুই মোডেই বদলাতে হবে।

## ৭. ছবি / ইমেইল / সোশ্যাল বদলানো

- **ছবি:** `public/profile.png` ফাইলটা নতুন ছবি দিয়ে replace করো
  (একই নাম রাখলে কোড বদলাতে হবে না)
- **ইমেইল, নাম, LinkedIn, GitHub, হিরো লেখা, stats:** `data/site.ts`
- **চাকরির ইতিহাস/শিক্ষা:** `data/experience.ts`
- **Skills/expertise:** `data/skills.ts`

## ৮. নতুন পেজ যোগ করা

`app/` ফোল্ডারে নতুন ফোল্ডার + তার ভেতরে `page.tsx` বানালেই
নতুন রুট তৈরি। যেমন `app/services/page.tsx` বানালে `/services`
পেজ হবে। তারপর `components/Nav.tsx`-এর `links` তালিকায় যোগ করো:

```ts
{ href: "/services", label: "Services" },
```

## ৯. Netlify-তে ডিপ্লয় (ধাপে ধাপে)

আগে নিজের PC-তে চালিয়ে সব ঠিক আছে কিনা দেখে নাও। Node.js
**20.9 বা তার বেশি** লাগবে (22 LTS সবচেয়ে ভালো) — `node -v`
চালিয়ে যাচাই করো।

১. প্রজেক্টটা GitHub রিপোজিটরিতে push করো।
২. Netlify-তে লগইন করে তোমার পুরনো **tusar** সাইটটা খোলো
   (tusar.netlify.app) — নতুন সাইট বানালে ঠিকানা বদলে যাবে।
৩. ওই সাইটের **Site configuration → Build & deploy →
   Continuous deployment** থেকে GitHub রিপোটা যুক্ত করো।
৪. Build command: `npm run build`, Publish directory: `.next`
   — প্রজেক্টের `netlify.toml`-এ এগুলো আগেই লেখা আছে, তাই
   Netlify নিজে থেকেই ধরে নেবে। কোনো environment variable লাগবে না।
৫. **Deploy** করো। প্রথম deploy-এ পুরনো সাইটের জায়গায় নতুনটা
   আসবে একই ঠিকানায়: https://tusar.netlify.app
৬. পরে কোড বদলে GitHub-এ push করলেই Netlify নিজে নিজে নতুন
   version ডিপ্লয় করবে।
৭. ভবিষ্যতে নিজের ডোমেইন যোগ করলে এই ৩ জায়গায় ডোমেইন বদলে
   দাও: `app/layout.tsx` (`metadataBase`), `app/sitemap.ts`,
   `app/robots.ts`।

## ১০. সাধারণ error ও সমাধান

| সমস্যা | সমাধান |
|---|---|
| `Module not found` | `npm install` চালাও; import পথ ঠিক আছে কিনা দেখো (`@/` মানে প্রজেক্ট রুট) |
| ছবি আসছে না | ফাইল `public/`-এ আছে কিনা আর পথ `/projects/নাম.jpg` ঠিক কিনা দেখো (শুরুতে `/` জরুরি) |
| JSON error | `data/projects.json`-এ কমা/ব্র্যাকেট মিলেছে কিনা দেখো; শেষ এন্ট্রির পরে কমা থাকে না |
| Port 3000 ব্যস্ত | `npm run dev -- -p 3001` দিয়ে অন্য পোর্টে চালাও |
| স্টাইল বদলাচ্ছে না | ব্রাউজার hard refresh (Ctrl+Shift+R); Tailwind ক্লাসের বানান দেখো |
| Build fail, dev ঠিক | `npm run build`-এর error পড়ো — সাধারণত TypeScript টাইপের ভুল |

## ১১. মনে রাখার মতো বিষয়

- প্রজেক্টগুলোতে লেখা আছে “Developed at Basecom/Onixlab” — টেমপ্লেটের
  মালিকানা কোম্পানির, তোমার অবদান ডেভেলপমেন্ট থেকে পাবলিশ পর্যন্ত।
  এই সৎ ভাষাটাই রেখো, এটাই ক্লায়েন্টের বিশ্বাস তৈরি করে।
- Contact ফর্মের কোনো backend নেই — submit করলে ভিজিটরের ইমেইল
  অ্যাপ খুলে তোমার ইমেইলে মেসেজ তৈরি হয়ে যায়।
- Dark/White পছন্দ ভিজিটরের ব্রাউজারে (localStorage) সেভ থাকে।
