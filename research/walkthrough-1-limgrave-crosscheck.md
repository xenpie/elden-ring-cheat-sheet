# Cross-check: walkthrough part 1 (Stranded Graveyard, Limgrave, Weeping Peninsula, Stormveil, Roundtable Hold)

Data file: `data/walkthrough-1-limgrave.yaml` (page header, intro, sections with orders 10-50).
Validator: `python tools/build.py --check data/walkthrough-1-limgrave.yaml`: 279 checkboxes, 0 errors, 0 warnings.

## Sources used

| Key | Source | How it was used |
|-----|--------|-----------------|
| R | Roundtable Hold checklist data (local copy, GPL), flattened to `work-walk1/rth_flat.txt` and `rth_quests.txt` | item locations, boss drops, NPC questline order. Facts only; every sentence was rewritten |
| C | rainingchain map data (`rainingchain/EldenRing.json`, dumped by map to `rc_bymap.txt`) | placed loot per map area, exact in-game spelling (it has no enemy drops) |
| F | Fextralife pages, local copies (`work-walk1/fx/*`, joined into `limg_fx.txt`, `weep_fx.txt`, `sv_fx.txt`) | walkthrough order inside locations, room-level detail, link targets |
| W | wiki.gg API, batched fetches (`work-walk1/wq1.json` ... `wq14.json`) | acquisition text per item, merchant inventories (Merchant & Instructor Inventories and its /Dynamic subpage), tie-breaks |
| P | wowpro walkthrough part 1 (`wowpro_compact.txt`) | route order; parts 2+ were not available |
| D | chronological community docs in `REFS/docs` | global order of NPC steps (Varré, Sellen/Jerren, Istvan, Boc) |

## Counts per section

Steps = checkboxes. "get" = uniquely named items written in `get:`. The source columns count how many of
those names appear in that source's local copy (text match after normalising case and punctuation; the
"Ash of War:" prefix is ignored). rainingchain lists only placed loot, so enemy and boss drops and shop
stock are missing there by design; the wowpro file covers only part 1 of its guide; the Fextralife
column covers only the location pages saved locally, not item pages.

| Section | Steps | get names | R | C | F | W | P |
|---------|------:|----------:|--:|--:|--:|--:|--:|
| stranded | 10 | 9 | 9 | 6 | 9 | 5 | 4 |
| limgrave | 125 | 159 | 141 | 117 | 96 | 151 | 74 |
| weeping | 62 | 60 | 54 | 36 | 49 | 41 | 39 |
| stormveil | 53 | 49 | 47 | 39 | 43 | 44 | 18 |
| roundtable | 29 | 52 | 51 | 49 | 20 | 52 | 8 |
| **total** | **279** | **329** | | | | | |

Other fields: 17 `missable`, 21 `farm`, 1 `verify`.

Every name that R does not contain (mostly cookbooks, maps, Prattling Pates and key items, which R keeps
in lists this text match does not reach) was confirmed by at least one of C, F or W.

## Discrepancies and how they were resolved

