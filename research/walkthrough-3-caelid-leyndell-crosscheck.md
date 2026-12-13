# Cross-check: walkthrough part 3 (Caelid to Leyndell, base game)

File: `data/walkthrough-3-caelid-leyndell.yaml` (sections 100-180: `caelid`, `dragonbarrow`, `nokron`,
`altus`, `gelmir`, `volcano-manor`, `outskirts`, `leyndell`, `shunning-grounds`). The top of the file
has only `page: walkthrough` / `kind: steps`, because the page header belongs to another author.

Validation:

- `python tools/build.py --check data/walkthrough-3-caelid-leyndell.yaml` on its own reports 393
  checkboxes and one error, "no file defines a 'title' for this page". This is expected, because the
  title lives in another author's file.
- Checked together with a stub header (`REFS/work-walk3/stub_header.yaml`) or with
  `data/walkthrough-1-limgrave.yaml`, which has the page header: **0 errors, 0 warnings**.
- In a full build (`--stats`, output sent to a scratch file, `js/data.js` untouched), every `get:` name
  in this file (413 distinct names) resolves except weapons and shields (no weapons page exists yet,
  103 names) and `Sellia's Secret` (not in collectibles.yaml). The whetblade names are reported as *ambiguous*,
  because `collectibles.yaml` lists each whetblade twice. That needs fixing in that file, not here.

