# dlc-2.yaml cross-check (Shadow of the Erdtree walkthrough, part 2)

File: `data/dlc-2.yaml` (`page: dlc`, `kind: steps`, sections 80-130, all `dlc: true`).
Validation: `python tools/build.py --check data/dlc-1.yaml data/dlc-2.yaml` -> 0 errors, 0 warnings.
Checked alone (`--check data/dlc-2.yaml`) the only error is "no file defines a 'title' for this page",
which is expected: the page title lives in `dlc-1.yaml`.

## Sources used

- Roundtable Hold (REFS\rth): `dlc.yaml` walkthrough, `scadutree_fragment_revered_spirit_ash.yaml`,
  `quests.yaml`, plus item lists (weapons, armor, talismans, spells, ashes of war, spirit ashes,
  cookbooks, bell bearings, ancient dragon smithing stones, dragon hearts, crystal tears, gestures,
  paintings, remembrances, pots).
- rainingchain `EldenRing.json` (DLC field bosses, key items, gestures, bell bearings, spirit ashes).
- Fextralife: Shadow Lands Game Progress Route (`REFS\web\fx_shadow_lands_route.txt`), plus location
  pages fetched to `REFS\work-dlc-2\fx\` (Cerulean Coast, Charo's Hidden Grave, Lamenter's Gaol,
  Stone Coffin Fissure, Finger Ruins of Rhia/Dheo/Miyr, Finger-Weaver's Hovel, Southern Nameless
  Mausoleum, Dragon's Pit, Foot of the Jagged Peak, Jagged Peak, Grand Altar of Dragon Communion,
  Abyssal Woods, Midra's Manse, Darklight Catacombs, Scaduview, Shaman Village, Rabbath's Rise,
  Enir-Ilim, Bosses, Lost Ashes of War, three cookbook pages) and NPC pages (Thiollier, St. Trina,
  Dragon Communion Priestess, Igon, Count Ymir, Jolán, Leda, Ansbach, Hornsent, Moore, Dryleaf Dane,
  Redmane Freyja).
- wiki.gg API: wikitext of ~660 DLC item/boss/location pages (`wg_pages*.json`).
- Community docs (REFS\docs): 11TgZ (chronological NPC guide), 1aq_l (Tolnin), 16jVG.

## Checkbox counts (this file)

| Section | Steps |
| --- | --- |
| cerulean (Charo's Hidden Grave, Cerulean Coast & Finger Ruins) | 37 |
| stone-coffin (Stone Coffin Fissure) | 13 |
| jagged-peak (Jagged Peak) | 19 |
| abyssal (Abyssal Woods & Midra's Manse) | 16 |
| scaduview (Scaduview & Hinterland, incl. Dheo/Miyr finale of Ymir's quest) | 24 |
| enir-ilim (Enir-Ilim & the Finale) | 29 |
| **total** | **138** |

## Scadutree Fragments and Revered Spirit Ash in my regions

| Location | RTH | wiki.gg | Fextralife | dlc-2.yaml |
| --- | --- | --- | --- | --- |
| Cerulean Coast (Cerulean Coast Cross; demi-human chief cave) | 2 | 2 | 2 | 2 |
| Charo's Hidden Grave (Hippopotamus) | 1 | 1 | 1 | 1 |
| Stone Coffin Fissure (Fissure Cross) | 1 | 1 | 1 | 1 |
| Jagged Peak (boulder cave before Senessax) | 1 | 1 | 1 | 1 |
| Abyssal Woods (2 Abandoned Church, 1 tree corpse) | 3 | 3 | 3 | 3 |
| Shadow Keep, Back Gate (O Mother room) | 1 | 1 | 1 | 1 |
| Scadutree Chalice | 5 | 5 | 5 | 5 |
| Enir-Ilim (Spiral Rise cross, altar room, Cleansing Chamber Anteroom, hidden Belurat courtyard) | 4 | 4 | 4 | 4 |
| **Fragments total** | 18 | 18 | 18 | **18** |
| Midra's Manse RSA (hidden upper library Inquisitor; chandelier) | 2 | 2 | 2 | 2 |
| Enir-Ilim RSA (courtyard; 2 at Man-Fly altar; Gravebird room) | 4 | 4 | 4 | 4 |
| **Revered Spirit Ash total** | 6 | 6 | 6 | **6** |

Together with dlc-1 (Scaduview Cross fragment, Ellac River Cave RSA, etc.) these make up the 50 / 25.

Other counted items in my regions (RTH lists vs file): Dragon Hearts 3 (Cerulean Ghostflame Dragon,
Terminus drake, Foot of the Jagged Peak drakes); Ancient Dragon Smithing Stones 2 (Senessax, slime cave);
Somber Ancient Dragon Smithing Stones 4 (Cerulean Ghostflame Dragon, Senessax, Mountainside spiritspring,
Enir-Ilim broken stairs). All agree across RTH, wiki.gg and Fextralife.

## Boundary decisions against dlc-1.yaml (checked against the file as written at the time)

- **Removed from my draft because dlc-1 covers them:** Pillar Path Waypoint (Igon's first talk,
  Herbalist's Bell Bearing, Ancient Dragon-Man invader), the Dragon's Pit (Lesser Magma Wyrm,
  Ancient Dragon-Man boss), the Scadutree Base (Iris of Grace, Scadutree Avatar) and the Darklight
  Catacombs items/Jori. My jagged-peak section now starts at the Dragon's Pit Terminus; my scaduview
  section at the Shadow Keep, Back Gate grace.
- **Left to dlc-1 from the start (Gravesite Plain per wiki.gg/Fextralife location pages), and dlc-1 has
  them:** Ellac River Cave (Revered Spirit Ash), Greater Potentate's Cookbook [12], Ellac River
  Downstream, Mushroom-Seller's Bell Bearing [2], the river Furnace Golem (Viridian Hidden Tear),
  Lightning Perfume Bottle, Forager Brood Cookbook [3], Elder's Hovel (Talisman of the Dread),
  Scaduview Cross fragment, Rabbath's Rise lower tower (Rabbath's Cannon).
- **Kept in dlc-2 because dlc-1 explicitly defers them to part 2:** the Back Gate fragment, Commander
  Gaius and all of Scaduview; the Spellmachinist's Bell Bearing (upper Rabbath's Rise from the Shaman
  Village); Ymir's quest from the Rhia bell onward; the hidden Belurat courtyard reached from Enir-Ilim;
  burning the Sealing Tree.
- **Kept as a farm-only group:** Forked-Tongue Hatchet (Fanged Imps, Darklight Catacombs) because no
  other part of the DLC page lists it yet.
- **Finger Ruins of Dheo and Miyr** were listed under `cerulean` in the assignment, but Dheo is in
  Scaduview (needs the Back Gate + O Mother) and Miyr needs Dheo, so both sit in `scaduview` in quest
  order. Rhia stays in `cerulean`.
- **Intentional conditional duplicates** (different branches of the same NPC quest, both legitimate
  sources): Moore's Bell Bearing / Verdigris Greatshield / Verdigris Set (dlc-1: "Remain sad forever"
  body; dlc-2: Enir-Ilim fight), Falx / Hornsent Set (dlc-1: Rauh invasion; dlc-2: Enir-Ilim fight).
- Charo's Hidden Grave sits in section 80 but is only reachable from the Grand Altar (section 100);
  the section and group notes say so.

## Discrepancies and how they were resolved

| Topic | Disagreement | Resolution |
| --- | --- | --- |
| "Death Knight's Evergaol" in Charo's (assignment) | No such evergaol exists; Death Knights are bosses of Fog Rift / Scorpion River Catacombs (wiki.gg, Fextralife Bosses) | Not included (part 1 regions). |
| Church of the Bud, Count Ymir's start | Church of the Bud is in Ancient Ruins of Rauh; Ymir's first meeting is in the Cathedral of Manus Metyr (Scadu Altus) | Covered by dlc-1; I only write the later Ymir steps. |
| Stone Coffin Fissure access | Not mentioned by RTH/wiki.gg | Fextralife location page + Thiollier page + community doc 11TgZ agree the Fissure barrier opens when Miquella's charm breaks; written in the section note. |
| Igon's Drake Hunt | Fextralife: summon not needed; wiki.gg + RTH: Igon must be summoned for the kill | Majority (summon required) written, with `missable`. |
| Dryleaf Dane's loot at Enir-Ilim | Fextralife Enir-Ilim page: "Dane's Set and Dane's Footwork"; Fextralife Dane NPC page + wiki.gg + RTH: Footwork only (hat comes from the Moorth duel) | Dane's Footwork only. |
| Remembrance trades | Not on wiki.gg item pages | RTH remembrances list used (Wild Boar Rider: Sword Lance / Blades of Stone; Mother of Fingers: Staff of the Great Beyond / Gazing Finger; God and a Lord: three options incl. Light of Miquella). |
| Beloved Stardust | Assumed sorcery from Ymir's spell shop | wiki.gg infobox: it is a talisman; tagged accordingly. |
| Rock Heart / Priestess Heart | Unclear item types | wiki.gg: both are tools; tagged misc/npc, not incantation. |
| Furnace Visage (Charo's golem) | Looked like an equipment drop | Crafting material; mentioned only, not in `get`. |
| Charo's Hippopotamus | RTH "Lesser Golden Hippopotamus", Fextralife/wiki.gg ordinary Hippopotamus | Written as "the lone Hippopotamus"; drop agreed (1 fragment). |
| Armored Furnace Golem (Charo's) | Fextralife route only says "defeat it" | wiki.gg: melee does not work, throw Hefty Fire/Furnace Pots from the high ground; written that way. |
| Back Gate O Mother room | RTH "room to your right", Fextralife "go left" | Written as "the small room beside the grace, next to the summoning pool". |
| Jolán's first appearance | dlc-1 says she is at the pillar from the first visit; Fextralife Jolán page: she appears after the Rhia bell report | My Rhia report step says "reload: Jolán now leans against a pillar" (Fextralife, Ymir page agrees). Flag for the dlc-1 author. |
| Igon's Cookbook [2] | RTH "near" the Mountainside grace | Fextralife item page: cliff edge east of the grace; written so. |
| Mad Craftsman's Cookbook [2] | RTH vague | Fextralife item page adds "from Midra's Manse head NE along the shelf"; merged. |
| Gravebird Helm | RTH: jump off the lift halfway; Fextralife: drop from the broken First Rise stairs; wiki.gg: stone altar above Spiral Rise | Same platform; both access methods written. |
| Horned Warrior's Greatsword | Enemy named "Horned Warrior" (RTH) vs "Divine Beast Warrior" (wiki.gg); Fextralife uses both | Written as "wind-wielding greatsword warrior" + `verify`. |
| Enir-Ilim courtyard RSA | Fextralife: lies in the courtyard; RTH: dropped by the large enemy | Both mentioned + `verify`. |
| Lost Ashes of War, Cerulean Coast | Only Fextralife (two pages) | Included + `verify`. |
| Tree Sentinels (Hinterland) | Drops | wiki.gg + Fextralife Bosses: one Blessing of Marika each. |
| Marika's Rune (Shaman Village / Scadutree Base) | Patch-dependent consumable | Not a collectible category; omitted. |
| Leda fight participants | — | Fextralife NPC pages for Freyja/Hornsent/Moore/Dane/Ansbach + RTH agree on the conditions; written per NPC with conditional loot steps. |

## Remaining `verify` items (3)

1. `cerulean-coast-west` #1 - Lost Ashes of War near the Cerulean Coast West grace (Fextralife only).
2. `enir-ilim-first-rise` #1 - courtyard Revered Spirit Ash lying on the ground vs dropped by the Greater Tree Shaman.
3. `enir-ilim-spiral-rise` #6 - name of the wind-wielding enemy that drops the Horned Warrior's Greatsword.

## Notes for the integrator

- Equipment sets used in `get`: Dancer's Set, Igon's Set, Death Knight Set (dlc-1), High Priest Set,
  Freyja's Set, Hornsent Set, Verdigris Set, Thiollier's Set, Ansbach's Set, Young Lion's Set,
  Divine Beast Warrior Set, Divine Bird Warrior Set (wiki.gg set names; the armor tab may name the
  last two differently).
- Mutually exclusive rewards are split into separate steps with `missable` (Priestess Heart + Flowerstone
  Gavel vs Dragonbolt of Florissax + Ancient Dragon Florissax; Swordhand of Night Jolán vs Sword of Night).
  Remembrance and Heart of Bayle trade options are named in the text but not in `get`.
- dlc-1 does not list Soiled Loincloth with Hornsent's Rauh invasion drop (Fextralife Hornsent page says
  he drops it in both branches).
