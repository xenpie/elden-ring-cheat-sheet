# Cross-check: walkthrough part 2 (Liurnia, Raya Lucaria, Caria Manor, Siofra)

File: `data/walkthrough-2-liurnia.yaml`. The top of the file holds only `page: walkthrough` and
`kind: steps`, because another author owns the page header.

| Section id | Order | Title | Groups | Steps | `verify` |
| --- | --- | --- | --- | --- | --- |
| `liurnia` | 60 | Liurnia of the Lakes | 44 | 125 | 1 |
| `raya-lucaria` | 70 | Academy of Raya Lucaria | 11 | 43 | 0 |
| `caria-manor` | 80 | Caria Manor and Three Sisters | 6 | 27 | 1 |
| `siofra` | 90 | Siofra River | 5 | 14 | 0 |
| `liurnia-later` | 95 | Liurnia: Return Visits | 3 | 15 | 0 |
| **Total** | | | 69 | **224** | **2** |

`liurnia-later` is an extra section inside the allowed range of 55-99. It holds the steps that take
place in these regions but only unlock after later chapters: Radahn, the Altus Plateau, Volcano
Manor, the Fingerslayer Blade from Nokron, and the end of Ranni's questline. Each group note says
when to come back. Without this section, those steps would sit in the wrong place in the global order.

## Validation

- `python tools/build.py --check data/walkthrough-2-liurnia.yaml` gives 224 checkboxes and one
  error, "no file defines a 'title' for this page". That error is expected, because the page header
  belongs to another author.
- When the file is checked together with a stub header (`REFS/work-walk2/header.yaml`, which only
  adds `title:`), the result is **0 errors, 0 warnings**.
- `--check` on all four walkthrough files together gives 0 errors and 0 warnings. That run has no
  duplicate section or group ids.
- `python tools/build.py --check data/*.yaml` checks every data file and reports 4752 checkboxes,
  0 errors and 0 warnings. Every `get:` name in this file resolves to an item on a list page.
  Note: `--check` with no file arguments runs a full build and rewrites `js/data.js`, so name the
  files explicitly. Four kinds of item have spot-specific names on the list pages, and the file uses those
  names:
  - `Cerulean Crystal Tear (Liurnia)` and `Ruptured Crystal Tear (Liurnia)`
  - `Academy Glintstone Key (Smarag)` and `(Church of the Cuckoo)`
  - `Imbued Sword Key (Four Belfries)` and `(Raya Lucaria)`
  - `Map: Liurnia, East/North/West` and `Map: Siofra River`, with the text links pointing to the
    Fextralife `Map (…)` pages

  Following the brief, counted items stay out of `get`. Those are Golden Seeds, Sacred Tears, Memory
  Stones, Larval Tears, Stonesword Keys, Dragon Hearts, Deathroot and Lost Ashes of War.

## Sources used

| Key | Source | Local copy |
| --- | --- | --- |
| RTH | Roundtable Hold checklists: walkthrough, quests and item lists. GPL, so they were used for facts only and every sentence was rewritten | `REFS/rth/`; extracts in `REFS/work-walk2/rth_walk.txt`, `rth_quests.txt`, `rth_items_liurnia.txt` |
| RC | rainingchain EldenRing.json: items per map location, NPC unique items | `REFS/rainingchain/`; extract `REFS/work-walk2/rc_liurnia.txt` |
| FX | Fextralife location pages fetched for this task (56 pages), plus the Fextralife walkthrough and game-progress route | `REFS/work-walk2/fx/*.c.txt`, `REFS/work-walk2/fx_liurnia_main.txt`, `REFS/web/fx_walkthrough.txt`, `REFS/web/fx_game_progress_route.txt` |
| WG | eldenring.wiki.gg wikitext from batched API calls (62 pages, including the merchant inventory pages) | `REFS/work-walk2/wgg/batch1-6.json`, `wgg/inv.json` |
| CD | Community NPC-order docs | `REFS/docs/16jVGtEtZQ9ookfixWzaM-qYFHm6qvfESDyfsueTzUcE.txt`, `11TgZlY-…txt`, `1aq_lDo…txt` |
| TM | Other authors' list files in `data/` (bosses, quests, spells, armor, upgrades, collectibles, gestures). Used only as a consistency check, never as a primary source | `data/*.yaml` |

wiki.gg pages read included these:

