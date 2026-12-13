# Weapons cross-check (data/weapons.yaml)

Author: weapons data author. Scope: every armament (melee weapons, bows, crossbows, ballistas, staffs, seals, torches, shields) of the base game and Shadow of the Erdtree, current patch. Ammunition is excluded.

## Sources

- **scripterswar** (`REFS/rainingchain/EldenRing.json`, patch 1.12): class lists (completeness, exact names), `maps` hints, enemy `dropAllMaps`/`dropByMap`, merchant stock lists, quest item lists.
- **Roundtable Hold** (`REFS/rth/data/checklists/weapons.yaml`, plus legendaries, remembrances, stonesword_keys, bosses, quests, dlc, bell_bearings): one location text and Normal/Somber per item. Facts only, no wording reused. Many DLC texts are verbatim copies of Fextralife and were not counted as an independent source.
- **wiki.gg** (MediaWiki API): category members of all 42 classes, full wikitext of all 479 item pages (Acquisition sections), plus enemy/NPC/merchant/location pages fetched to settle disagreements.
- **Fextralife** (MediaWiki API at eldenring.wiki.fextralife.com/api.php): the 42 class pages and their item subpages (names), full wikitext of all 479 item pages ("Where to find" sections, notes, drop rates, per-level upgrade tables), plus enemy/NPC/merchant/location pages as tie-breakers. Every `[[link]]` target in the file was checked against Fextralife titles.
- Local: Fextralife progress routes (`REFS/web`), the three NPC questline docs (`REFS/docs`).
- Working files: `REFS/work-weapons/` (`out/dossier2/*.txt` = per-item 4-source dossiers, `frag/*.notes.md` = per-section discrepancy notes, `scripts/` = all scripts).

Method: per item a dossier with all four sources was built; entries were written from facts that at least two sources agree on (directional detail from a single source only when nothing contradicts it); 1-vs-1 disagreements were settled with a third page (wiki.gg/Fextralife enemy, NPC, merchant or location page); otherwise `verify`.

## Counts per section

SW = scripterswar, RTH = Roundtable Hold, WG = wiki.gg category, FX = Fextralife class page. TP = Tarnished Pack items (excluded, see below).

| section | SW | RTH | WG | FX | final base | final DLC | final total | verify |
|---|---|---|---|---|---|---|---|---|
| daggers | 18 | 18 | 18 | 18 | 16 | 2 | 18 | 1 |
| throwing-blades | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 0 |
| straight-swords | 23 | 23 | 23 | 23 | 19 | 4 | 23 | 0 |
| light-greatswords | 3 | 3 | 3 (+1 TP) | 3 (+1 TP) | 0 | 3 | 3 | 0 |
| greatswords | 24 | 24 | 24 (+1 TP) | 24 (+1 TP) | 21 | 3 | 24 | 0 |
| colossal-swords | 16 | 16 | 16 | 16 | 11 | 5 | 16 | 1 |
| thrusting-swords | 8 | 8 | 8 | 8 | 7 | 1 | 8 | 0 |
| heavy-thrusting-swords | 6 | 6 | 6 | 6 | 4 | 2 | 6 | 0 |
| curved-swords | 19 | 19 | 19 | 19 | 15 | 4 | 19 | 1 |
| curved-greatswords | 11 | 11 | 11 (+1 TP) | 11 (+1 TP) | 9 | 2 | 11 | 0 |
| backhand-blades | 3 | 3 | 3 (+1 TP) | 3 (+1 TP) | 0 | 3 | 3 | 0 |
| katanas | 10 | 10 | 10 | 10 | 8 | 2 | 10 | 0 |
| great-katanas | 3 | 3 | 3 (+1 TP) | 3 (+1 TP) | 0 | 3 | 3 | 0 |
| twinblades | 8 | 8 | 8 | 8 | 6 | 2 | 8 | 0 |
| axes | 17 | 17 | 17 | 17 | 13 | 4 | 17 | 0 |
| greataxes | 14 | 14 | 14 | 14 | 11 | 3 | 14 | 0 |
| hammers | 16 | 16 | 16 | 16 | 15 | 1 | 16 | 0 |
| flails | 6 | 6 | 6 (+1 TP) | 6 (+1 TP) | 5 | 1 | 6 | 0 |
| great-hammers | 16 | 16 | 16 | 16 | 14 | 2 | 16 | 0 |
| colossal-weapons | 20 | 20 | 20 | 20 | 15 | 5 | 20 | 0 |
| spears | 19 | 19 | 19 | 19 | 16 | 3 | 19 | 0 |
| great-spears | 10 | 10 | 10 | 10 | 6 | 4 | 10 | 0 |
| halberds | 18 | 18 | 18 | 18 | 16 | 2 | 18 | 0 |
| reapers | 5 | 5 | 5 | 5 | 4 | 1 | 5 | 1 |
| whips | 7 | 7 | 7 | 7 | 6 | 1 | 7 | 0 |
| fists | 14 | 14 | 14 | 14 | 9 | 5 | 14 | 0 |
| hand-to-hand-arts | 2 | 2 | 2 | 2 | 0 | 2 | 2 | 0 |
| claws | 5 | 5 | 5 | 5 | 4 | 1 | 5 | 0 |
| beast-claws | 2 | 2 | 2 | 2 | 0 | 2 | 2 | 0 |
| perfume-bottles | 5 | 5 | 5 | 5 | 0 | 5 | 5 | 1 |
| light-bows | 6 | 6 | 6 | 6 | 5 | 1 | 6 | 0 |
| bows | 8 | 8 | 8 | 8 | 7 | 1 | 8 | 2 |
| greatbows | 5 | 5 | 5 | 5 | 4 | 1 | 5 | 0 |
| crossbows | 9 | 9 | 9 | 9 | 7 | 2 | 9 | 1 |
| ballistas | 3 | 3 | 3 | 3 | 2 | 1 | 3 | 0 |
| glintstone-staffs | 20 | 20 | 20 | 20 | 18 | 2 | 20 | 0 |
| sacred-seals | 12 | 12 | 12 | 12 | 9 | 3 | 12 | 0 |
| torches | 8 | 8 | 8 | 8 | 6 | 2 | 8 | 0 |
| small-shields | 19 | 19 | 19 | 19 | 17 | 2 | 19 | 0 |
| medium-shields | 31 | 31 | 31 (+1 TP) | 31 (+1 TP) | 27 | 4 | 31 | 2 |
| greatshields | 27 | 27 | 27 | 27 | 25 | 2 | 27 | 1 |
| thrusting-shields | 2 | 2 | 2 (+1 TP) | 2 | 0 | 2 | 2 | 0 |
| **total** | 479 | 479 | 479 | 479 | 377 | 102 | 479 | 11 |

All four sources contain exactly the same 479 armaments (377 base + 102 DLC) once spelling is normalised; the assignment's "about 307 base" counts melee weapons only (the 377 include 69 shields, staffs, seals, bows, crossbows, ballistas and torches).

## Name discrepancies (resolved)

Final names are the in-game names (wiki.gg spelling, which keeps accents and periods). Where the Fextralife page title differs, the item has `wiki:` set to the Fextralife title.

| final name | scripterswar | Roundtable Hold | Fextralife title | resolution |
|---|---|---|---|---|
| Lazuli Glintstone Sword | Lazuli Glintstone Sword | Lazuli Glintsone Sword | Lazuli Glintstone Sword | wiki.gg + in-game spelling; RTH typo |
| Sword of St. Trina | Sword of St Trina | Sword of St Trina | Sword of St Trina | wiki.gg + in-game spelling |
| Velvet Sword of St. Trina | Velvet Sword of St Trina | Velvet Sword of St. Trina | Velvet Sword of St Trina | wiki.gg + in-game spelling |
| Serpent-Hunter | Serpent-Hunter | Serpent Hunter | Serpent-Hunter | wiki.gg + in-game spelling |
| Rogier's Rapier | Rogier's Rapier | Rogier's Rapier+8 | Rogier's Rapier | wiki.gg + in-game spelling; RTH typo |
| Beast-Repellent Torch | Beast-Repellent Torch | Beast-Repllent Torch | Beast-Repellent Torch | wiki.gg + in-game spelling; RTH typo |
| St. Trina's Torch | St Trina's Torch | St Trina's Torch | St Trina's Torch | wiki.gg + in-game spelling |
| Crossed-Tree Towershield | Crossed-Tree Towershield | Crossed-tree Towershield | Crossed-Tree Towershield | wiki.gg + in-game spelling |
| One-Eyed Shield | One-Eyed Shield | One-eyed Shield | One-Eyed Shield | wiki.gg + in-game spelling |
| Shortbow | Shortbow | Short Bow | Shortbow | wiki.gg + in-game spelling |
| Varré's Bouquet | Varre's Bouquet | Varré's Bouquet | Varre's Bouquet | wiki.gg + in-game spelling |
| Beast Claw | Beast Claw (weapon) | Beast Claw | Beast Claw (Weapon) | wiki.gg + in-game spelling |
| Great Épée | Great Epee | Great Épée | Great Epee | wiki.gg + in-game spelling |
| Blue-White Wooden Shield | Blue-White Wooden Shield | Blue-white Wooden Shield | Blue-White Wooden Shield | wiki.gg + in-game spelling |
| Man-Serpent's Shield | Man-Serpent's Shield | Man-serpent's Shield | Man-Serpent's Shield | wiki.gg + in-game spelling |
| Shield of the Guilty | Shield of the Guilty | Shield Of The Guilty | Shield of the Guilty | wiki.gg + in-game spelling |
| Miséricorde | Miséricorde | Misericorde | Misericorde | wiki.gg + in-game spelling |
| Blue-Gold Kite Shield | Blue-Gold Kite Shield | Blue-gold Kite Shield | Blue-Gold Kite Shield | wiki.gg + in-game spelling |
| Beastman's Jar-Shield | Beastman's Jar-Shield | Beastman's Jar-shield | Beastman's Jar-Shield | wiki.gg + in-game spelling |
| Giant's Red Braid | Giant's Red Braid | Giant Red Braid | Giant's Red Braid | wiki.gg + in-game spelling; RTH typo |

## Excluded items

- **Tarnished Pack DLC (patch 1.17, 27 Aug 2026; included in ELDEN RING Tarnished Edition on Switch 2)** adds 8 armaments that wiki.gg and Fextralife already list in the class pages: Golden Order Flail, Hefty Scimitar, Idus Sword, Leontiel's Greatsword, Reed Great Katana, Reverse-Bladed Sword, Ritual Thrusting Shield, Silver Grooved Shield. They are a separate paid DLC, not base game or Shadow of the Erdtree, so they are left out (none of them is in scripterswar or Roundtable Hold). Add a separate section later if the site should cover that DLC. The same patch notes also say some Realm of Shadow field/boss items were changed to "higher-tier items" (no weapon locations named).
- wiki.gg category extras that are not items: the class pages themselves, `Unarmed` (Fists category), `Staves` (redirect page).
- scripterswar lists the Beast Claw incantation source (Gurranq) under the Beast Claw weapon name; ignored.

## Tags

