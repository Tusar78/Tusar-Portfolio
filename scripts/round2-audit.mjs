import { chromium } from "playwright-core";
const BASE = "http://localhost:3100";
const pages = ["/", "/about", "/projects", "/projects/healen", "/contact", "/nope-404"];
const widths = [320, 360, 375, 390, 430, 768, 1280];
const b = await chromium.launch();
let failures = 0;
for (const w of widths) {
  for (const path of pages) {
    const page = await b.newPage({ viewport: { width: w, height: 812 } });
    const errors = [];
    page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("404")) errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(BASE + path, { waitUntil: "networkidle" }).catch(() => {});
    await page.waitForTimeout(600);
    // scroll through whole page to trigger reveals, checking overflow at each stop
    const bad = await page.evaluate(async () => {
      const out = new Set();
      const check = () => {
        if (document.documentElement.scrollWidth > innerWidth + 1)
          out.add(`doc scrollWidth ${document.documentElement.scrollWidth} > ${innerWidth}`);
        document.querySelectorAll("body *").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (r.right <= innerWidth + 1 && r.left >= -1) return;
          // ignore elements clipped by an overflow-hidden/clip ancestor
          let a = el.parentElement, clipped = false;
          while (a && a !== document.body) {
            const s = getComputedStyle(a);
            if (["hidden", "clip"].includes(s.overflowX)) { clipped = true; break; }
            a = a.parentElement;
          }
          if (!clipped)
            out.add(`${el.tagName}.${(el.className.baseVal ?? el.className ?? "").toString().slice(0, 70)} L${Math.round(r.left)} R${Math.round(r.right)} "${(el.textContent || "").trim().slice(0, 35)}"`);
        });
      };
      const H = document.body.scrollHeight;
      for (let y = 0; y <= H; y += 700) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 90));
        check();
      }
      scrollTo(0, document.body.scrollHeight);
      await new Promise((r) => setTimeout(r, 700));
      check();
      return [...out].slice(0, 12);
    });
    if (bad.length || errors.length) {
      failures++;
      console.log(`FAIL ${path} @${w}`);
      bad.forEach((x) => console.log("  overflow:", x));
      errors.slice(0, 3).forEach((x) => console.log("  console:", x.slice(0, 160)));
    } else {
      console.log(`ok   ${path} @${w}`);
    }
    await page.close();
  }
}
console.log(failures ? `\n${failures} failing combos` : "\nALL PASS");
await b.close();
process.exit(failures ? 1 : 0);