- Items and spells: Cleanrot Knight's Sword, Thops's Barrier, Charge Forth, Blessing's Boon, Dragon
  Halberd, Fire Monks' Prayerbook, Black Wolf Mask, Jellyfish Shield, Hoslow's Petal Whip, Frozen
  Armament, Chilling Mist, Hoarfrost Stomp, Vow of the Indomitable, Spectral Lance, Square Off,
  Barbaric Roar, Glintstone Scarab, Lazuli Glintstone Sword, Haima Glintstone Crown, Albinauric
  Ashes, Royal Greatsword, Juvenile Scholar Cap, Companion Jar, Serpent-God's Curved Sword, Magma
  Wyrm's Scalesword, Ripple Crescent Halberd, Red-Feathered Branchsword, Diallos's Mask.
- Seluvis, Pidia and puppets: Seluvis's Potion, the Seluvis and Pidia bell bearings, Dolores /
  Jarwight / Therolina / Nepheli Loux / Dung Eater puppets, Carian Inverted Statue, Iji's Mirrorhelm,
  Preceptor's Big Hat, Snow Witch Hat, Godskin Noble Hood.
- NPCs, enemies and locations: Miriel, Rennala, Juno Hoslow, Pidia, Red Wolf, Royal Grave Evergaol.
- Other: "Resurrection" Painting, plus Merchant & Instructor Inventories (Thops, Miriel, Seluvis
  and puppets, Iji, Pidia, the Isolated, Nomadic and Abandoned Merchants).
- Read from the part-4 author's local copy: Larval Tear, which lists every Larval Tear spot.

## Counts per section per source

These counts are approximate. The sources split regions differently, so the numbers are buckets,
not one-to-one matches.

| Section | This file (steps) | RTH walkthrough steps (keyword-bucketed from parts 5, 6, 7, 9, 11, 12, 21, 22, 24, 25) | RC unique entries (no materials, consumables or enemies) | RC upgrade-item entries | FX location pages |
| --- | --- | --- | --- | --- | --- |
| liurnia | 125 | ~107 (includes Roundtable lines) | 86 | 42 | 42 |
| raya-lucaria | 43 | ~19 | 30 | 3 | 2 + walkthrough chapter |
| caria-manor | 27 | ~29 (most are Ranni/Seluvis dialogue) | 12 | 4 | 5 (Caria Manor, Ranni's Rise, Seluvis's Rise, Three Sisters, Royal Grave Evergaol) |
| siofra | 14 | ~3 (RTH covers Siofra only briefly) | 8 | 14 | 3 (Siofra River, Siofra River Well, Hallowhorn Grounds) |
| liurnia-later | 15 | spread over parts 21-25 | 5 (Renna's Rise, Divine Tower) | 0 | 2 (Divine Tower, Renna's Rise) |

RTH items for the Liurnia area: 454 filtered lines (`rth_items_liurnia.txt`). FX: 56 location pages
in total, including Chapel of Anticipation and Ringleader's Evergaol, which are out of scope here.

## Discrepancies and how they were resolved

1. **Cleanrot Knight's Sword (Stillwater Cave).** RTH lists the sword as a drop from the Stillwater
   boss. WG and the FX location page say the boss drops only the Winged Sword Insignia, and that the
   sword comes from ordinary Cleanrot Knights elsewhere. Resolution: the boss step `get`s only the
   insignia. Note that `data/bosses.yaml` (another author) still lists both items.
2. **Carian Filigreed Crest (Iji).** RTH gives no price and requires helping Blaidd kill Darriwil.
   The WG merchant table gives 5,000 runes, unlocked by "Blaidd sent me" **or** by joining Ranni.
   Resolution: the step uses 5,000 runes and both unlock conditions. `quests.yaml` mentions only the
   Blaidd condition.
3. **Astrologer's Staff price (Liurnia Lake Shore Nomadic Merchant).** The three sources disagree:
   RTH says 600, the WG inventory table ("Nomadic Merchant (South Liurnia)") says 1,000, and
   `weapons.yaml` says 800. The text uses 1,000 from WG, and the step has a `verify`.
4. **Royal Grave Evergaol location.** An early note placed it in the northern lake. WG, FX and the
   boss list put it on the cliffs east of Caria Manor, reached after Loretta, with no key needed.
   Resolution: the step is in the Behind Caria Manor group.
5. **Fallen Ruins crayfish.** The lone Giant Crayfish is a disguised Grafted Scion that drops one
   Larval Tear. RTH, RC and the WG Larval Tear page all count it once. Resolution: one step, no
   second tear.
