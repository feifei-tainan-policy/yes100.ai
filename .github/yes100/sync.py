"""One-way static mirror. Reads only the published Yes100 origin; never executes it."""
import concurrent.futures as cf
import hashlib
import json
from html.parser import HTMLParser
from pathlib import Path
import os
import re
import subprocess
import time
from urllib.parse import quote, unquote, urljoin, urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, Request
from urllib.error import HTTPError
import xml.etree.ElementTree as ET

SOURCE = "https://yes100-films.thewillie-35.chatgpt.site"
LIVE = "https://yes100.ai"
STATE = ".github/yes100/managed.json"
RESERVED = {"course", "island", "fei-bike", "posters", "404.html", "favicon.ico",
            "apple-touch-icon.png", "favicon-32.png", "cname", "readme.md",
            "index.htm", "course.html", "island.html", "fei-bike.html", "posters.html"}
TEXT = {".html", ".css", ".js", ".mjs", ".json", ".webmanifest", ".xml", ".txt", ".svg", ".vtt"}
EXT = TEXT | {".webp", ".png", ".jpg", ".jpeg", ".gif", ".avif", ".pdf", ".ttf",
              ".woff", ".woff2", ".otf", ".mp4", ".webm", ".mp3", ".ico"}
MAX = 48 * 1024**2
CDN = re.compile(r'<script\b[^>]*>(?:(?!</script>).)*?__CF\$cv(?:(?!</script>).)*?</script>', re.S)
ETAG = re.compile(r'(?:W/)?"[a-zA-Z0-9:._-]{1,128}"')
def require(cond, reason):
    if not cond:
        raise ValueError(reason)

def sha(data):
    return hashlib.sha256(data).hexdigest()

def check_path(key):
    parts = key.split("/")
    require(0 < len(key) < 230 and all(re.fullmatch(r"[\w][\w.+@ -]*|-[\w.+@ -]+", x)
            and not x.endswith((".", " ")) and not x.startswith("_") for x in parts), "Unsafe site path")
    require(parts[0].casefold() not in RESERVED and Path(key).suffix.lower() in EXT,
            f"Protected or invalid path: {key}")
    p = Path(key)
    require(not any(q.is_symlink() for q in (p, *p.parents)) and p.resolve().is_relative_to(Path.cwd()),
            "Unsafe file location")
    return p

def name(path):
    path = unquote(path, errors="strict")
    require(path.startswith("/") and "//" not in path and "\\" not in path, "Invalid route")
    if path.endswith("/"):
        path += "index.html"
    elif not Path(path).suffix:
        path += "/index.html"
    check_path(path[1:])
    return path[1:]

def route(key):
    return "/" + quote(key.removesuffix("index.html") if key.split("/")[-1]=="index.html" else key, safe="/@+")

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def download(key, previous=None):
    check_path(key)
    target = SOURCE + route(key)
    headers = {"User-Agent": "Yes100-Website-Mirror/1.0", "Accept-Encoding":"identity", "Cache-Control":"no-cache"}
    if previous and previous.get("etag") and ETAG.fullmatch(previous["etag"]):
        headers["If-None-Match"] = previous["etag"]
    for n in range(3):
        try:
            with build_opener(NoRedirect).open(Request(target, headers=headers), timeout=20) as r:
                require(r.status == 200 and r.geturl() == target, "Origin did not return this file")
                data = r.read(MAX+1)
                require(0 < len(data) <= MAX, f"Unexpected size: {key}")
                if r.headers.get("Content-Length"):
                    require(len(data)==int(r.headers["Content-Length"]), "Truncated download")
                require(key.endswith(".html") or r.headers.get_content_type()!="text/html", f"Unexpected HTML: {key}")
                return data, r.headers.get("ETag","")
        except HTTPError as e:
            if e.code==304 and previous and "If-None-Match" in headers:
                cached = Path(key).read_bytes()
                require(sha(cached)==previous["sha256"], "Changed local cache")
                return cached,previous["etag"]
            if e.code < 500 and e.code!=429 or n==2:
                raise RuntimeError(f"Origin HTTP {e.code} for {key}") from None
        except OSError:
            if n==2:
                raise
        time.sleep(2**n)

def css_refs(text):
    return [s.strip() for s in re.findall(r"""(?:url\(\s*|@import\s+)['"]?([^)'"\s]+)""",text)]

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = set()
        self.ids = set()
        self.css = False
    def handle_data(self, data):
        if self.css:
            self.refs.update(css_refs(data))
    def handle_endtag(self, tag):
        if tag=="style":
            self.css=False
    def handle_starttag(self,tag,attrs):
        a = dict(attrs)
        if tag=="style":
            self.css=True
        if "id" in a:
            self.ids.add(a["id"])
        require(tag!="base", "Cannot mirror a custom base element")
        for k in ("href","src","poster","data-src","data-poster"):
            if a.get(k):
                self.refs.add(a[k])
        for k in ("srcset","data-srcset"):
            if a.get(k) and not a[k].startswith("data:"):
                self.refs.update(v.split()[0] for v in a[k].split(",") if v.strip())
        if a.get("style"):
            self.refs.update(css_refs(a["style"]))
        if tag=="meta" and (a.get("property") or a.get("name")) in ("og:image","twitter:image","og:video"):
            self.refs.add(a.get("content") or "")

