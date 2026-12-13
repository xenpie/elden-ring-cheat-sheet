# Gap-fill report: base game scope

Files edited: `data/walkthrough-1-limgrave.yaml`, `data/walkthrough-2-liurnia.yaml`,
`data/walkthrough-3-caelid-leyndell.yaml`, `data/walkthrough-4-endgame.yaml` (only). The edits keep
each file's CRLF line endings. After the changes, `python tools/coverage.py` lists **no entries at
all** (base game and DLC), and `python tools/build.py --check` reports 0 errors and 0 warnings
(4,840 checkboxes).

Sources:
- the collection tab's own entry (C), which was already cross-checked when that tab was built;
- wiki.gg (WG): API batches in `REFS\work-gapfill-base\wg1.json` and `wg2.json`, cached weapon
  wikitext in `REFS\work-weapons\wg\`, and armor extracts in `REFS\work-armor\wgg_extract.json`;
- Fextralife (FX): `REFS\work-gapfill-base\fx_*.txt` and `REFS\work-armor\fx_extract.json`;
- the Roundtable Hold checklists (RTH) and rainingchain `EldenRing.json` (RC);
- the existing `research/*-crosscheck.md` notes for the weapons, armor and spells tabs.

Rule used for new steps: ids take the next free number in the group, and the step goes where it
belongs in the list. Drop steps carry a `farm:` line. Remembrance trades link both rewards and put
neither in `get`. Merchant bell bearings are optional steps that start with "Optional, end of
playthrough only:" and have a `missable:` line.

## Entries placed (118)

### Walkthrough 1, Limgrave / Weeping Peninsula / Stormveil (23)

| Entry | Where (group / step) | Sources |
| --- | --- | --- |
| Brass Shield, Lordsworn's Shield, Gilded Greatshield | `limgrave-gatefront-ruins` #6 (extended; text, get, farm) | C, WG (four Brass Shield soldiers, three greatshield soldiers, spear knight), FX |
| Dismounter | `limgrave-agheel-lake-north` #4 (extended) | C, WG (4%, Agheel camp 2+2, two between Stormhill and Warmaster's Shack) |
| Forked Hatchet | `limgrave-stormfoot-catacombs` #5 (new) | C, WG (2%; side room after the grace; Murkwater pair) |
| Kalé's Bell Bearing | `limgrave-church-of-elleh` #3 (new, optional) | C, RC, WG/FX (bell bearings drop from the merchant's body) |
| Nomadic Merchant's Bell Bearing [3] | `limgrave-west-merchant` #2 (new, optional; replaces the old note) | C, RC |
| Nomadic Merchant's Bell Bearing [2] | `limgrave-mistwood` #10 (new, optional; replaces note) | C, RC |
| Nomadic Merchant's Bell Bearing [1] | `limgrave-saintsbridge` #4 (new, optional; replaces note) | C, RC |
| Octopus Head | `limgrave-saintsbridge` #5 (new) | C, FX |
| Sun Realm Shield | `limgrave-saintsbridge` #6 (new) | C, WG (2%, two skeletons by the road), FX Skeletons page |
| Knight's Greatsword, Gilded Greatshield, Soldier's Crossbow | `limgrave-warmasters-shack` #8 (new) | C, WG (two greatsword knights in the camp; crossbow soldiers 4%), RTH |
| Scripture Wooden Shield | `limgrave-deathtouched-catacombs` #4 (new) | C, WG (2%, the two skeletons), FX |
| Small Red Effigy | `limgrave-stormhill-north` #2 (extended; same corpse as the Duelist's Furled Finger) | FX, RTH |
| Nomadic Merchant's Bell Bearing [4] | `weeping-castle-morne-rampart` #10 (new, optional; replaces note) | C, RC |
| Red Branch Shortbow | `weeping-tombsward-ruins` #3 (extended) | C, WG (4%; two Pages underground; three on the Moongazing stairs) |
| Bloodstained Dagger | `weeping-minor-erdtree` #4 (new) | C, RTH, FX, WG |
| Spiked Spear | `weeping-witchbane-ruins` #3 (extended) | C, FX (2%) |
| Isolated Merchant's Bell Bearing [1] | `weeping-isolated-merchant` #3 (new, optional; replaces note) | C, RC |
| Weathered Straight Sword, Torchpole | `stormveil-farm` #4 (new) | C, RTH, FX, WG |
| Gostoc's Bell Bearing | `stormveil-later` #3 (new, optional, after Nepheli's last step) | C, RC, FX |

### Walkthrough 2, Liurnia / Raya Lucaria / Caria Manor / Siofra (35)

| Entry | Where (group / step) | Sources |
| --- | --- | --- |
| Swift Glintstone Shard (600), Great Glintstone Shard (2,000) | `liurnia-lake-facing-cliffs` #4 (new "hand in the Academy Scroll" step; old note removed) | C, WG, RTH |
| Nomadic Merchant's Bell Bearing [5] | `liurnia-lake-shore` #4 (new, optional; note removed) | C, RC |
| O, Flame! (6,000), Surge, O Flame! (5,500) | `liurnia-scenic-isle` #5 (new; note removed) | C, WG |
| Volcano Manor Invitation | `liurnia-boilprawn-shack` #3 (Rya now "hands you" it; get + key tag) | C, WG |
| Curved Great Club | `liurnia-temple-quarter` #2 (new) | C, WG (4%) |
| Ash of War: Spinning Strikes | `liurnia-revengers-shack` #1 (comes on Edgar's halberd) | C, WG, RTH |
| Leyndell Knight Set, Golden Greatshield | `liurnia-artists-shack` #2 (extended; Leyndell and Altus farm spots in `farm`) | C, FX (the Artist's Shack knight seems to drop less), WG |
| Lightning Spear (6,000), Honed Bolt (7,000), Electrify Armament (4,000) | `liurnia-artists-shack` #4 (new; note removed) | C, WG |
| Monk's Flamemace | `liurnia-church-of-vows` #1 (extended) | C, WG (4%) |
| Glaive | `liurnia-church-of-vows` #6 (new) | C, WG, FX (4%) |
| Miriel's Bell Bearing | `liurnia-church-of-vows` #7 (new, optional) | C, RC, FX |
| Mausoleum Knight Set, Eclipse Crest Greatshield (Knight's Greatsword also named) | `liurnia-black-knife-catacombs` #4 (new) | C, FX, WG |
| Mausoleum Soldier Set, Ash of War: Shield Bash | `liurnia-raya-lucaria-crystal-tunnel` #4 (new, East Gate Bridge Trestle grace) | C, RTH, WG |
| Cuckoo Knight Set, Cuckoo Greatshield, Raya Lucarian Foot Soldier Set | `liurnia-bellum-highway` #4 (new) | C, WG (Cuckoo Knight and Raya Lucaria Foot Soldier pages), FX |
| Nomadic Merchant's Bell Bearing [6] | `liurnia-bellum-church` #4 (new, optional; note removed) | C, RC |
| Curved Club, Albinauric Shield | `raya-lucaria-academy-gate-town` #5 (new) | C, WG (2% each) |
| Isolated Merchant's Bell Bearing [2] | `raya-lucaria-main-gate` #5 (new, optional; note removed) | C, RC |
| High Page Set | `raya-lucaria-church-of-the-cuckoo` #7 (new) | C, FX |
| Glintstone Cometshard (12,000), Star Shower (10,000) | `raya-lucaria-schoolhouse-classroom` #6 (new; note removed) | C, WG |
| Queen of the Full Moon Set | `raya-lucaria-rennala` #5 (new trade + Enia step; replaces the old note) | C, WG, FX |
| Raya Lucarian Soldier Set | `caria-manor-gardens` #5 (new, phantom soldiers past Manor Lower Level) | C, FX |
| Weathered Map | `caria-manor-pidia` #1 (linked, price 600, get, map tag) | C, WG (600 runes), FX (Pidia, then the Husks) |
| Abandoned Merchant's Bell Bearing | `siofra-worshippers-woods` #6 (new, optional; note removed) | C, RC |
| Fur Set | `siofra-worshippers-woods` #5 (extended) | C, WG (1.5%), FX |

### Walkthrough 3, Caelid / Dragonbarrow / Nokron / Altus / Gelmir / Leyndell (32)

| Entry | Where (group / step) | Sources |
| --- | --- | --- |
| Banished Knight's Shield | `caelid-cathedral-of-dragon-communion` #3 (extended; get added) | C, WG |
| Redmane Greatshield | `caelid-impassable-greatbridge` #3 (new) | C, FX, WG (Fort Gael and Smoldering Wall spots go in `farm`) |
| Starscourge Greatsword, Lion Greatbow, General Radahn Set | `caelid-redmane-castle` #12 (new trade + Enia step) | C, WG, FX |
| Radahn Foot Soldier Set | `caelid-redmane-castle` #13 (new, post-festival) | C, WG |
| Putrid Crystalians (boss) | `dragonbarrow-sellia-hideaway`: link is now `[[Putrid Crystalian Trio\|Putrid Crystalians]]` | bosses tab |
| Blackflame Monk Set | `dragonbarrow-divine-tower` #5 (new) | C, FX |
| Spiked Palisade Shield | `dragonbarrow-deep-siofra-well` #4 (new) | C, WG |
| Iron Spear, Inverted Hawk Towershield | `nokron-city` #6 (new) | C, WG (Fallen Hawks Soldier table: 2% / 1%) |
| Shaman Set | `nokron-hallowhorn` #7 (new) | C, WG, FX (disagree, see verify) |
| Winged Greathorn, Ancestral Spirit's Horn | `nokron-hallowhorn` #8 (new trade step) | C, WG, RTH |
| Warped Axe | `altus-abandoned-coffin` #8 (new) | C, WG |
| Leyndell Soldier Set, Leyndell Foot Soldier Set | `altus-highway-junction` #8 (new) | C, WG, FX |
| Briar Set | `altus-shaded-castle` #9 (new Enia step) | C, WG, FX |
| Imp Head (Fanged) | `altus-wyndham-catacombs` #4 (new) | C, FX, WG (0.5%) |
| Black Dumpling | `volcano-manor-prison-town` #9 (new) | C, FX (five outside the Guest Hall), WG |
| Blasphemous Blade, Rykard's Rancor | `volcano-manor-rykard` #8 (new trade step) | C, WG, RTH |
| Duelist Set, Battle Hammer | `leyndell-west-rampart` #4 (new; gone after Maliketh) | C, WG (4%), FX |
| Lord's Heal (8,000), Lord's Aid (2,500) | `leyndell-fortified-manor` #8 (new) | C, WG |
| Radagon's Rings of Light (7,500) | `leyndell-erdtree-sanctuary` #3 (extended) | C, WG |
| Morgott's Cursed Sword, Regal Omen Bairn, Fell Omen Cloak (12,000) | `leyndell-elden-throne` #5 (new trade + Enia step) | C, WG, FX |
| Imp Head (Long-Tongued) | `shunning-grounds-roadside` #5 (new) | C, FX, WG |
| Ash of War: Braggart's Roar | `shunning-grounds-dung-eater` #6 (extended: comes on Boggart's Iron Ball) | C (ashes tab), WG, quests tab |

### Walkthrough 4, Mountaintops / Snowfield / Haligtree / Farum Azula / endgame (28)

| Entry | Where (group / step) | Sources |
| --- | --- | --- |
| Nox Monk Set | `ainsel-nokstella` #10 (new) | C, FX, WG |
| Lord of Blood's Robe (20,000) | `mohgwyn-mausoleum` #9 (new Enia step) | C, FX, WG |
| Thorned Whip | `mountaintops-catacombs` #5 (new) | C, WG, FX (4%) |
| Giantsflame Take Thee (13,000), Flame, Fall Upon Them (10,000) | `mountaintops-garrison` #10 (new) | C, WG |
| Watchdog's Greatsword | `mountaintops-garrison` #8 (new) | C, WG (8%) |
| Monk's Flameblade | `mountaintops-garrison` #9 (new) | C, WG (4%) |
| Veteran's Set | `mountaintops-sol` #12 (new Enia step) | C, WG, FX |
| Sanguine Noble Set | `snowfield-west` #5 (extended; old verify resolved, see below) | C, WG, FX |
| Albinauric Bow, Blue Silver Set | `snowfield-ordina` #7 (new) | C, WG (4%; three seated archers south of the grace), FX |
| Mausoleum Foot Soldier Set | `snowfield-ordina` #8 (new) | C, FX (south of the Apostate Derelict), WG |
| Envoy's Greathorn | `haligtree-canopy` #7 (new) | C, WG, FX (2%) |
| Iron Greatsword | `haligtree-town` #6 (new) | C, WG (4%) |
| Royal Knight Set | `haligtree-town` #7 (new Enia step) | C, WG, FX |
| Haligtree Soldier Set, Haligtree Foot Soldier Set | `haligtree-elphael` #11 (new) | C, FX (two of each by the Prayer Room grace), WG |
| Rotten Crystal Spear, Rotten Crystal Staff | `haligtree-drainage` #10 (new) | C, WG (8%) |
| Haligtree Crest Greatshield | `haligtree-drainage` #11 (new) | C, WG (4%, one specific knight) |
| Malenia's Set | `haligtree-drainage` #12 (new Enia step) | C, WG, FX |
| Ancient Dragons' Lightning Spear (8,500), Ancient Dragons' Lightning Strike (10,000) | `farum-azula-beastgrave` #6 (new) | C, FX, WG (price dispute, see below) |
| Beastman's Curved Sword, Beastman's Jar-Shield | `farum-azula-beastgrave` #7 (new) | C, WG (2% each) |
| Warrior Jar Shard | `farum-azula-lift` #3 (named in the `missable:` line only: killing Alexander before the duel drops it instead of the Shard; not recommended, no `get`) | C, WG (RTH wrongly says it comes from finishing the questline) |
| Maliketh's Set | `farum-azula-bosses` #4 (new Enia step) | C, WG, FX |
| Elden Lord Set | `ashen-capital-throne` #5 (new Enia step) | C, WG, FX |

## Requests from the coordinator (done)

1. **Whole-set `get` replaced with the pieces actually given.** This applies when a set's pieces come
   from different places, because the site ticks every piece of a set that is named in `get`.
   - `church-of-elleh` #1: Kalé sells only four pieces of the Chain Set (Chain Coif, Chain Armor,
     Gauntlets, Chain Leggings).
   - `weeping-minor-erdtree` #3: the Guardian Mask, Garb, Bracers and Greaves (the Full Bloom garb
     comes only from the Leyndell Guardians).
   - `weeping-witchbane-ruins` #3: the Marionette Soldier Helm and Armor (the Birdhelm comes from
     Avionettes).
   - `stormveil-farm` #1: the Commoner's Garb and Shoes.
   - `stormveil-farm` #2: the Banished Knight Gauntlets and Greaves. FX says the Stormveil knights
     drop the *Altered* helm and armor; the plain helm comes from the Cathedral knight, the plain
     armor from the Castle Sol spectral knights.

   I checked every set `get` I added against `armor.yaml`'s `parts`, and each one comes whole from a
   single source:
   - The foot-soldier sets (Raya Lucarian, Radahn, Leyndell, Haligtree, Mausoleum) list only their
     unique helm and tabard (or only the tabard). The shared Foot Soldier Gauntlets and Greaves
     belong to the Godrick Foot Soldier Set.
   - The High Page Set lists only the hood and clothes.
   - All the other sets drop or sell whole from one enemy type or from Enia.
2. **Paintings renamed** to the Collectibles tab's exact names, in both the links and the `get`
   entries: Homing Instinct Painting, Prophecy Painting (two steps), Champion's Song Painting,
   Flightless Bird Painting, and Sorcerer Painting (walkthrough-4 Castle Sol; its unlinked follow-up
   step was renamed too).
3. **Remembrance rewards removed from `get`.** `roundtable-after-godrick` #2 no longer `get`s the
   Axe of Godrick and Grafted Dragon. Its text now links the Walking Mausoleum and says "one use per
   mausoleum".
   - No other step in the four files had trade rewards in `get`.
   - Rennala's trade moved from a note into its own step (`raya-lucaria-rennala` #5).
   - The walkthrough-4 remembrance boss steps already linked both rewards inline. Their `note:` now
     carries the Walking Mausoleum duplication sentence: Astel, Fortissax, Mohg, Fire Giant,
     Malenia, Placidusax, Maliketh and Godfrey.
   - I left the Elden Remembrance note unchanged, because I could not confirm that a mausoleum can
     duplicate it.

## Disputes (resolved by majority unless a verify was added)

- **Bloodstained Dagger:** RTH, FX and C say 4%, WG says 2%. Used "about 4%".
- **Weathered Straight Sword:** RTH, FX, C and WG's Commoner page say 2%, WG's item page says 4%.
  Used 2%.
- **Lordsworn's Shield:** WG says 2%, FX says 1.5%. This stays a tie, so I added a `verify` on the
  Gatefront step.
- **Ancient Dragons' Lightning Strike:** FX, C and SegmentNext say 10,000 runes, WG says 10,500.
  Used 10,000.
- **Redmane Greatshield spot:** FX and C give the mounted knight north-west of the Impassable
  Greatbridge; WG gives Fort Gael and the Smoldering Wall camp. These don't contradict each other,
  so all three spots are listed.
- **Warped Axe:** RTH cites a Stormveil Omen. WG, FX and C don't list Stormveil, so RTH was ignored.
- **Sanguine Noble invader drop:** RTH lists Bloodrose, FX the set. Both are right: WG's enemy table
  has the set as a sure drop plus Bloodrose as a chance drop. I removed the old `verify` on
  `snowfield-west` #5 and the text now names both.
- **Warrior Jar Shard:** RTH says you get it by completing Alexander's questline. WG and C say it
  drops only if Alexander is killed early. Used WG and C.
- **Albinauric archers near Ordina:** WG says "south and south-east" of the grace, `armor.yaml` says
  "south-west". The step says "just south".
- **Regal Omen Bairn:** WG says the Enia trade also costs 5,000 runes. No second source confirms
  this, so it is left out.
- **Raya Lucarian Foot Soldier Set:** the sources only say "camps throughout Liurnia / Bellum
  Highway", with no exact farm spot. The step says that and nothing more.

## Verify flags

Added (5):
- `walkthrough-1` `limgrave-gatefront-ruins` #6: Lordsworn's Shield drop chance.
- `walkthrough-2` `liurnia-black-knife-catacombs` #4: whether Mausoleum escorts vanish once the
  mausoleums are down.
- `walkthrough-2` `liurnia-raya-lucaria-crystal-tunnel` #4: same question.
- `walkthrough-4` `snowfield-ordina` #8: same question.
- `walkthrough-3` `nokron-hallowhorn` #7: the Shining Horned Headband. WG says 1.5% from any shaman;
  FX says one shaman always drops it.

The three Mausoleum flags mirror the `verify:` already on the armor tab.

Removed (1): `walkthrough-4` `snowfield-west` #5 (Sanguine Noble drop, resolved above).

## Not placed

None. Every base-game entry from the start of this pass (118) is now linked in a walkthrough step.

## Problems noticed in files I do not own (not changed)

- **`data/weapons.yaml`, Bloodstained Dagger `farm`:** puts Hermit Village in "[[Liurnia of the
  Lakes]]". Hermit Village is on Mt. Gelmir (reached from the Primeval Sorcerer Azur grace).
- **`data/quests.yaml` (~line 220):** links the Warrior Jar Shard only in a section `note`.
  `coverage.py` does not count section notes, which is why the shard showed up as a gap.
- **`data/armor.yaml`, Blue Silver Set `farm`:** "south-west of the Ordina grace" disagrees with WG
  ("south and south-east").
- **In my own file, not changed because it is unverified:** `walkthrough-2` `liurnia-bellum-church`
  #3 puts the Nomadic Merchant on "the slope down west of the church". The Collectibles entry for
  Nomadic Merchant's Bell Bearing [6] says under the rock overpass to the north. Worth a check.
