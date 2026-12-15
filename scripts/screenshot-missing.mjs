// Screenshot live sites that had no og:image. Run: node scripts/screenshot-missing.mjs
import { chromium } from "playwright-core";
import { readFileSync, writeFileSync } from "fs";

const dataPath = new URL("../data/projects.json", import.meta.url);
const projects = JSON.parse(readFileSync(dataPath, "utf8"));
const missing = projects.filter((p) => !p.image && p.live);
console.log("Missing:", missing.map((p) => p.title).join(", "));

const proxy = process.env.https_proxy ? new URL(process.env.https_proxy) : null;
const browser = await chromium.launch(proxy ? { proxy: {
  server: `${proxy.protocol}//${proxy.hostname}:${proxy.port}`,
  username: decodeURIComponent(proxy.username), password: decodeURIComponent(proxy.password),
} } : {});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
for (const p of missing) {
  try {
    await page.goto(p.live, { waitUntil: "networkidle", timeout: 45000 }).catch(() =>
      page.goto(p.live, { waitUntil: "domcontentloaded", timeout: 30000 }));
    await page.waitForTimeout(2500);
    const file = `public/projects/${p.slug}.jpg`;
    await page.screenshot({ path: file, type: "jpeg", quality: 82 });
    p.image = `/projects/${p.slug}.jpg`;
    p.imageSource = "screenshot:live";
    console.log(p.title, "OK");
  } catch (e) {
    console.log(p.title, "FAIL", String(e).slice(0, 120));
  }
}
await browser.close();
writeFileSync(dataPath, JSON.stringify(projects, null, 2));
const real = projects.filter((p) => p.image);
console.log(`TOTAL ${projects.length} REAL ${real.length} FALLBACK ${projects.length - real.length}:`,
  projects.filter((p) => !p.image).map((p) => p.title));
