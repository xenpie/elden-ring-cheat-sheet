# Talismans cross-check (`data/talismans.yaml`)

## Sources

| Source | What was used |
| --- | --- |
| scripterswar (`REFS/rainingchain/EldenRing.json`) | master name list (category "Talismans", `dlc` flag), merchants, `permanentlyMissableNotes`, `unobtainableElements` |
| Roundtable Hold (`REFS/rth/data/checklists/talismans.yaml`, `legendaries.yaml`, `dlc.yaml`) | location column per region, legendary list, DLC walkthrough steps |
| wiki.gg (eldenring.wiki.gg, MediaWiki API) | `Category:Talismans` and every talisman page (Acquisition section), Legendary Talismans achievement page, Isolated Merchant / Patches / Fia pages, Ashen Capital page |
| Fextralife (eldenring.wiki.fextralife.com) | every talisman page ("Where to find" + notes), Talismans list page, War Counselor Iji, Isolated Merchant, Recusant Henricus, Shadow Lands game-progress route |

Working files: `REFS/work-talismans/` (`sw_lists.txt`, `rth_talismans.txt`, `wg_tal.json`, `wg_tal_acq.txt`, `fx/`, `fx_extract.txt`, `combine.py`, `tal_data.py`, `emit.py`).

## Counts

| Section | scripterswar | Roundtable Hold | wiki.gg | Fextralife | Written |
| --- | --- | --- | --- | --- | --- |
| Base game | 115 | 116 (1 duplicate) | 115 item pages | 115 | **115** |
| Shadow of the Erdtree | 39 | 39 | 39 item pages | 39 | **39** |
| Total | 154 | 155 | 190 category members (154 items + 36 group/list/template pages) | 154 | **154** |

Legendary Talismans achievement (tag `legendary`, 8 items): Radagon Icon, Radagon's Soreseal, Moon of Nokstella,
Godfrey Icon, Dragoncrest Greatshield Talisman, Marika's Soreseal, Old Lord's Talisman, Erdtree's Favor +2
(RTH `legendaries.yaml`, wiki.gg achievement page and Fextralife agree).

## Name differences resolved

- scripterswar "Faithful Canvas Talisman": in-game, RTH and wiki.gg say **Faithful's Canvas Talisman**.
- scripterswar/Fextralife page "Golden Scarab": in-game, RTH and wiki.gg say **Gold Scarab** (name), `wiki: Golden Scarab`.
- scripterswar "Talisman of all Crucibles": **Talisman of All Crucibles**.
- RTH "Sacrificial Twig (x3)" is a second row for the same item: counted once.
- Entwining Umbilical Cord is in Fextralife's talisman list but cannot be obtained (scripterswar lists it under
  `unobtainableElements`; Fextralife's own page says it is currently unobtainable), so it is excluded.
- wiki.gg group pages (Arsenal Charms, Heirlooms, Scorpion Charms, Trick-Mirrors, ...) are not items.

## Discrepancies and how they were settled

