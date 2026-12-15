#!/usr/bin/env python3
"""Validate data/*.yaml and bundle it into js/data.js.

Usage:
    python tools/build.py                     # validate everything, write js/data.js
    python tools/build.py --check FILE...     # validate the given files only (no output)
    python tools/build.py --check             # validate every data file (no output)
    python tools/build.py --stats             # also print per-section counts
"""
import argparse
import datetime
import glob
import json
import os
import re
import sys
import unicodedata

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.exit("PyYAML is required: python -m pip install pyyaml")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")
OUT_FILE = os.path.join(ROOT, "js", "data.js")

STEP_TAGS = {
    "boss", "elite", "invader", "npc", "missable", "weapon", "armor", "talisman", "sorcery", "incantation",
    "aow", "spirit", "upgrade", "smithing", "key", "map", "bell", "cookbook", "crystal",
    "gesture", "misc",
}
PAGE_KEYS = {"page", "title", "nav", "kind", "intro", "sections", "tab_order", "overall"}
SECTION_KEYS = {"id", "title", "wiki", "order", "dlc", "tp", "level", "note", "items", "groups"}
GROUP_KEYS = {"id", "title", "wiki", "note", "dlc", "tp", "items", "level"}
ITEM_KEYS = {"id", "name", "text", "dlc", "tp", "tags", "missable", "farm", "note", "verify", "wiki",
             "parts", "get"}
PART_KEYS = {"id", "name", "text", "wiki", "dlc", "note", "missable", "farm", "verify"}
ID_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
# [[Target]] or [[Target|label]]; targets may contain single brackets, e.g. [[Cookbook [1]]]
LINK_RE = re.compile(r"\[\[(.+?)\]\](?!\])")


def slug(text):
    text = unicodedata.normalize("NFKD", str(text))
    text = "".join(c for c in text if not unicodedata.combining(c))
    text = text.lower().replace("'", "").replace("’", "")
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    return text or "x"


def norm_name(text):
    text = unicodedata.normalize("NFKD", str(text))
    text = "".join(c for c in text if not unicodedata.combining(c))
    text = text.lower().replace("’", "'")
    return re.sub(r"\s+", " ", text).strip()


def canon_name(text):
    """Looser key for matching `get` names: ignores quotes/punctuation, the 'Ash of War:' prefix,
    a trailing 'Ashes' (spirit ashes) and 'Map: X' vs 'Map (X)'."""
    s = norm_name(text).replace("\u201c", "").replace("\u201d", "")
    s = re.sub(r"^ash of war:\s*", "", s)
    s = re.sub(r"\s+ashes$", "", s)
    if s.startswith("map"):
        s = re.sub(r"^map\s*[:(]\s*", "map ", s).rstrip(")")
    s = re.sub(r"[^a-z0-9\[\] ]", "", s)
    return re.sub(r"\s+", " ", s).strip()


# Pages whose names are not targets for `get` (they repeat names from the collection tabs).
GET_INDEX_EXCLUDE = {"farming", "achievements", "bosses"}


class Report:
    def __init__(self):
        self.errors = []
        self.warnings = []

    def err(self, where, msg):
        self.errors.append(f"ERROR   {where}: {msg}")

    def warn(self, where, msg):
        self.warnings.append(f"warning {where}: {msg}")


def check_markup(rep, where, text):
    if not isinstance(text, str):
        rep.err(where, f"text must be a string, got {type(text).__name__}")
        return
    links = list(LINK_RE.finditer(text))
    if text.count("[[") != len(links):
        rep.err(where, f"unbalanced [[ ]] in: {text[:80]}")
    for m in links:
        if not m.group(1).strip() or m.group(1).startswith("|"):
            rep.err(where, f"empty link target in: {text[:80]}")
    if text.count("**") % 2:
        rep.warn(where, f"odd number of ** in: {text[:80]}")


class StrictLoader(yaml.SafeLoader):
    """SafeLoader that rejects duplicate keys (PyYAML silently keeps the last one)."""


