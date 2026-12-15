# Full audit review (branch `review/full-audit`)

A second, independent pass over all 17 data files: is every statement correct, are the steps in a
sensible order, and is anything missing. Nothing here is on `main`; the branch was cut from `main`
at `a329473`.

## Summary

- About 970 findings were raised by read-only reviewers. Each one was checked again against
  Fextralife and wiki.gg before anything was changed. Roughly 880 were applied (about half of them
  in a corrected form), 52 became a `verify` flag because the wikis disagree or only one states the
  fact, 10 were rejected as wrong, and 26 are structural questions left for the owner (section
  "Open decisions").
- No list entry was missing, renamed or removed. The item lists (weapons, armor, talismans, spells,
  ashes, spirits, upgrades, collectibles, bosses, achievements) match the wiki category lists.
  The farming tab gained 7 entries.
- The step pages gained 52 new steps (items and one-off events that no step mentioned, plus
  optional farm steps for drop-only gear) and 4 steps moved to the group where they happen.
- All checks pass: build 0 errors / 0 warnings, coverage 0 gaps, wiki links 0 broken.

## Method

1. **Review (read-only).** The data was cut into 59 slices. One reviewer per slice compared every
   entry with both wikis; further reviewers read across files (same fact stated in two tabs, route
   order, missable cut-offs, DLC flags, counts in intros and group titles).
2. **Verify and apply.** A second agent per slice re-read the sources for every finding and logged
   a decision: APPLY, APPLY-MODIFIED, VERIFY-FLAG, REJECT, DEFER, or NOT-MINE (belongs to another
   slice; forwarded as a follow-up). Three passes were run until the follow-ups dried up.
   Rule for edits: a fact goes in only when both wikis agree, or one states it and the other does
   not contradict it; otherwise the entry gets a `verify` flag naming the disagreement.
3. **Link pass.** Every list entry that no step awards (`get`) was matched against the steps.
4. **Mechanical checks** before and after: the three repo tools plus scripts comparing the working
   tree with `main` (removed or renamed ids, content swapped between ids, tag and DLC-flag
   consistency between a step and the entries it awards).

Ids were treated as frozen: no step was renumbered and no list entry renamed, so saved checkmarks
survive (exceptions listed below).

The per-finding record (what was decided, what changed, which source) is in
`research/full-audit/<file>-decisions.md`, one file per data file, about 1,200 rows in total.

## Numbers

| Check | `main` | this branch |
|---|---|---|
| `tools/build.py` | 4,879 checkboxes, 0 errors, 0 warnings | 4,938 checkboxes, 0 errors, 0 warnings |
| `tools/coverage.py` (list entries no step page mentions) | 0 | 0 |
| `tools/check_links.py` | 3,281 targets, 0 broken | 3,297 targets, 0 broken |
| Steps whose tags do not match the entries they award | 11 | 0 |
| DLC-flag mismatches between step and awarded entry | 0 | 0 |
| `missable` fields | 326 | 424 |
| `verify` flags (shown with "?" in the UI) | 90 | 121 |
| Weapons no step ticks | 59 | 28 |
| Armor pieces no step ticks | 60 | 0 |
| Talismans no step ticks | 3 | 3 |
| Spells no step ticks | 20 | 19 |
| Ashes of War no step ticks | 9 | 4 |
| Spirit ashes no step ticks | 1 | 3 |
| Upgrade items no step ticks (of 321) | 242 | 2 |
| Collectibles no step ticks (of 475) | 114 | 14 |

The rise in `verify` flags is intended: these are statements that turned out to rest on one wiki
only, or on which the wikis contradict each other. The text of each flag says what is unclear.

## What changed

**Wrong or imprecise facts.** The bulk of the edits. Typical cases:

- Wrong place or route: e.g. "Golden Seed (Siofra River)" named the wrong grace; "Milady" described
  the route to a different chest; the Caria Manor "Red Wolf" was called a field boss (it is a strong
  one-time enemy); "Battlemage Hugues" and "Imp Seal: Forsaken Ruins" sat in the wrong region
  section.
