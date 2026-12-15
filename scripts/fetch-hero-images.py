#!/usr/bin/env python3
"""For projects without og:image, download the largest real <img>/background
image from the live page (actual project imagery, not stock)."""
import json, re, subprocess, io, urllib.parse
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent
data = json.loads((ROOT/"data/projects.json").read_text())
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
def curl(url, timeout=25):
    r = subprocess.run(["curl","-sL","--max-time",str(timeout),"-A",UA,url], capture_output=True)
    return r.stdout if r.returncode == 0 else b""
for p in data:
    if p["image"] or not p["live"]: continue
    html = curl(p["live"]).decode("utf-8","ignore")
    urls = re.findall(r'<img[^>]+src=["\']([^"\']+)', html)
    urls += re.findall(r'srcset=["\']([^"\']+)', html)[0:5] and \
            [u.strip().split(" ")[0] for s in re.findall(r'srcset=["\']([^"\']+)', html) for u in s.split(",")]
    urls += re.findall(r'url\((https?://[^)]+)\)', html)
    seen, best = set(), None
    for u in urls:
        u = urllib.parse.urljoin(p["live"], u.replace("&amp;","&"))
        if u in seen or u.startswith("data:") or ".svg" in u: continue
        seen.add(u)
        raw = curl(u, 20)
        if len(raw) < 15000: continue
        try:
            im = Image.open(io.BytesIO(raw)); w,h = im.size
        except Exception: continue
        if w < 600 or h < 300: continue
        score = w*h
        if not best or score > best[0]: best = (score, raw, im.format, w, h, u)
    if best:
        _, raw, fmt, w, h, u = best
        ext = {"JPEG":"jpg","PNG":"png","WEBP":"webp"}.get(fmt,"jpg")
        (ROOT/"public/projects"/f"{p['slug']}.{ext}").write_bytes(raw)
        p["image"] = f"/projects/{p['slug']}.{ext}"; p["imageSource"] = "hero-img:live"
        print(p["title"], "OK", w, h, len(raw))
    else:
        print(p["title"], "STILL MISSING")
(ROOT/"data/projects.json").write_text(json.dumps(data, indent=2))
real = [p for p in data if p["image"]]
print(f"TOTAL {len(data)} REAL {len(real)} FALLBACK {len(data)-len(real)}:",
      [p["title"] for p in data if not p["image"]])
