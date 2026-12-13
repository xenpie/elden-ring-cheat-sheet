# Upgrades cross-check (`data/upgrades.yaml`)

## Sources

| Source | What was used |
| --- | --- |
| Roundtable Hold (`REFS/rth/data/checklists/`) | `flasks.yaml` (Golden Seeds, Sacred Tears), `crystal_tears.yaml`, `memory_stones_talisman_pouches.yaml`, `scadutree_fragment_revered_spirit_ash.yaml`, `greatrunes.yaml`, `remembrances.yaml`, `tears_dews.yaml` (Larval Tears), `dragon_hearts_death_roots.yaml`, `ancient_dragon_smithing_stones.yaml`, `whetstones.yaml` |
| scripterswar (`REFS/rainingchain/EldenRing.json`) | name lists, `dlc` flags, `permanentlyMissableNotes` |
| wiki.gg (eldenring.wiki.gg, MediaWiki API) | item pages for every counted item (Golden Seed, Sacred Tear, Memory Stone, Talisman Pouch, each Crystal Tear, Scadutree Fragment, Revered Spirit Ash, Great Runes, each Remembrance, Larval Tear, Deathroot, (Somber) Ancient Dragon Smithing Stone, Whetstone Knife and each whetblade, Lost Ashes of War, Dragon Heart, Heart of Bayle), area pages (Capital Outskirts, Mohgwyn Palace, Elphael, Leyndell, Mountaintops, Consecrated Snowfield, Mt. Gelmir, Altus Plateau, Stormhill), merchant pages, Dragon page |
| Fextralife (eldenring.wiki.fextralife.com) | the same item pages, area pages, Shadow Lands game-progress route |

Working files: `REFS/work-upgrades/` (`scripts/wg.py`, `scripts/wgsearch.py`, `scripts/fx.sh`, `dl/` wiki.gg wikitext, `fx/` Fextralife text, `web/` guide pages).

## Counts

"Written" is checkboxes / physical copies. A spot that gives several copies (two seeds under one tree, five fragments from one chalice, three hearts from one dragon) is one checkbox, and its text says how many.

| Section | Roundtable Hold | wiki.gg | Fextralife | Written |
| --- | --- | --- | --- | --- |
| golden-seeds | 42 + keepsake | 41 + keepsake | 44 + keepsake | **42** checkboxes (41 spots with 43 seeds, plus the keepsake) |
| sacred-tears | 12 | 12 | 12 | **12** |
| memory-stones | 8 | 8 | 8 | **8** |
| talisman-pouches | 3 | 3 | 3 | **3** |
| crystal-tears | 32 + 8 DLC | 40 | 40 | **40** (32 + 8 DLC) |
| scadutree-fragments | 41 rows / 50 | 50 | 50 | **41** / 50 |
| revered-spirit-ash | 23 rows / 25 | 25 | 25 | **23** / 25 |
| great-runes | 8 (+4 "other runes", e.g. Mending Runes) | 8 | 8 | **8** |
| remembrances | 79 rows (26 items + their trade options) | 25 + Heart of Bayle | 25 + Heart of Bayle | **26** |
| larval-tears | 27 | 27 (18 + 9) | 27 (18 + 9) | **26** / 27 |
| deathroots | 9 | 9 | 9 | **9** |
| ancient-dragon-smithing-stones (regular) | 13 + 8 DLC | 13 + 9 DLC | 13 + 9 DLC | **13 + 9** (1 verify) |
| ancient-dragon-smithing-stones (Somber) | 8 + 6 DLC | 8 + 7 DLC | 8 + 7 DLC | **8 + 7** |
| whetblades | 6 | 6 | 6 | **6** |
| lost-ashes-of-war | not listed | 15 + 5 DLC | 15 + 5 DLC | **19** / 20 (the two Dragonbarrow copies share one checkbox) |
| dragon-hearts | 19 rows (13 base, 6 DLC) | 23 base hearts; 4 DLC sources | 23 base hearts; 6 DLC | **19** (13 base with 23 hearts, 6 DLC; 1 verify) |

Section totals in `build.py --stats`: golden-seeds 42, sacred-tears 12, memory-stones 8, talisman-pouches 3,
crystal-tears 40, scadutree-fragments 41, revered-spirit-ash 23, great-runes 8, remembrances 26, larval-tears 26,
deathroots 9, ancient-dragon-smithing-stones 37, whetblades 6, lost-ashes-of-war 19, dragon-hearts 21 (the three
unnamed Moonlight Altar Glintstone Dragons are one item with 3 parts). **Total 321.**

## Discrepancies and how they were settled

