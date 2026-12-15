import { chromium } from "playwright-core";
const BASE = "http://localhost:3100";
const b = await chromium.launch();
let fails = 0;
const check = (name, cond, extra = "") => {
  console.log(`${cond ? "PASS" : "FAIL"} ${name} ${extra}`);
  if (!cond) fails++;
};

// ---------- Timeline active persistence (desktop + mobile) ----------
for (const [label, w, h] of [["desktop", 1280, 800], ["mobile", 375, 812]]) {
  const page = await b.newPage({ viewport: { width: w, height: h } });
  await page.goto(BASE + "/about", { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const states = () => page.$$eval("[data-timeline-item]", (els) =>
    els.map((e) => e.dataset.active === "true"));
  const scrollToItem = async (idx, frac) => {
    await page.evaluate(([i, f]) => {
      const el = document.querySelectorAll("[data-timeline-item]")[i];
      const y = el.getBoundingClientRect().top + scrollY - innerHeight * f;
      scrollTo(0, y);
    }, [idx, frac]);
    await page.waitForTimeout(450);
  };
  check(`${label} timeline initially all inactive`, (await states()).every((s) => !s), JSON.stringify(await states()));
  await scrollToItem(0, 0.5); // first card well past trigger
  let s = await states();
  check(`${label} item1 active after passing`, s[0] === true, JSON.stringify(s));
  await scrollToItem(2, 0.5); // scroll far past items 1-2
  s = await states();
  check(`${label} items stay active after scrolling past (no revert)`, s[0] && s[1] && s[2], JSON.stringify(s));
  if (label === "desktop") await page.screenshot({ path: "screenshots/about-timeline-midscroll-desktop.png" });
  else await page.screenshot({ path: "screenshots/about-timeline-midscroll-mobile.png" });
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(600);
  s = await states();
  check(`${label} all active at page bottom`, s.every(Boolean), JSON.stringify(s));
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(600);
  s = await states();
  check(`${label} deactivates scrolling back to top`, s.every((x) => !x), JSON.stringify(s));
  await page.close();
}

// ---------- Projects: technology filter + load more remaining ----------
{
  const page = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(BASE + "/projects", { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  check("filter label is Technology", await page.getByText("Filter by Technology:").isVisible());
  check("no Category label", (await page.getByText("Filter by Category:").count()) === 0);
  const status = () => page.locator('[role="status"]').innerText();
  check("initial showing 6 of 39", (await status()).includes("6") && (await status()).includes("39"), await status());
  const loadBtn = page.getByRole("button", { name: /Load More Projects/ });
  check("load more shows 33 remaining", (await loadBtn.innerText()).includes("33 remaining"), await loadBtn.innerText());
  await page.screenshot({ path: "screenshots/projects-filter-loadmore-desktop.png" });
  await loadBtn.click(); await page.waitForTimeout(800);
  check("after load: 12 of 39, 27 remaining",
    (await status()).includes("12") && (await loadBtn.innerText()).includes("27 remaining"),
    `${await status()} | ${await loadBtn.innerText()}`);
  await page.getByRole("button", { name: /^React/ }).click(); await page.waitForTimeout(900);
  check("React filter shows 2 of 2, no load more",
    (await status()).includes("2 of 2") && (await loadBtn.count()) === 0, await status());
  await page.screenshot({ path: "screenshots/projects-filter-react-desktop.png" });
  await page.getByRole("button", { name: /^Webflow/ }).click(); await page.waitForTimeout(900);
  check("Webflow filter 6 of 37, 31 remaining",
    (await status()).includes("6") && (await status()).includes("37") &&
    (await loadBtn.innerText()).includes("31 remaining"),
    `${await status()} | ${await loadBtn.innerText()}`);
  await page.getByLabel("Search projects").fill("healen"); await page.waitForTimeout(900);
  check("search within filter works", (await status()).includes("1 of 1"), await status());
  await page.close();
}

// ---------- Mobile testimonials screenshot + card bounds ----------
{
  const page = await b.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => {
    document.querySelectorAll("figure").forEach((f) => f.scrollIntoView());
  });
  await page.waitForTimeout(1200);
  const bounds = await page.$$eval("figure", (els) =>
    els.map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; }));
  check("testimonial cards inside 375 viewport",
    bounds.every(([l, r]) => l >= 0 && r <= 375), JSON.stringify(bounds));
  await page.screenshot({ path: "screenshots/home-testimonials-mobile.png" });
  // light mode sanity
  await page.evaluate(() => { localStorage.setItem("theme-mode", "light"); });
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  check("light mode applies", (await page.evaluate(() => document.documentElement.dataset.mode)) === "light");
  await page.close();
}

// ---------- Internal links + images ----------
{
  const page = await b.newPage();
  const seen = new Set(); const queue = ["/", "/about", "/projects", "/contact"];
  const bad = [];
  for (const path of queue) {
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    if (!res.ok()) bad.push(`${path} HTTP ${res.status()}`);
    const hrefs = await page.$$eval("a[href^='/']", (els) => els.map((e) => e.getAttribute("href")));
    hrefs.forEach((href) => { if (!seen.has(href)) { seen.add(href); if (!queue.includes(href)) queue.push(href); } });
    const imgs = await page.$$eval("img", (els) => els.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
    imgs.forEach((src) => bad.push(`broken img on ${path}: ${src}`));
  }
  check(`all ${queue.length} internal routes + images ok`, bad.length === 0, bad.slice(0, 5).join("; "));
  await page.close();
}

console.log(fails ? `\n${fails} FAILURES` : "\nALL CHECKS PASS");
await b.close();
process.exit(fails ? 1 : 0);