- Wrong trigger or timing: D's Twinned Set and Rogier's items in the Roundtable Hold, the Bell
  Bearing Hunter at the Warmaster's Shack, Blaidd's reward at the Forlorn Hound Evergaol, Moore's
  answer and the Forager Brood Cookbooks, Queelign's Prayer Room Key.
- Wrong drop kind: the two Rotten Duelists in the Consecrated Snowfield give guaranteed one-time
  drops (was a farm step); the Fort Laiedd Fire Prelate drops the altered chest piece, not the
  normal one; the Belurat swamp Horned Warrior drops his sword guaranteed.
- Vague directions replaced by ones you can follow ("on a corpse next to a broken pillar" and
  similar).

**Missables.** 98 more `missable` fields than before: cut-offs that a step or entry did not state (Radahn
festival, capital burning, Miquella's Great Rune breaking, NPC deaths, invasion windows), and
cut-offs that one tab stated and another did not. A few were removed or turned into a `note`
because the item is not actually lost (e.g. Patches at Scenic Isle).

**Order.** In 19 groups the steps were reordered to match the path you actually walk (ids kept).
The larger ones: `gelmir-hermit-village`, `gelmir-campsites`, `volcano-manor-temple`,
`haligtree-canopy`, and the quest sections `rya-tanith-bernahl` and `ranni`.

**Missing content.** 52 new steps, among them: Lost Ashes of War pickups, two Blessings of Marika,
Cracked Pots in Stormveil, the Kenneth Haight Golden Seed, Gowry's end of quest, the Tarnished Pack
invader in the Goldmask quest, Hornsent's and Ansbach's optional DLC steps, the Abductor Virgins
boss step, and about 25 optional farm steps for gear that only drops from enemies (see "Links").

**Consistency.** The same fact stated in several tabs now reads the same way (cut-offs, prices,
counts in intros and group titles, link spelling, item names with accents).

## Saved checkmarks

A step's key is `page:group.id`; a list entry's key is `page:slug-of-name`.

- **No list entry changed its key.** Two entries moved to another section, which does not affect
  the key ("Battlemage Hugues", "Imp Seal: Forsaken Ruins").
- **Four steps changed group and therefore key** (a tick on the old key is lost):

  | Old key | New key | Step |
  |---|---|---|
  | `liurnia-scenic-isle` 4 | `liurnia-malefactors-evergaol` 3 | Fire Monks' Prayerbook camp |
  | `liurnia-scenic-isle` 5 | `liurnia-malefactors-evergaol` 4 | Handing in the prayerbook |
  | `forbidden-lands-tower` 2 | `forbidden-lands-lift` 2 | Flamedrake Talisman +1 |
  | `mountaintops-sol` 11 | `haligtree-canopy` 8 | Black Flame's Protection from Gideon |

- 39 steps kept their key but were rewritten substantially (same subject; checked by script that no
  step's content was swapped onto another step's id).

## Links from steps to list entries (`get`)

Convention used (it matches what `main` already did): a step links an entry only when the step is
about obtaining exactly that entry.

- **Named gear.** 59 weapons, 60 armor pieces and a handful of others were not ticked by any step.
  Where a step already handed out the item, the link was added. Gear that only drops from enemies
  got its own optional farm step right after the place where the enemy first appears, so ticking a
  pickup step never ticks a drop you may not have.
- **Deliberately not linked** (you tick these by hand on their tab):
  - Either/or rewards: 28 weapons, 19 spells, 4 Ashes of War and 2 talismans bought with a
    remembrance or the Heart of Bayle, and the three Seluvis puppets. Linking them would tick both
    choices.
  - "Warrior Jar Shard" (only if you kill Alexander early instead of finishing his quest).
- **Location-keyed counted items** (Golden Seeds, Sacred Tears, Memory Stones, Scadutree Fragments,
  Revered Spirit Ashes, Dragon Hearts, Ancient Dragon Smithing Stones, Lost Ashes of War, Larval
  Tears, Cracked and Ritual Pots, Imp Seals and the like). On `main` the steps mention these but
  almost none tick the matching entry on the Upgrades or Collectibles tab (356 entries unticked).
  A separate commit on this branch adds 344 such links to 313 steps, each matched by location
  ("Golden Seed (Fort Haight)" to the step that picks up the seed at Fort Haight), plus two short
  steps for imp seals that only a group note described (Deep Siofra Well lift, Dragon Temple Lift).
  It is its own commit so it can be dropped if the two tabs should stay hand-ticked.
  What is left unticked: "Golden Seed (Keepsake)" and the twelve starting gestures (you have them
  from the start), "Ancient Dragon Smithing Stone (Fort of Reprimand)" (parked, see below),
  "Bernahl's Bell Bearing" (kill only) and "Regal Omen Bairn" (either/or).

## Decisions taken by the owner

The open questions of the audit were put to the owner one by one. The outcome is applied in the
last commit on this branch (4,972 checkboxes, 0 errors, 0 warnings, 0 coverage gaps, 0 broken links).

**Rules**

- **boss** (step tag) = the enemy has an entry on the Bosses tab, i.e. a source lists it as a boss,
  with or without a health bar. New step tags: **elite** = strong one-time enemy that no source
  lists as a boss; **invader** = NPC fight that is not on the Bosses tab (invasion, red-sign
  invasion, hostile or duelling NPC). 108 steps moved from `boss` to one of the two, 33 untagged
  steps gained one. Bar-less enemies already on the Bosses tab stay there.
- Entries carry the in-game name; our own location labels must point to the right place.
- `missable` means a cut-off, not a choice: the six remembrance-choice entries now use `note`.
- A step ticks only what it awards; either/or routes are separate steps.
- DLC section headers show a tally: the Scadutree and Revered Spirit Ash blessing levels on entering
  and leaving the section if everything on the route so far was picked up.

**Changes**

- Bosses: the Hinterland Tree Sentinels are one "Tree Sentinel Duo" checkbox (219 total, 43 DLC);
  `great-enemy` removed from Ancient Dragon-Man; Wyndham Ruins and Catacombs bosses listed under
  Mt. Gelmir.
- Renamed (checkbox ids change): six spirit ashes lose the "Ashes" suffix (Kristoff, Engvall, Oleg,
  Hugues, Tricia, Ogha); "Revered Spirit Ash (East of Moorth Ruins)"; Prattling Pate "You're
  Beautiful" and "My Beloved". "Walking Mausoleum" is used everywhere.
- New checkboxes: ten Celestial Dews, two Letters from Volcano Manor, Red Letter, two Irises of
  Grace, two Irises of Occultation, eight DLC messages and notes (Collectibles); five drop-only
  altered armor pieces (Armor, 621 pieces). 55 sets gained the "(Altered) version" note.
- Route: the Rykard group moved to part 4 after the Juno Hoslow contract; Wyndham Catacombs moved
  to Mt. Gelmir; Charo's Hidden Grave and Lamenter's Gaol moved behind the Grand Altar of Dragon
  Communion; Corhyn/Goldmask follow Enia and Miriel follows Thops on the Quests tab. Groups keep
  their ids, so no checkmark is lost by these moves.
- Steps with a new key: Antiquity Scholar's Cookbook [1] (`rauh-base-entry` 2 to
  `rauh-temple-town-ruins` 7); the Ordina Rotten Duelist (new `snowfield-ordina` 9); Ranni's quest
  steps 28 to 31 (Seluvis's Introduction, Dung Eater Puppet, the two puppets on Pidia's body).
