# Data authoring guide

All checklist content lives in `data/*.yaml`. `python tools/build.py` validates every file and
bundles them into `js/data.js`, which the page loads. Never edit `js/data.js` by hand.

Validate a single file while you work:

```
python tools/build.py --check data/weapons.yaml
```

Validate everything and rebuild the bundle:

```
python tools/build.py
```

## File layout

One page (tab) can be split over several files: every file that declares the same `page` is merged,
and sections are sorted by their `order` value (files are read in alphabetical order).

```yaml
page: weapons              # tab id, lowercase, stable. Never rename once published.
title: Weapons             # heading shown on the tab (only needed in one file of the page)
nav: Weapons               # short tab label (optional, defaults to title)
kind: list                 # "list" (named collectibles) or "steps" (walkthrough-style steps)
tab_order: 30              # optional: position of the tab (lower = further left)
overall: false             # optional: keep this tab out of the overall progress in the header
intro: >-                  # optional paragraph shown under the heading
  Every armament in the game...
sections:
  - id: daggers            # unique within the page, lowercase [a-z0-9-]
    title: Daggers
    wiki: Daggers          # optional Fextralife page for the heading link
    order: 10              # optional sort key (needed when a page is split over files)
    dlc: true              # optional: whole section is Shadow of the Erdtree content
    tp: true               # optional: whole section is Tarnished Pack content (patch 1.17 add-on;
                           # hidden unless the viewer switches it on under Options)
    level: "Rune level 20-40"   # optional recommended level (walkthrough sections)
    note: Optional text shown under the heading.
    items: [...]           # either items ...
    groups:                # ... or groups (sub-headings) that each hold items
      - id: limgrave-elleh # unique within the page; prefix with the section id
        title: Church of Elleh
        wiki: Church of Elleh
        note: optional
        dlc: false
        items: [...]
```

## Items

```yaml
# kind: list  (name is required, id defaults to a slug of the name)
- name: Miséricorde              # exact Fextralife page title, so the link works
  text: "[[Stormveil Castle]]: on a corpse in the room ... "
  dlc: true                      # optional; inherited from section/group/page
  tp: true                       # optional Tarnished Pack flag; inherited like dlc
  tags: [merchant]               # optional, free-form on list pages
  missable: "Lost if you kill Gostoc before buying it."   # optional
  farm: "[[Night's Cavalry]] ... drop rate ~5%"           # optional (shows on the Farming tab)
  note: "Upgrades with Somber Smithing Stones."           # optional small print
  verify: "Sources disagree on ..."                       # optional: flags an unconfirmed fact
  wiki: Miséricorde              # optional link target override (defaults to name)
  parts:                         # optional sub-checkboxes (armor pieces, achievement sub-goals)
    - name: Vagabond Knight Helm
    - name: Vagabond Knight Armor
  id: miséricorde                # optional; only needed when two items share a name

# kind: steps  (text and id are required)
- id: 4                          # number unique within its group (or section). Never renumber:
                                 # new steps get the next unused number, wherever they are inserted.
  text: "Talk to [[Merchant Kalé]] and buy the [[Crafting Kit]] and [[Torch]]."
  tags: [npc, key, weapon]
  get: [Crafting Kit, Torch]     # optional: exact names of list items this step awards.
                                 # Checking the step also checks those items on their tabs.
  missable: "Kalé leaves ..."    # optional warning
  farm: "..."                    # optional
  note: "..."                    # optional
  verify: "..."                  # optional
```

## Text markup

- `[[Page]]` links to `https://eldenring.wiki.fextralife.com/Page`.
- `[[Page|label]]` links to Page with a different label.
- Use exact in-game names inside links, brackets and accents included:
  `[[Nomadic Warrior's Cookbook [1]]]`, `[[Smithing Stone [3]]]`, `[[Varré]]`, `[[Miséricorde]]`.
  Where the Fextralife page title differs from the in-game name, link targets are mapped centrally
  in `data/wiki_aliases.yaml` at build time, so authors never need to special-case them.
- `**bold**` for emphasis (used sparingly, e.g. **Missable**).
- Plain text otherwise. Quote a YAML string with `"` when it starts with `[`, contains `: ` or `#`.

## Tags for steps pages (filter buttons)

| Tag | Meaning |
| --- | --- |
| boss | fight against an enemy that has its own entry on the Bosses tab (a source lists it as a boss, with or without a boss health bar) |
| elite | strong one-time (non-respawning) enemy that no source lists as a boss and that is not on the Bosses tab |
| invader | fight against an NPC who is not on the Bosses tab: an invasion of your world, a red-sign invasion you start, or a named NPC who turns hostile or duels you |
| npc | NPC questline step / NPC interaction |
| missable | can be permanently lost in this playthrough |
| weapon | armament, shield, staff, seal, bow, ammo-free ranged weapon |
| armor | armor piece or set |
| talisman | talisman |
| sorcery | sorcery |
| incantation | incantation |
| aow | Ash of War |
| spirit | Spirit Ash |
| upgrade | Golden Seed, Sacred Tear, Memory Stone, Talisman Pouch, Scadutree Fragment, Revered Spirit Ash, Larval Tear, Dragon Heart, Great Rune, Remembrance |
| smithing | Ancient Dragon / Somber Ancient Dragon Smithing Stone, Smithing-Stone Miner's Bell Bearings, Glovewort Picker's Bell Bearings |
| key | key item (keys, medallions, Stonesword Key chests, quest items, Whetblades, Crafting Kit...) |
| map | Map fragment |
| bell | Bell Bearing (merchant unlock) |
| cookbook | Cookbook |
| crystal | Crystal Tear (Flask of Wondrous Physick) |
| gesture | gesture |
| misc | anything else worth noting |
