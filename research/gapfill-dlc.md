# Gap-fill report: Shadow of the Erdtree (DLC) scope

Files edited: `data/dlc-1.yaml`, `data/dlc-2.yaml` (only). After the changes `python tools/coverage.py`
lists **no DLC entries**, and `python tools/build.py --check` reports 0 errors and 0 warnings.

Sources: the collection tabs' own entries, wiki.gg API (item, set, enemy, remembrance and
Wandering Mausoleum pages), Fextralife (Walking Mausoleum, Remembrance Duplication Coffin, Gestures,
enemy drop tables via the cached `work-armor/fx_enemies.json` / `fx_extract.json`), Roundtable Hold
`remembrances.yaml` and `armor.yaml`, the Fextralife Shadow Lands route dump. Downloads are in
`REFS\work-gapfill-dlc\`.

## Entries placed (32)

| Tab | Entry | Where (file / group / step) | Sources |
| --- | --- | --- | --- |
| Weapons | Messmer Soldier's Axe, Messmer Soldier's Spear, Messmer Soldier Shield | dlc-1 `gravesite-castle-front` step 5 (new; enemy-drop step with farm, replaces the old unlinked farm line on step 2) | wiki.gg item pages, FX Messmer Soldier drop table (2% each), weapons tab |
| Weapons | Lizard Greatsword | dlc-1 `gravesite-fog-rift-catacombs` step 7 (new, after step 1; old farm line on step 1 moved here) | wiki.gg (2%, lion-headed greatsword Imps), weapons tab / FX farm spot |
| Weapons | Curseblade's Cirque | dlc-1 `belurat-rooftops` step 4 (new, with the Ascetic's Set) | wiki.gg (3%, 2% for some), FX table (2-5%) |
| Weapons | Fire Knight's Greatsword, Fire Knight's Shortsword | dlc-1 `shadow-keep-storehouse-first-floor` step 6 (new, with the Fire Knight Set) | wiki.gg, FX Fire Knight table (4%) |
| Weapons | Golem Fist | dlc-1 `rauh-taylews-ruined-forge` step 6 (new) | wiki.gg (3%, only the fist golem), FX/weapons tab farm trick |
| Weapons | Rellana's Twin Blades | dlc-1 `castle-ensis-rellana` step 3 (trade, new) | wiki.gg remembrance page, RTH remembrances |
| Weapons | Spear of the Impaler | dlc-1 `shadow-keep-messmer` step 4 (trade, new) | same |
| Weapons | Shadow Sunflower Blossom | dlc-1 `shadow-keep-scadutree-base` step 3 (trade, new) | same |
| Weapons | Poleblade of the Bud | dlc-1 `rauh-ancient-ruins-upper` step 12 (trade, new; placed before the "stop before burning" step) | same |
| Armor | Messmer Soldier Set | dlc-1 `gravesite-castle-front` step 5 | wiki.gg + FX (1.5%/piece), RTH |
| Armor | Common Soldier Set | dlc-1 `castle-ensis-outer-ramparts` step 4 (new) | wiki.gg + FX (3%, Messmer Foot Soldiers), RTH, FX route (foot soldiers at the bonfire on the first ramp; groups in the Fort of Reprimand) |
| Armor | Black Knight Set | dlc-1 `castle-ensis-castle-lords-chamber` step 4 (new); Church of Consolation step 1's farm line turned into a linked note | wiki.gg, FX, RTH, armor tab |
| Armor | Horned Warrior Set | dlc-1 `belurat-spiraltree-courtyard` step 4 (new; farm moved from step 1) | FX (3%), wiki.gg, RTH |
| Armor | Ascetic's Set | dlc-1 `belurat-rooftops` step 4 | wiki.gg + FX (3%), RTH |
| Armor | Shadow Militiaman Set | dlc-1 `shadow-keep-main-gate-plaza` step 5 (new) | wiki.gg (1.5%), FX (farm spot), RTH |
| Armor | Fire Knight Set | dlc-1 `shadow-keep-storehouse-first-floor` step 6 | wiki.gg + FX (3%), RTH |
| Armor | Rellana's Set | dlc-1 `castle-ensis-rellana` step 4 (Enia stock, new) | wiki.gg piece pages (10,000 / 15,000 after defeating Rellana), RTH, armor tab |
| Armor | Messmer's Set | dlc-1 `shadow-keep-messmer` step 5 (Enia stock, new) | same |
| Armor | Divine Beast Set, Divine Bird Set | dlc-2 `enir-ilim-spiral-rise` step 8: added `get` and links. The step had **two `farm:` keys** (PyYAML kept only the second, so the set links were lost); merged into one | wiki.gg (5%/piece), FX enemy pages (no rate), RTH |
| Talismans | Enraged Divine Beast | dlc-1 `belurat-dancing-lion` step 4 (trade, new) | wiki.gg, RTH |
| Spells | Rellana's Twin Moons, Messmer's Orb, Land of Shadow, Rotten Butterflies | the trade steps above (Land of Shadow linked as `[[Land of Shadow (Incantation)\|Land of Shadow]]`, matching the spells tab `wiki`) | wiki.gg, RTH |
| Ashes | Ash of War: Divine Beast Frost Stomp | dlc-1 `belurat-dancing-lion` step 4 | wiki.gg, RTH |
| Ashes | Ash of War: Spinning Gravity Thrust | dlc-2 `scaduview-back-gate` step 2 (Gaius): the existing trade text now says the Sword Lance comes with it | wiki.gg (AoW and Sword Lance pages), ashes tab |
| Collectibles | Ring of Miquella | dlc-1 `dlc-start-cocoon` step 3 (new) | wiki.gg item page, FX Gestures page |
| Bosses | Red Bear | dlc-1 `rauh-northern-nameless-mausoleum` step 1: now linked `[[Red Bear]]` | bosses tab, FX page exists |

Trade steps follow the brief: both choices linked, neither in `get`; each says how to get both. The
old unlinked `note:` lines about Enia on the Rellana, Messmer, Scadutree Avatar and Romina steps were
replaced by these steps.

Extra step (supports the trade steps): dlc-1 `scadu-altus-cathedral-of-manus-metyr` step 5, the
Remembrance Duplication Coffin south-west of the cathedral (Fextralife coffin page + wiki.gg
coffin and cathedral pages). dlc-2 already had the Rhia and Fingerstone Hill coffins.

## Remembrance duplication (checked as asked)

- Walking/Wandering Mausoleums in the Lands Between do duplicate DLC remembrances (Fextralife coffin
  page: "expansion remembrances can be used in Walking Mausoleums"; wiki.gg: any non-Shardbearer
  remembrance works at any mausoleum).
- The DLC adds three Remembrance Duplication Coffins (Cathedral of Manus Metyr, Finger Ruins of Rhia,
  below Fingerstone Hill), one use each (Fextralife + wiki.gg).

## Lead's extra request: set `get`s

- dlc-1 `rauh-northern-nameless-mausoleum` step 1 now `get`s Fang Helm, Iron Rivet Armor, Iron Rivet
  Gauntlets, Iron Rivet Greaves (+ Red Bear's Claw) instead of "Iron Rivet Set"; the text points to
  Ralva for the Pelt.
- Every set `get` I added comes from one source (one enemy type, or Enia's stock), so the set name
  is correct there.
- I checked every other set `get` in dlc-1/dlc-2 against the armor tab's parts. Only the High Priest
  Set has a part with its own source text (Finger Robe = the altered High Priest Robe). I left it,
  because altering is done at any grace right after Ymir drops the robe. The lead may want to list
  the four dropped pieces instead.

## Naming mismatches fixed

- Paintings: dlc-1 linked and `get` the quoted forms `"Incursion" Painting`, `"The Sacred Tower"
  Painting` and `"Domain of Dragons" Painting`. Coverage matched them only through name folding,
  but the quoted Fextralife URLs return 404. All three now use the collection names (`Incursion
  Painting`, `The Sacred Tower Painting`, `Domain of Dragons Painting`), which load (200).

## Disputes / verify

- **verify added (1):** dlc-1 `shadow-keep-messmer` step 4. Fextralife says the bell-less mausoleums
  cannot copy the Remembrance of the Impaler, while wiki.gg's general rule would allow it. The step
  recommends a belled mausoleum or a coffin, which works either way.
- Ring of Miquella: wiki.gg says beating any boss together counts, but Fextralife specifies a DLC boss.
  The step tells you to use a DLC boss, which satisfies both, and says so in a note (no verify).
- Divine Beast/Bird Set drop rate 5% is wiki.gg only (Fextralife gives none), so the text credits wiki.gg.
- Curseblade's Cirque: wiki.gg says 3% (2% for some), the FX table says 2-5%. Written as "about 3%".

## Not placed

Nothing. The two paintings named in the task were no longer in coverage.md when I started; see the
naming fix above.

## Errors noticed in files I do not own

- `bosses.yaml` Red Bear: `get: ["Red Bear's Claw", "Iron Rivet Set"]` ticks Pelt of Ralva (from
  Ralva). Should list Fang Helm, Iron Rivet Armor, Iron Rivet Gauntlets and Iron Rivet Greaves.
- `walkthrough-1-limgrave.yaml` line ~396 (`"Homing Instinct" Painting`), ~908 and ~1260
  (`"Prophecy" Painting`) and `walkthrough-3-caelid-leyndell.yaml` ~1156 (`"Champion's Song"
  Painting`) and ~1784 (`"Flightless Bird" Painting`) use quoted link targets. On Fextralife the
  quoted form returns 404 (tested with `"Incursion" Painting`), so they should use the collection
  names.
- `walkthrough-1-limgrave.yaml` `roundtable-after-godrick` step 2 `get`s both Axe of Godrick and
  Grafted Dragon, against GAPFILL_BRIEF (the player picks one).
- `armor.yaml` Common Soldier Set: the enemy is named "Messmer Foot Soldier" on both wikis (FX page
  `Messmer_Foot_Soldier` exists); the entry says "Messmer's Common Soldiers" without a link.
- `ashes.yaml` / `talismans.yaml` DLC remembrance rewards (Frost Stomp, Spinning Gravity Thrust,
  Enraged Divine Beast) mention only a Wandering Mausoleum; the DLC Remembrance Duplication Coffins
  are a second option (not wrong, just incomplete).
- `dlc-1` Church District step 7 names "Wego, Fire Knight Elder", which the weapons cross-check found
  only on wiki.gg. It is in my file but outside this pass, so I left it.
