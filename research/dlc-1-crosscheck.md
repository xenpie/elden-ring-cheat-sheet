# dlc-1 cross-check (Shadow of the Erdtree walkthrough, part 1)

File: `data/dlc-1.yaml` (page `dlc`, owns the page header). Validated with
`python tools/build.py --check data/dlc-1.yaml`: 0 errors, 0 warnings. The `get:` "unknown" warnings in the
full build are for weapon/spirit/cookbook/key names whose list pages do not exist yet. Every armor, talisman,
spell and gesture name used in `get:` resolves against `armor.yaml`, `talismans.yaml`, `spells.yaml` and
`collectibles-gestures.yaml`.

## Sources used

- RTH (Roundtable Hold) `dlc.yaml` walkthrough and the item checklists (weapons, armor, talismans, spells,
  cookbooks, bell bearings, crystal tears, paintings, Scadutree fragments / Revered Spirit Ash, Hefty Cracked Pots,
  Dragon Hearts, Ancient Dragon Smithing Stones). Used for facts only; all text is written fresh.
- Fextralife "Shadow Lands Game Progress Route" (local copy, all sections for these regions) plus the Fextralife
  location pages for Scadutree Fragment, Revered Spirit Ash, Abandoned Ailing Village, Prospect Town, Dragon's Pit,
  Cathedral of Manus Metyr, Ruins of Unte, Rivermouth Cave, Scadu Altus, Rauh Base, Moorth Ruins, Bonny Village and
  Church of the Crusade.
- wiki.gg item pages (Location/Acquisition sections of about 570 DLC items, fetched in batches), including the
  Scadutree Fragment, Revered Spirit Ash, Larval Tear and Lost Ashes of War lists.
- Community docs in `REFS\docs` (DLC portions): the Tolnin-style chronological guide (1aq...), the firesynth NPC
  doc (11Tg...) and the third doc (16jV...).
- rainingchain data (DLC names only; it has no DLC maps or quests).

## Sections and checkbox counts