| Item | Disagreement | Resolution |
| --- | --- | --- |
| Golden Seeds total | RTH 42, wiki.gg 41, Fextralife 44 (each plus the keepsake) | Fextralife's extra Mohgwyn seed: its own page says the corpse has been empty since the July 2022 patch, so it is excluded. The Elphael seed is listed by wiki.gg and Fextralife, so it is included. Result: 43 world seeds at 41 spots. |
| Scadutree Fragment "Coffin Cross" | wiki.gg names a cross "Coffin Cross" | Fextralife and RTH place the same fragment at the Fissure Cross; used **Fissure Cross**. |
| Scadutree / Revered Spirit Ash spot texts | wording and nearest grace differ between RTH and the wikis | Text follows wherever two sources agree (e.g. the Recluses' River pair of hippopotamuses, the five-fragment Scadutree Chalice, the Midra's Manse hidden room past the Midra's Library grace). |
| Oil-Soaked Tear | RTH and the Fextralife item page: "the Furnace Golem at the Ruins of Unte"; wiki.gg: the golem in the water near the Castle Watering Hole grace | Fextralife's Shadow Lands route settles it: the Oil-Soaked Tear comes from the golem on the way to the ruins, and the unlit golem blocking the entrance of the Ruins of Unte drops the Bloodsucking Cracked Tear (wiki.gg agrees on the latter). Written that way. |
| Crimson / Cerulean / Ruptured Crystal Tear | each exists twice (left/right copies) | One item per copy, named with the location; `wiki:` keeps the plain name. |
| Larval Tear merchant in Siofra River | RTH and wiki.gg: "Abandoned Merchant"; Fextralife: "Nomadic Merchant" | Two sources agree: **Abandoned Merchant**, 3,000 runes (price agreed by all three). |
| Great Runes | RTH lists Mending Runes among "other important runes" | Mending Runes are ending quest items, not upgrades; excluded and said so in the section note. Miquella's Great Rune (DLC) cannot be restored; its text says so. |
| Red-Hot Whetblade | scripterswar marks it missable | wiki.gg and Fextralife: only unreachable while the Radahn Festival runs. Written as a `note`, not `missable`. |
| Whetstone Knife | - | wiki.gg and Fextralife agree the Twin Maiden Husks sell it (500 runes) after two Shardbearers if it was missed. |
| Ancient Dragon Smithing Stones (DLC) | RTH 8; wiki.gg 9 (a third stone in Taylew's Ruined Forge); Fextralife 9 (a chest in the Fort of Reprimand) | Wrote the 8 stones all sources agree on plus the Fort of Reprimand chest, with a `verify`. |
| Somber ADSS, Ellac River | missing from RTH | wiki.gg and Fextralife both list the corpse by the Ellac River waterfall guarded by a Giant Crayfish; included. |
| Somber ADSS, Elphael | wiki.gg says "2x as loot" | Fextralife and RTH give the two spots (gazebo-beam room chest, ring walkway corpse); two items. |
| Lost Ashes of War, Ainsel River | wiki.gg says Nomadic Merchant, Fextralife and the wiki.gg merchant page say Hermit Merchant | **Hermit Merchant**, 3,000 runes. All merchant prices (3,000 / 4,000 / 3,000 / 2 x 5,000 / 5,000) agree between the wiki.gg merchant pages and Fextralife. |
| Lost Ashes of War, Leyndell | wiki.gg "front gate", Fextralife "locked north-western gate outside Leyndell" | Same corpse; wrote the more precise Fextralife wording. |
| Dragon Hearts, DLC | Fextralife and RTH: 6 DLC hearts; wiki.gg's heart page lists 4 sources, but its Dragon page says the Jagged Peak Drakes drop hearts | Listed all six sources; the drake pair near the top of the Jagged Peak carries a `verify` (one heart for the pair or one each). |
| Dragon Hearts, Moonlight Altar | - | Three unnamed Glintstone Dragons west of the Moonlight Altar, one heart each (wiki.gg, Fextralife, RTH): one item with 3 parts. Adula gives 3 (all sources). |
| Remembrances | - | 25 remembrances + Heart of Bayle; trade options from RTH match wiki.gg and Fextralife. Wandering Mausoleum note: two bell-less mausoleums in the Mausoleum Compound refuse Shardbearer remembrances (wiki.gg + Fextralife); DLC duplication coffins at the Finger Ruins of Rhia and the Cathedral of Manus Metyr. |

## Missable items (7)

Golden Seed keepsake; Remembrance of the Lichdragon (Fia's questline); Larval Tear in Nokstella (Silver Tear on the
ceiling); Ancient Dragon Smithing Stone from Nepheli (Seluvis's Potion) and from Witch-Hunter Jerren (siding with
Sellen); Somber Ancient Dragon Smithing Stone from Malenia's flower (Millicent's questline); Sanctified Whetblade
(Ashen Capital).

## Remaining `verify` (2)

1. **Ancient Dragon Smithing Stone (Fort of Reprimand)**: only Fextralife has this chest stone; wiki.gg puts the
   ninth DLC stone in Taylew's Ruined Forge instead.
2. **Dragon Heart (Jagged Peak Drake Pair)**: whether the two drakes near the top of the Jagged Peak give one heart
   between them or one each.

## Cross-tab notes

- The Collectibles tab no longer lists the whetblades, so `get` for them now resolves to this tab.
- `bosses.yaml` steps still use the plain names "Cerulean Crystal Tear" / "Ruptured Crystal Tear" (Liurnia and
  Mountaintops/Snowfield Erdtree Avatars), which now match two items each. The unique names here are
  "Cerulean Crystal Tear (Liurnia)", "Ruptured Crystal Tear (Liurnia)", "Cerulean Crystal Tear (Mountaintops)",
  "Ruptured Crystal Tear (Consecrated Snowfield)", "Crimson Crystal Tear (Third Church of Marika)" and
  "Crimson Crystal Tear (Capital Outskirts)". The walkthrough files already use them.
