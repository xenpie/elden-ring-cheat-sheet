# Cross-check: walkthrough part 4 (endgame, base game)

File: `data/walkthrough-4-endgame.yaml` (sections 190-280: `ainsel`, `lake-of-rot`, `moonlight-altar`,
`deeproot`, `mohgwyn`, `forbidden-lands`, `mountaintops`, `snowfield`, `haligtree`, `farum-azula`,
`ashen-capital`). The file has only `page: walkthrough` / `kind: steps` at the top. The page header
belongs to another author.

Validation: `python tools/build.py --check data/walkthrough-4-endgame.yaml` reports 240 checkboxes and
one error, "no file defines a 'title' for this page". That error is expected, because the header rule
leaves the title out of this file. Checked together with a stub header
(`REFS/work-walk4/stub_header.yaml`, which only adds `title:`), the result is **0 errors, 0 warnings**.

## Sources used

| Key | Source | Local copy |
| --- | --- | --- |
| RTH | Roundtable Hold checklists (GPL, used only for facts; every sentence is rewritten) | `REFS/rth/`, flattened in `REFS/work-walk4/rth_flat.txt`, per section `rth_<section>.txt`, quests `rth_quests.txt` |
| RC | rainingchain EldenRing.json (items per map location, merchants) | `REFS/rainingchain/`, extract `REFS/work-walk4/rc_items.txt` |
| FX | Fextralife location pages (fetched for this task) plus the Fextralife walkthrough and game progress route | `REFS/work-walk4/fx/*.trim`, `REFS/web/fx_walkthrough.txt`, `REFS/web/fx_game_progress_route.txt` |
| WG | eldenring.wiki.gg wikitext (batched API calls) | `REFS/work-walk4/wg/items1.json`, `batch2.json`, `batch3.json` |
| CD | Community NPC-order docs | `REFS/docs/16jVGtEtZQ9ookfixWzaM-qYFHm6qvfESDyfsueTzUcE.txt` (main), others for Fia and Ranni |
| WP | wow-pro 100% guide (rune-farming remark only) | `REFS/web/wowpro_100.txt` |

Fextralife pages fetched: Ainsel River Well, Ainsel River, Ainsel River Main, Uhl Palace Ruins,
Nokstella Eternal City, Lake of Rot, Grand Cloister, Moonlight Altar, Cathedral of Manus Celes, Lunar
Estate Ruins, Chelona's Rise, Moonfolk Ruins, Ringleader's Evergaol, Deep Ainsel Well, Deeproot Depths,
Mohgwyn Palace, Mohgwyn Dynasty Mausoleum, Forbidden Lands, Grand Lift of Rold, Divine Tower of East
Altus, Mountaintops of the Giants, Zamor Ruins, Stargazers' Ruins, Castle Sol, Giant-Conquering
Hero's Grave, Giants' Mountaintop Catacombs, Spiritcaller Cave, Guardians' Garrison, Church of Repose,
Flame Peak, Forge of the Giants, First Church of Marika, Heretical Rise, Lord Contender's Evergaol,
Shack of the Lofty, Hidden Path to the Haligtree, Consecrated Snowfield, Ordina, Yelough Anix Tunnel,
Yelough Anix Ruins, Cave of the Forlorn, Consecrated Snowfield Catacombs, Apostate Derelict,
Albinauric Rise, Miquella's Haligtree, Elphael, Crumbling Farum Azula, Leyndell Ashen Capital, plus
the item pages Dragon Heart, Golden Seed, Lost Ashes of War, Deathroot and Seedbed Curse.

wiki.gg pages read: Golden Seed, Larval Tear, Stonesword Key, Dragon Heart, Lost Ashes of War, Seedbed
Curse, Envoy Crown, Elden Stars, Blade of Calling, Pest's Glaive, Crimsonwhorl Bubbletear, Endings,
Melina, Forge of the Giants, One-Eyed Shield, Beastman's Cleaver, Imp Head (Elder), Silver
Mirrorshield, and a title-existence check of every `get:` name (198 names).

## Counts per section