6. **Ash of War: Charge Forth.** WG says "archway above Land Squirts, north-east of Fallen Ruins".
   RTH says "underside of a bridge north of the Fallen Ruins". This is the same spot. Resolution:
   the step gives both landmarks.
7. **Fire Monk camps.** Fire Spur Me and the Fire Monks' Prayerbook are in the southern camp above
   the Lakeside Crystal Cave (RTH and WG). Flame, Cleanse Me is in the camp south-east of the Church
   of Vows, by the Eastern Tableland grace. `collectibles-gestures.yaml` says Fire Spur Me comes from
   interacting with the braziers in either camp. The file keeps the RTH/WG wording: a body by the
   fire cauldrons in the southern camp.
8. **Thops's Barrier.** These are two separate items. The sorcery lies on Thops's body, and Ash of
   War: Thops's Barrier drops from a scarab that appears at the Church of Irith after he leaves (WG).
   Both are listed.
9. **Dragonkin Soldier and Marika's Scarseal.** An early note put the Dragonkin Soldier in the Siofra
   Aqueduct. FX and WG place him in Siofra River proper, through the east waygate in the ruins just
   south of Worshippers' Woods. FX puts Marika's Scarseal under the waterfall next to him; it is not
   by Below the Well. Resolution: both are now in the Worshippers' Woods group.
10. **Seluvis's Rise Memory Stone.** FX says it is a plain chest up the ladder, with no Erudition
    puzzle. The earlier assumption of a puzzle was dropped.
11. **"Resurrection" Painting.** RTH says the reward spot is a graveyard south-east of the Behind
    Caria Manor grace. WG says a toppled rock pillar on the eastern cliffs, south-south-east of that
    grace. These agree. Reward: RTH and the WG Larval Tear page list the Juvenile Scholar Cap and
    Robe plus a Larval Tear. The WG painting page names only the set and does not contradict the
    tear. Resolution: the step `get`s `Juvenile Scholar Set`, and its text mentions the Larval Tear.
12. **Road's End Catacombs, final chest.** FX says "final chest at the end". RTH and WG-based notes
    add that the last wall is illusory. Resolution: the step says to hit the final wall. The
    catacombs have seven illusory walls in total (FX).
13. **Pidia's puppet after his death.** WG (Pidia page): the Nepheli Loux Puppet if Nepheli drank
    Seluvis's Potion, otherwise Dolores. `quests.yaml` says Dolores only "if the Dung Eater did".
    Resolution: the WG wording is used. The puppet is left out of `get` because it depends on the
    potion choice.
14. **Dolores the Sleeping Arrow Puppet in Seluvis's shop.** WG inventory: 5 Starlight Shards, only
    if Nepheli drank the potion. Free puppet choice: Therolina or Jarwight (RTH, WG). Resolution:
    the step follows WG.
15. **When Blaidd turns hostile.** RTH lists it right after the Lake of Rot (Baleful Shadow) step.
    `armor.yaml`, the CD docs (16jV, 1aq) and the FX route all place it after Ranni receives the
    Dark Moon Ring. Resolution: the group note says "after you give Ranni the Dark Moon Ring".
16. **Blaidd's set.** The Black Wolf Mask is a separate pickup near Seluvis's Rise (WG, `armor.yaml`).
    Blaidd drops only the armor, gauntlets and greaves. Resolution: those three pieces are `get`
    individually, not the set name. `quests.yaml` uses `Blaidd's Set`, which would also tick the
    mask.
17. **Preceptor's Set.** On the armor list, `Mask of Confidence` is a part of this set, but the mask
    comes from the inverted Study Hall, not from Seluvis's body. Resolution: the four pieces on
    Seluvis's body are `get` individually, and the mask is `get` on its own step. `quests.yaml` uses
    the set name.
18. **Frozen Armament.** RTH says "north of Caria Manor". WG says "on the road north-west of the
    Behind Caria Manor grace", and the spells list matches. Resolution: WG wording, and the earlier
    `verify` was removed.
19. **Chilling Mist scarab.** RTH and `ashes.yaml` say "ruins south of Renna's Rise". WG says
    "south-east". Resolution: south-east (WG).
20. **Albus's disguise.** RTH says a pot, bush or tree, depending on the save. FX says a pot.
    Resolution: the step says "usually a pot, sometimes a bush or tree".
21. **Tibia Mariner location.** RTH gives both "south-west of" and "south of" the Carian Study Hall.
    `bosses.yaml` says "between Liurnia Highway North and the Artist's Shack". These are compatible.
    Resolution: "south-west of the Carian Study Hall".