1. **Mistwood Nomadic Merchant cookbooks.** P says [3] and [5]; R, C and W say Nomadic Warrior's Cookbook [5] and Armorer's Cookbook [3]. Used R/C/W; [3] (Nomadic) is the North Limgrave merchant.
2. **Ash of War: Storm Blade.** R lists it as a drop in Murkwater Catacombs; W and the F Murkwater page only know it from Bernahl's shop. Listed under Bernahl only.
3. **Ash of War: Sword Dance.** R lists it in Bernahl's stock; W has it as a Liurnia scarab drop, C has no Limgrave entry. Left out of this file.
4. **Warped Axe in Stormveil.** R says the Omen there drops it; W says the Stormveil Omen drops the Omen Cleaver (4%) and the Warped Axe comes from Omen elsewhere. Only the Omen Cleaver is listed.
5. **Ash of War: Storm Assault.** R places it near the Ulcerated Tree Spirit; W, F and P put it on the outer west rampart north of the Rampart Tower grace (same route as the Marred Wooden Shield and the Crucible Knight). Used W/F/P.
6. **Crypt route (Rancorcall, Tree Spirit, Pustule).** R and W start at the Liftside Chamber grace (drop off the ledge); F reaches the same crypt from the Secluded Cell side. Used the Liftside route in the group note; the Manor Towershield step uses F's Secluded Cell route, where it lies.
7. **Ash of War: Gravitas.** W names the enemy an Alabaster Lord on the beach below the Seaside Ruins; R calls it a slender wayfarer. Used W's enemy name and both sources' location (beach toward the Stranded Graveyard).
8. **Ash of War: Stamp (Sweep).** W: western shore north-west of The First Step; R: beach east of the Stormfoot Catacombs. These describe the same stretch of beach; the step names both landmarks.
9. **Dragon Communion Seal.** An earlier note called the enemy a pyromancer; W and R say a spectral Banished Knight, F describes a shielded phantom using fire spells. The step says "spectral knight with a shield and fire spells".
10. **Beast Crest Heater Shield.** An early note put it near Saintsbridge; W places the chest in the Godrick Knight camp north-east of the Warmaster's Shack, south-west of the Deathtouched Catacombs. Used W.
11. **Roderika's Golden Seed.** One seed only: given by her in the Roundtable Hold, or lying at the Stormhill Shack if she skipped ahead (F, R). The step and note say so; no second seed is listed.
12. **Prophet Trousers.** C lists them in Limgrave; W's West Limgrave merchant inventory does not. Left out.
13. **Battle Hammer.** R lists a Murkwater Cave drop; W says that drop existed only before patch 1.03. Left out.
14. **Kaiden Sellsword Ashes.** R places them in the Impaler's Catacombs; W and C do not (they belong to Caelid). Left out of this file.
15. **Stonesword Keys in Stormveil.** An earlier pass dropped the key in the Tree Spirit pit because F's item list showed only two keys. W's Stonesword Key page lists three in the castle (crypt pit, platform above the Grafted Scion, broken tower reached from the Rampart Tower), R lists the same three and F's walkthrough text mentions the pit key. All three are now steps.
16. **Keys for the Godskin Prayerbook cellar.** W's Stonesword Key page says two keys; W's own Godskin Prayerbook page, R and F say one. Used one.
17. **Stonesword Key at Beside the Crater-Pocked Glade.** First seen only in P; R ("northern tip of the high ledge in the northeast, body in a chair") and W ("corpse overlooking the Mistwood, north of the grace") confirm it. No verify needed.
18. **Patches's Spear.** R gives it as +7 in one place and +8 in another. The step gives no number.
19. **Eclipse Crest Heater Shield.** C files it under the Tombsward Catacombs area; W places it on a stone archway north-west of the Weeping Peninsula Minor Erdtree, with route detail. Used W, in the Minor Erdtree group.
20. **Weeping Peninsula scarabs.** Research notes said "scarab" for Poison Mist, Lightning Strike and Divine Fortification; W, R and F's item lists show these are incantations, not Ashes of War. Tagged `incantation`, names without "Ash of War:".
21. **Note: Wandering Mausoleum vs Note: Walking Mausoleum.** C (game data) and W use "Wandering"; F's pages say "Walking". Used the in-game name in text and `get`, and F's page `Walking Mausoleum` as the link target for the place.
22. **Great Épée vs Great Epee.** C and F spell it without accents, and another data file already links it as "Great Epee". Used "Great Epee".
23. **Order's Blade price.** W 2,500, R 3,000. Price left out; Litany of Proper Death (2,500 in both) kept.
24. **Corhyn's first stock.** An early note listed Great Heal, Lightning Fortification, Discus of Light and Immutable Shield; W's dynamic inventory shows them unlocked only after Corhyn moves to Altus or Goldmask. The first-visit step lists only Urgent Heal, Heal, Cure Poison, Magic and Flame Fortification, Rejection, Catch Flame and Flame Sling; Black Flame / Black Flame Blade and Assassin's Approach / Darkness are tied to their prayerbooks.
25. **Bloody Finger Nerijus and Recusant Henricus.** W (footnote) and C say Nerijus stops invading once Agheel, the Mad Pumpkin Head, the Tibia Mariner, the Tree Sentinel and Margit are all dead; Henricus does not appear after joining Volcano Manor, and may also be lost after the main Limgrave bosses. Both are written as missables with "may".
26. **Calm Down!** R says Patches will not give it once you have been to Liurnia; W says he still gives it later (Scenic Isle or Mt. Gelmir). The step gives the R condition and the W fallback.
27. **Sellen's Primal Glintstone timing.** W says after Radahn and Stars of Ruin; R and D say after Azur and Lusat. These are the same point (Lusat's Sellia Hideaway only opens after Radahn). The "later" step names Azur and Lusat.
28. **Roundtable invitation.** R: rest at any grace outside Limgrave and the Weeping Peninsula. F adds that fighting Margit (win or lose) and then resting at a Limgrave grace also works. Both are in the text.
29. **Bravo!** R and W: a message left where Varré stood at The First Step after your first Great Rune; it is lost once you meet him at the Rose Church. Written as a missable.
30. **Items removed during the final fact check** because no source backed them: a Scimitar drop in the Deathtouched Catacombs, a Spear drop in Stormveil, a claim that Fort Haight's Mad Pumpkin Head only stands there while the knight lives, a note about losing runes on the Chapel ledge, and several invented position details (tents, wolves, "two trolls", "west of the wolf graveyard").
31. **Out of scope, left to other files:** Smoldering Church, Gael Tunnel and Alexander's later steps, Gurranq at the Bestial Sanctum (Caelid part); Siofra River and Blaidd's Siofra steps (Liurnia part); Starfall Crater and Limgrave content after Radahn (only quest return steps are listed here). Small Red Effigy (C lists one in Limgrave without a location) was skipped.

## Remaining verify items

1. **The Ring** (Chapel of Anticipation group): F lists it as a pre-order bonus only; R says it can also be learned online by helping another player who has it as a summoned phantom. Kept as a step with `verify`.

## Link targets

Fextralife page names that differ from in-game names were written as `[[Page|label]]`:
`Nomadic Merchant West/East/North Limgrave`, `Nomadic Merchant Castle Morne Rampart`,
`Isolated Merchant Weeping Peninsula`, `Minor Erdtree (Mistwood)`, `Walking Mausoleum`, `Edgar`.
Everything else uses in-game names and relies on `data/wiki_aliases.yaml`.
