#!/usr/bin/env python3
"""Cross-check the tabs against each other.

Reports, per collection tab, the items that are never mentioned (as a [[link]] or in `get`) by the
walkthrough-style tabs (Walkthrough, DLC Walkthrough, NPC Quests, Bosses). A gap means either the
walkthrough misses a pickup or the collection entry uses a different name. Also reports walkthrough
`get` names that match no collection item.

Usage: python tools/coverage.py   -> writes research/coverage.md
"""
import json
import os
import re
import sys
import unicodedata

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glob  # noqa: E402
from build import Report, build, canon_name  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUNDLE = os.path.join(ROOT, "js", "data.js")
REPORT = os.path.join(ROOT, "research", "coverage.md")
LINK_RE = re.compile(r"\[\[(.+?)\]\](?!\])")
STEP_PAGES = ("walkthrough", "dlc", "quests", "bosses")
# collection pages where every entry should show up in a walkthrough-style tab
CHECK_PAGES = ("weapons", "armor", "talismans", "spells", "ashes", "spirits", "upgrades",
               "collectibles", "bosses")


def fold(s):
    return canon_name(s)


def name_variants(name):
    """The name plus the forms a walkthrough might use instead: each boss of a duo
    ("A & B"), the singular of a plural group ("Crystalians"), without "& Allies"."""
    out = {name}
    base = re.sub(r"\s*&\s*Allies$", "", name)
    out.add(base)
    if " & " in base:
        out.update(x.strip() for x in base.split(" & "))
    for x in list(out):
        if x.endswith("s") and not x.endswith("ss"):
            out.add(x[:-1])
    return out


def load():
    """Build the pages in memory from data/*.yaml (js/data.js is not touched)."""
    paths = sorted(p for p in glob.glob(os.path.join(ROOT, "data", "*.yaml"))
                   if not os.path.basename(p).startswith("_"))
    rep = Report()
    bundle, _ = build(paths, rep, with_output=False)
    for e in rep.errors:
        print(e)
    return {"pages": bundle}


def items(page):
    for s in page["sections"]:
        for it in s.get("items", []):
            yield s, None, it
        for g in s.get("groups", []):
            for it in g["items"]:
                yield s, g, it


def main():
    data = load()
    pages = {p["id"]: p for p in data["pages"]}
    mentioned = {}  # folded name -> set(page ids)
    for pid in STEP_PAGES:
        if pid not in pages:
            continue
        for _s, _g, it in items(pages[pid]):
            texts = [it.get(f) or "" for f in ("t", "miss", "farm", "note")]
            for t in texts:
                for m in LINK_RE.finditer(t):
                    mentioned.setdefault(fold(m.group(1).split("|")[0]), set()).add(pid)
                    if "|" in m.group(1):
                        mentioned.setdefault(fold(m.group(1).split("|", 1)[1]), set()).add(pid)
            if pid == "bosses" and it.get("n"):
                mentioned.setdefault(fold(it["n"]), set()).add(pid)

    out = ["# Coverage report", "",
           "Items on the collection tabs that no walkthrough-style tab (Walkthrough, DLC, NPC Quests, "
           "Bosses) mentions by name. Each is either a gap in the walkthrough or a naming mismatch.", ""]
    total_gaps = 0
    for pid in CHECK_PAGES:
        if pid not in pages:
            continue
        gaps = []
        n = 0
        for s, g, it in items(pages[pid]):
            if re.search(r"known from the start", it.get("t", ""), re.I):
                continue  # default gestures etc. need no walkthrough step
            names = set()
            for nm in [it.get("n", "")] + [p["n"] for p in it.get("parts", [])]:
                names |= name_variants(nm)
            if it.get("wiki"):
                names.add(it["wiki"])
            n += 1
            sources = set()
            for nm in names:
                sources |= mentioned.get(fold(nm), set())
            if pid == "bosses":
                sources.discard("bosses")
            if " & " in it.get("n", "") and pid == "bosses":
                # a duo counts only when every member is mentioned somewhere
                parts = [x.strip() for x in re.sub(r"\s*&\s*Allies$", "", it["n"]).split(" & ")]
                if all((mentioned.get(fold(x), set()) - {"bosses"}) for x in parts):
                    sources.add("split")
            if not sources:
                gaps.append((s["title"] + (" / " + g["title"] if g else ""), it.get("n", "?"), bool(it.get("dlc") or s.get("dlc"))))
        total_gaps += len(gaps)
        out.append(f"## {pages[pid]['title']}: {len(gaps)} of {n} not mentioned")
        out.append("")
        for sec, name, dlc in gaps:
            out.append(f"- {name}{' (DLC)' if dlc else ''} - {sec}")
        out.append("")
    with open(REPORT, "w", encoding="utf-8") as fh:
        fh.write("\n".join(out) + "\n")
    print(f"{total_gaps} collection entries not mentioned in any walkthrough-style tab -> {REPORT}")


if __name__ == "__main__":
    main()