| Section | Order | Groups | Steps | verify |
| --- | --- | --- | --- | --- |
| dlc-start (Entering the Realm of Shadow) | 10 | 2 | 4 | 0 |
| gravesite (Gravesite Plain) | 20 | 23 | 84 | 5 |
| belurat (Belurat, Tower Settlement) | 30 | 9 | 27 | 0 |
| castle-ensis (Castle Ensis) | 40 | 5 | 15 | 0 |
| scadu-altus (Scadu Altus) | 50 | 17 | 74 | 2 |
| shadow-keep (Shadow Keep) | 60 | 11 | 46 | 2 |
| recluses-river (Shadow Keep Depths and Recluses' River) | 65 | 7 | 20 | 0 |
| rauh (Rauh Base and the Ancient Ruins of Rauh) | 70 | 11 | 57 | 0 |
| **Total** | | 85 | **327** | **9** |

## Collectible totals (checked against the per-area lists)

| Collectible | In dlc-1 | Source totals | Notes |
| --- | --- | --- | --- |
| Scadutree Fragment | 32 | 50 in the game (wiki.gg and Fextralife) | Gravesite 8 + Belurat 1 + Castle Ensis 1 (wiki.gg counts these 10 as "Gravesite Plain") + Scadu Altus 9 + Recluses' River 3 (wiki.gg counts these 12 as "Scadu Altus") + Rauh Base 1 + Shadow Keep 5 (Hippo 2, Church District 1, Fourth Floor 1, Dark Chamber 1) + Ancient Ruins 4. The other 18 are part 2: Charo 1, Cerulean 2, Fissure 1, Jagged Peak 1, Abyssal 3, Back Gate 1, Scadutree Chalice 5, Enir-Ilim 4 (incl. the Belurat secret room). |
| Revered Spirit Ash | 19 | 25 (wiki.gg) | Gravesite 4, Belurat 5, Scadu Altus 2 (Moorth, Bonny), Recluses' River 2 (Unte, Village of Flies), Rauh Base 1, Shadow Keep 2, Ancient Ruins 3. Part 2 holds Abyssal/Midra 2 and Enir-Ilim 4. Matches both the wiki.gg and the Fextralife lists. |
| Larval Tear | 9 | 9 DLC tears (wiki.gg) | All nine are in these regions (night only). |
| Lost Ashes of War | 4 | 5 DLC (wiki.gg) | Ellac Greatbridge, Belurat Gaol, Bonny Gaol, Ruins of Unte; Cerulean Coast one is part 2. |
| Ancient Dragon Smithing Stone | 6 | RTH | Lava Intake altar, Dragon's Pit Magma Wyrm, Suppressing Pillar, Starfall Past altar, Taylew's balcony and altar. |
| Somber Ancient Dragon Smithing Stone | 2 | RTH | Both Ghostflame Dragons (Gravesite lake, north of Fort of Reprimand). |
| Dragon Heart | 3 | RTH | Ghostflame Dragon x2, Magma Wyrm. |
| Crystal tears (Furnace Golems) | 7 | RTH + wiki.gg | Deflecting Hardtear, Viridian Hidden Tear, Crimsonburst Dried Tear, Cerulean-Sapping, Oil-Soaked, Bloodsucking, Crimson-Sapping. The Glovewort tear is part 2 (Charo). |
| Hefty Cracked Pot | 8 | RTH lists 10 | Scorched Ruins 1, Belurat Gaol 3, Bonny Village 2, Bonny Gaol 1, Shadow Keep 1 (Cerulean and Lamenter's Gaol are part 2). |
| Forager Brood Cookbooks | [1]-[7] | | All seven, with the Moore/pest warnings. |
| Greater Potentate's Cookbooks | [1]-[5], [7]-[13] | | [6] is at the Foot of the Jagged Peak (part 2). |

## Region and boundary decisions

- **Dragon's Pit**: wiki.gg, Fextralife and rainingchain list it in Gravesite Plain, so it is a Gravesite group. Part 2's Jagged
  Peak section starts at the Dragon's Pit Terminus grace (checked in `data/dlc-2.yaml`).
- **Lamenter's Gaol**: inside Charo's Hidden Grave, left to part 2 (dlc-2 has `cerulean-lamenters-gaol`).
- **Belurat Gaol**: a Gravesite Plain dungeon entered from the lake west of the Greatbridge, North grace, so it sits in the Gravesite section.
- **Rivermouth Cave**: wiki.gg and rainingchain list it in Gravesite Plain, so it goes in the Gravesite section (after the Ellac River)
  with a note that it is easier from Rauh Base's coffin steps. The assignment had listed it under Scadu Altus.
- **Fog Rift Fort**: wiki.gg says Gravesite Plain, but it is entered from the cliff below the Church of the Crusade, so it stays in
  Scadu Altus with a note.
- **Castle Watering Hole, Ruins of Unte, Recluses' River, Eastern Nameless Mausoleum, Village of Flies, Darklight
  Catacombs**: only reachable through the coffin under the Shadow Keep's Main Gate Plaza. They have their own extra section
  `recluses-river` (order 65, inside the 10-79 range). dlc-2's `abyssal-darklight-catacombs` group explicitly
  refers back to this section for the catacomb items and Jori, so nothing is duplicated (dlc-2 only adds the Forked-Tongue
  Hatchet farm there).
- **Scaduview Cross** (fragment) is reached by a sealed spiritspring from Scadu Altus. Fextralife and wiki.gg count it under Scadu Altus,
  so it is in this file. dlc-2 has no Scaduview Cross step.
- **Ellac River down to the Cerulean Coast grace** (Furnace Golem with the Viridian Hidden Tear, Lightning Perfume Bottle, Forager Brood
  Cookbook [3], Mushroom-Seller's Bell Bearings) is in the Gravesite section; dlc-2 starts at the Cerulean Coast grace and has none of these.
- **Elder's Hovel** (eastern Gravesite Plain; Talisman of the Dread, Greater Potentate's Cookbook [7]) was in neither list and is
  covered here.
- **Spiraltree Seal** (The Sacred Tower painting reward, south of the Northern Nameless Mausoleum after the Sealing Tree
  burns) is in the Rauh section. dlc-2 does not list it.
- **"Ravine-Veiled Village"** in the assignment is a base-game Liurnia location (RTH lists it as a Liurnia grace); the DLC
  site is the Ravine North grace in Rauh Base, which is covered.
- **Shadow Keep, Back Gate**, Commander Gaius, the Scadutree Chalice, Rabbath's Rise upper chamber (Spellmachinist's
  Bell Bearing), Count Ymir's questline ending and the burning of the Sealing Tree are part 2. dlc-1 only points to them.
- **Spelldrake Talisman +3** is in a storeroom under the Castle Ensis bridge (wiki.gg places it in Castle Ensis; the
  Fextralife route opens its Castle Ensis part with it), so it is in the Castle Ensis section, not under Castle Front.

## Discrepancies resolved

1. **Greater Potentate's Cookbook at the Cathedral of Manus Metyr**: the Fextralife route says [2] in the pond south of the
   cathedral, but the Fextralife Cathedral page, wiki.gg and RTH all say [4] on the eastern lake shore. Written as [4].
   [2] is at the Run-Down Traveler's Rest, per wiki.gg and the Fextralife route.
2. **Forager Brood Cookbook [7]**: Fextralife and wiki.gg say Moore gives it once the freezing Forager north of the Church
   of the Crusade has been helped; RTH and the Tolnin doc place it after all other cookbooks. Kept as a `verify`, and the
   Moore choice step says to answer "I don't know" until all seven are collected, which is safe under either reading.
3. **Letter for Freyja**: RTH, the firesynth doc and Fextralife each give a different order for "give the Secret Rite
   Scroll" and "tell him about Freyja". All agree you must not leave before receiving the letter. Written that way, with `verify`.
4. **Ansbach vs Leda trigger**: the conditions come from wiki.gg (Ansbach's Longbow page) and the RTH NPC choices: Ansbach must have
   the scroll, and you must not have helped Hornsent. The Fextralife route does not mention this fight.
5. **Leda's "who is a threat" question**: Fextralife suggests answering Hornsent; RTH says the answer does not matter
   because the actual choice is made at the summon signs. Written as "no lasting effect".
6. **Divine Bird Warrior Gauntlets**: the Fextralife route calls it a drop from the pool's Divine Bird Warrior, but `armor.yaml` lists the
   Divine Bird Set as a random drop. Moved to a `farm:` note instead of `get:`.
7. **Spell types**: `spells.yaml` lists Rain of Fire, Pest-Thread Spears and Divine Bird Feathers as incantations, and
   `talismans.yaml` lists Verdigris Discus as a talisman. Tags were set to match.
8. **Spirit Calculus, Fire Spritestone, Rune of an Unsung Hero, Kukri, Glinting Nail, Starlight Shards** and similar
   consumables were left out (brief: ordinary consumables).
9. **Fragment and Heal from Afar cave north of Moorth Ruins**: wiki.gg (fragment in a cave by the pond) and Fextralife
   (Marika statue at the cave mouth, Miranda and Perfumers inside) describe the same cave, so the two are combined in one step.
10. **Black Knight name**: Fextralife spells it "Edreed", wiki.gg "Edredd". Used "Black Knight Edredd".
11. **Horned Bairn**: RTH says the Lesser Ulcerated Tree Spirit near the Ellac River Cave grace; wiki.gg says near the
    "Ellac River" grace. Written as near the Ellac River Cave grace.
12. **Furnace Keeper's Note**: the Fextralife Shadow Keep route and wiki.gg both put it in a tent by the keep's eastern outer wall.
13. **Spider Scorpion Ashes**: RTH and the Fextralife route both place it in the room with the scorpion hanging from the ceiling
    (Ancient Ruins of Rauh, east).
14. **Serpent Crest Shield / Domain of Dragons painting rewards**: RTH paintings list and wiki.gg agree that the painter
    stands west of the Greatbridge, North grace facing the bridge to Belurat. The Domain of Dragons reward (Rock Heart)
    is at the Jagged Peak (part 2).

## Remaining `verify` items (9)

- gravesite-abandoned-ailing-village 1: exact spot of the one Revered Spirit Ash (dead-end altar vs village statue).
- gravesite-belurat-gaol 1: number of Hefty Cracked Pots in the gaol (RTH 3, Fextralife 1).
- gravesite-fog-rift-catacombs 5: which Stone-Sheathed Sword altar gives Sword of Light vs Sword of Darkness.
- gravesite-elders-hovel 2: route to the Elder's Hovel.
- gravesite-dragons-pit 2: Ancient Dragon-Man invader outside the Dragon's Pit (existence and drop).
- scadu-altus-church-of-the-crusade 5: condition for Forager Brood Cookbook [7].
- scadu-altus-fort-of-reprimand 1: Iris of Occultation spot (hole in the floor vs "the well").
- shadow-keep-storehouse-upper 3: dialogue order for the Letter for Freyja.
- shadow-keep-church-district 6: which of the two Sunken Chapel tree spirits drops the Iris of Occultation (east vs north).