def _strict_mapping(loader, node, deep=False):
    seen = {}
    for key_node, _ in node.value:
        key = loader.construct_object(key_node, deep=deep)
        if key in seen:
            raise yaml.constructor.ConstructorError(
                None, None, f"duplicate key '{key}' (first on line {seen[key] + 1})", key_node.start_mark)
        seen[key] = key_node.start_mark.line
    return loader.construct_mapping(node, deep=deep)


StrictLoader.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG, _strict_mapping)


def load_files(paths, rep):
    docs = []
    for path in paths:
        try:
            name = os.path.relpath(path, ROOT)
        except ValueError:  # different drive on Windows
            name = path
        try:
            with open(path, encoding="utf-8") as fh:
                doc = yaml.load(fh, Loader=StrictLoader)  # noqa: S506 - SafeLoader subclass
        except yaml.YAMLError as exc:
            rep.err(name, f"YAML parse error: {exc}")
            continue
        if not isinstance(doc, dict):
            rep.err(name, "top level must be a mapping")
            continue
        for k in doc:
            if k not in PAGE_KEYS:
                rep.warn(name, f"unknown page key '{k}'")
        if not doc.get("page") or not ID_RE.match(str(doc["page"])):
            rep.err(name, "missing/invalid 'page' id")
            continue
        if doc.get("kind") not in (None, "list", "steps"):
            rep.err(name, f"kind must be list or steps, got {doc.get('kind')}")
        if not isinstance(doc.get("sections"), list):
            rep.err(name, "'sections' must be a list")
            continue
        doc["_file"] = name
        docs.append(doc)
    return docs


def build_items(rep, page, kind, container, inherited_dlc, where, keyprefix, seen_keys, inherited_tp=False):
    out = []
    items = container.get("items") or []
    if not isinstance(items, list):
        rep.err(where, "'items' must be a list")
        return out
    local_ids = set()
    for idx, it in enumerate(items):
        iw = f"{where} item #{idx + 1}"
        if not isinstance(it, dict):
            rep.err(iw, f"item must be a mapping, got {it!r}"[:160])
            continue
        for k in it:
            if k not in ITEM_KEYS:
                rep.warn(iw, f"unknown item key '{k}'")
        name = it.get("name")
        text = it.get("text")
        if kind == "list":
            if not name:
                rep.err(iw, "list items need a 'name'")
                continue
            iw = f"{where} '{name}'"
            local = str(it.get("id") or slug(name))
            key = f"{page}:{local}"
        else:
            if it.get("id") in (None, ""):
                rep.err(iw, "steps need an 'id'")
                continue
            if not text:
                rep.err(iw, "steps need 'text'")
            local = str(it["id"])
            if local in local_ids:
                rep.err(iw, f"duplicate step id {local}")
            local_ids.add(local)
            key = f"{page}:{keyprefix}.{local}"
            iw = f"{where} step {local}"
        if key in seen_keys:
            rep.err(iw, f"duplicate key {key} (first in {seen_keys[key]})")
            continue
        seen_keys[key] = iw
        for fld in ("text", "missable", "farm", "note", "verify"):
            if it.get(fld) is not None:
                check_markup(rep, iw, it[fld])
        tags = it.get("tags") or []
        if not isinstance(tags, list):
            rep.err(iw, "tags must be a list")
            tags = []
        if kind == "steps":
            for t in tags:
                if t not in STEP_TAGS:
                    rep.warn(iw, f"unknown tag '{t}'")
        dlc = bool(it.get("dlc", inherited_dlc))
        rec = {"k": key}
        if name:
            rec["n"] = str(name)
        if text:
            rec["t"] = str(text).strip()
        if dlc:
            rec["dlc"] = 1
        if it.get("tp", inherited_tp):
            rec["tp"] = 1  # Tarnished Pack content (optional paid add-on, hidden by default)
        if tags:
            rec["tags"] = [str(t) for t in tags]
        if it.get("missable") is not None and it.get("missable") is not False:
            rec["miss"] = str(it["missable"]) if it["missable"] is not True else ""
            if kind == "steps" and "missable" not in tags:
                rec.setdefault("tags", []).append("missable")
        for src, dst in (("farm", "farm"), ("note", "note"), ("verify", "verify"), ("wiki", "wiki")):
            if it.get(src):
                rec[dst] = str(it[src]).strip()
        get = it.get("get")
        if get:
            if not isinstance(get, list):
                rep.err(iw, "'get' must be a list of names")
            else:
                rec["get"] = [str(g) for g in get]
        parts = it.get("parts")
        if parts:
            if not isinstance(parts, list):
                rep.err(iw, "'parts' must be a list")
            else:
                prs = []
                pseen = set()
                for p in parts:
                    if isinstance(p, str):
                        p = {"name": p}
                    if not isinstance(p, dict) or not p.get("name"):
                        rep.err(iw, f"bad part {p!r}")
                        continue
                    for k in p:
                        if k not in PART_KEYS:
                            rep.warn(iw, f"unknown part key '{k}'")
                    pl = str(p.get("id") or slug(p["name"]))
                    if pl in pseen:
                        rep.err(iw, f"duplicate part {p['name']}")
                        continue
                    pseen.add(pl)
                    pr = {"k": f"{key}/{pl}", "n": str(p["name"])}
                    for src, dst in (("text", "t"), ("wiki", "wiki"), ("note", "note"),
                                     ("farm", "farm"), ("verify", "verify")):
                        if p.get(src):
                            check_markup(rep, iw, str(p[src]))
                            pr[dst] = str(p[src]).strip()
                    if p.get("missable"):
                        pr["miss"] = str(p["missable"])
                    if p.get("dlc", dlc):
                        pr["dlc"] = 1
                    prs.append(pr)
                rec["parts"] = prs
        out.append(rec)
    return out


