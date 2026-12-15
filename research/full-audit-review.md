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
  from the start), "Ancient Dragon Smithing Stone (Fort of Reprimand)" (open decision 9),
  "Bernahl's Bell Bearing" (kill only) and "Regal Omen Bairn" (either/or).

## Open decisions

None of these block a merge. Each one is a choice about structure, naming or convention that the
audit did not make on the owner's behalf.

**Bosses tab**

1. Enemies without a boss health bar are counted as bosses (Elder Dragon Greyoll, Grafted Scion,
   Godskin Noble at the Divine Tower of Liurnia, the Volcano Manor Magma Wyrm and several more).
   They are kept and labelled. Dropping Greyoll alone would make the intro 219 / 175 / 44 instead of
   220 / 176 / 44.
2. The Hinterland Tree Sentinel pair is two checkboxes, while the Altus pair is one.
3. The `great-enemy` tag in the DLC follows no single source; the `boss` tag in the walkthroughs
   also sits on NPC invaders and one-time elites that are not on the Bosses tab.
4. Achievement name "Valiant Gargoyle" (wiki.gg) or "Valiant Gargoyles" (Fextralife).

**Names**

5. Six spirit ashes carry an "Ashes" suffix that is the wiki page title, not the in-game name.
   Renaming resets those six checkmarks.
6. "Revered Spirit Ash (Moorth Shack)": the text now describes an altar; the name still says Shack.
7. Prattling Pates: the wikis capitalise "You're Beautiful" and "My Beloved"; the checklist uses
   sentence case throughout.
8. Link spelling `[[Wandering Mausoleum]]` (10 uses) next to `[[Walking Mausoleum]]` (about 78);
   both resolve.

**Counts**

9. "Ancient Dragon Smithing Stone (Fort of Reprimand)": the evidence leans towards that chest
   holding a Smithing Stone [8]. If so the DLC group has 8 stones, not 9. No step mentions it.
10. A possible second Golden Seed pickup at Mohgwyn Palace (flagged; the section says 43 seeds).
11. Whether the ten Celestial Dews, the three other Volcano Manor letters, and the DLC Irises and
    cross messages should be checkboxes on the Collectibles tab.
12. Whether the five drop-only altered armor pieces get checkboxes, and whether every alterable set
    carries the "also has an (Altered) version" note (about 20 sets lack it).

**Order and grouping**

13. The Rykard group sits before Leyndell although its last steps need the Mountaintops. It now
    says so; moving it to part 4 is the cleaner fix.
14. Wyndham Catacombs: listed under Altus, both wikis file it under Mt. Gelmir.
15. Quests tab: Corhyn/Goldmask and Miriel are out of the "order you meet them" sequence.
16. DLC part 2: Charo's Hidden Grave and Lamenter's Gaol belong after the Jagged Peak altar by
    access. The Scadutree level headers do not match what the route hands out by then.
17. One DLC cookbook step and the Ordina Rotten Duelist sit in a neighbouring group.

**Conventions**

18. "One remembrance buys one reward": six entries state it as `missable`, the others as `note`.
19. Ranni's quest: steps 10 and 18 cover two routes each, so they tick no puppet; step 7 ticks
    "Seluvis's Introduction" although that is only handed out before Radahn.
20. Duplicate links: "Horned Warrior's Sword" is ticked by its guaranteed-drop step and by a later
    farm reminder.
21. The bar-less hippos are named and tagged differently in DLC part 1 and part 2.

**Needs an in-game check** (most carry a `verify` flag)

22. Does Greyoll have a boss health bar; is she west or south of Fort Faroth.
23. Does Blaidd leave a message at the Mistwood Ruins after Radahn.
24. Ensha's cut-off (Fire Giant): one Fextralife sentence, shown without "?" in all five places.
25. Does killing Blaidd early forfeit his sword and armor (flagged on the sword, stated as fact on
    the armor).
26. Latenna: does taking the left medallion half first lose her reward.
27. Kenneth Haight: is the throne-room meeting required (the wikis disagree).
28. wiki.gg's "Red Letter" page says Tanith's reward is still given after Rykard is dead, which
    contradicts the cut-off stated in the Rykard steps.
29. Does the Grand Altar of Dragon Communion also sell the base-game dragon incantations.
30. Freyja's letter, the condition for Moore's seventh cookbook, whether Gostoc's death fails
    Nepheli's quest, and the condition for Rogier's letter: the two wikis differ or only one speaks.

## Re-running the checks

```
python tools/build.py          # validates and writes js/data.js
python tools/coverage.py       # research/coverage.md
python tools/check_links.py --report
```

`research/bosses-crosscheck.md` was corrected in two places (evergaols that need a Stonesword Key;
Greyoll's sources).