"Steps" counts the checkboxes in this file. RTH counts the keyword-filtered lines in
`rth_<section>.txt`, which include achievements, armor pieces and some unrelated hits, so they are
only a rough guide. RC counts the item and boss entries on the matching rainingchain map pages,
leaving out regular smithing stones and gloveworts. FX counts the Fextralife location pages read.

| Section | Order | Groups | Steps | RTH lines | RC entries | FX pages |
| --- | --- | --- | --- | --- | --- | --- |
| ainsel | 190 | 4 | 22 | 38 | 46 | 5 |
| lake-of-rot | 200 | 3 | 11 | 13 | 16 | 2 |
| moonlight-altar | 205 | 2 | 6 | 16 | 4 | 7 |
| deeproot | 210 | 3 | 19 | 29 | 21 | 1 |
| mohgwyn | 220 | 2 | 14 | 36 | 16 | 2 |
| forbidden-lands | 230 | 3 | 8 | 20 | 7 | 3 |
| mountaintops | 240 | 7 | 51 | 127 | 61 | 15 |
| snowfield | 250 | 5 | 34 | 73 | 50 | 10 |
| haligtree | 260 | 4 | 30 | 86 | 20 | 2 |
| farum-azula | 270 | 5 | 28 | 78 | 19 | 1 |
| ashen-capital | 280 | 3 | 17 | 116 | 9 | 1 |
| **total** | | **41** | **240** | | | |

