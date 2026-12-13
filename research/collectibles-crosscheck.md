# collectibles.yaml – cross-check report

Page `collectibles` ("Collectibles & Key Items"), base game + Shadow of the Erdtree.
Validation: `python tools/build.py --check data/collectibles.yaml` → **420 checkboxes, 0 errors, 0 warnings**.

## Sources used

All facts come from read-only local copies (REFS) plus a few batched wiki.gg API calls. Every sentence is in my own words.

- **Roundtable Hold (RTH)** checklists: `bell_bearings.yaml`, `cookbooks.yaml`, `scrolls_prayerbooks.yaml`,
  `stonesword_keys.yaml`, `paintings.yaml`, `pots_bottles.yaml`, `tools.yaml`, `landmarks.yaml`, plus `quests.yaml`,
  `walkthrough.yaml` and the docs text for quest-item steps.
- **scripterswar / RainingChain `EldenRing.json`**: categories *Key Items* (140), *Cookbooks* (104), *Bell Bearings* (62), *Info Items* (93, used for the maps).
- **Fextralife (FX)**: category tables *Bell Bearings, Cookbooks, Key Items, Tools, Info Items, Maps, Map Fragments, Paintings, Stonesword Key*;
  item pages for every pot/bottle, every imp-seal reward, the map fragments, several bell bearings and key items
  (Imbued Sword Key, Seedbed Curse, Royal House Scroll, Duelist's Furled Finger, White Cipher Ring, Keep Wall Key, Iji's Confession, Erdtree Codex, Burial Crow's Letter, Asimi's Husk).
- **wiki.gg (GG)**: category member lists (*Bell Bearings, Cookbooks, Key Items, Keys, Quest Items, Tools, Whetblades, Scrolls, Prayerbooks, Maps, Paintings, Containers, Info Items*) and the wikitext of every item page used (batched API calls),
  plus the *Scrolls & Prayerbooks*, *Paintings*, *Imp Statue* and *Sellia, Town of Sorcery* pages.

