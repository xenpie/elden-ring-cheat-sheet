# Navigation check (2026-12-15)

Question: can a player follow the walkthrough with only the game open and always know where to
go, not only what to do there?

## Method

Six reviewers (one per file) read every step in order and asked: standing where the previous
step left the player, can this spot be found? They also asked whether each group says how to
reach its area. A failing step was rated A (cannot be found without outside help), B (findable
but vague) or W (the written direction contradicts the map coordinates). Every proposal took its
direction, distance and height from the positions in the game files (pickups, characters, Sites
of Grace). A second pass per file recomputed each figure before writing it into the list.

The game files give positions, not walls or paths. Open-world directions are reliable. Inside
dungeons only direction, distance and height difference were added; no stairs, doors or turns
were made up.

## Result

| File | Steps | A | B | W | Applied |
|---|---|---|---|---|---|
| walkthrough-1-limgrave | 300 | 3 | 50 | 7 | 60 of 60 |
| walkthrough-2-liurnia | 257 | 4 | 79 | 5 | 85 of 88 |
| walkthrough-3-caelid-leyndell | 426 | 2 | 49 | 8 | 54 of 59 |
| walkthrough-4-endgame | 276 | 3 | 59 | 5 | 64 of 67 |
| dlc-1 | 353 | 3 | 42 | 10 | 51 of 55 |
| dlc-2 | 137 | 1 | 15 | 7 | 23 of 24 |
| **Total** | **1,749** | **16** | **294** | **42** | **337 of 353** |

About a third of the findings were group entries: the list said what an area holds but not how
to get there. In 63 of the applied findings the second pass used its own recomputed figure
instead of the reviewer's.

Three ordering faults were reworded in place (moving a step would change the key of its saved
checkmark):
- Liurnia, Grand Lift of Dectus step 2: the Stonesword Key lies at the top of the lift on the
  Altus Plateau. The step now says so, and the Altus chapter points back to it.
- Caelid, Gowry and Millicent: the Church of the Plague steps need the Sellia Backstreets, which
  the next group opens. The group note and the step now say so.
- Abyssal Woods, Mad Craftsman's Cookbook [2]: the way up starts at Midra's Manse, which the next
  group reaches. The step now says so.

Not covered: the NPC quests page (ordered by quest, not by route).

## Still needs a look in the game

Nothing in the files places these, or the files and the text disagree inside a dungeon whose map
may be rotated against north. Check them on the planned full playthrough.

Liurnia
- Hallowhorn Grounds (Siofra): seven of the eight braziers for the Ancestor Spirit have no
  position in the text.
- Academy of Raya Lucaria: the way from the gate to the Church of the Cuckoo, on to the
  Schoolhouse Classroom, and the "iron-ball stairs" before Rennala.
- Laskyar Ruins: the way down into the underground hall.
- Village of the Albinaurics: two Nepheli placements exist; confirm which one is "under the
  stone bridge".

Caelid to Leyndell
- Overworld entrances of Perfumer's Grotto, Sellia Crystal Tunnel, Sage's Cave and Auriza
  Hero's Grave.
- Leyndell: the way from the Capital Rampart grace to the East Capital Rampart grace.
- Lansseax: the text now uses her placement point (about 190 m north-east of the Abandoned
  Coffin grace); where the ambush triggers was not checked.

Endgame
- Moonlight Altar: distance to the Ringleader's Evergaol.
- Giants' Mountaintop Catacombs: the lever route.
- Crumbling Farum Azula, Dragon Temple Lift: where the fountain plaza lies from the grace.

Shadow of the Erdtree
- Belurat: Storeroom Key. Specimen Storehouse: Sir Ansbach's reading room and the Secret Rite
  Scroll. (The coordinates contradict the written direction, medium confidence.)
- Castle Ensis: the Wing Stance chest is 5 m above the Castle-Lord's Chamber grace, so "keep
  dropping" cannot be right as written.
- Ancient Ruins of Rauh: the Unseen Bridge; the route from the Scorpion River Catacombs to the
  Ancient Ruins Base grace.
- Fog Rift Catacombs: the spike-ceiling chest.
- Enir-Ilim: First Rise from the Outer Wall grace (text says east, coordinates say
  south-south-east; the stairs may start east and turn).
- Lamenter's Gaol: the outside door. The Two Fingers gesture: no position in the files.

## NPC quests page and trim (2026-12-15)

The quests page was checked with a per-step test, because its steps are ordered per NPC and not
along a route: where is the NPC or spot now, is that place located from a Site of Grace, and is
a trigger the scripts require mentioned.

| Read | Cannot be found | Vague location | Missing trigger | Wrong direction or place |
|---|---|---|---|---|
| 349 steps | 1 | 79 | 5 | 10 |

All 94 findings were re-derived from the coordinates and scripts and applied (63 as proposed,
31 shortened or corrected). Each addition is limited to one grace and one distance.

In the same pass, 32 walkthrough and DLC texts that named three or more distances were cut to
one reference point each.

Still needs a look in the game (quests page)
- Boc: the Coastal Cave entrance distance comes from the cave grace's offset, not from an
  overworld placement.
- Hyetta step 1: the nearest Shabriri Grape. The data puts it east-south-east of the
  Lake-Facing Cliffs grace, inside Stormveil; the old "just south" was removed.
- Rya's hiding room in Volcano Manor: about 90 m from the Temple of Eiglay grace and about 30 m
  higher by the data, while the walkthrough says "down by the lava".
- Rogier step 5: the quests page and the Liurnia walkthrough describe the illusory wall
  differently.
- Patches step 5: "then north" was removed because the end point lies west-north-west.
- Ymir step 4: the O Mother corpse has no position in the files.
- Millicent step 12: the walkthrough says the two signs need a reload after the Tree Spirit,
  the quests step does not.
- Ranni step 24: Blaidd at the Forlorn Hound Evergaol also depends on one flag that could not
  be identified; only the Darriwil condition is in the text.
- Compass directions inside dungeons kept from older text and not verifiable: Fia step 7,
  Ranni steps 6 and 16, Millicent step 12.
