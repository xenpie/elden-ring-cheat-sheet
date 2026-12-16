# Checks before the owner's single playthrough (2026-12-15)

The owner plays the list once and cannot repeat it. Three checks were run from the game files
to remove faults that would cost a reward or force backtracking. Every finding was derived
twice: by a reviewer and again by the agent that applied it.

## 1. Order of prerequisites (all six walkthrough pages)

Question per step: can it be done now, having done only what the list said so far?

| Page | Cannot be done yet | Risky | Warning too late |
|---|---|---|---|
| Limgrave | 1 | 3 | 0 |
| Liurnia | 7 | 1 | 0 |
| Caelid to Leyndell | 4 | 3 | 1 |
| Endgame | 0 | 3 | 0 |
| Shadow of the Erdtree 1 | 2 | 3 | 0 |
| Shadow of the Erdtree 2 | 0 | 1 | 0 |

Fixed by wording and pointers; no step was moved, so saved ticks stay valid.
- Stonesword Keys: following the list, the stock fell to -4 in early Liurnia and to -1 at
  Wyndham Catacombs. Advice to stock up was added at the points before the shortage (first Liurnia grace, Patches,
  the Forest-Spanning Greatbridge merchant). An unlisted free key below the Ruined Labyrinth was
  added as a step. The seal costs were read from the scripts (1 or 2 keys).
- Imbued Sword Keys: exactly three exist for three waygates. The third belfry and the Chapel of
  Anticipation return now say which key they wait for.
- Starlight Shards for Seluvis's puppets were not collected anywhere: four pickup steps were
  added (three in Limgrave, one in Liurnia). The Magic Scorpion Charm depends on them.
- Corhyn only leaves the Roundtable Hold after a talk once an Altus grace has been touched; the
  Goldmask questline depends on it. Now stated in both places.
- Pointers back to earlier pages were added for the Dung Eater's reward (fifth Seedbed Curse
  comes from Elphael), Jar-Bairn (needs Diallos dead in Jarburg), Millicent at Windmill Heights
  (needs the prosthesis first), the Curtsy gesture (needs a Grave Glovewort [4]), Sellen's
  scroll sorceries, the Converted Tower and Converted Fringe Tower (Erudition), the Grand Lift
  key on the Altus Plateau, the Serpent Crest Shield and the Spiraltree Seal.
- Shadow of the Erdtree: the tent with the Furnace Keeper's Note stands inside the area that
  breaks Miquella's Great Rune; the step now waits until the rune has broken.
- Tragoth's summon sign at the Draconic Tree Sentinel is gone once he is killed for Patches; the
  warning now sits before that request.
- Blaidd turns hostile once Astel is dead and the Dark Moon Ring is taken, earlier than stated.

Key stock at the end of the list, free pickups only: 7 Stonesword Keys left over, 1 Imbued
Sword Key (0 if the optional sending gate near Highroad Cross is used).

## 2. Directions inside dungeons

Dungeon maps are not rotated against the compass: WorldMapLegacyConvParam converts dungeon
coordinates to world coordinates by an offset only, and where a map has two conversion points
far apart the angle between them is 0.0. So directions inside a dungeon can be computed from
coordinates like in the open world.

384 direction, distance and height claims inside dungeons were recomputed: 341 hold, 14
contradicted the data and were corrected, 29 could not be checked because one point (a door,
lift, lever, coffin) has no position in the files.

Corrected: Stormhawk King corpse (Chapel of Anticipation), Mimic's Veil room (Stormveil),
Crystal Staff route (Academy Crystal Cave), Pests' platform (Sellia Crystal Tunnel), Leyndell
Catacombs grace from Mohg's Shackle, height of the three Giant Silver Tears (Nokstella), second
Stonesword Key (Haligtree Canopy), Marika's Soreseal room (Elphael), Haligtree Crest Greatshield
knight, Belurat Storeroom Key, Ansbach's reading room, Sunken Chapel grace, Enir-Ilim First
Rise, Thiollier's body.

