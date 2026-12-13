# Spells cross-check (data/spells.yaml)

Scope: every sorcery and incantation in the base game and Shadow of the Erdtree.
Data file: `data/spells.yaml` (page `spells`, sections `sorceries` and `incantations`, grouped by
school as on Fextralife). Validation: `python tools/build.py --check data/spells.yaml` gives
0 errors and 0 warnings.

## Sources used

| Source | What was used |
| --- | --- |
| scripterswar (`rainingchain/EldenRing.json`) | Master name list and DLC flags |
| Roundtable Hold (`rth/data/checklists/sorceries.yaml`, `incantations.yaml`, `scrolls_prayerbooks.yaml`, `stonesword_keys.yaml`, `walkthrough.yaml`) | Locations, used as facts only and rewritten |
| wiki.gg (MediaWiki API) | All 213 spell pages (infobox and Acquisition section), NPC pages (Corhyn, Miriel, Sellen, Thops, Seluvis, Gowry, D, Gurranq, Count Ymir, Gideon, Twin Maiden Husks, Dragon Communion altars, Wandering Mausoleum), Bell Bearing pages, "Merchant & Instructor Inventories/Dynamic" |
| Fextralife | "Sorceries" and "Incantations" list pages, "Sorceries by Type" and "Incantations 4 by Type" (group structure), "Incantations 2 All Comparison Table", individual spell pages for every disputed entry, NPC pages (Corhyn, Miriel, Sellen, Thops, Seluvis, Gowry, D, Gurranq, Count Ymir, Gideon, Twin Maiden Husks, Dragon Communion Priestess, Hornsent Grandam), location pages (Heretical Rise, Chelona's Rise, Finger Ruins of Dheo) |
| Web search (third source for ties) | Game8, Fandom, SegmentNext and other guides for Founding Rain of Stars slots, Bestial Sling FAI, Ancient Dragons' Lightning Strike price, DLC remembrance duplication |

Requirements and slot counts in the `note` field come from the Fextralife tables. They were
compared with the wiki.gg infobox for every spell; the only mismatches are listed below.

## Counts per source

| Section | scripterswar | Roundtable Hold | wiki.gg category | Fextralife list | data/spells.yaml |
| --- | --- | --- | --- | --- | --- |
| Sorceries | 84 (14 DLC) | 84 | 84 | 84 | 84 (14 DLC) |
| Incantations | 129 (28 DLC) | 129 | 129 | 129 | 129 (28 DLC) |

After normalising spelling, all four sources list the same 213 names. Remaining differences are
only in spelling:

- **Roundtable Hold misspellings:** "Zamor Ice Storms", "Gurrang's Beast Claw", and
  "Aspect Of The Crucible: Breath/Horns".
- **scripterswar uses Fextralife page titles:**
  - With a disambiguator: "Thops's Barrier (Spell)", "Zamor Ice Storm (Spell)",
    "Golden Vow (Spell)", "Land of Shadow (Incantation)".
  - With commas dropped: "O Flame!", "Burn O Flame!", "Flame Grant me Strength" and similar.
- **wiki.gg page titles with a disambiguator:** "Beast Claw (spell)", "Minor Erdtree (spell)",
  "Land of Shadow (spell)".
- **Name used in data/spells.yaml:** "Flame, Grant Me Strength". This follows wiki.gg; Fextralife
  writes "Grant me".

Every `get:` reference to a spell in the other authors' data files resolves to exactly one item
(137 spell and gesture references were checked).

### Groups (Fextralife "by type")

**Sorceries:**

| Group | Count |
| --- | --- |
| Glintstone | 23 |
| Carian | 18 |
| Night | 7 |
| Crystalian | 3 |
| Cold | 4 |
| Gravity | 7 |
| Magma | 4 |
| Death | 8 |
| Oracle | 2 |
| Thorn | 4 |
| Finger (DLC) | 4 |

**Incantations:**

| Group | Count |
| --- | --- |
| Two Fingers | 15 |
| Erdtree | 19 |
| Golden Order | 9 |
| Giants' Flame | 13 |
| Black Flame | 6 |
| Dragon Cult | 15 |
| Dragon Communion | 17 |
| Bestial | 6 |
| Blood Oath | 5 |
| Servants of Rot | 6 |
| Frenzied Flame | 6 |
| Spiral Tower (DLC) | 7 |
| Messmer's Flame (DLC) | 3 |
| Miquellan (DLC) | 2 |

Legendary achievement tag (7 spells):

- Sorceries: Ranni's Dark Moon, Comet Azur, Stars of Ruin, Founding Rain of Stars.
- Incantations: Flame of the Fell God, Greyoll's Roar, Elden Stars.

## Discrepancies and resolutions

| # | Spell | Disagreement | Resolution |
| --- | --- | --- | --- |
| 1 | Founding Rain of Stars | wiki.gg says 1 slot; the Fextralife table, the Fextralife page and several guides say 2 | 2 slots |
| 2 | Bestial Sling | The wiki.gg infobox swaps FAI and FP (FAI 7 / FP 10). The Fextralife page, Game8 and Fandom give FAI 10. The Fextralife table also says it is the reward for the first Deathroot, while the Fextralife page, wiki.gg and Roundtable Hold say the second | FAI 10; second Deathroot |
| 3 | Glintstone Arc | The Fextralife table also lists a scarab at Agheel Lake. The Fextralife page, wiki.gg and Roundtable Hold list only the Astrologer start, Sellen, Thops and the Husks | Scarab left out |
| 4 | Meteorite | The Fextralife table says Alabaster Lord. The Fextralife page and wiki.gg say Onyx Lord, and Roundtable Hold says the Royal Grave Evergaol boss | Onyx Lord |
| 5 | Gravity Well | Enemy name varies: "Monolith Guardian" (Fextralife table), "Lesser Alabaster Lord" (Fextralife page), "Alabaster Lord" (wiki.gg) | Written as "Alabaster Lord"; the location is the same in all three |
| 6 | Rock Blaster | wiki.gg says it is on a corpse; the Fextralife table, the Fextralife page and Roundtable Hold say a chest | Chest |
| 7 | Cure Poison | The wiki.gg spell page says 800 runes. The Fextralife page, Roundtable Hold, the wiki.gg inventory page and the Fextralife Twin Maiden Husks table say 1,000 | 1,000 |
| 8 | Immutable Shield | The wiki.gg spell page says 10,000 runes. The Fextralife Corhyn page, the wiki.gg inventory page and the Fextralife Husks table say 13,000 | 13,000 |
| 9 | Ancient Dragons' Lightning Strike | wiki.gg says 10,500 runes; Fextralife and SegmentNext say 10,000 | 10,000 |
| 10 | Triple Rings of Light | The Roundtable Hold spell text says 2 Stonesword Keys. The Fextralife page, wiki.gg (an imp statue room) and the Roundtable Hold Stonesword Key list say 1 | 1 key |
| 11 | Greyoll's Roar | The Fextralife table gives no heart count. wiki.gg and the Fextralife page say 3 | 3 Dragon Hearts |
| 12 | Theodorix's Magma | The Fextralife table says "dropped by Great Wyrm Theodorix". wiki.gg and Roundtable Hold say Dragon Communion for 2 hearts | Dragon Communion, 2 hearts |
| 13 | Dragon Communion altars | wiki.gg also lists the Limgrave church for Magma Breath and Theodorix's Magma, and the DLC Grand Altar for many base-game spells. Fextralife and Roundtable Hold give only the Caelid cathedral for these | The Caelid cathedral is the only altar claimed for them. The Limgrave church is claimed only for Dragonfire, Dragonclaw and Dragonmaw, where all three sources agree |
| 14 | Spira | The Fextralife table says it is past the thorns at the end of Belurat. wiki.gg, Roundtable Hold and the Fextralife page say the First Rise grace in Enir-Ilim | Enir-Ilim |
| 15 | Divine Bird Feathers | The Fextralife table has a placeholder ("Location goes here") | wiki.gg and Roundtable Hold agree: the pool east of the Church of the Bud, Main Entrance grace |
| 16 | Aspects of the Crucible: Bloom | Bridge direction from the Rauh Ancient Ruins, East grace: wiki.gg says west, Roundtable Hold says southeast. The end point (the corpse by the giant Miranda flower) is the same | Written as the bridge to the west, then north and over a Torrent double-jump gap |
| 17 | Comet Azur | wiki.gg says Azur sits on the cliffs southeast of the Hermit Village. The Fextralife table, the Fextralife Azur page and Roundtable Hold say north or northeast | North side of the Hermit Village |
| 18 | Flame, Protect Me | The Fextralife table says "double Stone-Key fog door". wiki.gg and Roundtable Hold say one Stonesword Key | 1 key |
| 19 | Watchful Spirit | wiki.gg says it must be done before Messmer. The Fextralife Hornsent Grandam page confirms the lockout if Messmer dies before you talk to her | Marked missable; no verify needed |
| 20 | Gravitational Missile | Fextralife and Roundtable Hold say "crater in Fingerstone Hill"; wiki.gg says "crater north of the Finger Ruins of Dheo" | Both describe the same Hinterland crater, so both landmarks are used |
| 21 | Gowry's shop | The Fextralife table says "after completing his quest line". wiki.gg and the Fextralife Gowry page say once the Unalloyed Gold Needle has been mended for Millicent | Needle condition used |
| 22 | Order Healing | wiki.gg mentions a knight on the way; Fextralife and Roundtable Hold do not | The knight is left out; the room is described as reached from the upper areas (Roundtable Hold) |
| 23 | Remembrance duplication in the DLC | wiki.gg variously says "Remembrance Duplication Coffins" and "belled Wandering Mausoleum" for DLC remembrances. Web guides say three coffins in the Land of Shadow | The page intro mentions duplication generically, with no per-spell claim |

Other facts that needed a second source and were confirmed:

| Fact | Sources |
| --- | --- |
| Count Ymir's stock and unlocks: default stock; Glintstone Nail and Glintstone Nails after the Rhia bell; Fleeting Microcosm after the Dheo bell | wiki.gg Ymir's Bell Bearing page, Fextralife Ymir page, Roundtable Hold |
| Cherishing Fingers is in the graveyard west of the cathedral after Ymir's quest | All three sources |
| Seluvis's shop opens after his potion errand | Fextralife, wiki.gg, Roundtable Hold |
| Thops's Barrier is lost if Thops is killed before he gets the key; his slain body drops only the Bell Bearing and a staff | Fextralife Thops page, wiki.gg |
| Barrier of Gold and Blessing of the Erdtree are lost after Maliketh; Erdtree Heal appears only in the Ashen Capital | wiki.gg, Fextralife |
| Great Heal and Lightning Fortification are lost if the Forge is lit first; Discus of Light and Immutable Shield are lost if Corhyn dies first | wiki.gg spell pages, Fextralife Corhyn page (Forge vanish note) |
| Dragonbolt of Florissax: needs Thiollier's Concoction before Bayle dies; otherwise Priestess Heart and Flowerstone Gavel | wiki.gg, Fextralife Dragon Communion Priestess page |
| Gurranq's Deathroot rewards: 2 Bestial Sling, 3 Bestial Vitality, 5 Beast Claw, 6 Stone of Gurranq, 8 Gurranq's Beast Claw | Fextralife, wiki.gg, Roundtable Hold |
| Law of Causality, Lord's Divine Fortification and Black Flame's Protection come from Gideon, or from the Twin Maiden Husks after Maliketh | Fextralife, wiki.gg, Roundtable Hold |
| Remembrance trade partners for each remembrance | Fextralife, wiki.gg, Roundtable Hold |

## Wiki link overrides set on items

| Item | `wiki:` value | Reason |
| --- | --- | --- |
| Thops's Barrier | Thops's Barrier (Spell) | The plain title is the Ash of War page |
| Zamor Ice Storm | Zamor Ice Storm (Spell) | The plain title is the Ash of War page |
| Golden Vow | Golden Vow (Spell) | The plain title is the Ash of War page |
| Land of Shadow | Land of Shadow (Incantation) | The plain title is the region page |
| O, Flame!, Surge, O Flame!, Whirl, O Flame!, Burn, O Flame!, Flame, Cleanse Me, Flame, Fall Upon Them, Flame, Protect Me, Flame, Grant Me Strength | The Fextralife table link targets (no commas) | Precaution only: Fextralife also redirects the comma forms (checked) |

In-text links were checked against Fextralife hrefs in the local copies. The 10 targets not found
there were checked online (about 20 requests in total). The broken ones were repointed or unlinked:

| Original target | Change |
| --- | --- |
| Primeval Sorcerer Lusat | Master Lusat |
| Spiritcaller Snail | Spirit-Caller Snail |
| Greyoll's Dragonbarrow | Dragonbarrow |
| Erudition | Gestures |
| Debate Parlor | Unlinked |
| Farum Greatbridge | Unlinked |

Accented names ([[Merchant Kalé]], [[White Mask Varré]]) resolve on Fextralife when
UTF-8 encoded.

## Remaining verify items (1)

- **Gelmir's Fury:** Roundtable Hold says Bernahl's request must also be completed before Rykard
  is killed and before reaching Crumbling Farum Azula. Fextralife and wiki.gg only say that it is
  lost if Bernahl dies before you join the Manor. The data keeps the second claim as `missable`
  and the first as `verify`.
