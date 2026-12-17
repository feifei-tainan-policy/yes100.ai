"""Confirm GitHub Pages is returning the deployed revision, with no redirects."""
from hashlib import sha256
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlopen, Request
import time
import subprocess

revision = subprocess.check_output(["git","rev-parse","HEAD"]).decode().strip()
routes = ["/", "/en/", "/course/", "/island/", "/fei-bike/", "/fei-bike/game/"]

def check(route):
    local = Path(route[1:]) / "index.html"
    url = "https://yes100.ai" + route + "?check=" + revision[:12]
    expected = sha256(subprocess.check_output(["git","show","HEAD:"+local.as_posix()])).digest()
    for attempt in range(5):
        try:
            req = Request(url, headers={"Cache-Control":"no-cache","Accept-Encoding":"identity"})
            with urlopen(req,timeout=12) as r:
                if r.status==200 and r.url==url and sha256(r.read(10*1024**2)).digest()==expected:
                    print(route, "OK")
                    return
        except OSError:
            pass
        time.sleep(8)
    raise RuntimeError("Public revision mismatch: "+route)

with ThreadPoolExecutor(4) as pool:
    list(pool.map(check,routes))
