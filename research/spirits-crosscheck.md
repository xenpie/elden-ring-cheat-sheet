# Spirit Ashes cross-check (`data/spirits.yaml`)

## Sources

| Source | What was used |
| --- | --- |
| scripterswar (`REFS/rainingchain/EldenRing.json`) | master name list (category "Spirit Ashes", `dlc` flag), merchants, quest conflicts (Seluvis's Potion) |
| Roundtable Hold (`REFS/rth/data/checklists/spirit_ashes.yaml`, `legendaries.yaml`, `dlc.yaml`) | location per region, legendary list, DLC quest steps |
| wiki.gg | `Category:Ashes` (the spirit-ash category; there is no `Category:Spirit_Ashes`), every spirit page (Acquisition + Ghost/Grave Glovewort note), Legendary Ashen Remains achievement page, Isolated Merchant (Liurnia) page |
| Fextralife | every spirit page ("Where to find" + UPGRADE line), Spirit Ashes list table (upgrade material column), Shadow Lands game-progress route |

Working files: `REFS/work-talismans/` (`rth_spirit_ashes.txt`, `wg_spi.json`, `wg_spi_acq.txt`, `fx_spirit_glove.txt`, `fx/`, `spi_data.py`).

## Counts

| Section | scripterswar | Roundtable Hold | wiki.gg | Fextralife | Written |
| --- | --- | --- | --- | --- | --- |
| Base game | 64 | 64 | 64 | 64 | **64** |
| Shadow of the Erdtree | 20 | 20 | 20 | 20 | **20** |
| Total | 84 | 84 | 86 category members (84 + 2 list pages) | 84 | **84** |

Upgrade material (`note`): 51 Grave Glovewort, 33 Ghost Glovewort. Taken from the Fextralife Spirit Ashes
table; every base-game spirit matches the "Upgraded with ..." line on its wiki.gg page, and the DLC split
matches the wiki.gg DLC gallery and the Fextralife item pages.

Legendary Ashen Remains (tag `legendary`, 6): Lhutel the Headless, Redmane Knight Ogha Ashes, Mimic Tear Ashes,
Black Knife Tiche, Ancient Dragon Knight Kristoff Ashes, Cleanrot Knight Finlay (RTH, wiki.gg achievement page
and Fextralife agree).

## Names

`name` is the Fextralife page title (as SCHEMA asks), with these exceptions:

- `Latenna the Albinauric` (`wiki: Latenna The Albinauric`), `Nightmaiden & Swordstress Puppets`
  (`wiki: Nightmaiden and Swordstress Puppets`; the `&` form 404s on Fextralife), `Swordhand of Night Jolán` and
  `Jolán and Anna` (`wiki:` the accent-free Fextralife titles).
- `Depraved Perfumer Carmaan`, `Blackflame Monk Amon`, `Cleanrot Knight Finlay`: in-game names (wiki.gg form)
  with `wiki:` set to the Fextralife "... Ashes" title, because the walkthrough pages reference them by these
  names in `get`.
- The other walkthrough `get` references use the Fextralife "... Ashes" titles (Banished Knight Oleg Ashes,
  Battlemage Hugues Ashes, Perfumer Tricia Ashes, Redmane Knight Ogha Ashes, ...), which are the names used here.
- Open conflict between other pages (left for the lead): `bosses.yaml` references Ancient Dragon Knight Kristoff,
  Banished Knight Engvall, Banished Knight Oleg, Perfumer Tricia and Redmane Knight Ogha without "Ashes", while the
  walkthrough pages use the "... Ashes" titles used here. One name cannot satisfy both; an alias or a change to
  the bosses `get` refs is needed.

## Discrepancies and how they were settled

| Spirit | Disagreement | Resolution |
| --- | --- | --- |
| Kaiden Sellsword Ashes | RTH: Erdtree Burial Watchdog in Impaler's Catacombs (the same boss RTH also gives Demi-Human Ashes) | wiki.gg + Fextralife: Erdtree Burial Watchdog in **Cliffbottom Catacombs**. |
| Fanged Imp Ashes | wiki.gg item page 1,500 runes | Fextralife and the wiki.gg Isolated Merchant (Liurnia) shop table: **2,000**. Keepsake option from all sources. |
| Clayman Ashes | Fextralife + RTH: south of the Uhl Palace Ruins near the Renna's Rise arrival; wiki.gg: top of the waterfall in the northern Uhl Palace Ruins | Fextralife route written (waterfall ledge near the sending-gate arrival); RTH copies Fextralife here, so a `verify` remains. |
| Page Ashes | RTH: tomb watched by an "Ogre" | Fextralife: an Omen; wiki.gg: floor with the boss-door lever -> Omen. |
| Bloodhound Knight Floh | RTH: chest after the boss | wiki.gg + Fextralife: reward for defeating the Red Wolf of the Champion. |
| Banished Knight Engvall Ashes | - | Grave Warden Duelist, Murkwater Catacombs, since patch 1.03 (wiki.gg + Fextralife). |
| Lone Wolf Ashes | RTH only mentions Renna | wiki.gg + Fextralife: the Twin Maiden Husks sell it if you never got it from Renna (500 runes per wiki.gg), so not missable. |
| Latenna the Albinauric | - | Needs the Haligtree Secret Medallion (Right) from Albus (RTH + Fextralife); Fextralife: if she is already dead the ashes lie at the shack. |
| Finger Maiden Therolina / Jarwight Puppet | RTH: sold by Seluvis's body after Ranni's quest | wiki.gg + Fextralife: one is free when you confront Seluvis, the other costs 2 / 3 Starlight Shards. RTH's body-shop claim is backed by Fextralife's Dolores page (the shop stays available on his body after he dies). |
| Dolores / Nepheli Loux / Dung Eater Puppet | - | One Seluvis's Potion (scripterswar conflict + RTH + wiki.gg + Fextralife): Nepheli puppet and Dung Eater puppet are mutually exclusive; Dolores is free with the Nepheli choice, 5 shards otherwise. The late Caria Manor copy is "on Pidia's body" in RTH and wiki.gg but "his [Seluvis's] corpse" at Pidia's spot in Fextralife; the text says "the corpse at Pidia's spot" so it is right either way. The "buy his first two puppets and reload" tip for the Dung Eater Puppet is attributed to wiki.gg in the text. |
| Spirit Jellyfish Ashes | wiki.gg: Roderika may stop offering it late in the game | Single source -> `missable` with a `verify`. |
| Swordhand of Night Jolán / Fire Knight Queelign | - | Iris of Grace vs Iris of Occultation choices (wiki.gg + Fextralife + RTH `dlc.yaml`); two of each iris exist, so the two choices do not interfere. |
| Ancient Dragon Florissax | - | Thiollier's Concoction route (Fextralife + RTH `dlc.yaml`), mutually exclusive with the Priestess Heart. |

## Missable spirits (7)

Spirit Jellyfish Ashes (late-game cutoff, unconfirmed), Nepheli Loux Puppet and Dung Eater Puppet (one potion),
Ancient Dragon Florissax (Priestess Heart choice), Fire Knight Queelign (iris choice), Swordhand of Night Jolán
and Jolán and Anna (iris choice).

## Shadow of the Erdtree source independence

RTH's DLC spirit rows are copied from Fextralife and wiki.gg has little DLC text for spirits. The separate
Fextralife Shadow Lands route page confirms 19 of the 20 locations step by step, and RTH `dlc.yaml` confirms
Florissax, Fire Knight Queelign, Swordhand of Night Jolán and Jolán and Anna. Divine Bird Warrior Ornis rests on
Fextralife's item page and the identical wiki.gg text only.

## Remaining `verify` (2)

- Clayman Ashes: exact spot (south of the Uhl Palace Ruins near the Renna's Rise arrival vs top of the waterfall
  in the northern ruins).
- Spirit Jellyfish Ashes: the late-game cutoff for getting it from Roderika is reported only by wiki.gg.