- Pidia's quest step ticks the same purchases as the walkthrough step.

**Notes on the applied decisions**

- The two Hinterland Tree Sentinels each drop a Blessing of Marika; only the runes are shared.
  The merged entry says so.
- Named hostile humanoids that are not on the Bosses tab (Moongrum, Preceptor Miriam, Chief Guardian
  Arghanthy, Maleigh Marais, Logur, Moonrithyll, Kood, Wego, Salza, Devonia, Madding Hand) are tagged
  `invader`; `elite` would also be defensible for some.
- Not added as checkboxes: "Note: Sealed Spiritsprings" (bought from Moore; base-game bought notes
  are not tracked either) and the automatic DLC tutorials.
- Fire Prelate Armor (Altered) did not get its own checkbox: the wikis disagree on whether it can be
  altered.

## Checked against the game files

The installed game (build 25827938) was read with a small extractor; text, item lots, shops, map
placements and event scripts were exported to the ignored `gamedata/` folder (never committed, the
data is copyrighted). Objects of the "dummy" kind in the map files are never loaded by the game and
were left out; several apparent extra items turned out to be such leftovers.

**Settled**

- Names: every entry on the weapons, armor, talismans, spells, ashes, spirits and upgrades tabs
  matches the game text. Corrected: the ten paintings carry their title in quotes, the two Prattling
  Pates are lowercase ("You're beautiful", "My beloved"), the gesture is "Grovel For Mercy".