## 3. Shops

634 "sold by" claims on all pages were compared with ShopLineupParam and the talk scripts: 629
hold. Corrected: Patches does not sell the Estoc at Murkwater Cave; the Twin Maiden Husks charge
100 and 500 runes for the Spirit Calling Bell and Lone Wolf Ashes and only stock them once a
grace in Liurnia has been reached; Gostoc's bell bearing does carry the Ancient Dragon Smithing
Stone once he has been spoken to in the throne room.

## Remembrance duplication (no change needed)

Verified from the scripts: 10 duplications per journey (7 Walking Mausoleums, 3 Remembrance
Duplication Coffins), one use each. The two at the Mausoleum Compound cannot copy demigod
Remembrances. 25 Remembrances give 51 rewards, so the rest waits for a later journey, which the
checklist's NG+ tracking is for. Owner's decision: this is as intended.

## Owner's feedback applied

- Stonesword Key advice is worded as advice ("you may want to stock up"), inside existing steps
  and notes, never as its own checkbox: the player decides when to buy and spend keys.
- Every Starlight Shards pickup is a step: 27 fixed pickups (11 of them in one step at the
  Cathedral of Manus Celes), Sellen's gift and the one-time drop of Demi-Human Swordmaster Onze
  on the Cerulean Coast.

## Still needs a look in the game (added by these checks)

- Seluvis's free puppet: "carrying at least one Starlight Shard" could not be confirmed or
  refuted in the scripts.
- Verdigris Discus: reachable on foot, or only through the Imbued Sword Key sending gate.
- New steps located by coordinates only, way in not in the data: the Stonesword Key below the
  Ruined Labyrinth; the Starlight Shards above the Gate Town Bridge grace, the two at Castle
  Ensis, and whether any of the eleven at the Cathedral of Manus Celes lie inside the building.
- Starlight Shards at stone astrolabes (2026-12-16, owner could not find the Stormfoot one from
  "270 m from the Church of Elleh"): the treasure names mark the three Limgrave-page shards as
  star-viewing spots, and an astrolabe asset (AEG099_375) stands 1.2 m from each. The steps now
  name the astrolabe and a near landmark: Stormfoot about 320 m almost due south of the
  Stormhill Shack grace, downhill all the way (ground heights of the placed rocks fall evenly from
  205 to 144), about 70 m west-south-west of the catacombs entrance and 30 m above it. A first
  rewording measured from the catacombs grace and said "same height": wrong, because the
  dungeon's x/z line up with tile 60_41_37 but its heights do not (grace y 145, entrance assets
  in the overworld y 115). The section note's height was corrected from 50 m to 25 m. The step
  moved from Stormfoot Catacombs (step 6) to Western Stormhill (step 3), because its way down
  starts beside the Stormhill Shack grace, which the list reaches later: 180 m south of the
  jellyfish cemetery, 42 m lower. Agheel
  about 75 m south-south-east of the Royal House Scroll corpse, same height. The way up at
  Agheel Lake and on the Weeping Peninsula (a spiritspring, per Fextralife) is marked unverified.
- Converted Tower: whether the Torrent double-jump onto the balcony works.
- Corhyn at the Roundtable Hold: if he says nothing new after an Altus grace, rest and retry.
- Diallos: when exactly he leaves for Jarburg. Bernahl: whether he sells before the first
  Volcano Manor request.
- Thiollier's body at the Gate of Divinity: the quests page and the walkthrough differ on
  whether he must have been summoned.
- Remembrance Duplication Coffins at Fingerstone Hill and the Finger Ruins of Rhia: the data
  puts both roughly 270 to 310 m east-north-east of their graces.
- Positions without data, text unchanged: Stormhawk King corpse (which side of the roof),
  Elphael imp statue landing, Haligtree Canopy "first offshoot", the church by the Haligtree
  Crest Greatshield knight, Lamenter's Gaol arena exit, Belurat stream route to the storeroom.
