# Route check, Limgrave page (2026-12-16)

Trigger: the owner, playing the list, could not find the Stormfoot Starlight Shards. The step
had been placed from coordinates only; the spot is a cliff top reached from Stormhill.

## Method

1. Cliff check (`gamedata/work/agent-cliff/cliff.py`): each step tied to its pickup or enemy
   placement, then the median height of placed rocks and trees sampled along the straight line
   from the step's reference point. 74 outdoor steps resolved, 29 flagged. Weak signal: it
   missed both spiritspring shards (no assets on cliff faces) and flags walls and stairs. Used
   only as a hint.
2. Wiki route check: the 76 steps and notes reworded or added from coordinates after the wiki
   audit (diff against 2a2e520), plus the cliff flags: 99 entries in four batches, each compared
   with Fextralife and wiki.gg for place, way in, order and wording lost in the rewording.

## Applied (19)

- Spiritspring routes added: Alabaster Lord beach (Seaside Ruins), Agheel Lake South shard
  (route moved out of `verify` into the text).
- Weeping Peninsula shard moved from Beside the Crater-Pocked Glade (step 2) to Oridys's Rise
  (step 3): it is on the plateau reached by the Castle Morne Rampart spiritspring, about 180 m
  east of that grace and 67 m higher (game data).
- Castle Morne: routes for the Steel-Wire Torch, Behind the Castle and its Stonesword Key, the
  Twinblade Talisman (climb the tower by a ladder, not drop onto it) and the Whip.
- Castle Morne drops corrected from the item lots: Misbegotten drop the Iron Cleaver, scaly
  Misbegotten the Longhaft Axe, winged Misbegotten the Shortbow, 2% each; no soldier drops.
- Deathtouched Catacombs Uchigatana: the way starts back at the first skeleton's stairs.
- Highroad Cave note: drop off the south side of Saintsbridge into the gorge.
- Iron Fist Alexander: 160 m south-west of Saintsbridge, 30 m up, not "above the grace".
- Strength-knot Crystal Tear: walk up from the Stormhill Shack side.
- Royal House Scroll: the eastern of the two ruins. Nepheli: the golden-tree landmark.
- Notes: Isolated Merchant (field, not beach), Tombsward Catacombs (doors behind a pillar).
- Hedged hints ("if you cannot get in from here"): Godrick Soldier Ashes cemetery,
  Faith-knot Crystal Tear hollow.

## Not applied, needs a look in the game

- Waypoint Ruins cellar: Fextralife says the middle of the ruins is walled off and entered
  with a Torrent double-jump; the step only says "open the cellar door".
- Patches, Extreme Repentance: Fextralife says he asks you to perform Grovel for Mercy at low
  health. The talk script has his "Grovel...and I'll forgive you" line, but no award of gesture
  18 (Extreme Repentance) was found in the talk or event scripts. Step unchanged.
- Mimic's Veil: Fextralife puts the room up the east-side stairs of the hall; wiki.gg on the
  ramparts past the chapel; the list's direction came from the game data. Unchanged.
- Stormhill Evergaol: given from the Gatefront grace, 50 m below the cliff top; the player
  comes from Stormhill. Alabaster Lord spiritspring: south or south-east of the grace.