- Counts match for every counted item: Golden Seeds (43 in the world plus the keepsake), Sacred
  Tears 12, Scadutree Fragments 50, Revered Spirit Ashes 25, Ancient Dragon Smithing Stones 13 + 9,
  Somber Ancient Dragon Smithing Stones 15, Celestial Dew 8 + 2, Larval Tears, Memory Stones,
  Dragon Hearts, Deathroot, Seedbed Curses, pots, Perfume Bottles, Lost Ashes of War, crystal tears.
- "Ancient Dragon Smithing Stone (Fort of Reprimand)" exists: a chest 40 m east of the grace.
- Mohgwyn Palace has one Golden Seed; its two pickup spots share one item and one flag.
- Greyoll has no boss health bar and no boss name text; she lies west-north-west of the Fort Faroth
  grace.
- Imp statues: 35 seals, key counts as listed (both Elphael statues take one key, Gaol Cave two).
- The Fort of Reprimand Iris of Occultation is a guaranteed drop of the Omenkiller there.
- Celestial Dew: Nokron has three (the third in the ruin with the Clarifying Horn Charm +1), the
  Ainsel River one; the Night's Sacred Ground one lies north-east of the grace.
- Fire Prelate Armor: no alteration recipe exists; the altered piece is a drop only.
- Sword of Light and Sword of Darkness: Rauh only gives Light, Fog Rift Catacombs only Darkness,
  the Ruins of Unte either.
- Ashen Capital: Blessing of the Erdtree is not lost (the same spot then gives it together with
  Erdtree Heal), the Ritual Shield Talisman corpse stays, the Flamedrake Talisman +1 lies outside
  the capital map; the East Capital Rampart Seedbed Curse is gone and the Roundtable-copy one moves.
- Drop rates and prices: Lordsworn's Shield 2%, Weathered Straight Sword 2%, Shining Horned
  Headband guaranteed from the one shaman, Ancient Dragons' Lightning Strike 10,000, Silver Grooved
  Shield 2,000; Comet is in a chest; the second Mohgwyn Stonesword Key exists.

**Settled from the event and dialogue scripts**

- Volcano Manor: the manor cannot be joined after Rykard dies. A letter that has appeared stays on
  the table after his death and its contract and reward still work; a later letter only appears
  after Tanith has rewarded the previous contract in person. Eruption and Assassin's Gambit only
  need you to have joined (Bernahl or his bell bearing). Bernahl's drops, bell bearing included,
  lie at the Warmaster's Shack if Rykard dies before you join. His Farum Azula invasion needs
  either one talk in the manor after Rykard or his death (killed at the shack, or Rykard beaten
  before you joined); his request is not needed. Patches does not vanish.
- Jarburg attack: five rests or loads of the village after Jar-Bairn's poacher line; Alexander's
  Wailing Dunes dialogue is not involved.