def build(paths, rep, with_output, report_gets=None):
    docs = load_files(paths, rep)
    pages = {}
    order = []
    for doc in docs:
        pid = doc["page"]
        if pid not in pages:
            pages[pid] = {"id": pid, "title": None, "nav": None, "kind": None, "intro": None,
                          "tab_order": None, "overall": None, "sections": [], "_files": []}
            order.append(pid)
        pg = pages[pid]
        pg["_files"].append(doc["_file"])
        for k in ("title", "nav", "kind", "intro", "tab_order", "overall"):
            if doc.get(k) is not None:
                if pg[k] is not None and pg[k] != doc[k]:
                    rep.warn(doc["_file"], f"page '{pid}' {k} redefined ({pg[k]!r} -> {doc[k]!r})")
                pg[k] = doc[k]
        for s in doc["sections"]:
            if isinstance(s, dict):
                s["_file"] = doc["_file"]
            pg["sections"].append(s)

    bundle = []
    name_index = {}
    canon_index = {}
    for pid in order:
        pg = pages[pid]
        kind = pg["kind"] or "list"
        if not pg["title"]:
            rep.err(pid, "no file defines a 'title' for this page")
        seen_keys = {}
        sec_ids = set()
        grp_ids = set()
        secs = [s for s in pg["sections"] if isinstance(s, dict)]
        if len(secs) != len(pg["sections"]):
            rep.err(pid, "every section must be a mapping")
        has_order = any("order" in s for s in secs)
        if has_order:
            missing = [s.get("id") for s in secs if "order" not in s]
            if missing:
                rep.warn(pid, f"sections without 'order' are sorted last: {missing[:5]}")
            secs = sorted(secs, key=lambda s: (s.get("order", 10 ** 9)))
        out_secs = []
        for s in secs:
            sw = f"{s['_file']} section '{s.get('id')}'"
            for k in s:
                if k not in SECTION_KEYS and k != "_file":
                    rep.warn(sw, f"unknown section key '{k}'")
            sid = str(s.get("id") or "")
            if not ID_RE.match(sid):
                rep.err(sw, "missing/invalid section id")
                continue
            if sid in sec_ids:
                rep.err(sw, f"duplicate section id '{sid}'")
            sec_ids.add(sid)
            if not s.get("title"):
                rep.err(sw, "section needs a title")
            sdlc = bool(s.get("dlc", False))
            rec = {"id": sid, "title": str(s.get("title", sid))}
            for k in ("wiki", "level", "note"):
                if s.get(k):
                    rec[k] = str(s[k]).strip()
                    if k == "note":
                        check_markup(rep, sw, rec[k])
            if sdlc:
                rec["dlc"] = 1
            stp = bool(s.get("tp", False))
            if stp:
                rec["tp"] = 1
            if s.get("items") and s.get("groups"):
                rep.err(sw, "use either items or groups, not both")
            if s.get("items"):
                rec["items"] = build_items(rep, pid, kind, s, sdlc, sw, sid, seen_keys, stp)
            elif s.get("groups"):
                groups = []
                for g in s["groups"]:
                    if not isinstance(g, dict):
                        rep.err(sw, "group must be a mapping")
                        continue
                    gid = str(g.get("id") or "")
                    gw = f"{sw} group '{gid}'"
                    for k in g:
                        if k not in GROUP_KEYS:
                            rep.warn(gw, f"unknown group key '{k}'")
                    if not ID_RE.match(gid):
                        rep.err(gw, "missing/invalid group id")
                        continue
                    if gid in grp_ids or gid in sec_ids:
                        rep.err(gw, f"duplicate group id '{gid}'")
                    grp_ids.add(gid)
                    gdlc = bool(g.get("dlc", sdlc))
                    grec = {"id": gid, "title": str(g.get("title", gid))}
                    for k in ("wiki", "note", "level"):
                        if g.get(k):
                            grec[k] = str(g[k]).strip()
                            if k == "note":
                                check_markup(rep, gw, grec[k])
                    if gdlc:
                        grec["dlc"] = 1
                    gtp = bool(g.get("tp", stp))
                    if gtp:
                        grec["tp"] = 1
                    grec["items"] = build_items(rep, pid, kind, g, gdlc, gw, gid, seen_keys, gtp)
                    if not grec["items"]:
                        rep.warn(gw, "group has no items")
                    groups.append(grec)
                rec["groups"] = groups
            else:
                rep.warn(sw, "section has no items")
            out_secs.append(rec)
        page_rec = {"id": pid, "title": pg["title"] or pid, "nav": pg["nav"] or pg["title"] or pid,
                    "kind": kind, "sections": out_secs}
        if pg["intro"]:
            page_rec["intro"] = str(pg["intro"]).strip()
            check_markup(rep, pid, page_rec["intro"])
        if pg["tab_order"] is not None:
            page_rec["order"] = pg["tab_order"]
        if pg["overall"] is False:
            page_rec["noOverall"] = 1  # the tab keeps its own count but stays out of the header total
        bundle.append(page_rec)
        if kind == "list" and pid not in GET_INDEX_EXCLUDE:
            for it in iter_items(page_rec):
                for rec in [it] + it.get("parts", []):
                    if rec.get("n"):
                        name_index.setdefault(norm_name(rec["n"]), []).append(rec["k"])
                        canon_index.setdefault(canon_name(rec["n"]), set()).add(rec["k"])
                    if rec.get("wiki") and rec.get("wiki") != rec.get("n"):
                        canon_index.setdefault(canon_name(rec["wiki"]), set()).add(rec["k"])

    # resolve "get" references
    page_ids = {p["id"] for p in bundle}
    unresolved = {}
    for page_rec in bundle:
        for it in iter_items(page_rec):
            if "get" not in it:
                continue
            keys = []
            for g in it["get"]:
                # "page:Name" restricts the lookup to one tab (e.g. weapons:Beast Claw vs spells:Beast Claw)
                scope = None
                m = re.match(r"^([a-z]+):(.+)$", g)
                if m and m.group(1) in page_ids:
                    scope, g = m.group(1), m.group(2)
                hits = name_index.get(norm_name(g), [])
                if not hits:
                    hits = sorted(canon_index.get(canon_name(g), set()))
                if scope:
                    hits = [h for h in hits if h.startswith(scope + ":")]
                if len(hits) == 1:
                    keys.append(hits[0])
                elif len(hits) > 1:
                    unresolved.setdefault(f"ambiguous: {g}", []).append(it["k"])
                else:
                    unresolved.setdefault(f"unknown: {g}", []).append(it["k"])
            if keys:
                it["links"] = keys
            del it["get"]
    if report_gets is None:
        report_gets = with_output
    if unresolved and len(paths) > 0 and report_gets:
        for what, keys in sorted(unresolved.items()):
            rep.warn("get", f"{what} (in {len(keys)} step(s), e.g. {keys[0]})")

    bundle.sort(key=lambda p: p.get("order", 1000))
    return bundle, unresolved


