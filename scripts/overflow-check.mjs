import { chromium } from "playwright-core";
const b = await chromium.launch();
for (const [path,w] of [["/",375],["/about",768],["/contact",375]]) {
  const page = await b.newPage({ viewport:{width:w,height:812} });
  await page.goto("http://localhost:3100"+path,{waitUntil:"networkidle"}).catch(()=>{});
  await page.waitForTimeout(1200);
  const bad = await page.evaluate(() => {
    const out=[];
    document.querySelectorAll("*").forEach(el=>{
      const r=el.getBoundingClientRect();
      if (r.right>innerWidth+1 || r.left<-1) out.push(`${el.tagName}.${(el.className.baseVal??el.className??"").toString().slice(0,80)} L${Math.round(r.left)} R${Math.round(r.right)} "${(el.textContent||"").trim().slice(0,40)}"`);
    });
    return out.slice(0,15);
  });
  console.log(path,w); bad.forEach(x=>console.log(" ",x));
  await page.close();
}
await b.close();
