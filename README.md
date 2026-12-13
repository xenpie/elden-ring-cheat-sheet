# Elden Ring Cheat Sheet

A 100% completion checklist for **Elden Ring** and **Shadow of the Erdtree**, in the style of the
[Dark Souls 3 Cheat Sheet](https://zkjellberg.github.io/dark-souls-3-cheat-sheet/).

Tabs:

| Tab | What it tracks |
| --- | --- |
| Walkthrough | Region-by-region route through the base game: every dungeon, boss, NPC questline step and notable item, in a recommended order |
| DLC Walkthrough | The same for the Realm of Shadow |
| NPC Quests | Every questline step by step, with quest-breaking warnings |
| Bosses | Every boss placement with location and drops |
| Achievements | All achievements (incl. the Legendary sub-lists) and the six endings |
| Weapons, Armor, Talismans, Spells, Ashes of War, Spirit Ashes | Every item with every way to get it |
| Upgrades | Golden Seeds, Sacred Tears, Memory Stones, Talisman Pouches, Crystal Tears, Scadutree Fragments, Revered Spirit Ash, Great Runes, Remembrances, ... |
| Collectibles | Maps, Bell Bearings, Cookbooks, Scrolls, key items, imp seals, paintings, pots, gestures |
| Missables | Everything on the other tabs that can be permanently lost, collected in one place |
| Farming | Farming spots, plus every enemy drop flagged on any other tab (a planning aid: not counted in the overall progress) |

Features: progress per section and tab, filters by step type, search (accent-insensitive), hide
completed, DLC toggle, optional Tarnished Pack content (off by default), missable and farming notes, multiple profiles, NG+ journeys (clears the
playthrough tabs, keeps collections), import/export, dark and light themes. Checking a walkthrough
step also checks the items it awards on the collection tabs. Progress is stored in the browser's
local storage only.

## Running it

Open `index.html` in a browser, or serve the folder (needed by some browsers for local files):

```
python -m http.server 8642
```

then visit http://localhost:8642. It is a static site, so it can be hosted on GitHub Pages as is.

## Editing the data

All content lives in `data/*.yaml` (format in [SCHEMA.md](SCHEMA.md)). After editing:

```
python -m pip install pyyaml
python tools/build.py          # validate + regenerate js/data.js
python tools/build.py --check  # validate only (writes nothing)
python tools/coverage.py       # cross-check tabs against each other -> research/coverage.md
python tools/check_links.py    # verify wiki links -> research/broken_links.md
```

Link targets that have no Fextralife page under the in-game name are redirected (or shown as plain
text) through `data/_wiki_aliases.yaml`. Never edit `js/data.js` by hand. Item ids are derived from names (collection tabs) or from
group + step number (walkthrough tabs), so renaming an item or renumbering steps resets that
checkbox for existing users; add new steps with new numbers instead.

## Sources and verification

Every list was compiled from at least two independent sources and differences were settled with a
third; the per-file reports are the
`research/*-crosscheck.md` files. Unresolved details are flagged in the data (`verify:`) and shown
with a "?" marker on the page.

- Elden Ring Wiki (Fextralife) - item/boss/NPC pages, Game Progress Route, Shadow Lands Game Progress Route
- Elden Ring Wiki (wiki.gg), CC BY-SA
- Roundtable Guides (roundtablehold.net), GPL-3.0 - used as a fact source; all text is written fresh
- scripterswar.com Elden Ring completion checklist (RainingChain and contributors)
- Community questline-order guides (u/Stellarwand and u/firesynth; Tolnin; "All Elden Ring side quests in order")
- WoW-Pro Elden Ring 100% walkthrough

ELDEN RING is a trademark of FromSoftware and Bandai Namco. This is an unofficial fan project.