Work files (dossiers, page copies and the eight YAML parts the page was assembled from) are in `REFS\work-collectibles\`.

## Counts per section per source

| Section | collectibles.yaml | RTH | RainingChain | FX | GG |
|---|---|---|---|---|---|
| maps (fragments) | 24 (19 base + 5 DLC) | – | 24 (Info Items) | 24 | 24 (cat. Maps) |
| maps (single-spot maps/clues) | 9 (4 base + 5 DLC) | – | in Info Items | Info Items | Info Items |
| bell-bearings | 62 (52 base + 10 DLC) | 62 | 62 (10 DLC) | 62 | 63 = 62 + the "Bell Bearing" overview page |
| cookbooks | 104 (59 base + 45 DLC) | 104 | 104 (45 DLC) | 104 | 109 = 104 + 2 Deserter's Cookbooks (network test only) + overview/duplicate pages |
| scrolls-prayerbooks | 11 (3 scrolls + 8 prayerbooks) | 11 | in Key Items | 11 | 3 + 8 |
| key-items | 115 (95 base + 20 DLC) | 42 in `tools.yaml` (tools only) | 140, of which 20 deliberately not used (see Scope) | 131 table rows (incl. upgrade materials) | Keys 13, Quest Items 40, Whetblades 5 – all covered except Stonesword Key, Deathroot, Heart of Bayle, Iris of Grace/Occultation |
| imp-seals | 35 seals / 47 keys | 34 seals / 46 keys | – | 35 (adds the second seal in Giant-Conquering Hero's Grave) | Imp Statue page agrees |
| paintings | 10 (7 base + 3 DLC) | 10 locations + 10 rewards | in Info Items | 10 | 10 |
| pots-bottles | 50 (20 Cracked, 10 Ritual, 10 Perfume Bottle, 10 Hefty Cracked) | 50 (same split) | – | item pages: same split | Containers: same 4 types |
| **Total** | **420** | | | | |

The gestures section (order 80) is owned by another author (`collectibles-gestures.yaml`).

## Scope decisions

- **Not in key-items, because another page owns them:** Stonesword Key, Golden Seed / Sacred Tear, Memory Stone, Talisman Pouch, Larval Tear, Deathroot, Celestial Dew, Dragon Heart, Great Runes, Crystal Tears, Lost Ashes of War, **Whetstone Knife and the 5 whetblades** (`upgrades.yaml` has a whetblades section; I removed my 6 copies after the full build showed them as ambiguous), **Heart of Bayle** (in `upgrades.yaml` with the remembrances, removed for the same reason), Sellia's Secret.
- **Not included:** Keep Wall Key, Iji's Confession, Erdtree Codex, Burial Crow's Letter, Asimi's Husk (all cut content / unobtainable per their FX pages; GG also marks the Keep Wall Key as unavailable), Spectral Steed Regalia (Tarnished Edition only), Deserter's Cookbooks (network test), craftable DLC tools (Spritestone, Call of Tibia, Glinting Nail, etc.: made from cookbooks), Iris of Grace / Iris of Occultation and Memory of Grace (not unique collectibles), Golden/Silver Horn Tender, Phantom Finger, and the info notes and letters that are not quest items (Rogier's Letter is an FX *Info Item*, so it is left out; `quests.yaml` references it in a `get`).
- **Rock Heart** is listed (a unique DLC tool, also the reward of the Domain of Dragons Painting) because `dlc-2.yaml` gets it.
- Items with several sources got one entry each: Academy Glintstone Key ×2, Imbued Sword Key ×4 (incl. Castle Ensis), Shabriri Grape ×3, Seedbed Curse ×6, Dectus/Haligtree medallion halves, and every pot/bottle.
- Unalloyed Gold Needle: one checkbox that describes all three states (broken → repaired → restored), following GG's single page.

## Discrepancies and how they were resolved

1. **Imp seal count:** RTH lists 34 seals and 46 keys. FX (Cranial Vessel Candlestand page) adds a second seal in Giant-Conquering Hero's Grave (a hall above the flamethrower room). GG agrees. Result: **35 seals, 47 keys**. Key counts per seal (Gaol Cave 2, Stormveil cellar 1, each Elphael seal 1, Deep Siofra Well lift 2, Dragon Temple Lift 2) agree in RTH and the FX dungeon/reward pages.
2. **DLC imp seals:** none in RTH (dlc), FX Stonesword Key page or GG. The section note says so.
3. **Stonesword Key merchants:** FX's Stonesword page calls the Mountaintops seller a "Nomadic Merchant"; RTH says Hermit Merchant. FX's own Bell Bearings page and RTH both put Hermit Merchant's Bell Bearing [2] there, so it is the **Hermit Merchant**. For the Liurnia Isolated Merchant, RTH says "inside the South Raya Lucaria Gate" and FX says "near the Main Academy Gate". It is the same merchant (below the Main Academy Gate, reached through the sealed south-gate portal), and the note follows the bell-bearing entry.
4. **Lord of Blood's Favor (soaked):** my first draft named only the Chapel of Anticipation. GG lists that spot plus Vyke's maiden at the **Church of Inhibition**, and RTH's quest uses the Church of Inhibition. Both are now named.
5. **Imbued Sword Key (Sellia):** the GG item page says a Sellia Under-Stair chest guarded by a Twinsage; FX says a north-east building behind a barrier opened by lighting the tower braziers. GG's Sellia town page has both details, so they are consistent and merged.
6. **Imbued Sword Key (Raya Lucaria):** FX says the east side of the rooftops; GG says rooftops north-west of the Debate Parlor grace. I kept "academy rooftops, north-west of the Debate Parlor grace" (on a corpse, per FX).
7. **Seedbed Curses:** FX and GG agree on 6 sources (5 needed). Boggart's curse depends on his quest (`missable`); the East Capital Rampart curse is lost after Maliketh (FX). The Leyndell "copy of the Roundtable Hold" curse moves outside after the Erdtree burns (FX), which is in a `note`.
8. **Tonic of Forgetfulness:** FX says after giving Rya the Serpent's Amnion; GG says after defeating Rileigh and advancing Rya's quest. Both conditions apply, so both are stated.
9. **Mending Rune of Perfect Order:** RTH docs say Goldmask hands it over; the RTH checklist says it is taken from his corpse. The wording is neutral ("take the rune from him").
10. **Dectus Medallion (Right):** FX "eastern tower via ladder" and GG "tower just past the shed" describe the same spot.
11. **Moore's Bell Bearing:** FX says the invasion after killing two Forager Brood also drops it; GG says it does not → `verify`.
12. **Ancient Dragon Apostle's Cookbook [4]:** FX/RTH say a rooftop past a dragon; GG says a collapsing round building near the Dragon Temple Lift grace → `verify`.
13. **Cookbook prices:** prices are only given where FX and GG agree (Armorer's [3] 2,000; Nomadic Warrior's [5] 1,500; Missionary's [1] 1,000, [2] 800, [7] 7,500). Others are left without a price.
14. **Nomadic Warrior's Cookbook [6]:** RTH and GG both say the lower level under the main stairs; that location is used.
15. **Forager Brood Cookbooks:** all 7 are marked missable ("lost if Moore dies first"), per FX and GG.
16. **Bondstone:** GG says an illusory wall near the Rauh Ancient Ruins, East grace; FX/RTH describe a drop-down spot west along the northern edge → `verify`.
17. **Domain of Dragons Painting:** only GG describes the route, and its two pages disagree (north-east vs north-west of the Main Gate Plaza grace). The text avoids a direction and is flagged `verify`.
18. **Southern Shore map:** FX "south of Cerulean Coast grace" and GG "north of Cerulean Coast Cross" are the same stele; both landmarks are used.
19. **Twin Maiden Husks fallbacks** (Spirit Calling Bell 100, Crafting Kit 500, Flask of Wondrous Physick 500): only GG mentions them → each is a `verify`.
20. **Page titles vs in-game names:** FX titles base maps "Map (Limgrave, West)" etc., so names keep the in-game "Map: …" form with `wiki:` overrides. DLC maps use FX's "Map: …" pages. Other FX titles that differ from the in-game name, and their overrides: "Two Fingers Prayerbook" (no apostrophe), "Kale's Bell Bearing" (no accent), and the Prattling Pates ("Prattling Pate Hello" etc., no quotes; "You're Beautiful", "My Beloved"). For paintings, FX titles have no quotes ("Homing Instinct Painting") while GG uses quotes; FX is followed. `[n]` in names is converted to `(n)` by `js/app.js`, so bracketed cookbook and bell-bearing names need no override.
21. **Gold vs Golden Sewing Needle:** GG has pages under both names; FX and the in-game name are "Gold Sewing Needle".
22. **Cracked Pot keepsake:** RTH and FX agree that it removes the Southern Caelid merchant's pot and 2 of the 4 Auriza Side Tomb pots. Those entries carry a note.

## Remaining `verify` items (7)

- Moore's Bell Bearing – invader drop (FX vs GG).
- Ancient Dragon Apostle's Cookbook [4] – exact spot (FX/RTH vs GG).
- Spirit Calling Bell, Crafting Kit, Flask of Wondrous Physick – Twin Maiden Husks fallback stock (GG only).
- Bondstone – illusory wall vs drop-down (GG vs FX/RTH).
- Domain of Dragons Painting – route direction (GG only, self-contradicting).

## Notes for the integrator (other files, not changed)

- Running `python tools/build.py --check` **without file arguments** also rebuilt `js/data.js` (once, by mistake). Every later full check used `--out` into the scratchpad. The bundle is generated, so the next real build overwrites it.
- `get` names in other files that do not resolve against this page:
  - `walkthrough-2-liurnia.yaml` uses FX titles `Map (Liurnia, East)`, `Map (Liurnia, North)`, `Map (Liurnia, West)`, `Map (Siofra River)`; my items are named `Map: …` per the assignment (with those titles as `wiki:`). `walkthrough-3` uses `Map: Caelid`, which resolves.
  - `walkthrough-1`, `walkthrough-4` and `dlc-*` use GG-style quoted painting names (`"Homing Instinct" Painting`, `"Domain of Dragons" Painting`, …); this page uses FX titles without quotes.
  - Bare `Academy Glintstone Key` / `Imbued Sword Key` cannot resolve because the assignment asks for one entry per source ("Imbued Sword Key (Four Belfries)" etc.).
  - `Rogier's Letter` (`quests.yaml`) is an FX Info Item and is not on this page.
- `Heart of Bayle`, the Whetstone Knife and the whetblades now exist only in `upgrades.yaml`.
- **Still ambiguous, by assignment:** the 15 Smithing-Stone Miner's / Somberstone Miner's / Glovewort Picker's / Ghost-Glovewort Picker's Bell Bearings are also items in `farming.yaml` (sections `smithing-stones`, `gloveworts`). My assignment explicitly asks for them in `bell-bearings`, so they stay; the integrator should decide which page keeps the checkbox.