Working files (scripts, extracts, fetched pages): `REFS\work-walk3\`.

## Sources used

| Key | Source | Local copy / how used |
| --- | --- | --- |
| RTH | Roundtable Hold checklists (GPL; used for facts only, every sentence rewritten) | `REFS/rth/data/checklists/*.yaml`. These were flattened to `work-walk3/rth_all.txt` and filtered by section keywords into `rth_bysec.txt`. Quests were read with `quests.py` |
| RC | rainingchain `EldenRing.json` | merchant stocks (`merch.py`) and boss drops |
| FX | Fextralife location, boss and item pages (curl with browser UA, at most about 1 request per second) | `work-walk3/fx/*.html` → `*.trim`. Read with `brief.py` (item lists plus walkthrough paragraphs) |
| FXW | Fextralife walkthrough and game progress route | `REFS/web/fx_walkthrough.txt`, `fx_game_progress_route.txt` |
| WG | eldenring.wiki.gg wikitext via the API (batched, 1 call per batch) | `work-walk3/wgg1.txt` to `wgg14.txt`, 319 page revisions. Acquisition sections were extracted with `wggloc.py` |
| CD | Community chronological NPC-order docs | `REFS/docs/11TgZ...txt` (main order reference), `1aq_l...txt` (Tolnin, Volcano Manor/Leyndell/Dung Eater order), `16jVG...txt` |
| LVL | Fextralife "Recommended Level by Location" | `level:` of every section |

Fextralife pages read, by section:

- **caelid (28):** Caelid, Smoldering Church, Shack of the Rotting, Gael Tunnel, Minor Erdtree (Caelid),
  Minor Erdtree Catacombs, Caelem Ruins, Forsaken Ruins, Abandoned Cave, Fort Gael, Gaol Cave, Caelid
  Waypoint Ruins, Cathedral of Dragon Communion, Caelid Catacombs, Impassable Greatbridge, Swamp of
  Aeonia, Street of Sages Ruins, Sellia Crystal Tunnel, Gowry's Shack, Church of the Plague, Sellia
  Town of Sorcery, Sellia Gateway, Swamp Lookout Tower, Sellia Evergaol, Redmane Castle, Wailing Dunes,
  Caelid Colosseum, War-Dead Catacombs
- **dragonbarrow (15):** Dragonbarrow, Isolated Merchant's Shack (Dragonbarrow), Bell Bearing Hunter,
  Sellia Hideaway, Divine Tower of Caelid, Fort Faroth, Minor Erdtree (Dragonbarrow), Dragonbarrow
  Cave, Bestial Constitution, Lenne's Rise, Farum Greatbridge, Bestial Sanctum, Gurranq Beast
  Clergyman, Deep Siofra Well, Great Jar
- **nokron (6):** Nokron Eternal City, Ancestral Woods, Night's Sacred Ground, Hallowhorn Grounds,
  Siofra Aqueduct, Imbued Sword Key
- **altus (28):** Altus Plateau, Ruin-Strewn Precipice, Perfumer's Ruins, Unsightly Catacombs, Sage's
  Cave, Grand Lift of Dectus, Golden Lineage Evergaol, Lux Ruins, Erdtree-Gazing Hill, Old Altus
  Tunnel, Second Church of Marika, Writheblood Ruins, Forest-Spanning Greatbridge, Perfumer's Grotto,
  Minor Erdtree (Altus Plateau), Altus Tunnel, Mirage Rise, East/West Windmill Pasture, Windmill
  Village, Highway Lookout Tower (Altus Plateau), Woodfolk Ruins, Stormcaller Church, Ancient Dragon
  Lansseax, Sainted Hero's Grave, The Shaded Castle, Wyndham Catacombs, Guardian Set
- **gelmir (16):** Mt. Gelmir, Wyndham Ruins, Seethewater Cave, Seethewater Terminus, Fort Laiedd,
  Hermit Village, Primeval Sorcerer Azur, Hermit's Shack, Craftsman's Shack, Gelmir Hero's Grave,
  Ninth Mt. Gelmir Campsite, Volcano Cave, Road of Iniquity, Minor Erdtree (Mt. Gelmir), Corpse-Stench
  Shack, Bridge of Iniquity
- **volcano-manor (1 + FXW):** Volcano Manor (full walkthrough), plus the Volcano Manor part of the
  Fextralife walkthrough
- **outskirts (15):** Capital Outskirts, Outer Wall Phantom Tree, Tree Sentinel, Fallingstar Beast,
  Ulcerated Tree Spirit, Minor Erdtree Church, Sealed Tunnel, Divine Tower of West Altus, Margit the
  Fell Omen, Hermit Merchant's Shack, Auriza Side Tomb, Auriza Hero's Grave, Draconic Tree Sentinel,
  Fell Twins, Divine Tower of East Altus
- **leyndell (12):** Leyndell Royal Capital, Leyndell Royal Capital (Legacy Dungeon), Avenue Balcony,
  Lower Capital Church, Fortified Manor, Divine Bridge, Isolated Divine Tower, Erdtree Sanctuary,
  Erdtree Avatar, Queen's Bedchamber, Elden Throne, Whetblades
- **shunning-grounds (5):** Subterranean Shunning-Grounds, Leyndell Catacombs, Cathedral of the
  Forsaken, Frenzied Flame Proscription, Seedbed Curse
- **general:** Golden Seed, Sacred Tear, Larval Tear, Memory Stone, Talisman Pouch, Stonesword Key,
  Dragon Heart, Deathroot, Lost Ashes of War, Ancient Dragon Smithing Stone, Bell Bearings, Night's
  Cavalry, Bower of Bounty, Recommended Level by Location

Several grace-name pages (Avenue Balcony, Fortified Manor, Divine Bridge, Queen's Bedchamber, Erdtree
Sanctuary, Lower Capital Church, Bridge of Iniquity, Road of Iniquity, Ninth Mt. Gelmir Campsite,
Seethewater Terminus, Outer Wall Phantom Tree) are near-empty stubs on Fextralife. For those spots the
legacy-dungeon and region pages, RTH and WG were used instead.

## Counts per section

"Steps" counts the checkboxes in this file. "RTH lines" counts the keyword-filtered lines in
`rth_bysec.txt`. These include armor rows, other-region hits and DLC noise, so they are only a rough
guide. "FX pages" counts the Fextralife pages read for that section (see the list above).

| Section | Order | Groups | Steps | `get` names | Boss steps | `missable` | `verify` | RTH lines | FX pages |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| caelid | 100 | 23 | 95 | 98 | 21 | 2 | 0 | 201 | 28 |
| dragonbarrow | 110 | 8 | 39 | 37 | 10 | 1 | 0 | 82 | 15 |
| nokron | 120 | 4 | 23 | 19 | 4 | 0 | 0 | 52 | 6 |
| altus | 130 | 14 | 84 | 90 | 22 | 1 | 4 | 161 | 28 |
| gelmir | 140 | 7 | 39 | 43 | 12 | 1 | 1 | 107 | 16 |
| volcano-manor | 150 | 4 | 32 | 37 | 9 | 3 | 2 | 85 | 1 + FXW |
| outskirts | 160 | 5 | 30 | 34 | 11 | 0 | 0 | 90 | 15 |
| leyndell | 170 | 7 | 31 | 36 | 7 | 10 | 2 | 138 | 12 |
| shunning-grounds | 180 | 4 | 20 | 20 | 3 | 1 | 0 | 22 | 5 |
| **Total** | | **76** | **393** | **414** | **99** | **19** | **9** | | |

Also, the Leyndell section note carries the big Ashen Capital warning, and the Volcano Manor section
note warns about killing Rykard.

## Boundaries with the other walkthrough files

- **Ruin-Strewn Precipice / Magma Wyrm Makar**: covered by `walkthrough-2-liurnia.yaml`
  (`liurnia-ruin-strewn-precipice`). My first draft had the same group under Altus, so I removed it.
  The Altus note now points there.
- **Four Belfries → Nokron pocket (Mottled Necklace)**: left to the Liurnia file (it covers it). The
  Nokron section only covers the post-Radahn city.
- **Deep Siofra Well / Great-Jar**: placed in Dragonbarrow. Fextralife's region page, wiki.gg ("Greyoll's
  Dragonbarrow") and rainingchain all agree. The Liurnia file only mentions the sealed lift from the
  Siofra side.
- **Smoldering Church, Gael Tunnel**: in Caelid. The Limgrave file only mentions the Sellia trap chest
  and the Bestial Sanctum waygate.
- **Fell Twins, Divine Tower of East Altus, Flamedrake Talisman +1, Blade of Calling / Official's
  Attire**: covered by `walkthrough-4-endgame.yaml` (Forbidden Lands). The Outskirts and Leyndell notes
  point there and nothing is duplicated. Note: RTH and that file put the Flamedrake Talisman +1 on the
  Fell Twins bridge. Fextralife puts it at the arch beyond the debate-room lift, and wiki.gg on the road
  east out of the capital. Not my section, so I did not resolve it.
- **Fallingstar Beast (Altus)**: wiki.gg places it in the crater south of the steps to the Capital
  Outskirts. It is the first step of the Outskirts section, so the Altus section does not list it.
- **Divine Tower of West Altus** (Rykard's rune) is in the Outskirts section (Sealed Tunnel), with
  "after Rykard" in the step.
- **Out-of-order "later" steps**, each marked with "Later, after ...": Lusat in the Sellia Hideaway
  (needs Comet Azur from Mt. Gelmir), Lusat's/Azur's sets (after Sellen's questline), Gowry's last step
  (after the Valkyrie's Prosthesis), Malenia's Great Rune at the Isolated Divine Tower (after the
  Haligtree), and the Dung Eater's final feeding (two Seedbed Curses are in Elphael).
- **Dung Eater**: no other file covers his questline steps (the Roundtable part included), so the
  Shunning-Grounds section has the full chain. The endgame file only names the ending.

## Discrepancies and how they were resolved

| Topic | Sources | Resolution |
| --- | --- | --- |
| Gaol Cave seal | FX + RTH: 2 keys; WG: 1 key | 2 keys (majority) |
| Caelid Larval Tear | RTH "noble at the back"; FX "disguised Troll kneeling at the western end" | Combined; both describe the same enemy |
| Redmane Castle arrival | My first draft said the Fort Gael waygate leads inside the walls | FX: it lands on the cliffs outside (main gate shut before the festival). Text corrected |
| Bestial Constitution | RTH: NE of Dragonbarrow Minor Erdtree; WG: western cliffs south of Farum Greatbridge; FX: NE of Minor Erdtree, west of the Lenne's Rise bridge | Combined description (same cliffs) |
| Dragonbarrow Night's Cavalry | Checked single rider vs duo | FX: single rider (drops Bloodhound's Step) |
| Writheblood Ruins | FX: north of Sainted Hero's Grave; WG: north of the Second Church | Used the route both imply: from the Forest-Spanning Greatbridge waygate, south-west down the cliff |
| Battlemage Set / Haima Crown | WG: Battlemage north of the Road of Iniquity Side Path grace; FX: on a rock south of the West Windmill Pasture windmill | `verify` |
| Altus Stonesword Keys | FX: camp NE of the Grand Lift; RTH: storm plateau near Stormcaller Church | Both kept, each with `verify` (single source each) |
| Woodfolk Ruins Larval Tear | Only in FX's item list | Left out (no second source) |
| Lansseax drops | Checked FX + RTH | Both list only Lansseax's Glaive (no Dragon Heart) |
| Golden Seeds | RTH + FX agree on all spots used | Altus 4 (Erdtree-Gazing Hill, N of Altus Highway Junction, NW of the Minor Erdtree, SE of Windmill Village); Gelmir 2; Outskirts 3 (two trees + Ulcerated Tree Spirit); Leyndell 2 (sapling S of West Capital Rampart, lesser Ulcerated Tree Spirit) |
| Mushroom Set (Seethewater Cave) | WG: one corpse in the cave; FX: room off the path back up, with a Giant Miranda Sprout; armor.yaml: the Mushroom Crown is in the Lake of Rot | Spot from FX + WG. `get` lists the four pieces, not the set |
| Errant Sorcerer Set / Noble's Set | The crown/hood pieces are elsewhere (Hierodas Crown on a separate corpse; Crimson Hood in Stormveil) | `get` lists pieces instead of the full set |
| Albinauric Staff | RTH: dropped by the Omenkiller; WG + FX: loot next to the Albinauric Mask | Written as loot; `verify` |
| Blackguard Big Boggart's moat | RTH + CD (11TgZ): northern outer moat; WG: southern end of the moat | North (majority) |
| Two Fingers' Prayerbook | WG + RTH: by the fireplace (RTH: same room as By My Sword); FX: upstairs dining room | Fireplace wording; `verify` |
| Leyndell Stonesword Keys | RTH + FX agree on four: East Rampart rooftops, wine-cellar chest, gazebo roof under the Bolt of Gransax, dragon-claw guardhouse. FX alone lists a fifth in the lower graveyard | Four written plainly; the graveyard key has `verify` |
| Imp Head (Corpse) | WG: south of the great doors to the Rold area; FX: side streets across from the fountain | Combined (same district) |
| Margit (Outskirts) | Earlier notes said south-west of Outer Wall Battleground | FX + WG: "south of" the grace; disguised as a commoner |
| Golden Parry scarab | RTH: left of the stairs south of Outer Wall Battleground; WG: northern balconies of the grand staircase NE of Outer Wall Phantom Tree | Same staircase; WG wording used |
| Hermit Merchant stock | FX + RC agree (Prophet Set, Upper-Class Robe, Consort's Trousers, Sentry's Torch, Distinguished Greatshield, Note: Below the Capital) | Listed. RTH has no location for the Distinguished Greatshield, which is not a conflict |
| Volcano Manor Missionary's Cookbook [6] | Only RTH gives a spot | `verify` |
| Bloodhound Knight Set (Gelmir Hero's Grave) | WG + armor.yaml: drops from that knight; drop chance not stated | `verify` on the guaranteed-or-chance question |
| Recommended levels | FX "Recommended Level by Location" | Caelid/Altus RL 60-70; Nokron 70-80; Outskirts 80-90; Mt. Gelmir 80-100; Dragonbarrow/Leyndell 90-110; Volcano Manor 80+ (FX legacy-dungeon page) |

## Remaining `verify` items (9)

1. `altus-grand-lift` 2: Stonesword Key in the camp NE of the Grand Lift (FX only).
2. `altus-second-church` 3: exact trigger for Yura's body / Nagakiba at the Second Church.
3. `altus-road-of-iniquity-side-path` 3: which Battlemage gives the Battlemage Set (WG vs FX spot).
4. `altus-stormcaller` 3: Stonesword Key on the storm plateau (RTH only).
5. `gelmir-heros-grave` 3: whether the Bloodhound Knight Set drop is guaranteed.
6. `volcano-manor-prison-town` 6: Albinauric Staff, loot or Omenkiller drop.
7. `volcano-manor-temple` 5: Missionary's Cookbook [6] spot (RTH only).
8. `leyndell-avenue` 4: the separate graveyard Stonesword Key (FX only).
9. `leyndell-fortified-manor` 4: which room holds the Two Fingers' Prayerbook.

## Notes for the integrator

- 103 `get:` names are weapons, shields, staves, seals or torches. They will resolve once a weapons page
  exists, as long as it uses exact in-game names. `Sellia's Secret` (Gowry's key item) is missing from
  `collectibles.yaml`.
- Names matched to the list pages: `Lusat's Set` (armor.yaml; `quests.yaml` still uses "Lusat's
  Glintstone Set", which does not resolve), `Imbued Sword Key (Sellia)` (collectibles.yaml),
  Mushroom/Errant Sorcerer/Noble's pieces instead of the sets.
- `collectibles.yaml` writes paintings without the in-game quotes ("Champion's Song Painting",
  "Flightless Bird Painting"). I used those spellings in `get:` so the links resolve; the `[[...]]`
  link text keeps the quoted in-game name.
- Generic counted items (Golden Seed, Sacred Tear, Larval Tear, Memory Stone, Talisman Pouch,
  Stonesword Key, Dragon Heart, Deathroot, Lost Ashes of War, Seedbed Curse, Lord's Rune, Perfume
  Bottle, Cracked/Ritual Pot) are linked in the text but never put in `get:`, per the brief.
