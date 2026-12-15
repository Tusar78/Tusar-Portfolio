// Screenshot own site (prod server must run on :3100) + overflow/console checks.
// Usage: npm run build && npm start -- -p 3100 &  node scripts/screenshots.mjs
import { chromium } from "playwright-core";
const base = "http://localhost:3100";
const pages = [
  ["home", "/"], ["about", "/about"], ["projects", "/projects"],
  ["project-detail", "/projects/healen"], ["contact", "/contact"],
];
const browser = await chromium.launch();
let problems = 0;
for (const [name, path] of pages) {
  for (const [label, w, h] of [["desktop", 1280, 800], ["tablet", 768, 1024], ["mobile", 375, 812]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const errors = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(base + path, { waitUntil: "networkidle" }).catch(() => {});
    await page.waitForTimeout(1000);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0 || errors.length) problems++;
    await page.screenshot({ path: `screenshots/${name}-${label}.png` });
    console.log(name, label, "overflow:", overflow, "consoleErrors:", errors.length, errors.slice(0,2));
    await page.close();
  }
}
// Section captures (desktop): home about/testimonials/footer, about timeline/skills
async function shot(name, path, scrollTo, w=1280, h=800, light=false) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(base + path, { waitUntil: "networkidle" }).catch(() => {});
  if (light) {
    await page.evaluate(() => localStorage.setItem("theme-mode", "light"));
    await page.reload({ waitUntil: "networkidle" }).catch(() => {});
  }
  await page.waitForTimeout(700);
  if (scrollTo) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), scrollTo);
    await page.waitForTimeout(1300);
  }
  await page.screenshot({ path: `screenshots/${name}.png` });
  console.log(name, "done");
  await page.close();
}
await shot("home-about-desktop", "/", 950);
await shot("home-testimonials-desktop", "/", 3350);
await shot("home-footer-desktop", "/", 99999);
await shot("about-timeline-desktop", "/about", 1050);
await shot("about-skills-desktop", "/about", 2350);
await shot("home-desktop-white", "/", 0, 1280, 800, true);
await shot("contact-desktop-white", "/contact", 0, 1280, 800, true);
await shot("home-mobile-menu", "/", 0, 375, 812);
console.log("PROBLEMS:", problems);
await browser.close();