- Fia's set lies there after a plain reload. Iji adds the crest once you serve Ranni. Latenna's
  Apostate Derelict step is lost if the left medallion half is taken first. Pest Threads needs the
  prosthesis given. Spirit Jellyfish Ashes are lost when the Erdtree is burned. Blaidd's message
  at the Mistwood Ruins exists. Varré's sign survives Mohg; Morgott's rune can still be restored
  after Maliketh. Blaidd's gear is placed at Ranni's Rise even if he was killed earlier.
  Millicent's signs unlock with the prosthesis.
- Mausoleum escorts: only the Weeping Peninsula and Deeproot Depths escorts are removed when their
  mausoleum falls. Seven Walking Mausoleums, five with a bell; the two bell-less ones cannot copy
  the two newest remembrances.
- Placements: Shield of Night is a second pickup; Funereal Night lies east-south-east of the Outer
  Wall Battleground grace; the Errant Sorcerer house is at the north-west end and holds the altered
  robe; the Iris of Occultation tree spirit is the northern one; no Horned Warrior guards the Rauh
  West altar; the Charo Tibia Mariner has no boss health bar.
- Shadow of the Erdtree: burning the Sealing Tree changes no quest. The cut-off for Dane, Freyja
  and the Golden Lion Shield is accepting the summons to fight Leda's group in Enir-Ilim. Dane's
  Hat only comes from the duel. Moore's Bell Bearing appears at Main Gate Cross after an invasion
  kill. Jolán has a sign at the Cerulean Coast dragon. Count Ymir takes no scrolls; the Grand
  Altar only offers DLC incantations.
- Base game NPCs: Finger Snap is awarded automatically if Kalé dies. Killing Gostoc does not fail
  Nepheli's quest. Ensha's cut-off is burning the Erdtree. Nerijus and Henricus have no
  Limgrave-boss condition. The Margit commoner has no cut-off. Yura's academy sign needs one talk
  in Limgrave. Edgar's invasion also unlocks through Hyetta's first grape. Rogier's Letter needs
  the "About D" talk.

**Settled afterwards**

- Achievement names: all 42 match the official English names in Steam's own achievement schema
  (the local Steam cache file for the game); the four extra entries are the ending names.
- Dungeon compass directions: the game's table that places dungeon maps on the world map
  (WorldMapLegacyConvParam) only shifts them, it has no rotation, and dungeons with several
  reference points show 0 degrees. Directions inside the Shadow Keep and the other dungeons stand.
- Sealed spiritspring to Scaduview Cross: five sealed spiritsprings exist in the DLC. This one is
  on the cliff above Bonny Village, about 180 m north-east of the Moorth Highway, South grace; its
  stone stack stands about 40 m east-south-east of the spring. The plateau it leads to runs
  south-east to the cross (wildlife placed along it at matching height).

- Sealing Tree: burning it changes no questline. Leda leaves Highroad Cross (talismans, Storehouse
  signs) once she has spoken to you in Enir-Ilim past the Cleansing Chamber Anteroom grace;
  accepting her summons sign removes Freyja, Ansbach, Thiollier and Dane and ends Moore's question.
  Either answer to Moore makes him leave Main Gate Cross after a rest.

**Still open**

- The Ring and Ring of Miquella gestures for players without the pre-order: the copy is awarded
  by a flag no script sets (it comes from the game program) and needs online co-op. A fresh
  character on the owner's account (both pre-orders) has both gestures from the start; the
  co-op route could not be tested.
- Whether the second Mohgwyn Golden Seed spot is really empty after a rest or reload (reported
  by guides, not tested).
- Apart from the play test below, everything here is read from files, not seen in play.

**Play test by the owner (2026-12-15)**

Done on a test character built from a copy of the owner's save (level raised, graces and three
quest flags set with a save library; game started offline without anti-cheat).

- Mohgwyn Golden Seed: both spots could be looted in one visit, so a second seed exists. Both
  spots are now checkboxes of their own (43 seed checkboxes, 44 seeds in the world), each with
  the warning not to rest, travel, die or quit in between.
