#!/usr/bin/env python3
"""Fetch real og:image/twitter:image for each live project; save locally.
Writes data/projects.json with image path + imageSource. Missing -> fallback list."""
import json, re, os, sys, urllib.request, urllib.parse, concurrent.futures
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
SRC = Path.home()/"workspace/goals/10-day-freelancing-and-job-search/files/portfolio/projects.json"
rows = [r for r in json.loads(SRC.read_text()) if r.get("status")=="Live"]
# DigiTools extra (SiteSherpa already in live list)
rows.append({"title":"DigiTools","company":"Personal Project","category":"E-Commerce","tech":"React","status":"Live","marketplace":None,"live":"https://tusr-digitools.netlify.app/","preview":None,"github":"https://github.com/Tusar78/DigitTools","notes":None})
FEATURED = ["Healen","Finhero","NordHaven","DigiTools","Scriber","Raw Studio","SwiftForm","SiteSherpa"]
def slug(t):
    t=t.replace("Talentalk","Talentank")
    return re.sub(r'[^a-z0-9]+','-',t.lower()).strip('-')
UA={"User-Agent":"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36"}
def get(url, timeout=25):
    import subprocess
    r=subprocess.run(["curl","-sL","--max-time",str(timeout),"-A",UA["User-Agent"],"-w","\n%{content_type}\n%{url_effective}",url],capture_output=True)
    if r.returncode!=0: raise RuntimeError(f"curl {r.returncode}")
    body,ct,final=r.stdout.rsplit(b"\n",2)
    return body, ct.decode().split(";")[0].strip(), final.decode().strip()
def og_image(url):
    try:
        data,ct,final=get(url)
        html=data.decode('utf-8','ignore')
        for pat in [r'property=["\']og:image(?::secure_url)?["\'][^>]*content=["\']([^"\']+)',
                    r'content=["\']([^"\']+)["\'][^>]*property=["\']og:image',
                    r'name=["\']twitter:image["\'][^>]*content=["\']([^"\']+)',
                    r'content=["\']([^"\']+)["\'][^>]*name=["\']twitter:image']:
            m=re.search(pat,html,re.I)
            if m:
                return urllib.parse.urljoin(final,m.group(1).replace('&amp;','&'))
    except Exception as e:
        print("  page fail",url,e)
    return None
def process(r):
    title="Talentank" if r["title"]=="Talentalk" else r["title"]
    s=slug(title); out=None; source="fallback"
    for kind in ["live","marketplace"]:
        url=r.get(kind)
        if not url: continue
        img=og_image(url)
        if not img: continue
        try:
            data,ct,final=get(img)
            if ct and ct.startswith("image/") and len(data)>8000:
                ext={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/avif":"avif"}.get(ct,"jpg")
                p=ROOT/"public"/"projects"/f"{s}.{ext}"; p.write_bytes(data)
                out=f"/projects/{s}.{ext}"; source=f"og:{kind}"; print(title,"OK",source,len(data)); break
            else: print(title,"bad img",ct,len(data))
        except Exception as e: print(title,"img fail",e)
    if not out: print(title,"MISSING")
    tech=[t.strip() for t in re.split(r'[,/]',r.get("tech") or "Webflow") if t.strip()]
    if title=="DigiTools": tech=["React","Tailwind CSS","DaisyUI"]
    if title=="SiteSherpa": tech=["React"]
    return {"slug":s,"title":title,"company":r.get("company"),"category":r.get("category"),"tech":tech,
            "status":"Live","marketplace":r.get("marketplace"),"live":r.get("live"),"github":r.get("github"),
            "featured":title in FEATURED,"image":out,"imageSource":source}
with concurrent.futures.ThreadPoolExecutor(8) as ex:
    projects=list(ex.map(process,rows))
order={t:i for i,t in enumerate(FEATURED)}
projects.sort(key=lambda p:(0,order[p["title"]]) if p["featured"] else (1,p["title"].lower()))
(ROOT/"data").mkdir(exist_ok=True)
(ROOT/"data"/"projects.json").write_text(json.dumps(projects,indent=2))
real=[p for p in projects if p["image"]]; fb=[p["title"] for p in projects if not p["image"]]
print(f"\nTOTAL {len(projects)} REAL {len(real)} FALLBACK {len(fb)}: {fb}")