- `legendary` (9, Legendary Armaments achievement; RTH legendaries + achievements list): Bolt of Gransax, Dark Moon Greatsword, Devourer's Scepter, Eclipse Shotel, Golden Order Greatsword, Grafted Blade Greatsword, Marais Executioner's Sword, Ruins Greatsword, Sword of Night and Flame.
- `remembrance` (28; RTH remembrances list, confirmed by every item's wiki.gg/Fextralife acquisition text): Axe of Godfrey, Axe of Godrick, Bastard's Stars, Blasphemous Blade, Carian Regal Scepter, Dragon King's Cragblade, Gazing Finger, Giant's Red Braid, Grafted Dragon, Greatsword of Damnation, Greatsword of Radahn (Light), Greatsword of Radahn (Lord), Hand of Malenia, Lion Greatbow, Maliketh's Black Blade, Marika's Hammer, Mohgwyn's Sacred Spear, Morgott's Cursed Sword, Poleblade of the Bud, Putrescence Cleaver, Rellana's Twin Blades, Sacred Relic Sword, Shadow Sunflower Blossom, Spear of the Impaler, Staff of the Great Beyond, Starscourge Greatsword, Sword Lance, Winged Greathorn. Each entry names the alternative reward; a note explains Walking Mausoleum duplication.
- `somber` (193: 138 base + 55 DLC). Method: the Fextralife per-level upgrade table (+10 = somber, +25 = regular; data-mined values) where present, otherwise Roundtable Hold (they agree on 457 of 479). The Fextralife infobox field `upgradematerial` is unreliable (it marks every staff, seal, bow and torch as somber while the same pages' tables and text say regular) and was ignored. Result: 138 somber base items vs Fextralife's own summary "127 weapons + 10 shields use Somber Smithing Stones" (137), RTH alone would give 146. The 22 items where RTH disagrees:

| item | RTH | Fextralife text + table | final |
|---|---|---|---|
| Lazuli Glintstone Sword | normal | somber | somber |
| Erdtree Seal | normal | somber | somber |
| Golden Order Seal | normal | somber | somber |
| Ripple Blade | somber | normal | normal |
| Ghostflame Torch | somber | normal | normal |
| Icon Shield | normal | somber | somber |
| Harp Bow | normal | somber | somber |
| Nightrider Glaive | somber | normal | normal |
| Pest's Glaive | somber | normal | normal |
| Ripple Crescent Halberd | somber | normal | normal |
| Arbalest | somber | normal | normal |
| Inquisitor's Girandole | normal | somber | somber |
| Great Turtle Shell | somber | normal | normal |
| Carian Glintstone Staff | somber | normal | normal |
| Carian Glintblade Staff | somber | normal | normal |
| Albinauric Staff | somber | normal | normal |
| Staff of Loss | somber | normal | normal |
| Gelmir Glintstone Staff | somber | normal | normal |
| Staff of the Guilty | somber | normal | normal |
| Prince of Death's Staff | somber | normal | normal |
| Black Bow | normal | somber | somber |
| Horn Bow | somber | normal | normal |

## Missable items

Glintstone Kris (daggers), Coded Sword (straight-swords), Inseparable Sword (greatswords), Royal Greatsword (colossal-swords), Queelign's Greatsword (heavy-thrusting-swords), Sword of Night (katanas), Hammer (hammers), Varré's Bouquet (hammers), Flowerstone Gavel (hammers), Battle Hammer (great-hammers), Duelist Greataxe (colossal-weapons), Bolt of Gransax (spears), Serpent-Hunter (great-spears), Gargoyle's Halberd (halberds), Obsidian Lamina (reapers), Magma Whip Candlestick (whips), Clinging Bone (fists), Thiollier's Hidden Needle (fists), Dryleaf Arts (hand-to-hand-arts), Black Bow (bows), Ansbach's Longbow (bows), Frenzied Flame Seal (sacred-seals), Gravel Stone Seal (sacred-seals), Eclipse Crest Greatshield (greatshields)

## Remaining `verify` flags

- **Reduvia** (daggers): wiki.gg's Reduvia page says the invasion no longer happens once all major Limgrave bosses are dead; not stated by Fextralife or Roundtable Hold.
- **Royal Greatsword** (colossal-swords): Only wiki.gg states that killing Blaidd earlier forfeits his drops; Fextralife and Roundtable Hold only describe the late fight.
- **Horned Warrior's Sword** (curved-swords): Fextralife says the Horned Warrior in the Belurat swamp always drops the sword; wiki.gg lists that one under the normal 4% drop.
- **Halo Scythe** (reapers): Only Fextralife gives the 2% drop chance; wiki.gg lists the drop without a rate.
- **Deadly Poison Perfume Bottle** (perfume-bottles): wiki.gg says it can be missed if Thiollier's questline ends early before you buy it and Moore is killed in his invasion; Fextralife only says the stock moves to Moore's bell bearing.
- **Longbow** (bows): Only wiki.gg gives the 2% drop chance; Fextralife lists the skeleton drop without a rate.
- **Ansbach's Longbow** (bows): wiki.gg also requires giving Ansbach the [[Secret Rite Scroll]] first and finishing this before burning the Sealing Tree; Fextralife and Roundtable Hold do not mention either condition.
- **Arbalest** (crossbows): Fextralife's route from beneath the gate needs no key; Roundtable Hold and wiki.gg describe it via the Stonesword Key cellar. Unclear whether the key is actually required.
- **Flame Crest Wooden Shield** (medium-shields): Fextralife places the hut on the north side of the village, wiki.gg calls it the easternmost cabin.
- **Golden Lion Shield** (medium-shields): One NPC-order guide says giving Ansbach the scroll before telling him about Freyja breaks her quest and costs an item; Fextralife says Ansbach then still drops the letter if you side with Leda against him, and the shield is left at Freyja's spot after the final boss.
- **Lordsworn's Shield** (greatshields): Drop chance: wiki.gg says 2% (spear-and-greatshield soldiers), Fextralife 1.5%.

## Link targets

All 618 distinct `[[...]]` targets were checked against the Fextralife API (titles + redirects). Fixed: Cuckoo Knight -> `[[Raya Lucaria Knight|Cuckoo Knights]]`, Miséricorde -> `[[Misericorde|Miséricorde]]`, Kalé's Bell Bearing -> `[[Kale's Bell Bearing|...]]`, War Hawk -> `[[Warhawk]]`, Greyoll's Dragonbarrow -> `[[Dragonbarrow|...]]`; unlinked (no page): Gransax, Ancient Dragon (Farum Azula), Castleward Tunnel, Recluses' River, Church of the Bud, Realm of Shadow. `[[Somber Smithing Stone [6]]]` is left in SCHEMA notation (Fextralife: `Somber Smithing Stone (6)`) for the central alias map. Item `wiki:` overrides: Sword of St. Trina -> Sword of St Trina, Velvet Sword of St. Trina -> Velvet Sword of St Trina, St. Trina's Torch -> St Trina's Torch, Varré's Bouquet -> Varre's Bouquet, Beast Claw -> Beast Claw (Weapon), Great Épée -> Great Epee, Miséricorde -> Misericorde.

## Per-section discrepancies and single-source facts

### Daggers

- Bloodstained Dagger: drop chance 4% (RTH, FX item notes "base drop rate 4%") vs 2% (wiki.gg) -> 4% by majority. Farm spots: Weeping Peninsula bridge (wiki.gg + FX + scripterswar "Minor Erdtree (Weeping Peninsula)"), Hermit Village (FX + scripterswar).
- Great Knife: 2% (RTH, wiki.gg) vs 2.13% (FX) -> "about 2%". Craftsman's Shack sheep spot: wiki.gg + FX + scripterswar.
- Wakizashi: wiki.gg says the Gaol Cave entrance needs one Stonesword Key; RTH stonesword_keys.yaml ("2 keys: The entrance to Gaol Cave") and the Fextralife progress route ("Stonesword Keys") say two -> two.
- Erdsteel Dagger: the second copy in Leyndell, Royal Capital is in wiki.gg + FX + scripterswar (map hint); RTH only lists Kenneth Haight. Kept both sources. Gransax has no Fextralife page, left unlinked.
- Reduvia: wiki.gg item page alone says the Nerijus invasion stops once all major Limgrave bosses are dead; the wiki.gg and FX Nerijus pages do not say so -> `verify`, not missable. Yura note: RTH (uncontradicted).
- Celebrant's Sickle: wiki.gg calls the enemies "Dominula Dancers"; RTH, FX and scripterswar say Celebrants -> [[Celebrant]].
- Main-gauche: guard is a "Black Knight" (wiki.gg) / "blacksteel knight" (FX) -> [[Black Knight]].
- Black Knife: "west of the Rampartside Path grace" is FX only (directional detail, uncontradicted).

### Throwing Blades

- Smithscript Dagger: RTH text is a copy of FX, so effectively FX + wiki.gg; both agree (floor below the lava-pipe lever, corpse near a golem). "Golem Smith" name is wiki.gg; region (Gravesite Plain) is wiki.gg only and was left out.

### Straight Swords

- Broadsword: price 1,800 only in the FX dossier block; confirmed by the wiki.gg "Nomadic Merchant (Western Limgrave)" shop table (fetched). "Beneath a collapsed structure" is wiki.gg only (directional detail).
- Cane Sword: the Ashen Capital route (from the Leyndell, Capital of Ash grace) is FX only; wiki.gg confirms it is still obtainable there.
- Carian Knight's Sword: "hitting a troll stops the carriage" is RTH only (tip, uncontradicted).
- Coded Sword: missable per wiki.gg + FX + scripterswar permanentlyMissableNotes ("get all Leyndell items before defeating Maliketh"). RTH silent.
- Golden Epitaph: RTH places Auriza Hero's Grave in "eastern Capital Outskirts", wiki.gg under Altus Plateau; used Altus Plateau (Capital Outskirts is part of it). 1 Stonesword Key confirmed by stonesword_keys.yaml. Basilisk guard: wiki.gg + FX.
- Lazuli Glintstone Sword: enemy name "Lazuli Sorcerer" (RTH, scripterswar, FX page exists) vs wiki.gg "Lazuli Glintstone Sorcerer"; used the FX name.
- Lordsworn's Straight Sword: Fourth Church of Marika spot from wiki.gg + FX. Gatefront grace is named for Gatefront Ruins by RTH/wiki.gg (Lordsworn's Greatsword entries).
- Miquellan Knight's Sword: FX has no where-to-find section; RTH + wiki.gg agree.
- Noble's Slender Sword: "altered aristocrat garb only, sword-and-torch nobles don't drop it" is wiki.gg only. Each farm spot has two sources (Limgrave caravan: wiki.gg + FX; Caelid graveyard: RTH + FX; Academy courtyard: RTH + FX).
- Ornamental Straight Sword: Imbued Sword Key requirement from RTH, confirmed by the FX "The Four Belfries" page (fetched).
- Regalia of Eochaid: two Stonesword Keys for the Gaol Cave entrance from stonesword_keys.yaml (dossiers don't mention keys). Keyless route: RTH (drop from the cliff above) and wiki.gg/FX (Torrent jumps up the cliff) describe the same approach; merged.
- Rotten Crystal Sword: guards are "Crystalians" (RTH, wiki.gg) / "Lesser Crystallians" (FX); linked Crystalian.
- Short Sword: Messmer foot soldiers from wiki.gg + FX. No grace named for Murkwater Cave because no source names one for this item.
- Sword of Night and Flame: FX has no where-to-find section; RTH + wiki.gg agree.
- Warhawk's Talon: Castle Sol from wiki.gg; scripterswar also lists Crumbling Farum Azula (single source, omitted).
- Weathered Straight Sword: drop chance 2% (RTH, FX, wiki.gg Commoner enemy page) vs 4% (wiki.gg item page) -> 2% by majority. Grace name "Secluded Chamber" (wiki.gg) vs "Secluded Cell" (FX) -> Secluded Cell (matches RTH graces list). Ailing Village spot: FX + scripterswar (Frenzied Villager, Ailing Village).
- Stone-Sheathed Sword: Ruins of Unte altar needs the Furnace Golem moved with a Hefty Furnace Pot (wiki.gg + FX Ruins of Unte page, fetched). "Keeps its upgrade level" is FX only. Loss of the Stone-Sheathed form until NG+: wiki.gg + FX. Kept as a note, not missable (the sword is already obtained when it is transformed).
- Sword of Darkness / Sword of Light: altar mapping from wiki.gg (explicit per pickup altar) agrees with FX's elevation rule (Rauh > Unte > Catacombs, higher = Light). RTH has no mapping.
- Velvet Sword of St. Trina: RTH text is a copy of FX, so effectively FX + wiki.gg. Direction north-west (FX/RTH) vs north (wiki.gg): minor, used north-west.
- General: DLC RTH entries are often verbatim copies of FX text and are not independent sources.

### Light Greatswords

- Leda's Sword: RTH and FX dossier only say "Leda and allies fight"; location from wiki.gg ("near the top of Enir-Ilim") + FX Needle Knight Leda page (fetched: fight starts at the Cleansing Chamber Anteroom grace, sword looted from her corpse; she ends up there whichever side you take).
- Milady: the route from the Castle-Lord's Chamber grace is wiki.gg only; RTH (copy of FX) and FX only say "chest at the top of a watchtower".
- Rellana's Twin Blades: boss Rellana from wiki.gg + FX remembrance page.

### Greatswords

- Alabaster Lord's Sword: second copy from the Yelough Anix Tunnel Lord (wiki.gg + FX; RTH only mentions the Lake of Rot). Lake of Rot access via the two pressure plates (RTH + FX); wiki.gg's alternative cliff route was not used. "No drop if you die at the same time" from wiki.gg + FX (worded slightly differently). Pit/gravity-rift detail in the tunnel is wiki.gg only.
- Banished Knight's Greatsword: dual-sword knights rolling the drop twice (Castle Sol / Farum Azula) and the Stormveil tower route are wiki.gg only. Cathedral of Dragon Communion spot: RTH + wiki.gg + FX.
- Claymore: lift from the Castle Morne Lift grace and climbing the pile of bodies are wiki.gg; courtyard route along the right wall RTH + FX.
- Dark Moon Greatsword: RTH says "rewarded from Ranni", wiki.gg/FX say it is left where she sat; FX Ranni page (fetched) and wiki.gg Ranni page both say she vanishes and the sword appears in her place -> used that.
- Flamberge: detailed route from FX; RTH/wiki.gg consistent (tower near the plaza stairs, Pumpkin Head guard, locked during the festival).
- Gargoyle's Blackblade: co-drop of the Gargoyle's Black Halberd is wiki.gg only.
- Inseparable Sword: combined RTH, wiki.gg, FX, the FX "D's Twin Brother" page (fetched) and two REFS questline docs (16jVG..., 1aq_l...). Twin's location (balcony outside the Valiant Gargoyle arena, east of Great Waterfall Basin) from FX page + docs ("Nokron"). Missable (set must be unaltered): FX page + both docs; "or sold" is from the 1aq_l doc only. Limgrave-kill shortcut: wiki.gg + FX.
- Iron Greatsword: Leyndell grace disagreement (wiki.gg: south-east of East Capital Rampart; FX: closest grace Avenue Balcony) -> no grace named for the Leyndell spot; the farm leads with the Haligtree spot (RTH, wiki.gg, FX all agree on north of Haligtree Town Plaza). "Leyndell Warriors gone after the capital turns to ash" is FX only.
- Knight's Greatsword: Redmane knights (FX + scripterswar Radahn Knight) and Haligtree knights (RTH + scripterswar). Godrick Knight camp between Warmaster's Shack and Saintsbridge is wiki.gg only. FX has no "Cuckoo Knight" page; linked Raya Lucaria Knight (the FX page for Cuckoo Knights).
- Lordsworn's Greatsword: RTH "just east" / wiki.gg "just south-east" of the Gatefront grace vs FX "western road leading out of Gatefront Ruins" -> majority (east of the grace).
- Sword of Milos: Boggart prerequisite from the scripterswar quest note ("complete Boggart's quest before fighting Dung Eater in the Outer Moat") + wiki.gg quest steps. Moat direction: wiki.gg "southern end / south-east below the ramparts", FX Dung Eater page has one stray line "lake at the northeast of Leyndell" but elsewhere says "outer moat (where Boggart moves)" -> no direction given, described as the outer moat where Boggart settled. Seedbed Curse needed for the Sewer-Gaol Key: FX + wiki.gg Dung Eater pages.
- Greatsword of Solitude: boss called "Knight of the Solitary Gaol" by wiki.gg vs "Blackgaol Knight" by RTH + FX -> Blackgaol Knight. Region Gravesite Plain is wiki.gg only.
- Lizard Greatsword: "first Imp in Fog Rift Catacombs" farm spot is FX only. 2% from wiki.gg + FX notes.
- Remembrance bosses: names from wiki.gg + FX remembrance pages (fetched).

### Colossal Swords

- Greatsword: "guarded by Giant Dogs" is FX only. Location agrees in all three (road in NW Caelid between Rotview Balcony and Caelem Ruins).
- Royal Greatsword: trigger described as "near the end" (RTH), "after Ranni's storyline has been completed" (wiki.gg item page), "after defeating Astel" (FX Blaidd page), "after obtaining the Dark Moon Ring and defeating Astel" (wiki.gg Blaidd page) -> used Dark Moon Ring + Astel. Missable "killing Blaidd early yields nothing" is wiki.gg only -> kept with `verify`.
- Ruins Greatsword: reset after the festival (defeat Radahn, talk to Jerren again, reload) from wiki.gg + FX; RTH only says "defeat Radahn first".
- Troll Knight's Sword: random drop rate 8% (FX item notes, FX Troll Knight page, wiki.gg Troll enemy page) vs 4% (wiki.gg item page) -> 8%. No farm field because the Caria Manor drop is guaranteed.
- Watchdog's Greatsword: FX has no separate page for the non-boss Watchdog; linked Erdtree Burial Watchdog. Farm route agrees between wiki.gg and FX.
- Ancient Meteoric Ore Greatsword: region Scadu Altus is wiki.gg only; RTH text is a copy of FX.
- Fire Knight's Greatsword: "back turned if you arrive by lift" is wiki.gg only; lift location wiki.gg + FX.
- Moonrithyll's Knight Sword: "halfway between Castle Ensis Checkpoint and Castle-Lord's Chamber" is wiki.gg only; FX enemy page says "by the chapel's entrance" (consistent).
- Greatsword of Radahn (Light/Lord): three-way remembrance, so the note says "to get the others" instead of "both".

### Thrusting Swords

- Antspur Rapier: FX dossier block empty; FX Maleigh Marais page (fetched) confirms the rocky fields west of The Shaded Castle and the halberd golem that rises there (also wiki.gg).
- Cleanrot Knight's Sword: Inner Aeonia spot is RTH (FX describes the same "south through the roots" spot but the grace name is missing in its dump). Prayer Room spot: wiki.gg + FX.
- Estoc: Patches sells it at Murkwater Cave (scripterswar + wiki.gg), Scenic Isle (wiki.gg + FX) and Volcano Manor (wiki.gg only). Patches' Bell Bearing: wiki.gg lists Estoc, the FX bell bearing page does not -> bell-bearing route left out.
- Frozen Needle: illusory floor over the staircase is RTH only (weapons + illusory_walls checklists, same source); FX "underground area in the northeast" vs RTH "east end" are compatible.
- Noble's Estoc: core facts (0.5%, nobles in feathered hat and coat) from RTH + wiki.gg + FX. Farm spots are one source each (FX: carriage caravan west of Waypoint Ruins; wiki.gg: Mistwood Outskirts; RTH: Church of Vows).
- Rogier's Rapier: Glintblade Phalanx pre-applied from wiki.gg + FX Rogier page. Not missable: FX Rogier page says his corpse leaves the rapier if you never received it.
- Carian Sorcery Sword: wiki.gg and FX routes agree (south-west of Highroad Cross, jump from the west riverbank / west of the waterfall).

### Heavy Thrusting Swords

- Bloody Helice: wiki.gg labels it "guaranteed drop" but its text (and RTH, FX) say it is a chest behind the Sanguine Noble -> chest.
- Great Épée: guards called "Kaiden Mercenaries" (wiki.gg) vs "Kaiden Sellswords" (FX) -> Kaiden Sellsword (FX page name). The noble sorcerer guard is wiki.gg only.
- Queelign's Greatsword: Prayer Room Key from Queelign's invasion at the Church of the Crusade (RTH dlc checklist + FX Iris of Occultation page); Iris of Occultation from a (Lesser) Ulcerated Tree Spirit after draining the water (RTH dlc checklist + FX Iris page). Mutual exclusivity with the spirit ash: wiki.gg + RTH dlc checklist ("choice") + FX Iris pages ("alternative item").
- Sword Lance: no dossier source names the boss; Commander Gaius from the FX Remembrance of the Wild Boar Rider page (fetched); consistent with general knowledge but effectively one source.
- Dragon King's Cragblade: Dragonlord Placidusax from wiki.gg + FX remembrance page.

### Curved Swords

- Bandit's Curved Sword: drop chance RTH 2% vs WG 3% ("1.5% twice") vs FX notes "1.5% rolled twice" (+ FX Skeletal Bandit page lists "Bandit's Curved Sword (x2)"). Majority WG+FX: 1.5% rolled twice. Enemy name: scripterswar "Skeletal Militiaman", RTH/FX "Skeletal Bandit" (FX Skeletal Bandit page drops it) -> Skeletal Bandit. FX's "Giant Beast Skeleton 1.5%" and WG's "Bestial Skeletons" left out (vague). Region of Church of Pilgrimage: FX says "Limgrave", WG says Weeping Peninsula (correct sub-region, FX Tombsward page confirms Church of Pilgrimage is in Weeping Peninsula). Sacred Blade / remains tip from FX dossier + FX Skeletal Bandit page.
- Eclipse Shotel: FX dossier had no where-to-find section; fetched FX page/Castle Sol page: "altar of the church in the southeast section", agreeing with RTH and WG (Church of the Eclipse).
- Falchion: 2% only in WG dossier; confirmed by FX Demi-Human page drop table (Falchion 2.00%). Coastal Cave group (2 of 4) is WG-only directional detail.
- Grossmesser: WG says the first Grossmesser skeleton is behind the Stonesword Key imp seal past the grace; FX Tombsward Catacombs page says the key room holds Nomadic Warrior's Cookbook [9] and the Grossmesser skeleton is in the tunnel after it (RTH stonesword_keys: key room = cookbook). Used FX/RTH version, no key mentioned. Upper-floor second spawn from FX Tombsward page (single source, directional).
- Magma Blade: farm spots described slightly differently (WG: bridge out of the tower / walkway after the second tower; FX: down the hallway / through first archway on the right); both start from Temple of Eiglay grace + lift, merged.
- Mantis Blade: FX says "Lesser Cemetery Shade", RTH/WG/scripterswar "Cemetery Shade" -> Cemetery Shade. Spot: WG "nook before the final lava stretch", FX "alcove where you drop down to ride the chariot" - merged. First-kill-only: WG + FX (FX hedged "likely").
- Nox Flowing Sword: boss name RTH/scripterswar "Nox Swordstress & Nox Priest" vs WG "Nox Swordstress & Nox Monk"; FX page title is now "Nox Swordstress and Nox Monk" (name = Nox Swordstress & Nox Monk) -> used Nox Monk (WG+FX). Seal: WG says light "the three braziers"; RTH bosses.yaml and FX boss page say one brazier in north-west Sellia reached over the rooftops -> majority, wrote the single NW brazier.
- Shotel: RTH/FX call him "Nomadic Merchant", WG/scripterswar "Abandoned Merchant" (and RTH bell_bearings lists "Abandoned Merchant" at Worshippers' Woods) -> Abandoned Merchant. Route to him from RTH bell_bearings.yaml. No bell-bearing sentence (no source says his bearing includes the Shotel).
- Wing of Astel: start grace differs: RTH/FX "Nokstella, Eternal City" vs WG "Ainsel River Main" (both describe the ant + cliff path). Used the RTH/FX route (2 sources).
- Falx: invasion spot RTH weapons/WG "near the Rauh Ancient Ruins grace" vs FX "near the Church of the Bud grace". RTH dlc.yaml walkthrough: from Rauh Ancient Ruins, West go west to the rot-filled church and fight Hornsent before the Church of the Bud, Main Entrance grace -> wrote "Church of the Bud, west of the Rauh Ancient Ruins, West grace" (consistent with all). Leda fight location (Enir-Ilim) from RTH dlc.yaml + WG.
- Horned Warrior's Sword: 4% only in WG dossier; confirmed by FX Horned Warrior page (4.0%). FX enemy page also says the Horned Warrior in the Belurat swamp is a guaranteed drop; WG lists the swamp one under the 4% drop -> 1 vs 1, kept 4% and added verify.

### Curved Greatswords

- Bloodhound's Fang: the note combines WG (Blaidd sends you here and can be summoned) and RTH bosses.yaml (killing Darriwil first does not break Blaidd's quest) - each single-source, compatible.
- Dismounter: camp size differs (WG 4 Sellswords NE of Agheel Lake North, FX 6) -> no count given. Warmaster's Shack spot: FX "due west", WG "between Stormhill Shack and Warmaster's Shack" - compatible. FX's Murkwater Coast camp left out.
- Monk's Flameblade: "Blackflame Monks don't drop it" is WG-only. Hidden passage: WG "illusory wall", FX "hidden path" - same thing.
- Omen Cleaver: Stormveil courtyard spot agreed by RTH, WG, FX. Other areas (Cliffbottom, Altus, Shunning-Grounds) from WG + scripterswar map list.
- Morgott's Cursed Sword: FX dossier had no where-to-find section; RTH + WG + RTH remembrances.yaml agree.
- Freyja's Greatsword: dossier says "Freyja's Letter"; in-game/FX item name is "Letter for Freyja" (FX page; RTH dlc.yaml) -> used Letter for Freyja. FX Letter page confirms she then appears in the Leda and allies fight. Leda fight is in Enir-Ilim (RTH dlc.yaml, WG).
- Horned Warrior's Greatsword: enemy name RTH "Wind-Aspected Horned Warrior" vs WG/FX "Wind-aspected Divine Beast Warrior" -> majority Divine Beast Warrior (FX page exists). Bridge to the Cleansing Chamber Anteroom grace: WG-only directional detail.

### Backhand Blades

- Backhand Blade: direction RTH/FX "north-east" vs WG "north-north-east" of Scorched Ruins grace -> north-east. WG's note that it comes with Ash of War: Blind Spot attached left out (single source, not about acquisition).
- Curseblade's Cirque: 3% from WG + FX notes; the lower 2% for some Scaduview/Rauh Curseblades is WG-only. Grace name: WG "Stagefront", FX "Stage Front"; RTH dlc.yaml spells it "Stagefront" -> Stagefront.
- Smithscript Cirque: "past a lever-operated gate" is WG-only directional detail.

### Katanas

- Dragonscale Blade: "south-east of the lake" from RTH bosses.yaml only (directional). Platform tip: WG + RTH bosses.yaml.
- Meteoric Ore Blade: enemies in the underground hall: RTH "Prawn Miner" vs FX "Lesser Kindred of Rot (Pests)"; WG silent -> 1 vs 1, enemy type left out (not needed to find the chest).
- Nagakiba: WG's Nagakiba page says that after the Frenzied Flame ending path the sword lies where Shabriri stood near Zamor Ruins; RTH, FX Nagakiba page, FX Yura page and WG's own Yura page all say it is left at Yura's last location (camp NE of Seaside Ruins, underpass below Murkwater Coast, bridge near Main Academy Gate) once Shabriri takes him -> majority used. "Quest locks once you reach the Mountaintops of the Giants" is from the WG Yura page (RTH/FX: "progressed too far").
- Serpentbone Blade: WG says it can still be claimed after defeating Rykard if the second letter was obtained (appears where Tanith sat) - single source, left out. Letter on the table in Bernahl's room: FX Tanith page only (directional).
- Uchigatana: WG says the platform is reached through an illusory wall by the first stairs; RTH, FX Uchigatana page and FX Deathtouched Catacombs page say the corridor is opened by the lever (RTH illusory_walls.yaml lists no wall in Deathtouched Catacombs) -> lever route used.
- Sword of Night: mutually exclusive with Jolán's spirit ash: WG + RTH dlc.yaml (Iris of Grace vs Iris of Occultation choice) -> missable. FX NPC page title is "Jolan" (no accent), spirit ash page "Swordhand of Night Jolan" -> linked with in-game labels.

### Great Katanas

- No disagreements. Rakshasa route (Shadow Keep ladder -> coffin -> Ruins of Unte -> down the cliffs) is from RTH and FX (identical wording); WG only names the Eastern Nameless Mausoleum.
- Great Katana: WG notes it comes with Ash of War: Overhead Stance attached - single source, left out.

### Twinblades

- Eleonora's Poleblade: FX dossier had no where-to-find section; RTH, WG, RTH bosses.yaml and FX Yura page agree on the Second Church of Marika invasion. "North-west of the Altus Highway Junction grace" from WG Yura page.
- Gargoyle's Twinblade: region WG "Siofra River" vs scripterswar "Nokron, Eternal City"; RTH bosses.yaml names the arena "Siofra Aqueduct" -> led with Siofra Aqueduct (FX page exists). FX has no "Valiant Gargoyles" page -> linked Valiant Gargoyle with plural label.
- Twinblade: "the rat cellar's chest is a teleport trap" from RTH bell_bearings.yaml (Somberstone [1] entry: chest past the rats in the ruins teleports to Sellia Crystal Tunnel) - single source, consistent with WG/FX "not the one with the rats".
- Euporia: RTH and FX only say "Belurat Tower Settlement" (FX adds that it is reached late via Enir-Ilim); the route itself is WG-only directional detail.

### Axes

- Battle Axe: price 800 only in WG + FX (RTH gives none) - 2 sources, fine.
- Celebrant's Cleaver: farm spot (south of Windmill Heights grace, 4 women, 3 with cleavers) is FX-only directional detail. WG calls them "Dominula Dancers", others "Celebrants" -> Celebrant (FX page exists).
- Forked Hatchet: Stormfoot/Murkwater farm spots are WG-only directional detail.
- Hand Axe: merchant location wording differs slightly (RTH "southeast Mistwood", WG "Mistwood, south of the Minor Erdtree", RTH bell_bearings "southern edge of the Mistwood near the road to Fort Haight") - compatible. No bell-bearing sentence (no source ties the bearing to this item).
- Iron Cleaver: farm spots: WG Castle Morne Lift courtyard (8 cleaver-wielders), FX Behind the Castle ledge (3 sleeping + 1) - each single-source directional, both used.
- Jawbone Axe: WG labels the Ruined Labyrinth spot "Uld Palace Ruins (Liurnia)"; RTH graces.yaml places Ruined Labyrinth and Mausoleum Compound graces in eastern Liurnia (near Church of Vows), FX agrees (8 near Mausoleum Compound, 5 west of Ruined Labyrinth) -> wrote eastern Liurnia, dropped the "Uld Palace Ruins" label. Nokron listed by RTH + scripterswar only (not WG) - kept as 2 sources.
- Ripple Blade: price 3,500 in WG; confirmed by FX Pidia page shop table (3500). Bell bearing route from FX dossier + RTH bell_bearings.yaml (Pidia's bearing is on his body).
- Rosus' Axe: Stonesword Key count = 1 (RTH stonesword_keys.yaml, WG).
- Stormhawk Axe: enemy in the Leyndell courtyard: RTH/FX "Iron Maidens" vs WG "Abductor Virgin" - same enemy, used the FX page name Abductor Virgin. Nepheli: WG/FX say two axes if killed (e.g. Village of the Albinaurics) or left at Roundtable Hold if her quest is never advanced and the Erdtree is burned; RTH just says "kill Nepheli".
- Warped Axe: RTH (text copied from Omen Cleaver) and scripterswar include the Stormveil Castle Omen; WG + FX list only Cliffbottom Catacombs, Abandoned Coffin grace and Underground Roadside grace, and WG's Omen Cleaver entry shows the Stormveil Omen near Liftside Chamber carries the Omen Cleaver -> Stormveil left out. Silver-Pickled Fowl Foot tip is FX-only.
- Forked-Tongue Hatchet: Darklight Catacombs stake spot is WG-only; Scorpion River spot agrees in WG and FX.
- Messmer Soldier's Axe: both farm spots (Fog Rift Fort stake, Castle Front grace) are WG-only directional detail; drop chance 2% in all three.
- Smithscript Axe: RTH/FX "take the ladder down then jump across the platforms" vs WG "jump over the gap instead of dropping down" - merged (compatible).

### Greataxes

- Butchering Knife: all agree on Anastasia's invasion at Corpse-Stench Shack (RTH: her 2nd invasion; RTH bosses.yaml lists Smoldering Church / Corpse-Stench Shack / Ordina river). "Dead end of the road west of the Bridge of Iniquity grace" from FX game-progress route (RTH walkthrough: end of the path past the Iron Virgins) - compatible. Sacred affinity note: WG + FX.
- Crescent Moon Axe: cellar near Rampart Tower = Stonesword Key room with the Iron Whetblade (WG); FX "stonesword key room"; RTH stonesword_keys.yaml: that room costs 1 key. Liftside Chamber lone soldier (WG only) left out for brevity.
- Executioner's Greataxe: enemy name: scripterswar/RTH "Skeletal Militiaman", WG "Giant Skeletons", FX "Skeletons" -> linked Skeletal Militiaman (2 sources) and described them as large greataxe skeletons. Farum Azula giant beastman skeletons: WG only; Dragon's Pit: FX only (both directional, no contradiction). Gate Town graveyard and Church of Irith graveyard from FX (Irith also RTH).
- Gargoyle's Black Axe: FX says "at the Mountaintops of the Giants"; RTH/WG/RTH bosses.yaml say Grand Lift of Rold in the Forbidden Lands -> majority Forbidden Lands.
- Gargoyle's Great Axe: region: RTH/FX Capital Outskirts, WG "Altus Plateau" (Capital Outskirts is its sub-region) -> Capital Outskirts. Direction north (WG) vs north-east (FX) -> "north-east" stairway (FX + RTH "stairs").
- Great Omenkiller Cleaver: WG names two Volcano Manor Omenkillers (bonfire before the Guest Hall bridge; below Guest Hall guarding Albinauric Mask/Staff); RTH bosses.yaml lists one ("Volcano Manor (Southwest)"); FX says just "Omenkiller at Volcano Manor". Used WG's two spots (directional detail).
- Greataxe: carriage-stopping tip is WG-only.
- Longhaft Axe: WG says only the larger Scaly Misbegotten drop it; RTH/FX/scripterswar just say "Misbegotten wielding it" -> wrote "large, scaly Misbegotten that wield it" (WG detail, no contradiction). Windmill area: RTH "Windmill Village", FX farm down the stairs north of the Windmill Village grace, WG "Village Windmill Pasture" -> "near Dominula, Windmill Village".
- Putrescence Cleaver: boss name Putrescent Knight not in the dossier; taken from RTH dlc.yaml (Putrescent Knight -> Remembrance of Putrescence).

### Hammers

- Club: price 600 in RTH, WG, FX. Farm spot "two club-wielders south of the Scenic Isle grace" is WG-only directional detail.
- Curved Club: regions differ (WG: Liurnia, Consecrated Snowfield, Mohgwyn; scripterswar: Liurnia, Volcano Manor, Mohgwyn, Ordina). Kept Liurnia + Mohgwyn + Consecrated Snowfield (2 sources each); Volcano Manor (scripterswar only) left out. "One more on a low roof to the north-east" is FX-only.
- Envoy's Horn: FX dossier line had a blank grace name; raw FX wikitext says Haligtree Canopy (matches RTH + WG). "Leyndell Envoys gone after Maliketh" comes from WG (Haligtree spot "unlike the other two is permanently available"; WG Envoy's Long Horn says the same explicitly).
- Hammer: none of the four dossier sources mention missability. Added `missable` from WG Fortified Manor page ("cannot visit the Fortified Manor anymore after defeating Maliketh") plus WG and FX Sanctified Whetblade pages (the Whetblade lying next to the Hammer is unobtainable after Maliketh). "Close to Avenue Balcony grace" is RTH-only.
- Monk's Flamemace: grace spelling FX "Eastern Tableland" vs WG "Eastern Tablelands" -> used "Eastern Tableland". "Blackflame Monks cannot drop it" is WG-only. Fort Laiedd from WG + scripterswar.
- Nox Flowing Hammer: "no key needed" inferred from WG + FX routes (the roof window is in the corridor before the imp-statue door to the Mimic Tear room). "On a corpse" is WG-only.
- Ringed Finger: FX has no where-to-find section; RTH + WG agree on spot. "Chest" is WG-only (RTH names no container).
- Scepter of the All-Knowing: "fought in the Erdtree Sanctuary" from RTH bosses.yaml only.
- Spiked Club: no discrepancies (2% in WG + FX).
- Stone Club: scripterswar lists "Raya Lucaria Crystal Tunnel / Raya Lucaria Academy"; RTH + WG + FX say Academy Crystal Cave -> majority. 4% in WG + FX.
- Varré's Bouquet: missability from the FX White Mask Varré page ("killing Varré will not yield Varré's Bouquet", he cannot respawn); WG only describes the Mohgwyn step, which is consistent.
- Warpick: FX dossier blanks filled from raw FX (Stormhill Shack grace - matches WG; Gatefront grace; Agheel Lake South grace - matches WG). Camp east of Agheel Lake South: WG says 2, FX says 3 -> wrote "a few". Faction list: WG (all factions) vs FX (Godrick, Mausoleum, Radahn) - wrote Godrick + Radahn + Mausoleum + "other factions".
- Flowerstone Gavel: RTH only says "after defeating Bayle"; WG + FX both add the Thiollier's Concoction exception -> `missable`. WG Dragon Communion Priestess page confirms (Priestess Heart + Gavel left where she stood).

### Flails

- Chainlink Flail: Fort Haight Pumpkin Head - FX "no longer spawns once the fort is cleared", WG "as long as the knight on top of the fort hasn't been killed" -> compatible, wrote "stops spawning once the fort is cleared". The barricade approach from the Four Belfries grace is FX-only.
- Flail: Corhyn's ending differs in detail - FX: exhaust his dialogue in Ashen Capital and reload, or (with Tonic of Forgetfulness) he stays at the Mountaintops bridge; WG: with the Tonic he stays at the bridge and later vanishes leaving flail/robe/bell bearing, without it he appears in Ashen Capital. Both agree the items are left where he last was and drop if he is killed -> wrote it generically. WG: he wields a Flail +5 but drops a plain Flail.
- Family Heads: illusory-wall details are WG-only.
- Nightrider Flail: no discrepancies (night only in WG + RTH bosses.yaml).
- Serpent Flail: RTH text is a copy of FX; WG agrees (chest in Fog Rift Fort).

### Great Hammers

- Battle Hammer: RTH also lists the Grave Warden Duelist in Murkwater Catacombs; FX says that drop only existed before patch 1.03 and WG lists only Leyndell -> left as a parenthetical. Duelists stop spawning after Maliketh in WG + FX -> `missable`.
- Cranial Vessel Candlestand: RTH stonesword_keys.yaml lists only one imp statue in Giant-Conquering Hero's Grave (the Flame, Protect Me room). WG item page ("second Stonesword Key imp statue") and the FX dungeon page (second statue up the stairs, Candlestand visible through the door) both describe a second statue -> one key at the second statue. RTH's key list is missing it.
- Curved Great Club: 4% in WG + FX. Academy Gate Town bridge spot is WG-only.
- Devourer's Scepter: WG says the Bell Bearing drops in both places; the FX Bernahl page says the invader form does not drop it -> bell bearing not mentioned. Invasion condition (Rykard dead, must have talked to him in Volcano Manor) from FX Bernahl page; WG says "if his questline has advanced far enough".
- Envoy's Long Horn: FX dossier blank filled from raw FX (East Capital Rampart). "Leyndell one stops spawning after Maliketh" is WG-only; Haligtree spots in WG + FX, so not missable.
- Great Stars: carriage in RTH, WG, FX; Magnus drop (patch 1.06) in RTH, WG, FX, scripterswar. "Invasion sign in Writheblood Ruins" from FX White Mask Varré page.
- Greathorn Hammer: FX dossier blank filled from raw FX (Ancestral Woods), matching WG. Worshippers' Woods torch-shrine spot is WG-only.
- Pickaxe: miner counts disagree (RTH 3 in the first room, WG 5 after the entrance grace + 3 near the stake, FX 5 near the stake) -> wrote "several". Tunnel list limited to tunnels named by two sources (Limgrave Tunnels, Morne Tunnel, Ruin-Strewn Precipice, Sealed Tunnel); Gael Tunnel, Old Altus Tunnel, Yelough Anix (WG) and Sellia Crystal Tunnel (scripterswar) left out. Die-at-the-shaft reset tip is FX-only.
- Rotten Battle Hammer: RTH + WG "west of the grace" vs FX "north-west" -> "west".
- Celebrant's Skull: FX "past the windmill directly north of the grace" vs RTH/WG "north-east of the grace" - compatible, merged.
- Black Steel Greathammer / Smithscript Greathammer: RTH text is a copy of FX; WG agrees in both cases.

### Colossal Weapons

- General (DLC): for Anvil Hammer, Bloodfiend's Arm, Devonia's Hammer, Gazing Finger and Shadow Sunflower Blossom the RTH text is a verbatim copy of FX, so it is not independent; WG was used as the confirming source each time (it agrees).
- Duelist Greataxe: RTH, WG and FX all say the Leyndell Duelists vanish after Maliketh -> `missable`. The Sainted Hero's Grave Duelist (one-time) is in WG + FX. Route past "three horn enemies and a gargoyle" (FX) matches WG's "3 small Oracle Envoys guarded by a non-respawning Valiant Gargoyle south of West Capital Rampart".
- Golem's Halberd: farm grace RTH + FX "Limgrave Tower Bridge" vs WG "Limgrave Divine Tower" -> majority (the golems stand on the bridge). 10% respawning / 5% one-time from WG; FX gives 10% (item) and 5-10% (Golem page). Non-respawning examples (Stormhill, Ainsel River Well) from the FX Golem page.
- Envoy's Greathorn: 2% in WG + FX. Route details merged from WG + FX (compatible).
- Ghiza's Wheel: "end of the room on the upper floor" from FX Inquisitor Ghiza page; WG "up the stairs in the main hall to the second floor"; RTH bosses "Volcano Manor (Upper Floor)".
- Great Club / Troll's Hammer: two Stonesword Keys for Old Altus Tunnel in WG, FX and stonesword_keys.yaml. Troll's Hammer "pit with explosive barrels, two dogs" is WG-only detail.
- Prelate's Inferno Crozier: FX dossier blank filled from raw FX (Seethewater Terminus), matching RTH.
- Rotten Greataxe: RTH + FX "north of Ordina" vs WG "north-west" -> "north". Rotten Duelist Greaves co-drop is WG-only.
- Rotten Staff: route - WG (walkway just past Drainage Channel grace) vs FX (reach the ring walkway from the Prayer Room grace via a buttress); compatible, used WG's spot. 8% repeat chance after patch 1.05 is WG-only (FX only says the second Avatar "can drop" it).
- Devonia's Hammer: name WG "Crucible Knight Devonia" vs FX/RTH "Devonia, Crucible Knight" (FX page title) -> label uses the WG form, link target the FX title; lead may want to check the in-game name. Crucible Hammer-Helm co-drop and "does not respawn" are WG-only; "on a rock by a broken structure" from FX enemy page.
- Gazing Finger: dossier names no boss; Metyr, Mother of Fingers taken from RTH dlc.yaml walkthrough (drops the Remembrance of the Mother of Fingers).
- Shadow Sunflower Blossom: alternative reward Land of Shadow is an incantation (RTH remembrances.yaml). FX "Land of Shadow" is the DLC region page, so the link targets "Land of Shadow (Incantation)". Scadutree Avatar as the boss is from WG.
- Axe of Godfrey: boss named Hoarah Loux (WG); linked the FX boss page Godfrey, First Elden Lord.

### Spears

- Bolt of Gransax: RTH says it needs Godfrey's golden shade defeated; FX gives that route plus two early jump routes (East Capital Rampart / Avenue Balcony) - kept both. Missable (not in Ashen Capital) from WG + FX. "Gransax" left unlinked (no FX page "Gransax" or "Dragonlord Gransax").
- Celebrant's Rib-Rake: WG dossier section was empty; fetched WG item page and WG Dominula Dancer page both give 0.5% (matches FX).
- Clayman's Harpoon: 2% in WG Clayman page + FX. No source names a grace, so the farm field names areas only. "Weak to strike, easy to backstab" from the FX Clayman page.
- Cleanrot Spear: drop chance 1% is FX-only (WG item and Cleanrot Knight pages give no rate) - single source. War-Dead Catacombs, Elphael (Prayer Room grace) and Shaded Castle (Castellan's Hall lift) are FX-only; the Commander O'Neil area is in RTH + FX + scripterswar.
- Cross-Naginata / Crystal Spear: WG dossier sections empty; RTH + FX agree; fetched WG Crystal Spear page (chest behind an illusory wall in Sellia Hideaway) agrees.
- Death Ritual Spear: RTH bosses.yaml says "night only"; WG Death Rite Bird page + FX boss page say this one appears day and night -> majority. WG's infobox also lists the spear for the Liurnia bird, but WG's own drop table and FX say that bird drops Ancient Death Rancor -> ignored. Route (west from Castle Sol Main Gate, middle ledge) from FX boss page; grace also in RTH.
- Inquisitor's Girandole: WG dossier empty; fetched WG item page says guaranteed drop in Volcano Manor (agrees with RTH + FX).
- Partisan: knight lists differ between sources (FX: Godrick, Redmane, Cuckoo, Leyndell, Mausoleum; scripterswar: Godrick, Leyndell, Radahn, Raya Lucaria; WG: Godrick + Leyndell). Mausoleum Knights are FX-only; the Ninth Mt. Gelmir Campsite farm spot is WG-only.
- Rotten Crystal Spear: enemy name WG "Putrid Crystalian", FX/scripterswar "Lesser Crystalian", RTH "non-boss Crystallians" -> wrote "non-boss Crystalians" (FX page Crystalians). 8% in FX + WG (item page and Crystalian page). FX dossier grace blank filled from raw FX: Elphael Inner Wall.
- Short Spear: Agheel Lake North farm spot is FX-only. Messmer foot soldiers: FX (4%) + WG (Realm of Shadow).
- Spear: Patches' copy is +7 in WG + FX, +8 in RTH -> +7. Castle Sol (spectral soldiers) is WG-only. Rykard-kills-Patches case in WG + FX.
- Spiked Spear: 2% is FX-only (item notes + FX Marionette Soldier page); WG Marionette Soldier page shows "-%" - single source.
- Torchpole: 2% from FX item notes + FX Exile Soldier page; WG gives no rate - effectively single source. FX dossier grace blank filled from raw FX: Stormveil Cliffside.
- Bloodfiend's Fork: RTH text is a copy of FX. 3% + Prospect Town confirmed by WG. Rivermouth Cave and Rauh Base are WG-only; Stone Coffin Fissure in WG + FX.
- Smithscript Spear: RTH is a copy of FX; fetched WG item page agrees (body on the main floor). Scadu Altus / south-west of Moorth Ruins from FX location page.
- Swift Spear: no discrepancies; "a third of the way to Pillar Path Waypoint" is WG-only.

### Great Spears

- Lance: WG "north-east of the Warmaster's Shack" vs RTH/FX "south-west of the Deathtouched Catacombs" - same spot (between the two), both used. "Drop from the nearby cliff" is FX-only.
- Serpent-Hunter: "disappears if Rykard is beaten without picking it up" is FX-only; WG only says it respawns while Rykard is alive. Not contradicted -> `missable`.
- Siluria's Tree: "inside a hollowed tree" is WG-only, nearest grace The Nameless Eternal City is FX-only (boss page). RTH bosses.yaml groups her under "Great Erdtree" - ignored.
- Vyke's War Spear: RTH "south of the Church of Inhibition grace", FX "on the path up to the Church of Inhibition", WG "Church of Inhibition" - consistent.
- Barbed Staff-Spear: RTH/FX (copy) "Abyssal Woods" vs WG "Darklight Catacombs (Scadu Altus)". FX Jori page: boss of the Darklight Catacombs, guarding the entrance to the Abyssal Woods -> both true; led with Darklight Catacombs, no region named.
- Bloodfiend's Sacred Spear: RTH text is a copy of FX. "Bloodfiend Hexer" and "must be picked up" are WG-only.
- Messmer Soldier's Spear: "Realm of Shadow" left unlinked (no FX page with that title; FX uses "Land of Shadow").
- Spear of the Impaler: dossier names no boss; Messmer the Impaler taken from RTH dlc.yaml walkthrough. Mohgwyn's Sacred Spear: Mohg, Lord of Blood from WG.

### Halberds

- Banished Knight's Halberd: RTH says the knight is "down the stairs from the Castle Ramparts grace"; WG + FX Banished Knight page say Rampart Tower grace -> Rampart Tower. 4% in FX + WG Banished Knight page. Edgar's +8 copy in WG + FX; the Spinning Strikes Ash of War on it is FX-only.
- Commander's Standard / Gargoyle's Black Halberd / Glaive / Vulgar Militia weapons: WG dossier sections were empty; fetched WG item pages agree with RTH + FX.
- Gargoyle's Halberd: missable from FX item page ("cannot be acquired after burning the Erdtree") + FX and WG Valiant Gargoyle pages (WG lists the halberd drop for the Royal Capital gargoyle only; the Ashen Capital gargoyle drops runes only per FX).
- Glaive: 4% in FX + WG Skeleton page. FX claims DLC "Skeletal Beastmen in Dragon's Pit / Foot of the Jagged Peak" drop it; not confirmed (FX Skeletons page puts beast skeletons only in Crumbling Farum Azula, WG silent) -> left out. Skeleton reforming tip from FX Skeletons + WG Skeleton pages.
- Golden Halberd: "near the Church of Elleh" from scripterswar + RTH bosses.yaml ("Church of Elleh Road").
- Guardian's Swordspear: FX suggests farming "around Minor Erdtree Church in Altus Plateau" - Minor Erdtree Church is in Liurnia and no other source confirms -> not used. Weeping Peninsula spot from RTH + scripterswar, and the WG Erdtree Guardian page lists Weeping Peninsula guardians. Linked FX page "Guardian" (no FX "Erdtree Guardian" page).
- Halberd: price 1,200 from FX (item + merchant page) and WG Nomadic Merchant (Northern Limgrave) page. Merchant spot: scripterswar "Stormhill", WG "east of Saintsbridge"; both merchant pages place him at the east end of the bridge between Stormhill and north-east Limgrave -> consistent.
- Nightrider Glaive: FX dossier blanks filled from raw FX (East Raya Lucaria Gate - Bellum Church), matching RTH; WG "immediately north of East Raya Lucaria Gate". Night only in WG + RTH bosses.yaml.
- Pest's Glaive: 4% in FX + WG Kindred of Rot page. Grand Cloister count (eleven) is FX-only.
- Ripple Crescent Halberd: Mohgwyn tree spot near the Palace Approach Ledge-Road grace is FX-only (dossier blank filled from raw FX).
- Vulgar Militia Saw / Shotel: 2-4% in FX + WG Vulgar Militia page. FX road start "Farum Greatbridge" = RTH "Farum Bridge". Shadow Militiamen 2% in FX + WG Shadow Militia page. Linked FX pages "Vulgar Militiamen" / "Shadow Militiamen".
- Spirit Glaive: RTH text is a copy of FX and the fetched WG page uses the same wording, so the three are probably not independent; no contradiction anywhere.
- Poleblade of the Bud: "Church of the Bud" left unlinked (no FX page).

### Reapers

- Grave Scythe: enemy naming varies (RTH/FX/scripterswar Skeleton Mage, WG "Grave Warden" skeletons) -> Skeleton Mage. 2% WG + FX. FX-only extras (Giant Beast Skeleton, Farum Azula, Church of Vows) left out. Reanimation tip from the WG Skeleton page.
- Halo Scythe: WG item had no acquisition section; WG Cleanrot Knight page confirms scythe knights drop it but gives no rate -> 2% only from FX, `verify`. Elphael scythe knight FX only -> left out.
- Scythe: FX "three imps" vs WG "four stone imps" -> "Imps" without a count.
- Obsidian Lamina: Secret Rite Scroll requirement FX Ansbach page + RTH dlc.yaml; body position at the arena entrance WG (RTH/FX "by the entrance").

### Whips

- Hoslow's Petal Whip: Juno + Diallos sources agreed by RTH/WG/FX. "Drops if you kill Diallos earlier" FX only. Juno contract lost after Rykard: FX Volcano Manor page only (note).
- Magma Whip Candlestick: WG item had no acquisition section in the dossier; fetched WG item + WG Patches pages: reward after Tragoth, Patches leaves after Rykard (supports FX's "lost otherwise"). Tragoth's sign in the Makar arena: WG Patches page + FX Tragoth page.
- Thorned Whip: WG had no acquisition section; fetched WG page: 4% from Fire Prelates (matches FX). Location: FX + scripterswar (Zamor Ruins) + RTH (northern Mountaintops).
- Urumi: Caria Manor rooftop corpse RTH + WG; detailed route and four Fingercreepers FX only.
- Tooth Whip: Whipping Hut position (east of Bonny Village over the rope bridge) from FX + WG location pages.

### Fists

- Caestus: shop-opening condition (Rusty Key / Godrick) RTH + FX; bell-bearing fallback FX only.
- Clinging Bone: RTH says Ensha's invasion is triggered by both Dectus Medallion halves; WG, FX (and the fetched WG/FX Ensha pages) say either half of the Haligtree Secret Medallion -> Haligtree (majority). Missable (Ensha vanishes if no medallion half is held when you beat the Fire Giant and rest at the Forge) only on the FX Ensha page.
- Iron Ball: "on his body at the end of his questline" from the FX Boggart page only.
- Katar: Lion Guardian platform and Fort Gael North grace FX only (directional).
- Star Fist: FX says it is also in the Ashen Capital; single source -> left out of the text.
- Veteran's Prosthesis: FX dossier block was empty; FX wikitext (out/fx_items.json) confirms Commander Niall, matching RTH + WG + scripterswar.
- Golem Fist: 3% WG + FX; farming trick FX only; region "Rauh Base" from WG only.
- Poisoned Hand: Well Depths Key WG only; Horned Warrior / church building FX only.
- Thiollier's Hidden Needle: quest steps from FX + WG Thiollier pages and RTH dlc.yaml; missable condition (beat his St. Trina invasion before the Leda battle) FX Thiollier page only.

### Hand-to-Hand Arts

- Dryleaf Arts: missable explicitly only on WG (Dane leaves Moorth Ruins once the Leda battle is entered); FX Dane page supports it indirectly (he always fights for Leda there and only Dane's Footwork is looted from his corpse). Gesture pickup at Highroad Cross grace WG only (FX leaves the place blank).
- Dane's Footwork: agreed by RTH/WG/FX; "Dane always fights for Leda" from FX Dane page.

### Claws

- Bloodhound Claws: WG item had no acquisition section; WG Bloodhound Knight page, FX Lesser Bloodhound Knight page and FX Volcano Manor walkthrough: the non-respawning Lesser Bloodhound Knight down the stairs in the hidden passage drops it -> treated as a guaranteed drop (no farm). Route (Drawing-Room Key, illusory wall) from FX Volcano Manor page + RTH illusory_walls.yaml.
- Raptor Talons: "room with four skeletons" WG only (directional).
- Venomous Fang: flower / Abductor Virgin pile and branch approach FX only; "north of Aeonia" RTH.

### Beast Claws

- Beast Claw: scripterswar maps it to Gurranq (merchant/quest) - that is the Beast Claw incantation, not this weapon -> ignored. Logur drop agreed by RTH/WG/FX.
- Red Bear's Claw: Spiritspring route near Temple Town Ruins FX only (directional).

### Perfume Bottles

- Chilling Perfume Bottle: RTH text identical to FX; WG agrees.
- Deadly Poison Perfume Bottle: WG says unbought stock moves to Moore himself (and later the Twin Maiden Husks via Moore's Bell Bearing) and that it can be missed; FX only says it is added to Moore's Bell Bearing -> `verify`. Pillar Path Cross grace from FX Thiollier page + RTH dlc.yaml.
- Firespark Perfume Bottle: RTH/FX "south of Castle Front grace" vs WG "south-eastern corner of the encampment" -> combined.
- Lightning Perfume Bottle: region from WG only (Gravesite Plain); RTH/FX "lightning ram" vs WG "Lightning Sheep" -> Lightning Ram (FX page). Ellac River Downstream grace WG only.

### Light Bows

- Harp Bow: RTH/FX say the painting is "found in the Shaded Castle"; WG and RTH paintings.yaml place it in a shack by the castle's eastern outer wall (Shaded Castle Ramparts grace). Solution spot WG + RTH paintings.yaml.
- Misbegotten Shortbow: FX also mentions Morne Tunnel (not used). Exact farm spots WG only; Castle Morne itself agreed by all four sources.
- Red Branch Shortbow: Leyndell location RTH (past the Oracle Envoys at East Capital Rampart) + FX (past the Oracle Envoys) vs WG (Noble Page south of West Capital Rampart) -> RTH/FX version. Enemy name WG "Noble Page" vs FX "High Page" -> High Page. "Not in Ashen Capital" WG only.
- Shortbow: Witchbane Ruins is in Caelid (WG region list includes Caelid). Farm spot WG + scripterswar.

### Bows

- Albinauric Bow: 4% WG + FX; farm south of the Ordina grace WG + FX. FX-only extra (rooftop archers in the Ordina evergaol) left out.
- Black Bow: missable after Maliketh WG + FX.
- Erdtree Bow: still in Ashen Capital WG + FX.
- Longbow: 2% drop rate only on wiki.gg (item and Skeleton page); FX lists the drop without a rate -> `verify`. Catacomb farm spots WG + scripterswar.
- Pulley Bow: grace naming differs (WG "First Mt. Gelmir Campsite", FX "north of Gelmir Hero's Grave grace", RTH "Mt. Gelmir Camp") -> mentioned both graces.
- Ansbach's Longbow: RTH "assist or kill Ansbach"; FX item page says ignoring the questlines also loses it, but the FX Ansbach page, WG and RTH dlc.yaml say skipping the Hornsent/Leda fight still leads to the Ansbach fight -> majority. WG-only conditions (Secret Rite Scroll first, before burning the Sealing Tree) left as `verify`.

### Greatbows

- Erdtree Greatbow: 2 Stonesword Keys FX + stonesword_keys.yaml; "10 Great Arrows" and "rest to reset the pots" WG only.
- Golem Greatbow: 10%/5% WG + FX; non-respawning locations FX, corroborated by WG's region list. Medallion-activated lift golems being passive (FX) not used.
- Greatbow: chest RTH/WG/FX/scripterswar; enemy list WG + FX (Haligtree Knight also scripterswar). Fort Gael Redmane Knight cliff position WG only (directional).
- Igon's Greatbow: Ash of War note (Igon's Drake Hunt only via questline) WG only. FX Gravesite Plain page places Igon west of Pillar Path Waypoint; RTH/FX item say "eastern Gravesite Plain" -> used the latter.

### Crossbows

- Arbalest: RTH and WG route it through the Stonesword Key cellar (Godskin Prayerbook); FX gives a keyless route from beneath the gate via the rocky outcrop. Both describe the same final spot (outcrop -> gap -> rampart). Left as `verify` whether the key is required.
- Crepus's Black-Key Crossbow: 1 key confirmed by WG, FX and stonesword_keys.yaml; 20 Black-Key Bolts WG + FX.
- Heavy Crossbow: scripterswar lists only Mausoleum Soldiers; WG + FX list all crossbow soldier types; 2% WG + FX. Farm spot Gatefront: RTH + WG.
- Soldier's Crossbow: 4% WG + FX; 2% for Exile Soldiers WG only (FX confirms they drop it). Castle Sol Exile Soldiers WG only -> left out. Farm: WG (cliff above Saintsbridge) + FX (east of Deathtouched Catacombs) agree.
- Repeating Crossbow, Spread Crossbow: RTH text is identical to FX (not independent); WG agrees on both.

### Ballistas

- Rabbath's Cannon: RTH text identical to FX (Spiritspring + chest at top). WG says "study", reached via the Sealed Spiritspring or by descending from cliffs south-east of Shaman Village; RTH dlc.yaml drops onto the balcony from the Hinterland side -> wrote "from the cliffs above" without naming a start point.

### Glintstone Staffs

- Academy Glintstone Staff: all sources agree on Thops + 2% Glintstone Sorcerers (rate WG + FX). "Second key found inside the Academy" taken from the FX Thops page (third check, RTH/WG silent). Farm spots: Academy route (WG; Academy confirmed by RTH/FX/scripterswar), pair at Primeval Sorcerer Azur grace and "Lazuli do not drop it" are WG-only directional details.
- Albinauric Staff: RTH says "dropped by an Omenkiller"; WG, FX and scripterswar (map pickup) say it is loot in the Omenkiller's room -> pickup (majority). Grace: RTH "Guesthouse" vs WG "Guest Hall"; RTH graces.yaml and the FX Volcano Manor page confirm "Guest Hall".
- Astrologer's Staff: price RTH 600 vs WG/FX 800 -> 800 (majority). "One in stock" WG only.
- Azur's Glintstone Staff: ladder route RTH + FX; rooftop/window alternative WG only (directional).
- Carian Glintstone Staff: FX "on a throne" vs WG "small pedestal" -> neutral "raised seat".
- Crystal Staff: 2 Stonesword Keys from WG + stonesword_keys.yaml; illusory wall position WG + FX + RTH illusory_walls.yaml; "chest on a raised platform" WG only.
- Digger's Staff: enemy name scripterswar "Sorcerer Miner" vs WG/FX "Glintstone Miner" -> Glintstone Miner. Sellia Hideaway only on WG -> left out of text. 2%/4% WG + FX. Dragon-Burnt Ruins trap warning FX only.
- Gelmir Glintstone Staff: 11.11% WG + FX. Lift from Temple of Eiglay grace FX only (directional).
- Glintstone Staff: guaranteed Noble Sorcerer south of Waypoint Ruins in RTH/WG/FX. Farm spots single-source each (Kingsrealm Ruins RTH, Caria Manor FX, troll carriage WG); scripterswar confirms Noble Sorcerers in Limgrave/Liurnia. WG-only DLC source (2% Sorcerer Nobles at Castle Ensis / Cerulean Coast) left out.
- Lusat's Glintstone Staff: brazier requirement not in the dossier; confirmed via fetched WG + FX Sellia pages. Boss name WG "Nox Monk" vs FX item/Sellia text "Nox Priest" -> label "Nox Swordstress & Nox Priest", link to FX page title "Nox Swordstress and Nox Monk".
- Meteorite Staff: "not the room under the staircase" FX only.
- Prince of Death's Staff: grace "The Nameless Eternal City" named only by WG (FX blank); exists in RTH graces.yaml. WG says north-east, FX east -> "east".
- Rotten Crystal Staff: enemy name WG "Putrid Crystalian Mage" vs FX/scripterswar "Lesser Crystalian" -> Lesser Crystalian (FX page exists). 8% WG + FX. Elphael Inner Wall grace named by WG; FX describes the same mage with two lancers next to an unnamed grace. Hallway route from Haligtree Roots FX only.
- Staff of Loss: WG "north-western part" vs FX "in the west" -> north-west.
- Staff of the Guilty: "only blazing-staff Thorn Sorcerers" and the Briars of Sin link are FX only. Liurnia spot: WG "Fire Monk camp just north of Artist's Shack" vs FX "north-west of the Artist's Shack grace" -> combined.
- Maternal Staff: throne -> Jolan invasion -> Ymir fight from FX + WG Count Ymir pages and RTH dlc.yaml.

### Sacred Seals

- Finger Seal: RTH says 600 runes; wiki.gg, Fextralife item page and Fextralife's Twin Maiden Husks shop table
  say 800 -> 800.
- Clawmark Seal: RTH weapons, wiki.gg and Fextralife say the first Deathroot; RTH quests lumps "the first two
  Deathroot" for three rewards -> first Deathroot (majority).
- Dragon Communion Seal: RTH says the seal is "guarded by a knight"; wiki.gg and Fextralife say the spectral
  Banished Knight drops it -> drop. Two Stonesword Keys from Fextralife + RTH stonesword_keys.yaml.
- Godslayer's Seal: one Stonesword Key from wiki.gg, Fextralife and RTH stonesword_keys.yaml; the Godskin
  Prayerbook in the same cellar is from RTH stonesword_keys.yaml only.
- Gravel Stone Seal: missable per Fextralife ("lost if one progresses past Crumbling Farum Azula") and
  scripterswar's permanently-missable notes ("obtain all items from Leyndell, Royal Capital before defeating
  Maliketh") -> lost after Maliketh. The "archer" support knight is Fextralife only.
- Frenzied Flame Seal: Irina prerequisite from RTH quests + NPC guide 11TgZ. Ending lock and Miquella's Needle
  cure from RTH quests + NPC guide 16jVG. "Touch her" from wiki.gg + RTH quests. Missable wording kept generic
  (Hyetta dying / quest broken).
- Erdtree Seal: alternative route from the Guest Hall grace is wiki.gg only.
- Giant's Seal: both routes agree between wiki.gg and Fextralife; the watchdog detail is Fextralife only.
- Dryleaf Seal: RTH text is a copy of Fextralife. wiki.gg ("north of the Recluses' River Downstream grace") and
  Fextralife ("ride south from the Upstream grace") agree. Access via the Shadow Keep secret passage coffin to
  the Castle Watering Hole grace checked against Fextralife's Shadow Lands route and RTH dlc.yaml (the dossier's
  Fextralife sentence was ambiguous about the direction of the coffin).
- Fire Knight's Seal: wiki.gg names a guard ("Wego, Fire Knight Elder"); not in any other source, left out.
- Spiraltree Seal: wiki.gg ("after burning the sealing tree") and Fextralife ("after gaining access to
  Enir-Ilim") agree on the timing. Painter route from RTH paintings.yaml + Fextralife; wiki.gg's "south of the
  Northern Nameless Mausoleum" consistent.

### Torches

- St. Trina's Torch: RTH says the carriage is in the south-west of the Consecrated Snowfield; wiki.gg and
  Fextralife say south-east -> south-east. The Night's Cavalry pair at night is wiki.gg only.
- Ghostflame Torch: "after defeating Starscourge Radahn" is stated by wiki.gg only (RTH and Fextralife just say
  to enter through the crater, which only exists after Radahn). The no-way-back note is Fextralife only.
- Torch: Kalé's Bell Bearing fallback from Fextralife + RTH bell_bearings.yaml.
- Lamenting Visage / Nanaya's Torch: RTH text is a copy of Fextralife; wiki.gg agrees. The lever / illusory
  painting detail for Nanaya's Torch is wiki.gg only.
- Beast-Repellent Torch, Sentry's Torch: prices agree in all sources (Isolated Merchant price also on
  Fextralife's shop table).

### Small Shields

General: all four sources present for base-game items. For the two DLC shields the RTH text is a copy of
Fextralife's wording (counted as one source with Fextralife; wiki.gg is the second).

- Perfumer's Shield: wiki.gg says 2% for base-game Perfumers and 4% for DLC Perfumers; Fextralife's item notes
  say 2%, Fextralife's Perfumer page has a single table with 4% (that page lists the DLC locations) -> 2% base /
  4% DLC. DLC farm spot: wiki.gg (grotto north of Moorth Ruins) and Fextralife's item page (camp south of Shadow
  Keep near the second Furnace Golem) name different spots; Fextralife's Perfumer page lists Moorth Ruins ->
  text uses Moorth Ruins. Fextralife's Shaded Castle Depraved Perfumers not used (single source).
- Man-Serpent's Shield: 4% / 3.03% from wiki.gg + Fextralife notes. The Temple of Eiglay lift spot is wiki.gg
  only.
- Pillory Shield: two Stonesword Keys for Gaol Cave from Fextralife + RTH stonesword_keys.yaml (RTH weapons only
  says "behind an Imp Wall"). Cell position from wiki.gg.
- Iron Roundshield: Fextralife lists it as starting gear of the "Bloody Wolf" class (network test only, not in
  the release) -> ignored. Skeleton note (carry it, drop the Scripture Wooden Shield) from Fextralife item notes
  + Fextralife Skeletons page + wiki.gg Scripture Wooden Shield page.
- Buckler: Gostoc's Bell Bearing fallback from Fextralife + RTH bell_bearings + Fextralife Twin Maiden Husks
  shop. "After the main gate is opened" is Fextralife's wording; RTH just says once he becomes a merchant.
- Blue-White Wooden Shield: Fextralife says "heading south from the South Raya Lucaria Gate grace"; wiki.gg and
  RTH place it by the westernmost building next to the bridge to the Academy gate -> used wiki.gg/RTH, grace
  reference left out.
- Spiralhorn Shield: wiki.gg/Fextralife call the area Uld Palace Ruins, RTH the Mausoleum Compound (Fextralife
  mentions both) -> Mausoleum Compound. The Ruined Labyrinth grace is named by wiki.gg only (Fextralife's grace
  link is blank).
- Smoldering Shield: the three route descriptions differ on left/right when leaving the church (RTH "left",
  Fextralife "turn right, walk west"); text kept to the common part (drop down the rooftops to the cave
  graveyard).
- Scripture Wooden Shield: exact positions of the two Deathtouched Catacombs skeletons differ slightly between
  wiki.gg and Fextralife; text kept general. Auriza Hero's Grave pair is Fextralife only.
- Smithscript Shield: wiki.gg places Taylew's Ruined Forge in Rauh Base; not stated elsewhere, region left out.

### Medium Shields

General: RTH weapons text is empty for all base-game medium shields (base game cross-checked with scripterswar,
wiki.gg, Fextralife). For the DLC shields the RTH text is a copy of Fextralife's wording and was not counted as
independent. Merchant prices were additionally checked against Fextralife's merchant shop tables
(Nomadic Merchants, Twin Maiden Husks, Patches, Pidia, Kalé) - all match wiki.gg.

- Flame Crest Wooden Shield: Fextralife (item page and Ailing Village page) says a hut on the north side of the
  village, wiki.gg says the easternmost cabin; scripterswar only gives Ailing Village. No third source -> text
  says north side + verify.
- Marred Wooden Shield: scripterswar lists the Exile Soldier as a drop source; Fextralife's Exile Soldier page
  says they wield it but never drop it, and wiki.gg only lists the corpse -> drop left out, note added.
- Scorpion Kite Shield: price 2,000 only on wiki.gg's item page; confirmed by Fextralife's Nomadic Merchant West
  Altus Plateau shop table.
- Albinauric Shield: 2% only on wiki.gg's item page; confirmed by Fextralife's Albinauric drop table. The
  Mohgwyn (blood-red) exclusion is wiki.gg only.
- Brass Shield: 2% from wiki.gg and Fextralife's Godrick Soldier table. Fextralife lists Godrick, Raya Lucaria,
  Radahn and Leyndell soldiers; wiki.gg also Mausoleum and Haligtree soldiers (kept, not contradicted).
  Exact positions of the four Gatefront soldiers differ slightly between the wikis; text kept general.
- Sun Realm Shield: skeleton rate 2% (wiki.gg item page + Fextralife Skeletons page). Beast skeletons: wiki.gg
  2%, Fextralife (Giant Beast Skeleton) 1% -> text only says they can drop it, no number.
- Beastman's Jar-Shield: wiki.gg also counts the throwing-knife Beastmen; Fextralife only shield carriers ->
  text says sword-and-shield Beastmen.
- Banished Knight's Shield: the Fringefolk Hero's Grave exclusion is wiki.gg only.
- Black Leather Shield: Pidia's Bell Bearing fallback from RTH bell_bearings + Fextralife (bell bearing page and
  Twin Maiden Husks shop). Access by dropping from the Three Sisters area is Fextralife only.
- Large Leather Shield / Horse Crest Wooden Shield: bell bearing fallbacks from Fextralife item pages +
  RTH bell_bearings (bearing exists) + Fextralife Twin Maiden Husks shop list.
- Golden Lion Shield: steps from wiki.gg, Fextralife (item + Redmane Freyja page) and two NPC guides. Possible
  missability disagrees: guide 11TgZ says handing Ansbach the Secret Rite Scroll before telling him about
  Freyja breaks her quest and loses an item; Fextralife says Ansbach then drops the letter if you side with Leda
  against him, and that Freyja leaves the shield at her spot after the DLC's final boss if the letter is never
  delivered -> not marked missable, verify added.
- Messmer Soldier Shield: 2% from wiki.gg + Fextralife (enemy table). Farm spots (Castle Front grace, Fog Rift
  Fort barrels) are from wiki.gg's Messmer Soldier's Axe page, not from the shield pages; Fextralife's item
  page confirms Castle Ensis as a location.
- Serpent Crest Shield: painter location from wiki.gg (hill south-west of the lake west of the Abandoned Ailing
  Village) and RTH paintings / Fextralife (ride west from the Greatbridge, North grace towards the Belurat
  bridge) - consistent.
- Great Turtle Shell: "south of Oridys's Rise" is wiki.gg only.
- Carian Knight's Shield: the lift trick is from wiki.gg + Fextralife's Moongrum page.
- Twinbird Kite Shield: night-only from wiki.gg, Fextralife and RTH bosses.

### Greatshields

General: the Roundtable Hold weapons checklist has empty text for every base-game greatshield, so base-game
items were checked against scripterswar (map / enemy / merchant), wiki.gg and Fextralife, plus RTH bosses.yaml
where relevant. For DLC items the RTH text is often a word-for-word copy of Fextralife, so it was not counted as
an independent source in those cases.

- Crucible Hornshield: wiki.gg names a "Crucible Axe Knight", Fextralife's item page a Crucible Knight on the
  aqueduct bridges, scripterswar/RTH a "Lesser Crucible Knight". Third source (Fextralife Crucible Knight page):
  Siofra Aqueduct has two knights; the sword-and-shield one (near the Aqueduct-Facing Cliffs grace) drops the
  Hornshield, the spear one drops a Somber Smithing Stone [6]. The stone detail is from that page only.
- Gilded Greatshield: the 4% rate was only on wiki.gg's item page; confirmed by Fextralife's Godrick Knight
  drop table (4%).
- Inverted Hawk Towershield: the 1% rate was only on wiki.gg's item page; confirmed by Fextralife's Fallen Hawks
  Soldier drop table (1%). Number of shield soldiers: wiki.gg 5, Fextralife 8 (helmeted ones only); text uses
  "about eight" with the positions both list.
- Lordsworn's Shield: wiki.gg 2% (item page and Godrick Soldier page, "spear-and-greatshield soldiers"),
  Fextralife 1.5% (item notes and Godrick Soldier table, where it is listed under the sword-and-shield
  variant). No third source has drop rates (scripterswar lists no percentages) -> wrote "1.5-2%" + verify.
  Other soldier factions (Raya Lucaria, Radahn, Mausoleum, Leyndell, Haligtree) are from wiki.gg only.
- Redmane Greatshield: wiki.gg says greatbow knights cannot drop it; Fextralife's item page says the archer
  in front of Fort Gael can. Unresolved, so the text does not recommend the archer. The mounted knight
  north-west of the Impassable Greatbridge grace is from Fextralife only; wiki.gg's lone knight south-west of
  the Smoldering Wall grace was left out (possibly the same knight, could not tell).
- Eclipse Crest Greatshield: marked missable from scripterswar's permanently-missable notes ("Mausoleum
  Knights ... become unobtainable after taking down all Wandering Mausoleums") plus Fextralife (Walking
  Mausoleum page: the knights disappear after the mausoleum is brought down; Mausoleum Knight page: Deeproot
  knights may stop spawning). wiki.gg does not mention it; whether the lone knight outside Black Knife
  Catacombs also disappears is not stated anywhere.
- Golden Beast Crest Shield: Imbued Sword Key requirement for the return waygate from RTH weapons
  (Ornamental Straight Sword entry) + Fextralife Imbued Sword Key page; the waygate name from wiki.gg + RTH.
- Fingerprint Stone Shield: scripterswar map "Cathedral of the Forsaken" vs wiki.gg "Subterranean
  Shunning-Grounds" - same place (the cathedral is Mohg the Omen's arena at the bottom of the Shunning-Grounds).
  Hidden altar path confirmed by Fextralife, RTH quests and two NPC guides; the headstone jumping route is
  Fextralife only.
- Black Steel Greatshield: RTH adds "random drop by any Black Knight"; wiki.gg (guaranteed from Garrew only),
  Fextralife's item page and Fextralife's Black Knight drop table (no greatshield) disagree -> left out.
  Route from the Scadu Altus, West grace is from Fextralife's Garrew page only.
- Verdigris Greatshield: RTH/Fextralife item text says killing "a" Forager Brood triggers Moore's invasion;
  wiki.gg and Fextralife's Moore page say the second kill does (the first only earns a warning) -> "two".
  The note about losing the cookbooks / Black Syrup is from Fextralife's Moore page only. (wiki.gg and
  Fextralife disagree on whether Moore drops his bell bearing when killed in the invasion; not relevant here,
  left out.)
- Briar Greatshield (Marais Executioner's Sword) and Dragonclaw Shield (Dragon Greatclaw): the second boss
  reward is from RTH bosses.yaml only. Draconic Tree Sentinel location detail from Fextralife's boss page.
- Erdtree Greatshield: Altus Highway Junction / Outer Wall Phantom Tree graces from Fextralife (item + Tree
  Sentinel page); wiki.gg agrees on the gate.
- Spiked Palisade Shield: wiki.gg "on a small rock near the first Golem Archer", Fextralife "under a Golem" -
  merged as "next to the first archer Golem".
- Wooden Greatshield: wiki.gg's reference to the room with the "Prophecy" painting is ambiguous, left out.
- Golden Greatshield: Fextralife's remark that the Liurnia knight seems to have a lower drop rate is
  anecdotal, not used.

### Thrusting Shields

- Both shields: RTH text is a word-for-word copy of Fextralife, so it was counted as one source; wiki.gg is the
  independent second source and agrees on both locations. No discrepancies.
- Dueling Shield: the bull-like specimen landmark is from Fextralife/RTH only, the buttress-and-railing detail
  from wiki.gg only; both describe the same spot.