- Nokstella Larval Tear: the hanging Silver Tear was killed with a crossbow from the doorway;
  the body sank down and the Larval Tear lay on the floor at once. The warning is removed.
- Dung Eater Puppet: with the potion flag set and Seluvis dead through Ranni's quest, his body
  still opened the puppet shop and sold the Dung Eater Puppet for 5 Starlight Shards (the two
  basic puppets were listed as sold out). The quest state was set by flags, not played.

**Follow-up checks (2026-12-15)**

- Reverse cut-off check for Collectibles, Gestures and Upgrades: 147 entries without a warning
  whose only source is a script award or an NPC were listed; most are boss rewards, merchants'
  bell bearings (obtained by killing) and items whose text already gives every outcome. Six
  warnings were missing and are added: the Volcano Manor Invitation (Rya leaves Liurnia once you
  join the manor through Tanith; the manor-join line sets the flag that moves her), and
  Varré's three items and Sellen's two key items if the NPC is killed first.
- Killing a friendly NPC: every listed item awarded in dialogue was compared with the item lots
  that share its pickup flag. Items with a second copy (the NPC's drop or body) survive a kill:
  bell bearings, worn armor and weapons such as the Nagakiba, Royal Greatsword, Iron Ball,
  Devourer's Scepter, Millicent's Prosthesis, Irina's Letter, the Beast Eye. Gifts without a
  second copy are lost; the rule and the main examples are now in quest-safety rule 1 on the
  quests page. Whether a given NPC can be damaged at all was not checked.
- Links without map position: 70 links to boss rewards were checked through the boss's defeat
  flag and the map whose script sets it; 350 links to NPC gifts and event rewards through the
  maps where the awarding dialogue or event runs. Mismatches by name (11 and 76) were read by
  hand: quest steps that do not name the region, and false hits of the number search. No wrong
  placement found. Shop items were only checked loosely (many are also pickups elsewhere).
- Extra farm spots: for the 179 item entries with a farm tip, the enemy placements were compared
  with the spot named. Only nine have a placement in an earlier region, and none is better: the
  listed spots are already early-game, or have the higher drop rate (Vulgar Militia weapons:
  4% in Dragonbarrow against 2% in Liurnia). Nothing added.

## Planned checks against the game files

Agreed with the owner on 2026-12-15. Tools and extracted data are in the ignored `gamedata/`
folder (`gamedata/AGENT_BRIEF.md` describes them). Tick these off here as they are done.

1. **Reverse completeness** (done): every item the game can give through a placement, drop, shop
   or script reward was compared with the lists. Nothing is missing: weapons 485, armor pieces 637,
   talismans 154, Ashes of War 116, sorceries and incantations 213, spirit ashes, crystal tears,
   remembrances, Great Runes and key items all match. Deliberately not listed: ammunition (29
   kinds found or sold), altered armor that is made with Alter Garments (83 pieces), the merchants'
   "Note:" items and the tutorial "About ..." notes (the owner confirmed on 2026-12-15 that
   these stay out). Items named in the files without any source
   are cut content (Millicent's and the Brave's sets, Deathbed Smalls, crafted bone arrows).
2. **Source check for every list entry** (done for weapons, armor, talismans, spells, Ashes of War
   and spirit ashes; 1,365 entry texts): every stated price and drop rate matches the tables. The
   texts were compared with the real placements by six Sonnet subagents; after checking their
   findings against the full data, six corrections remained (Aristocrat Boots drop from both noble
   kinds, Shaman furs and leggings are 4%, Consort's Trousers are also sold by the Hermit Merchant,
   the Divine Beast Warrior stands west of Spiral Rise and one more is in Belurat, Auriza Hero's
   Grave belongs to the Capital Outskirts). Caveats: the community labels in the tables are wrong
   in places (Thops' shop is labelled Seluvis, Nox Monk and Swordstress are swapped), so labels
   are no evidence; the upgrades, collectibles and walkthrough pages were not part of this check;
   shop rows 600000+ and 1600000+ (unlabelled, e.g. Longsword 600) are opened by no dialogue
   script found and were treated as unused.
3. **All cut-off statements** (done 2026-12-15): all 411 `missable:` warnings were traced
   against the event and dialogue scripts by six Opus subagents (reports in the ignored folder
   `gamedata/work/agent-cut/result-*.md`). About 290 were confirmed, about 110 were wrong or
   incomplete, 5 undetermined. Every correction was re-read against the cited script lines (by
   the main session or by a second Opus subagent) before it was applied. Main groups: Volcano
   Manor (what must have happened before Rykard is Tanith's in-person reward, the Letter to
   Patches/Bernahl, Diallos' second Hold talk, Rya's Amnion), Moore's three answers and what each
   removes, Thiollier, Igon's Drake Hunt (Furled Finger, not the summon), the Hornsent Grandam
   (Divine Beast Head), Hyetta/Edgar, Corhyn's Immutable Shield talk, and several warnings that
   turned out not to be cut-offs (Sitting Sideways at the Hold, Gostoc's stone via his Bell
   Bearing, altered Twinned armor, Finger Snap, mausoleum armor, Agheel and Nerijus).
   The reverse direction was done for the six item tabs only: items whose only source is an NPC
   or invader and that carry no warning were listed and reviewed (invaders Ghiza, Vyke, Okina,
   Anastasia, Sanguine Noble, Leontiel have no cut-off; Shabriri appears regardless of Yura;
   Count Ymir is invincible until his boss fight). The reverse check for collectibles and
   upgrades and the kill losses were done afterwards (see "Follow-up checks").
4. **Mutually exclusive rewards** (done 2026-12-15): the either/or rewards confirmed by the
   check-3 tracers are Millicent's two talismans, Alexander's shards, the two potion puppets,
   Sellen's or Jerren's side, Hornsent/Leda and Leda/Ansbach, Queelign, Jolan, the Dragon
   Communion Priestess, the Heart of Bayle and the remembrances (25 remembrances, 51 rewards,
   10 duplication points per journey: 7 mausoleums and 3 DLC coffins, confirmed by the ten
   duplication menus in the dialogue scripts). A search for item lots that share a pickup flag
   but give different listed items found no further pair (the unused "Gideon boss drop" lots
   102860-102864 are not what the boss awards). Two journeys are enough for every item if the
   opposite choice is taken each time (Leda twice in one journey, Hornsent in the other); the
   three ending achievements need three journeys or a save backup. The list is now a note on
   the last walkthrough step. Either/or choices made purely in dialogue cannot be found
   mechanically; this rests on the tracers' reading of the quest scripts.
5. **Walkthrough links** (done 2026-12-15): 1,133 `get:` links whose item has an exact placement
   (pickup or enemy position) were compared with the step's area and text; 170 did not match by
   name and were reviewed by hand: all are naming differences between the step title and the
   nearest grace (e.g. the Elder's Hovel items lie 180 m below the Fort of Reprimand graces).
   No wrong placement found. The links to NPC gifts and boss rewards, which have no map
   position, were checked by owner afterwards (see "Follow-up checks").
6. **Thiollier's leaving triggers** (done with check 3): the Golden Hippopotamus, the Church
   District and the Fissure Depths have no script role. He leaves at a rest after you tell him
   St. Trina's whereabouts, or after his "heading south" line, which follows a talk after the
   charm broke plus two rests or reloads near him.

## Navigation check

Whether every walkthrough step says where to go was checked on 2026-12-15: 1,749 steps, 353
findings, 337 applied from the map coordinates. See `research/navigation-check.md`, which also
lists the spots that still need a look in the game.

## Re-running the checks

```
python tools/build.py          # validates and writes js/data.js
python tools/coverage.py       # research/coverage.md
python tools/check_links.py --report
```

`research/bosses-crosscheck.md` was corrected in two places (evergaols that need a Stonesword Key;
Greyoll's sources).
