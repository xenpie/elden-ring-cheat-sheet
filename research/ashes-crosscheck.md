# Ashes of War cross-check (`data/ashes.yaml`)

## Sources

| Source | What was used |
| --- | --- |
| scripterswar (`REFS/rainingchain/EldenRing.json`) | master name list (category "Ashes of War", `dlc` flag), merchants (Bernahl, Rogier, Pidia stock) |
| Roundtable Hold (`REFS/rth/data/checklists/ashesofwar.yaml`, `remembrances.yaml`, `weapons.yaml`, `sorceries.yaml`, `dlc.yaml`) | location column, affinity grouping, remembrance reward pairs |
| wiki.gg | `Category:Ashes_of_War` and every ash page: Acquisition section, affinity and the in-game "Usable on ..." text |
| Fextralife | every ash page ("Where to find"), Ashes of War list page (affinity groups and weapon-type lines), Shadow Lands game-progress route |

Working files: `REFS/work-talismans/` (`rth_ashesofwar.txt`, `wg_aow.json`, `wg_aow_acq.txt`, `wg_aow_aff.txt`, `aow_notes.txt`, `fx/`, `aow_data.py`).

Names use the Fextralife page titles (`Ash of War: X`), which also keeps them distinct from the
spell and skill names on other pages.

## Counts

| Section | scripterswar | Roundtable Hold | wiki.gg | Fextralife | Written |
| --- | --- | --- | --- | --- | --- |
| Base game | 91 | 91 | 91 | 91 | **91** |
| Shadow of the Erdtree | 25 | 25 | 25 | 25 | **25** |
| Total | 116 | 117 rows (116 + "Lost Ashes of War") | 121 category members (116 + 2 redirects + 3 list pages) | 116 | **116** |

- RTH "Raptor of the Mist" is a typo for **Raptor of the Mists**; its "Lost Ashes of War" row is the duplication
  material, not an ash.
- wiki.gg "Ash of War: Carian Glintsword" and "Ash of War: Glintsword Arch" are redirects (pre-release names of
  Carian Greatsword and Glintblade Phalanx); "Ashes of War", "Ashes of War (Shadow of the Erdtree)" and "Skill"
  are list pages.

## Notes (affinity and weapon types)

The `note` is the affinity plus the in-game "Usable on ..." text, taken from wiki.gg and shortened. Every
affinity matches the RTH affinity grouping, except that RTH files the bow, shield, perfume-bottle and torch ashes
under a catch-all "Standard" group. The three disputed shield ashes were checked against the Fextralife list
page: **Golden Parry = Sacred**, **Thops's Barrier = Magic**, **Carian Retaliation = Magic** (wiki.gg agrees).

## Discrepancies and how they were settled

| Ash | Disagreement | Resolution |
| --- | --- | --- |
| Storm Blade | RTH adds a drop from the Murkwater Catacombs Grave Warden Duelist | wiki.gg and Fextralife list only Bernahl (1,800). That boss drops Banished Knight Engvall Ashes (wiki.gg, Fextralife, and RTH's own spirit list), so the extra claim was dropped. |
| Gravitas | RTH: a "Slender Wayfarer" drops it | wiki.gg (Alabaster Lord) + Fextralife (Lesser Alabaster Lord) on the beach below Seaside Ruins -> Alabaster Lord. |
| Lion's Claw | wiki.gg: Elder Lion; Fextralife and RTH: Lion Guardian | Same enemy in Fort Gael; text names both. |
| Storm Assault | RTH: under the castle near the Ulcerated Tree Spirit drop | wiki.gg + Fextralife: west cliffside reached from the Rampart Tower ramparts -> used that. |
| White Shadow's Lure | RTH: north-east of Inner Consecrated Snowfield; wiki.gg + Fextralife: north-west, between the grace and Ordina | north-west. |
| Vow of the Indomitable | wiki.gg says south-west swamp, Fextralife south-east | Both and RTH agree on "south of Folly on the Lake"; text uses that plus wiki.gg's Scenic Isle bearing. |
| Giant Hunt | Fextralife notes an old Troll Knight drop | Removed in patch 1.03.02; current source is the Bellum Highway Night's Cavalry (all three sources). |
| Eruption / Assassin's Gambit | earlier draft said the Twin Maiden Husks take over the stock after his quest | Volcano Manor drawing-room stock only (wiki.gg + Fextralife + RTH; scripterswar lists both under Bernahl). wiki.gg alone says his sword keeps selling after his quest ends and the Husks only stock them if he was killed at the Warmaster's Shack: written with attribution and a `verify`. |
| Holy Ground | RTH one-liner | Method (flame pillar spawns a third chariot that wrecks the double-chariot hall) from wiki.gg + Fextralife. |
| Thops's Barrier | - | Scarab at the Church of Irith after the Academy key is given to Thops; Fextralife adds that it also appears after the Forge of the Giants is lit, so not missable. |
| Spinning Gravity Thrust | - | Sword Lance from the Remembrance of the Wild Boar Rider (wiki.gg + Fextralife); the alternative reward, Blades of Stone, confirmed by RTH `sorceries.yaml`. |

## Missable ashes (9)

Hoarah Loux's Earthshaker, Waves of Darkness, Spinning Gravity Thrust, Divine Beast Frost Stomp (remembrance
choices; a Wandering Mausoleum duplicate gets both); Thunderbolt (Royal Capital, gone after Maliketh: wiki.gg +
Fextralife); Raptor of the Mists (Yura's questline); Palm Blast (Dane leaves Moorth Ruins after the Sealing Tree
burns: wiki.gg); Swift Slash (Hornsent vs Leda choice, signs gone after Messmer: wiki.gg + Fextralife); Igon's
Drake Hunt (Igon must be summoned for Bayle: wiki.gg + Fextralife).

## Shadow of the Erdtree source independence

As with talismans, RTH's DLC rows and several wiki.gg DLC pages mirror Fextralife's text. DLC locations were
also checked against the Fextralife Shadow Lands route page and RTH `dlc.yaml` where they mention the ash.

## Remaining `verify` (3)

- Ash of War: Eruption and Ash of War: Assassin's Gambit: fallbacks after Bernahl's questline (his sword, Twin Maiden Husks) only described by wiki.gg.
- Ash of War: Palm Blast: only wiki.gg says Dryleaf Dane leaves Moorth Ruins once the Sealing Tree is burnt.