def normalize(key, data):
    ext=Path(key).suffix.lower()
    if ext not in TEXT:
        require(not re.search(br'<(?:!doctype\s+html|html\b)', data[:400].lower()), f"Invalid media: {key}")
        if ext==".pdf":
            require(data.startswith(b"%PDF-") and b"%%EOF" in data[-2048:], f"Invalid PDF: {key}")
        return data, set(), set()
    s=data.decode("utf-8")
    ids=set()
    if ext==".html":
        s=CDN.sub("",s)
        require("</html>" in s.lower() and "yes100" in s.lower() and "/cdn-cgi/" not in s and
                "<title>" in s.lower() and "</body>" in s.lower(), f"Invalid or incomplete page: {key}")
        parser=Links()
        parser.feed(s)
        parser.close()
        refs,ids=parser.refs,parser.ids
    elif ext==".css":
        refs=css_refs(s)
    elif ext in (".js",".mjs"):
        refs=re.findall(r"""["'](/[\w./+@%-]+\.(?:ttf|woff2?|jpg|png|webp|jpeg|avif|mp4|pdf|ico|json|js|css|svg))["']""",s,re.I)
    else:
        refs=set()
    return s.replace(SOURCE,LIVE).encode(),refs,ids

def sitemap(data):
    require(len(data) < 2000000 and b'<!DOCTYPE' not in data, "Invalid sitemap")
    urls = [x.text.strip() for x in ET.fromstring(data).findall("{*}url/{*}loc")]
    require(urls and all(u.startswith((SOURCE+"/",LIVE+"/")) for u in urls), "Unexpected sitemap origin")
    listed={name(urlsplit(u).path) for u in urls}
    require({"index.html","en/index.html"} <= listed, "Missing language homepages")
    return listed

def collect(old):
    for key,item in old.items():
        p=check_path(key)
        require(p.is_file() and sha(p.read_bytes())==item["sha256"], f"File edited outside sync: {key}")
    initial=download("sitemap.xml")
    listed=sitemap(initial[0])
    pending=listed | {"sitemap.xml","robots.txt"}
    bodies,state,anchors,ids,seen={},{},[],{},set()
    roots={k.split("/")[0] for k in old}
    def fetch(k):
        p=check_path(k)
        if k not in old:
            require(not p.exists() and (not Path(p.parts[0]).exists() or p.parts[0] in roots),
                    f"Would overwrite an unrelated file: {k}")
        if k=="sitemap.xml":
            return initial
        return download(k,old.get(k) if p.suffix not in TEXT else None)
    with cf.ThreadPoolExecutor(max_workers=6) as pool:
        while pending:
            batch=sorted(pending)
            pending=set()
            require(len(batch)+len(bodies)<=600,"Too many site files")
            for k,(raw,etag) in zip(batch,pool.map(fetch,batch)):
                require(k.casefold() not in seen,"Case-insensitive collision")
                seen.add(k.casefold())
                data,refs,ids[k]=normalize(k,raw)
                bodies[k]=data
                require(sum(map(len,bodies.values()))<=250*1024**2, "Mirror size exceeded")
                state[k]={"sha256":sha(data)}
                if Path(k).suffix not in TEXT and ETAG.fullmatch(etag):
                    state[k]["etag"]=etag
                for ref in refs:
                    u=urlsplit(urljoin(SOURCE+route(k),ref.strip()))
                    if u.netloc not in (urlsplit(SOURCE).netloc,urlsplit(LIVE).netloc):
                        continue
                    if unquote(u.path).split("/")[1].casefold() in RESERVED:
                        continue
                    target=name(u.path)
                    pending.add(target)
                    if u.fragment and target.endswith(".html") and not u.fragment.startswith(":~:"):
                        anchors.append((target,unquote(u.fragment)))
            pending.difference_update(bodies)
    require(len(old.keys()-bodies.keys())<=max(8,len(old)//4),"Large removal: inspect source before publishing")
    require(all(frag in ids[key] for key,frag in anchors),"Missing fragment on linked page")
    require(download("sitemap.xml")[0]==initial[0],"Sitemap changed while syncing")
    require(normalize("index.html",download("index.html")[0])[0]==bodies["index.html"],"Homepage changed while syncing")
    print(f"Validated {len(listed)} sitemap pages, {len(state)} total files and {len(anchors)} fragment references.")
    return state,bodies

def git(*args):
    return subprocess.check_output(["git","--literal-pathspecs",*args]).decode().strip()

def apply(old, state, bodies):
    changed={k for k in state if state[k]["sha256"]!=old.get(k,{}).get("sha256")}
    removed=old.keys()-state.keys()
    touched=changed|removed
    if not touched:
        print("No website changes.")
        return
    for k in touched:
        p=check_path(k)
        if k in old:
            require(sha(p.read_bytes())==old[k]["sha256"],"Local conflict")
        else:
            require(not p.exists(),"Unmanaged file")
    for k in changed:
        p=check_path(k)
        p.parent.mkdir(parents=True,exist_ok=True)
        p.write_bytes(bodies[k])
    for k in removed:
        check_path(k).unlink()
    Path(STATE).write_text(json.dumps(state,indent=2,sort_keys=True)+"\n",encoding="utf8",newline="\n")
    git("add","--",STATE,*sorted(touched))
    staged=set(git("diff","--cached","--no-renames","--name-only","-z").rstrip("\0").split("\0"))
    require(staged==touched|{STATE},"Unexpected staged file")
    print(f"Validated exact change set: {len(changed)} updated, {len(removed)} retired; no other paths staged.")

if __name__=="__main__":
    require(Path("CNAME").read_text().strip()=="yes100.ai" and Path(".nojekyll").exists(),"Wrong checkout")
    require(not git("status","--porcelain"),"Use a clean checkout")
    old=json.loads(Path(STATE).read_text("utf8"))
    state,bodies=collect(old)
    apply(old,state,bodies)