Coverage check: a script compared every RC item name for these map pages (and the three merchants'
stock) against the YAML text. Every RC entry is covered, either by name or by its set name (Traveling
Maiden, Black Knife, Drake Knight, Traveler's, Vagabond Knight). Ammo in the merchant lists was left
out on purpose.

## Discrepancies and how they were resolved

1. **Larval Tears in Nokstella:** FX route says two, RTH and WG list three Giant Silver Tears.
   Resolution: three (two sources). WG's warning that the hanging tear can become unreachable is
   added as a note.
2. **Alabaster Lord (scope said "verify"):** this enemy is in the Lake of Rot (Alabaster Lord's
   Sword, RTH + FX), not at the Moonlight Altar. There is a second, non-boss Alabaster Lord in
   Yelough Anix Tunnel. Both are placed accordingly.
3. **Dragonkin Soldier:** two different enemies. The Dragonkin Soldier of Nokstella (Ainsel River,
   Frozen Lightning Spear, achievement) is in the `ainsel` section. The Lake of Rot Dragonkin Soldier
   (field boss, Dragonscale Blade, 58,000 runes) is in `lake-of-rot`.
4. **Hidden Path to the Haligtree (scope said "verify where it belongs"):** RTH files it under
   "Forbidden Lands", FX and RC under the Consecrated Snowfield. The path is only reachable with the
   secret medallion on the Grand Lift of Rold and leads into the Snowfield, so it is the first group
   of `snowfield`. The Forbidden Lands lift step points to it.
5. **Forbidden Lands merchants:** none exist (FX). Only the Finger Reader Crone, who offers lore, is
   mentioned in the section note.
6. **Golden Seed locations** (RTH, WG and FX use different wording):
   - Mountaintops ravine seed: RTH "ravine between Minor Erdtree and Heretical Rise", WG "by the
     frozen river leading to Freezing Lake", FX "frozen river, east, first right". These agree.
   - Flame Peak seed: RTH "NE of Foot of the Forge", WG "south of Giants' Gravepost", FX "north
     from Foot of the Forge". These agree, and the text uses both landmarks.
   - Snowfield seed: RTH "south of Inner Consecrated Snowfield", WG "NE of Consecrated Snowfield
     grace", FX "on the road north of the first grace". These agree (between the two graces).
   - Mohgwyn seed: RTH "middle of the lake, surrounded by giant birds", WG "blood lake east of
     Mohgwyn Palace". FX had grouped it with Cookbook [24] on the south-east cliffs. The seed and the
     cookbook are now separate. The cookbook position comes from RTH ("edge of the cliffs past the
     swamp"). FX's remark about a second, mutually exclusive seed by the statue was found in only one
     source and was left out.
   - Farum Azula: two seeds (RTH, WG). The seed south-east of Dragon Temple Rooftop is confirmed. The
     other is described as "Dragon Temple" (RTH/WG) and as "upper lift area next to a Rune Arc" (FX).
     It is placed in the lift group with a `verify`.
   - Elphael Putrid Tree Spirit seed: in WG and FX but not in RTH. Kept (two sources).
7. **Dragon Hearts:** Borealis gives 1 (RTH, WG, FX First Church page). Theodorix gives 3 (RTH, WG).
   Adula gives 3 (RTH, FX). The Moonlight Altar dragons give 3 (RTH, FX).
8. **Elden Stars:** WG "ant cave west of Great Waterfall Crest after climbing a root" and RTH "root
   north-west to a cave" agree.
9. **One-Eyed Shield:** RTH has no location. FX (Guardians' Garrison page) and WG both say it drops
   from Chief Guardian Arghanthy. Kept.
10. **Giant-Conquering Hero's Grave imp seals:** RTH's seal list has only one (Flame, Protect Me), but
    RTH's weapon list and FX place the Cranial Vessel Candlestand behind a second imp statue. The text
    asks for two keys.
11. **Beastman's Cleaver:** RTH says "two found near the Dragon Temple Lift", which reads like
    pickups. WG shows these are enemies with a 2% drop chance. Written as a `farm:` step.
12. **Rotten Staff:** both sources name the walkway Avatar as the source but disagree on its type
    (Putrid vs Erdtree Avatar). Written neutrally, with a `verify`.
13. **Erdtree's Favor +2:** RTH says "on a dead tree / branch jutting out of the ground", FX says
    "half-buried rubble". The text uses RTH's wording. The route (back via the Forbidden Lands lift)
    agrees in both.
14. **Map: Consecrated Snowfield:** WG "north of Inner Consecrated Snowfield, across the frozen river",
    FX "ride to the frozen lake". These agree.
15. **Map: Mohgwyn Palace:** WG "north-west of the Dynasty Mausoleum Entrance grace", FX "ruin before
    the Entrance grace stairs". These agree.
16. **Mohgwyn waygate position:** FX says "north of Yelough Anix Ruins, past the Sanguine Noble,
    north-east". Written as "north of Yelough Anix Ruins, past the Sanguine Noble invasion".
17. **Remembrance trades:** the Blood Lord gives Mohgwyn's Sacred Spear or **Bloodboon**, not
    "Bloodboon Ritual" (RTH, and the WG title check). The Fire Giant gives Burn, O Flame! or
    **Giant's Red Braid**: RTH writes "Giant Red Braid", but WG has only the possessive title. The
    Naturalborn gives Bastard's Stars (a flail) or Ash of War: Waves of Darkness.
18. **Item names checked against WG titles:** "Flame, Protect Me" (with the comma; RC drops it),
    "Zamor Ice Storm" (FX adds "(Spell)"), "Blackflame Monk Amon" (WG redirects the "Ashes" form),
    "Cleanrot Knight Finlay", `Prattling Pate "My beloved"`, `"Sorcerer" Painting` (link target
    `Sorcerer Painting`), "Imprisoned Merchant's Bell Bearing". The Mohgwyn merchant is linked as
    [[Imprisoned Merchant]], because WG has no "Nomadic Merchant (Mohgwyn Palace)" page.
19. **Star Fist and Cane Sword** appear in FX's Ashen Capital item list, but RTH places both in the
    Royal Capital or its Colosseum. They belong to the Leyndell author and are not in this file.
    Golden Order Principia, Erdtree Bow and the Erdtree Sanctuary Celestial Dew stay obtainable
    after the ash (FX). They are only mentioned in the section note, so they do not get duplicate
    checkboxes.
20. **Forge of the Giants / burning:** FX and WG agree that the burning ends Melina's questline and
    that Leyndell turns to ash only after Maliketh. FX's extra warning about Corhyn/Goldmask is
    backed by RTH and CD, so it is a `missable`. The Nepheli part is in FX only, so it is a `verify`.
21. **Morgott's Great Rune after Maliketh:** CD claims it is lost. FX says the Forbidden Lands, its
    lift and the tower route remain. Kept as a `verify` with "restore it before Farum Azula to be
    safe".
22. **Rune farming in Mohgwyn:** WP and CD both describe the area as a rune-farming spot. Only a
    general note is given, with no rune numbers.
23. **Ending achievements:** RTH lists three ending achievements (Elden Lord, Age of the Stars, Lord
    of Frenzied Flame). WG lists six endings and the Miquella's Needle cure. The save-backup tip is
    written around both.
24. **Fia sequence and D's twin:** RTH and CD agree: Champions, reload, Cursemark, reload,
    Fortissax, rune, then D's twin if he got the Twinned armor, then Fia's Set. Fia's Set has hood
    and robe only (RTH armor list).
25. **NPC steps in other authors' regions** were left out but referenced in notes: Blaidd and Iji at
    Ranni's Rise after the Dark Moon Greatsword, Gowry's Shack after Millicent, Jarburg for
    Alexander's Innards (kept in the same step because it is the reward handoff), and Malenia's Great
    Rune at the Isolated Divine Tower.

## Remaining `verify:` items (12)

1. `deeproot` / `deeproot-nameless` #1: Mausoleum Knight/Soldier armor drop chances and piece list.
2. `mohgwyn` / `mohgwyn-lake` #6: Stonesword Key "south end of the area with many Giant Crows". RTH
   does not name the region; it is placed in Mohgwyn.
3. `mohgwyn` / `mohgwyn-mausoleum` #5: whether killing Mohg removes Varré's invasion sign.
4. `forbidden-lands` / `forbidden-lands-tower` #3: whether Morgott's Great Rune can still be restored
   after Maliketh.
5. `mountaintops` / `mountaintops-flame` #8: FX-only warning that Nepheli's questline locks at Farum
   Azula.
6. `snowfield` / `snowfield-south` #8: Rotten Duelist drop chances.
7. `snowfield` / `snowfield-west` #5: Sanguine Noble drop (Bloodrose per RTH vs Sanguine Noble Set per
   FX).
8. `haligtree` / `haligtree-canopy` #4: exact spot of the Envoy Crown (WG only).
9. `haligtree` / `haligtree-elphael` #9: Putrid vs Erdtree Avatar for the Rotten Staff.
10. `haligtree` / `haligtree-drainage` #3: whether the red-sign (betray Millicent) path also gives the
    Unalloyed Gold Needle.
11. `farum-azula` / `farum-azula-lift` #2: whether the lift-area Golden Seed is RTH/WG's "Dragon
    Temple" seed.
12. `farum-azula` / `farum-azula-rooftop` #2: whether the lightning dragon south of the rooftop drops
    the Ancient Dragon Smithing Stone (RTH yes, FX silent).

## Notes for the integrator

- `get:` names follow the in-game names. Maps use the `Map: <Region>` form, and armor obtained
  complete uses the set name (Prisoner Set, Crucible Tree Set, Twinned Set, Fia's Set, War Surgeon
  Set, Traveling Maiden Set, Vagabond Knight Set, Zamor Set, Fingerprint Set, Black Knife Set, Night's
  Cavalry Set, Traveler's Set, Drake Knight Set, Malformed Dragon Set, Beast Champion Set, All-Knowing
  Set, Goldmask's Set). Partial sets list pieces (Hoslow's pieces, White Reed pieces, Okina Mask,
  Haligtree Knight Helm). If the tab authors use other spellings, `build.py` will warn about unknown
  `get` names once their files exist.
- Generic counted items (Golden Seed, Sacred Tear, Larval Tear, Stonesword Key, Dragon Heart,
  Deathroot, Ancient/Somber Ancient Dragon Smithing Stone, Lost Ashes of War) are linked in the text
  but never listed in `get`. Seedbed Curses (several copies) are treated the same way.
