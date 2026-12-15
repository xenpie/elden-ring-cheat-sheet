# Armor cross-check (data/armor.yaml)

Scope: every obtainable armor piece in the base game and Shadow of the Erdtree. Each piece is one
checkbox: a set's `parts`, or a single-piece item. "(Altered)" variants are not separate checkboxes. (Changed after the full audit: the five altered pieces that only drop from enemies and cannot be made or undone, Aristocrat Garb, Banished Knight Helm and Armor, Commoner's Headband and Festive Garb, now have their own checkbox, so the tab has 621 pieces; the counts below describe the original 616.)
Tarnished Edition / "Tarnished Pack" bonus items and cut/unobtainable items are excluded.

Working files (scripts, extracted source data, digests): `REFS\work-armor\`.

## Sources used

| Key | Source | Used for |
| --- | --- | --- |
| SW | scripterswar `rainingchain/EldenRing.json`: categories Helms, Chest Armors, Gauntlets, Legs; plus enemy drops, merchants, quests, `unobtainableElements`, `permanentlyMissableNotes` | piece list, slot, DLC flag, drop/merchant/quest cross-reference, missable notes |
| RTH | Roundtable Hold `data/checklists/armor.yaml` (657 rows), `quests.yaml`, `dlc.yaml` | piece list, set grouping, DLC locations (facts only, reworded) |
| WGG | eldenring.wiki.gg via API: categories Head / Chest / Arms / Legs / Armor Set / Alterable Armor, wikitext of all 616 piece pages + 158 set pages + 82 enemy pages | acquisition text, `buy_price`, drop rates |
| FX | eldenring.wiki.fextralife.com via API: Armor page, Altered Armor page, all 156 set pages, all 616 piece pages, 84 enemy pages | set names and set composition, "Where to find" text, prices, farm spots |
| Docs | Google-doc NPC/progress guide and Fextralife "Game Progress Route" (local copies in REFS) | Leyndell missable list, Fia quest end |

All API calls were batched (50 titles per call, 0.7 - 1.0 s between calls).

## Totals per source and slot

Raw counts (incl. altered pieces) and how they reduce to the comparable non-altered total.

### scripterswar (704 entries)

| Slot | Base normal | Base altered | DLC normal | DLC altered | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Head | 153 | 11 | 41 | 2 | 207 |
| Chest | 136 | 65 | 34 | 10 | 245 |
| Arms | 90 | 0 | 29 | 0 | 119 |
| Legs | 104 | 0 | 29 | 0 | 133 |
| **Total** | **483** | **76** | **133** | **12** | **704** |

Base incl. altered = 559, DLC incl. altered = 145. Non-altered = 704 - 88 = **616**.
scripterswar contains no unused or Tarnished Edition pieces (its `unobtainableElements` lists
Millicent's, Ragged, Brave's, Deathbed Smalls and Golden Prosthetic separately).
Oddities: 9 base "(Altered)" entries have no `crafted` flag (Banished Knight Helm/Armor, High Page
Clothes, Festive Garb, War Surgeon Gown, Cuckoo/Leyndell/Mausoleum Knight Armor, Fire Prelate Armor),
and "War Surgeon Gown" is marked as crafted from its altered form (it really drops altered; see below).

### Roundtable Hold (657 rows)

512 base rows + 145 DLC rows. 22 rows are duplicates (pieces shared between sets, e.g. Foot Soldier
Gauntlets/Greaves, Nox Bracelets/Greaves, Bandit Manchettes/Boots), leaving 635 unique names, of which
19 are "(Altered)" (base 2 head + 5 chest, DLC 2 head + 10 chest).

| Slot | Base normal | DLC normal |
| --- | ---: | ---: |
| Head | 153 | 41 |
| Chest | 136 | 34 |
| Arms | 90 | 29 |
| Legs | 104 | 29 |
| **Total** | **483** | **133** |

Non-altered unique = **616**. RTH lists only a subset of altered pieces (19 of 88), so its raw total
is not comparable to scripterswar's 704.

### wiki.gg (category members)

| Slot | Category total | Altered | Non-item pages | Unused / cut | Tarnished Pack | Comparable |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Head | 218 | 14 (1 TP) | 4 | 3 | 4 | 193 (+1, see below) |
| Chest | 256 | 76 (1 TP) | 3 | 3 | 4 | 170 |
| Arms | 130 | 0 | 2 | 4 | 4 | 120 (-1) |
| Legs | 143 | 0 | 2 | 4 | 4 | 133 |
| **Total** | 747 | 90 | | 14 | 16 | **616** |

- Non-item pages (8 unique): Head / Chest / Arms / Legs / Inventory "(Shadow of the Erdtree)" overview
  pages, "Chest", Category:Glintstone Crowns, Category:Imp Head.
- Unused / cut (14): Brave's Cord Circlet, Brave's Leather Helm, Brave's Battlewear, Brave's Bracer,
  Brave's Legwraps; Millicent's Robe, Gloves, Boots; Ragged Hat, Armor, Gloves, Loincloth; Deathbed
  Smalls; Golden Prosthetic. scripterswar's `unobtainableElements` and Fextralife's Armor page agree.
- Tarnished Pack (16, `{{TP}}` template, Tarnished Edition bonus, out of scope): Silver Grooved set (4,
  Idus Knight class), Steel set (4, Heavy Knight class), Leontiel's set (4), Broken Gold Mask and Gold
  Tattoo Arm/Chest/Leg (Fextralife "Golden Order Set").
- wiki.gg files **Oathseeker Knight Helm** under Category:Arms (wiki error); scripterswar, RTH and
  Fextralife all treat it as a helm, so the real split is Head 194 / Arms 119.
- wiki.gg's altered count (90) is 2 higher than scripterswar's (88): the extra two are Tarnished Pack
  pieces (Leontiel's Hat (Altered), Silver Grooved Armor (Altered)). Otherwise the altered names match
  exactly.

### Fextralife

- Armor page: "exactly 559 pieces of armor in Elden Ring's base game" (incl. altered) = scripterswar
  base 559. SotE: 145 pieces "29 Leg Armor, 29 Gauntlets, 43 Helms, and 44 Chest Armor", altered
  counted separately = scripterswar DLC 145 exactly, per slot.
- The same page also says "599" base pieces in its intro; that figure does not match any other count
  (559 + 30 unused/Tarnished Pack = 589) and was ignored.
- Set lists on the Armor page: 126 base sets + Millicent's Set (unobtainable); 30 SotE sets + 4
  Tarnished Edition sets (Golden Order, Leontiel's, Silver Grooved, Steel). All 156 obtainable set
  names in the file are Fextralife set-page titles.
- All 616 piece pages exist on Fextralife (fetched, none missing).

### This file

| Slot | Base | DLC | Total |
| --- | ---: | ---: | ---: |
| Head | 153 | 41 | 194 |
| Chest | 136 | 34 | 170 |
| Arms | 90 | 29 | 119 |
| Legs | 104 | 29 | 133 |
| **Total** | **483** | **133** | **616** |

Name-level diff of the file against scripterswar, RTH and wiki.gg: 0 missing, 0 extra, 0 duplicates.

## Counts per section

| Section | Items | Checkboxes (pieces) | Fextralife | RTH | wiki.gg |
| --- | ---: | ---: | --- | --- | --- |
| base-sets "Armor Sets - Base Game" | 126 sets | 456 | 126 obtainable sets (+ Millicent's) | grouped into its own sections (185 sections in total, incl. single-piece groups) | 159 "Armor Set" pages, different naming and grouping |
| dlc-sets "Armor Sets - Shadow of the Erdtree" | 30 sets | 123 | 30 SotE sets (+ 4 Tarnished Edition) | | |
| base-pieces "Single Pieces - Base Game" | 27 | 27 | pieces on no Fextralife set page | | |
| dlc-pieces "Single Pieces - Shadow of the Erdtree" | 10 | 10 | pieces on no Fextralife set page | | |
| **Total** | **193** | **616** | | | |

Set names follow Fextralife (the assignment's rule). wiki.gg uses other names for several sets
("Queen's Set", "Radahn's Set", "Marais Set", "Perfumer's Set", "Raya Lucaria Soldier Set", ...) and
splits some differently (separate "Avionette Soldier Set", "Diallos's Set", "Leda's Set",
"Aristocrat of Knightly Descent Set"); those pieces sit in the matching Fextralife set here.

## Set composition decisions

- Set parts = Fextralife set-page piece list, united with the RTH section for that set. Where the set
  page could not be parsed (Cuckoo Knight, Tree Sentinel, Omen) the RTH composition was used; both
  wikis' piece pages agree.
- **Shared pieces are listed once** (one checkbox per piece); the other sets get a `note`:
  - Foot Soldier Gauntlets / Greaves -> Godrick Foot Soldier Set (also the arms/legs of the Raya
    Lucarian, Radahn, Leyndell, Haligtree and Mausoleum Foot Soldier sets; the Greaves are also the
    Highwayman Set's legs).
  - Nox Bracelets / Nox Greaves -> Nox Monk Set (shared with Nox Swordstress and Night Maiden sets).
  - Bandit Manchettes / Boots -> Bandit Set (also Raptor's Set).
  - Crucible Gauntlets / Greaves -> Crucible Axe Set (also Crucible Tree Set).
  - Old Sorcerer's Legwraps -> Lusat's Set (also Azur's Glintstone Set).
  - Sorcerer Manchettes / Leggings -> Raya Lucarian Sorcerer Set; Page Trousers -> Page Set.
- Notable compositions (all per Fextralife set pages, confirmed by RTH): Chain Set has 6 parts (incl.
  Tree Surcoat, Eye Surcoat), Highland Warrior Set 6 parts (two versions found on two corpses),
  Gravebird Set 5 parts, Iron Rivet Set includes Pelt of Ralva, Hoslow's Set includes Diallos's Mask,
  Preceptor's Set includes Mask of Confidence, Marionette Soldier Set includes the Birdhelm, Noble's Set
  includes Crimson Hood and Navy Hood, Guardian Set includes Guardian Garb (Full Bloom), Mausoleum Foot
  Soldier Set has only the Bloodsoaked Tabard.
- **Finger Robe** (High Priest Set) has its own name and its own checkbox in every source, but wiki.gg
  and Fextralife both say it is made by altering the High Priest Robe. Kept as a part, with that
  explained in its text.

## Naming discrepancies

| Item | Sources | Resolution |
| --- | --- | --- |
| Nox Bracelets / Nox Greaves | SW, wiki.gg (Nox Monk Bracelets redirects there) and the Fextralife Nox Monk Set page use "Nox Bracelets/Greaves"; RTH and the Fextralife piece page titles say "Nox Monk Bracelets/Greaves" | In-game name "Nox Bracelets/Greaves"; parts carry `wiki: Nox Monk Bracelets` / `Nox Monk Greaves` for the link |
| Chain Set gauntlets | SW, RTH, wiki.gg: "Gauntlets"; Fextralife page "Chain Gauntlets" | Name "Gauntlets", `wiki: Chain Gauntlets` |
| War Surgeon Gown | SW marks the normal gown as crafted from the altered one | wiki.gg + Fextralife: the invader drops the altered gown; alter it back. Explained in a part note |

## Location / acquisition discrepancies and how they were resolved

| Topic | Disagreement | Resolution |
| --- | --- | --- |
| Dane's Hat | RTH: under the waterfall with the rest of Dane's Set | wiki.gg + Fextralife: dropped by Dryleaf Dane after the "May the Best Win" duel at Moorth Ruins. Used the two-source version; robe, arm wraps, cuissardes stay at the waterfall (all three agree) |
| Malenia's Armor price | wiki.gg `buy_price` 20,000; Fextralife piece page 12,000 | Fextralife set page total 56,000 = 12,000 x 3 + 20,000, so 20,000 (wiki.gg + Fextralife set page) |
| Vagabond Knight seller | Fextralife: Nomadic Merchant; wiki.gg + SW: Hermit Merchant, eastern Mountaintops | Hermit Merchant (2 of 3). Prices only on Fextralife, so omitted |
| Crucible Hammer-Helm | wiki.gg acquisition heading misspelt ("Aquisition"), so first extraction found nothing | wiki.gg text: Crucible Knight Devonia; Fextralife + RTH agree (near Rauh Ancient Ruins, East) |
| Beast Champion Set early drop | Fextralife: kill Bernahl at the Warmaster's Shack on first meeting; wiki.gg: drop at the shack only if you never joined Volcano Manor and killed Rykard | Both name the shack; condition left as `verify` |
| Shining Horned Headband | wiki.gg: 1.5% from any Ancestral Follower Shaman; Fextralife: guaranteed from one singing shaman NE of Ancestral Woods grace | `verify` (no third source with rates) |
| Fia's Set | wiki.gg adds "and give the Twinned Armor to D's brother"; Fextralife piece pages and progress route only need the Fortissax fight + reload | written per Fextralife, `verify` |
| Mausoleum enemies | SW: all Mausoleum troops (and drops) vanish after every Walking Mausoleum is brought down; Fextralife: some Mausoleum Soldiers remain (Weeping Peninsula) | `verify` on the three Mausoleum sets, advice to collect before downing all mausoleums |
| Duelist Set | wiki.gg mentions Duelists in Altus Plateau too; Fextralife and SW only Leyndell | written as Leyndell + missable (all agree the Leyndell ones vanish after Maliketh), `verify` |
| Errant Sorcerer Robe house | Fextralife pages disagree: north-west vs north-east of Sellia | `verify` |
| Freyja's Set when ignored | wiki.gg: left at the Storehouse grace once the Leda fight is engaged; Fextralife: after the Leda fight is won | written as "after the Leda fight" |
| Ansbach's Set | RTH (dlc.yaml) + Fextralife: also obtainable by siding with Leda (locks Obsidian Lamina / Furious Blade); wiki.gg only lists the questline end | both routes written (two sources) |
| Leda's Armor | RTH armor.yaml has no location | wiki.gg, Fextralife and RTH dlc.yaml: guaranteed after the Leda and allies fight |
| Upper-Class Robe | wiki.gg: only Hermit Merchant | Fextralife + SW: also a Leyndell pickup; both written |
| Tree Sentinel Set | wiki.gg: "destroy the three chariots"; Fextralife: step-by-step chariot-collision puzzle | consistent; condensed Fextralife steps |
| Moore / bell bearing | wiki.gg: Moore drops no bell bearing if killed in the Forager Brood invasion; Fextralife says he does | not armor; left out |
| Volcano Manor sets | missable condition | RTH quests.yaml ("kill him to end Volcano Manor") + Fextralife Raging Wolf page: contracts end when Rykard dies -> `missable` on Scaled, Bull-Goat, Raging Wolf, Hoslow's pieces |
| Leyndell pickups | missable condition | SW `permanentlyMissableNotes` + Docs Leyndell list + wiki.gg/Fextralife piece pages: Alberich's, Lionel's, Deathbed Dress, Imp Head (Corpse), Omensmirk Mask, Guardian Garb (Full Bloom), Duelist Set flagged `missable` |

## Drop rates and prices

Rates are written in the file only when wiki.gg and Fextralife (piece, set or enemy page) agree:
Messmer Soldier 1.5%, Fire Knight 3%, Ascetic's (Curseblade) 3%, Common Soldier 3%, Horned Warrior 3%,
High Page 3%, Festive 1.5%, Blue Silver 2%, Pumpkin Helm 3%, Imp Head (Long-Tongued) 0.5%.
Everything else says "low drop chance". Single-source rates, for reference only:

- wiki.gg only: Black Knight 3%; Divine Beast / Divine Bird 5%; Shadow Militiaman 1.5%; Page 3%;
  Guardian Mask 5%, other Guardian pieces 1.5%; Old Aristocrat 1.5%; Raya Lucarian / Lazuli sorcerer
  pieces 1.5%; Depraved Perfumer 3%; Fur / Shaman 1.5%; Highwayman gauntlets 3%; Vulgar Militia 1.5%;
  Nox Bracelets 3%; Raya Lucarian / Radahn Soldier gauntlets 1.5%; Mausoleum Soldier 1.5%; Kaiden
  gauntlets 3%; Marionette 1.5%; Fire Monk / Blackflame Monk gauntlets 3%; Godrick / Cuckoo / Redmane /
  Haligtree / Mausoleum Knight 3%; Cleanrot 3%; Banished Knight Armor 3%; Fire Prelate gauntlets 5%;
  Imp Head (Cat) / (Fanged) 0.5%, Imp Head (Wolf) 1.5%.
- Fextralife only: Blue Festive 1.5%; Godrick Soldier 1.5%; Leyndell Soldier surcoat 1.5%; Aristocrat
  Headband 0.5% / Coat 1.5%; Black Dumpling 0.5%; Octopus Head 0.5%.

Prices written in the file agree in wiki.gg (`buy_price`) and Fextralife (piece or set-page totals).
Prices found in one source only were left out: Briar Set and Royal Knight Armor (wiki.gg only), Vagabond
Knight Set (Fextralife only). No price was found in any source for the Elden Lord Set or Maliketh's Set.

## Excluded items

- 14 unused / cut pieces (listed above) and 16 Tarnished Pack pieces.
- All 88 "(Altered)" variants (mentioned in notes where useful). Exception: Finger Robe, which every
  source lists as a piece under its own name.

## Remaining `verify` items (8)

1. Errant Sorcerer Set (robe): north-west vs north-east house in Sellia (Fextralife pages disagree).
2. Fia's Set: whether giving the Twinned Armor to D's brother is required (wiki.gg) or not (Fextralife).
3. Shaman Set / Shining Horned Headband: random 1.5% from any shaman (wiki.gg) vs guaranteed from one
   shaman (Fextralife).
4. Mausoleum Foot Soldier Set: do Mausoleum troops vanish after all Walking Mausoleums fall?
5. Mausoleum Soldier Set: same question.
6. Mausoleum Knight Set: same question.
7. Duelist Set: are there farmable Duelists outside Leyndell (wiki.gg says Altus Plateau)?
8. Beast Champion Set: condition for Bernahl's drop at the Warmaster's Shack.

## Validation

`python tools/build.py --check data/armor.yaml` -> 616 checkboxes in 4 sections, 0 errors, 0 warnings.
`REFS\work-armor\assemble.py` coverage check -> 616 pieces, 0 missing, 0 duplicates, 0 unknown names.