| Item | Disagreement | Resolution |
| --- | --- | --- |
| Carian Filigreed Crest | RTH 1,000 runes; wiki.gg 5,000 | Fextralife War Counselor Iji shop table: 5,000 (stock 1) -> **5,000**. Unlock conditions (Blaidd sent me / first meeting at Ranni's Rise) from wiki.gg + Fextralife. |
| Warrior Jar Shard | RTH: "complete Alexander's questline" | wiki.gg + Fextralife: drop when Alexander is killed **before** his quest ends; completing it gives the Shard of Alexander. |
| Sacrificial Twig | Fextralife lists only the Weeping Peninsula Isolated Merchant | wiki.gg merchant pages list 3 x 3,000 at the Weeping Peninsula, Dragonbarrow and Liurnia (Main Academy Gate) Isolated Merchants; RTH confirms Dragonbarrow, scripterswar merchants confirm Raya Lucaria. All three included, plus Patches 5,000, Edgar, three world pickups, Lesser Wormface drop (wiki.gg + Fextralife + RTH). Fia's twig: wiki.gg, RTH `quests.yaml` (new option after Rogier has the Black Knifeprint) and scripterswar's Fia quest items. |
| Flamedrake Talisman +1 | RTH: "on the bridge with the Fell Twins" | Neither wiki.gg nor Fextralife mention the Fell Twins; wrote only the agreed part (column on the route east to the Grand Lift of Rold). |
| Prince of Death's Pustule | nearest grace: RTH Rampart Tower, Fextralife Liftside Chamber | Grace omitted; location (crypt pit by the root face, Ulcerated Tree Spirit) agreed by all. |
| Stalwart Horn Charm | Fextralife intro names "Uld Palace Ruins" | Route from Mausoleum Compound is identical in wiki.gg, Fextralife and RTH; area name dropped. |
| Viridian Amber Medallion +1 | none | RTH, wiki.gg, Fextralife agree (disguised Margit south of Outer Wall Battleground). |
| Hammer Talisman | scripterswar + Fextralife Henricus page: no invasion once all Limgrave bosses are dead; wiki.gg only mentions the Volcano Manor condition | Both conditions written in `missable`; the Limgrave-bosses condition carries a `verify`. |
| Ritual Shield Talisman | only one source lists it as missable directly | wiki.gg Ashen Capital page (Royal Capital landmarks inaccessible after Maliketh, except Shunning-Grounds/Leyndell Catacombs, Divine Bridge, East Capital Rampart) + scripterswar permanently-missable note (get Royal Capital items before Maliketh) -> `missable`. Blessed Dew Talisman (Divine Bridge), Flamedrake +1 and the Leyndell Catacombs talismans stay reachable and are not flagged. |
| Taker's Cameo / Crepus's Vial | - | Volcano Manor assassination rewards; wiki.gg + Fextralife: killing Rykard first locks Taker's Cameo out (Drawing Room table fallback if Juno is already dead). |
| Magic Scorpion Charm | RTH vaguer | wiki.gg + Fextralife: trade the Amber Starlight to Seluvis before Ranni gets the Fingerslayer Blade. |

## Missable items (17)

Ancestral Spirit's Horn, Enraged Divine Beast (remembrance choices); Companion Jar, Shard of Alexander,
Warrior Jar Shard (Alexander branch); Millicent's Prosthesis vs Rotten Winged Sword Insignia; Prosthesis-Wearer
Heirloom, Flock's Canvas Talisman (Millicent/Gowry); Magic Scorpion Charm (Seluvis); Taker's Cameo,
Crepus's Vial (Volcano Manor); Hammer Talisman (Henricus); Ritual Shield Talisman (Ashen Capital);
Lacerating Crossed-Tree, Retaliatory Crossed-Tree (Leda vs Hornsent); St. Trina's Smile (Thiollier).

## Shadow of the Erdtree source independence

RTH's DLC talisman rows are copied from Fextralife, and several wiki.gg DLC pages mirror Fextralife's text.
Independent confirmation came from the RTH DLC walkthrough (`dlc.yaml`: Aged One's Exultation, Beloved
Stardust, Cerulean/Crimson Seed +1, Crusade Insignia, both Crossed-Trees, St. Trina's Smile) and from the
step-by-step Fextralife "Shadow Lands game progress route" (a separate page written as a walkthrough; it
confirms 33 of the 39, including Pearl Shield Talisman, Talisman of Lord's Bestowal, Verdigris Discus,
Two-Headed Turtle Talisman and Viridian Amber Medallion +3). Crimson Amber Medallion +3, Enraged Divine Beast and
Talisman of the Dread rest on wiki.gg + Fextralife only.

## Remaining `verify` (1)

- Hammer Talisman: the "all Limgrave bosses dead" invasion cutoff is not mentioned by wiki.gg.
