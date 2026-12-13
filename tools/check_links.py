#!/usr/bin/env python3
"""Check that every wiki link in js/data.js resolves to an existing Fextralife page.

Usage:
    python tools/check_links.py            # check all links (results cached in research/link_cache.json)
    python tools/check_links.py --report   # only print the report from the cache

Writes research/broken_links.md with every link target that 404s, where it is used, and
suggested fixes (accent-free spelling that works). Fix them by adding entries to
data/_wiki_aliases.yaml (in-game name -> Fextralife page title) or by correcting the data.
"""
import argparse
import concurrent.futures
import json
import os
import re
import sys
import threading
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUNDLE = os.path.join(ROOT, "js", "data.js")
CACHE = os.path.join(ROOT, "research", "link_cache.json")
REPORT = os.path.join(ROOT, "research", "broken_links.md")
WIKI = "https://eldenring.wiki.fextralife.com/"
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/130.0 Safari/537.36")
LINK_RE = re.compile(r"\[\[(.+?)\]\](?!\])")


def fold(s):
    s = unicodedata.normalize("NFD", s)
    return "".join(c for c in s if not unicodedata.combining(c)).lower().replace("’", "'")


def strip_accents(s):
    s = unicodedata.normalize("NFD", s)
    return "".join(c for c in s if not unicodedata.combining(c))


def url_for(target, aliases):
    t = target.strip()
    t = aliases.get(fold(t), t)
    t = re.sub(r"\[(\d+)\]", r"(\1)", t)
    t = re.sub(r"\s+", "_", t)
    return WIKI + urllib.parse.quote(t, safe="/:_()',!-.~*;@&=+$")


def load_bundle():
    with open(BUNDLE, encoding="utf-8") as fh:
        src = fh.read()
    start = src.index("{")
    return json.loads(src[start:src.rstrip().rstrip(";").rindex("}") + 1])


def collect(data):
    uses = {}

    def add(target, where):
        target = target.strip()
        if target:
            uses.setdefault(target, set()).add(where)

    def scan_text(text, where):
        for m in LINK_RE.finditer(text or ""):
            inner = m.group(1)
            add(inner.split("|", 1)[0], where)

    def scan_item(it, where):
        if it.get("n"):
            add(it.get("wiki") or it["n"], where)
        for fld in ("t", "miss", "farm", "note", "verify"):
            scan_text(it.get(fld), where)
        for p in it.get("parts", []):
            add(p.get("wiki") or p["n"], where)
            for fld in ("t", "miss", "farm", "note", "verify"):
                scan_text(p.get(fld), where)

    for page in data["pages"]:
        scan_text(page.get("intro"), page["id"])
        for s in page["sections"]:
            where = f"{page['id']}/{s['id']}"
            if s.get("wiki"):
                add(s["wiki"], where)
            scan_text(s.get("note"), where)
            for it in s.get("items", []):
                scan_item(it, where)
            for g in s.get("groups", []):
                gw = f"{where}/{g['id']}"
                if g.get("wiki"):
                    add(g["wiki"], gw)
                scan_text(g.get("note"), gw)
                for it in g["items"]:
                    scan_item(it, gw)
    return uses


_lock = threading.Lock()
_last = [0.0]


def fetch_status(url, delay):
    with _lock:
        wait = _last[0] + delay - time.time()
        if wait > 0:
            time.sleep(wait)
        _last[0] = time.time()
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            body = resp.read(4096).decode("utf-8", "replace")
            m = re.search(r"<title>([^<|]*)", body)
            return {"status": resp.status, "final": resp.geturl(), "title": m.group(1).strip() if m else ""}
    except urllib.error.HTTPError as e:
        return {"status": e.code, "final": url, "title": ""}
    except Exception as e:  # network trouble: do not cache
        return {"status": 0, "final": url, "title": str(e)[:80]}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--report", action="store_true")
    ap.add_argument("--delay", type=float, default=0.4, help="seconds between requests")
    ap.add_argument("--workers", type=int, default=3)
    args = ap.parse_args()

    data = load_bundle()
    aliases = {fold(k): v for k, v in (data.get("aliases") or {}).items()}
    uses = collect(data)
    cache = {}
    if os.path.exists(CACHE):
        with open(CACHE, encoding="utf-8") as fh:
            cache = json.load(fh)

    urls = {}
    for target in uses:
        if aliases.get(fold(target.strip())) == "":
            continue  # aliased to null: shown as plain text, no link to check
        urls.setdefault(url_for(target, aliases), []).append(target)
    todo = [u for u in urls if u not in cache or cache[u].get("status") in (0, None)]
    if not args.report and todo:
        print(f"{len(urls)} unique links, {len(todo)} to check ...", flush=True)
        done = 0
        with concurrent.futures.ThreadPoolExecutor(args.workers) as ex:
            for url, res in zip(todo, ex.map(lambda u: fetch_status(u, args.delay), todo)):
                if res["status"]:
                    cache[url] = res
                done += 1
                if done % 100 == 0:
                    print(f"  {done}/{len(todo)}", flush=True)
                    with open(CACHE, "w", encoding="utf-8") as fh:
                        json.dump(cache, fh, ensure_ascii=False, indent=0)
        with open(CACHE, "w", encoding="utf-8") as fh:
            json.dump(cache, fh, ensure_ascii=False, indent=0)

    # Try accent-free spellings for broken targets (cheap and often right on Fextralife).
    broken = {u: t for u, t in urls.items() if cache.get(u, {}).get("status") == 404}
    suggestions = {}
    if not args.report:
        alt = {}
        for u, targets in broken.items():
            plain = strip_accents(targets[0])
            if plain != targets[0]:
                alt[url_for(plain, aliases)] = (u, plain)
        alt_todo = [a for a in alt if a not in cache]
        with concurrent.futures.ThreadPoolExecutor(args.workers) as ex:
            for a, res in zip(alt_todo, ex.map(lambda x: fetch_status(x, args.delay), alt_todo)):
                if res["status"]:
                    cache[a] = res
        with open(CACHE, "w", encoding="utf-8") as fh:
            json.dump(cache, fh, ensure_ascii=False, indent=0)
        for a, (u, plain) in alt.items():
            if cache.get(a, {}).get("status") == 200:
                suggestions[u] = plain

    ok = sum(1 for u in urls if cache.get(u, {}).get("status") == 200)
    lines = ["# Broken wiki links", "",
             f"{len(urls)} unique link targets, {ok} OK, {len(broken)} returning 404, "
             f"{len(urls) - ok - len(broken)} other/unchecked.", "",
             "Fix by adding `in-game name: Fextralife Page Title` to `data/_wiki_aliases.yaml`.", "",
             "| Target | Uses | Suggestion | Used in |", "| --- | --- | --- | --- |"]
    rows = []
    for u, targets in broken.items():
        where = sorted({w for t in targets for w in uses[t]})
        n = sum(len(uses[t]) for t in targets)
        rows.append((n, targets[0], suggestions.get(u, ""), ", ".join(where[:4]) + (" ..." if len(where) > 4 else "")))
    rows.sort(key=lambda r: (-r[0], r[1]))
    for n, t, sug, where in rows:
        lines.append(f"| {t} | {n} | {sug} | {where} |")
    with open(REPORT, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
    print(f"{len(urls)} targets: {ok} ok, {len(broken)} broken ({len(suggestions)} with accent-free fix). Report: {REPORT}")


if __name__ == "__main__":
    sys.exit(main())