22. **Edgar's grape for Hyetta.** RTH has two warnings: the grape can be lost if Irina was killed or
    if you take the Revenger's Shack grace before Edgar's scene at Irina's body, and a glitch can
    stop the invasion if you rest and leave before he appears. Resolution: both warnings are in the
    `missable` field.
23. **Varré moving to the Rose Church.** The sources give different triggers: Godrick, or the Enia
    talk followed by his First Step message (CD 11TgZ). Resolution: the step says only that he has
    left The First Step. The Limgrave file covers the trigger.
24. **Amber Starlight location.** An early note said "north-east of the Grand Lift of Dectus". RTH,
    `quests.yaml` and the part-3 walkthrough all say north-east of the Altus Highway Junction
    grace. Resolution: the step uses the junction and points to the Altus chapter.
25. **Map: Liurnia, North.** An early draft said "south of the grace". The collectibles list says
    "just south-east". Resolution: south-east.
26. **Ancestor Spirit braziers.** No local source lists all eight brazier positions. FX gives only
    the first one, east of the Siofra River Bank grace, and points to its interactive map.
    Resolution: the step names only the first brazier and the obelisk counter. It does not list
    unconfirmed positions.
27. **Casual Greeting.** The gesture comes from summoning Tragoth against Makar, Radahn or the
    Draconic Tree Sentinel. The part-3 file also `get`s it at Radahn. Both steps `get` it. Ticking
    either one marks the gesture.

## Overlaps with other walkthrough files (scope decisions)

- **Chapel of Anticipation return** (Grafted Scion, The Stormhawk King, Stormhawk Deenh): part 1
  covers this (`stranded-chapel-return`). Here it is only mentioned in the Four Belfries group note.
- **Dark Moon Ring chest** in the Grand Library: part 4 covers it (lake-of-rot). **Ringleader's
  Evergaol** (Black Knife Tiche): part 4 covers it (moonlight-altar). Neither is duplicated here.
- **Companion Jar** (Alexander's Innards to Jar-Bairn): part 4 covers it at Farum Azula. This file
  covers only the earlier Jar-Bairn dialogue and Diallos's death at Jarburg.
- **Siofra Aqueduct** (Valiant Gargoyles and the aqueduct loot) and **Nokron** (Fingerslayer Blade)
  belong to part 3, order 120. **Deep Siofra Well** (Great-Jar) belongs to part 3, Caelid. The Siofra
  section note and the Below the Well step point to them.
- **Boc and the Gold Sewing Needle**: the needle is picked up here (Church of Vows). The East Raya
  Lucaria Gate step says the hand-over can wait. Part 3 covers the Altus Highway Junction /
  East Capital Rampart spots.
- **Rya**: the Liurnia steps are here. The Grand Lift / Lux Ruins pick-up and Volcano Manor are in
  part 3.
- **Hyetta**: her four Liurnia spots are here. The Frenzied Flame Proscription is in part 3.
- **Mottled Necklace**: this file `get`s the base necklace (Four Belfries waygate). Part 3 `get`s
  the +1 version in Nokron.
- **"Changes after Rennala"**: the raya-lucaria note lists rebirth and appearance change (Larval
  Tear, Balled Up gesture), the Enia remembrance trade, the library chest that needs a key from
  Ranni's questline, and the later Sellen/Jerren duel outside the library. No Lunar Estate change
  could be confirmed in the local sources, so none is claimed.

## Remaining `verify` (2)

- `liurnia-lake-shore.1`: the Astrologer's Staff price. The sources say 600, 800 and 1,000 (see 3).
- `caria-manor-behind-the-manor.4`, a Red Wolf field boss behind Caria Manor. Only the RTH boss list
  places it there. WG's Red Wolf page confirms one Red Wolf in Liurnia but gives no position, and
  `bosses.yaml` does not list it.

## Other notes for the team (not changed, outside my files)

- `bosses.yaml`: Cleanrot Knight (Stillwater) still lists the Cleanrot Knight's Sword (see 1).
- `quests.yaml`:
  - The Ranni step 18 puppet condition differs from WG (see 13).
  - Steps 18 and 25 `get` set names that include separately found pieces (see 16, 17).
  - The Iji Filigreed Crest condition gives only the Blaidd route (see 2).
- `collectibles-gestures.yaml`: the Fire Spur Me wording differs (see 7).
- `weapons.yaml`: the Astrologer's Staff price is 800, but the WG table says 1,000 (see 3).
- `ashes.yaml`: Chilling Mist is "south of Renna's Rise", but WG says south-east (see 19).