def iter_items(page_rec):
    for s in page_rec["sections"]:
        for it in s.get("items", []):
            yield it
        for g in s.get("groups", []):
            for it in g["items"]:
                yield it


def load_aliases(data_dir, rep):
    """data/_wiki_aliases.yaml: {in-game name or link target: Fextralife page title, or null}."""
    path = os.path.join(data_dir, "_wiki_aliases.yaml")
    if not os.path.exists(path):
        return {}
    with open(path, encoding="utf-8") as fh:
        data = yaml.safe_load(fh) or {}
    if not isinstance(data, dict):
        rep.err(path, "aliases file must be a mapping")
        return {}
    # a null value means "no Fextralife page": the text is shown without a link
    return {str(k): ("" if v is None else str(v)) for k, v in data.items()}


def count(page_rec):
    n = 0
    for it in iter_items(page_rec):
        n += len(it["parts"]) if it.get("parts") else 1
    return n


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", nargs="*", help="validate only these files (no output)")
    ap.add_argument("--stats", action="store_true")
    ap.add_argument("--quiet", action="store_true", help="hide warnings")
    ap.add_argument("--data", default=DATA_DIR, help="data folder (default: data/)")
    ap.add_argument("--out", default=OUT_FILE, help="output bundle (default: js/data.js)")
    args = ap.parse_args()

    rep = Report()
    checking = args.check is not None
    if args.check:
        paths = [os.path.abspath(p) for p in args.check]
    else:  # a full build, or --check with no files: check every data file
        paths = sorted(p for p in glob.glob(os.path.join(args.data, "*.yaml"))
                       if not os.path.basename(p).startswith("_"))
    # unresolved `get` names are only meaningful when every list page is loaded
    bundle, _ = build(paths, rep, with_output=not checking, report_gets=not args.check)

    if not args.quiet:
        for w in rep.warnings:
            print(w)
    for e in rep.errors:
        print(e)

    for pg in bundle:
        print(f"page {pg['id']:<14} {count(pg):>5} checkboxes in {len(pg['sections'])} sections")
        if args.stats:
            for s in pg["sections"]:
                n = sum(len(i.get("parts")) if i.get("parts") else 1 for i in s.get("items", []))
                n += sum(len(i.get("parts")) if i.get("parts") else 1
                         for g in s.get("groups", []) for i in g["items"])
                print(f"    {s['id']:<40} {n}")
    total = sum(count(p) for p in bundle)
    print(f"total checkboxes: {total}; {len(rep.errors)} error(s), {len(rep.warnings)} warning(s)")

    if rep.errors:
        sys.exit(1)
    if not checking:
        payload = {
            "built": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d"),
            "pages": bundle,
            "aliases": load_aliases(args.data, rep),
        }
        out_file = os.path.abspath(args.out)
        os.makedirs(os.path.dirname(out_file), exist_ok=True)
        with open(out_file, "w", encoding="utf-8") as fh:
            fh.write("/* Generated by tools/build.py from data/*.yaml - do not edit by hand. */\n")
            fh.write("window.ER_DATA = ")
            json.dump(payload, fh, ensure_ascii=False, separators=(",", ":"))
            fh.write(";\n")
        print(f"wrote {out_file} ({os.path.getsize(out_file) // 1024} KB)")


if __name__ == "__main__":
    main()
