# Achievements & Trophies cross-check (data/achievements.yaml)

Result: **42 achievements** + **6 endings** = 48 items, **74 checkboxes** (the four Legendary achievements are
counted through their 30 item sub-checkboxes: 9 armaments, 6 ashen remains, 7 sorceries/incantations,
8 talismans). `python tools/build.py --check data/achievements.yaml`: 0 errors, 0 warnings. **0 `verify` items.**

| Section | Items | Checkboxes |
| --- | --- | --- |
| story-endings | 3 (Elden Lord, Age of the Stars, Lord of Frenzied Flame) | 3 |
| bosses | 30 (9 Silver, 21 Bronze) | 30 |
| collection | 5 (God-Slaying Armament + 4 Legendary with parts) | 1 + 30 |
| other | 4 (Roundtable Hold, Great Rune, Erdtree Aflame, Elden Ring) | 4 |
| endings | 6 | 6 |

## Sources

| Source | Used for | Count |
| --- | --- | --- |
| Steam achievement schema (store page data) | Official English names and descriptions | 42 |
| Fextralife "Trophy and Achievement Guide" | Grades (1 Platinum, 3 Gold, 14 Silver, 24 Bronze), Shadow of the Erdtree note, one-playthrough method, legendary item lists with locations, patch 1.03 note | 42 |
| wiki.gg "Achievements and Trophies" | Grades, Gamerscore, PlayStation names, which fight each boss trophy links to | 42 |
| Roundtable Hold `achievements.yaml` + `legendaries.yaml` | Notes (story/semi-optional/missable), legendary item locations and missable warnings | 42 |
| Fextralife "Endings" page + "Game Progress Route" | Six endings, their conditions, which achievement each grants | 6 endings |
| Other authors' tabs (weapons, talismans, spells, spirits, quests, upgrades) | Consistency of item names and locations | - |

All four lists agree on the same 42 achievements. Fextralife's separate "Achievements"/"Trophies" pages for
Shadow of the Erdtree are 404; its trophy guide states that Shadow of the Erdtree "does not have any new
trophies and achievements", and the Steam schema and wiki.gg still list 42. Intro says the DLC added none.

## Discrepancies and resolutions

### Names (platform differences)

The Steam names are used as `name`; the PlayStation form is given in the text where it differs:

| Steam | PlayStation (Fextralife, wiki.gg) | RTH |
| --- | --- | --- |
| Hoarah Loux, Warrior | Hoarah Loux the Warrior | Hoarah Loux, the Warrior |
| Godfrey, First Elden Lord | Godfrey the First Lord | Godfrey, the First Lord |
| Maliketh the Black Blade | Maliketh the Black Blade | Maliketh, the Black Blade |
| Valiant Gargoyles | Valiant Gargoyles | Valiant Gargoyle |
| Elden Ring ("Obtained all achievements") | Elden Ring (Platinum) | Elden Ring |

### Which fight counts

- **Godfrey, First Elden Lord** is the golden shade in the Royal Capital; **Hoarah Loux, Warrior** is the
  real Godfrey at the Elden Throne (wiki.gg annotates the locations; Fextralife and RTH agree).
- **Godskin Noble**: RTH marks only the Volcano Manor (Temple of Eiglay) Noble with "Grants
  Achievement/Trophy"; Fextralife and wiki.gg only say "Defeat Godskin Noble". The text names the Volcano
  Manor fight.
- **Mimic Tear** links to the Nokron boss on wiki.gg and Fextralife.
- **Valiant Gargoyles** is the Siofra Aqueduct pair, not the single gargoyles in the Capital Outskirts or
  Leyndell (wiki.gg links the boss page, Fextralife "Defeat Valiant Gargoyles").

### Ending achievements

- Fextralife Endings: "Any of the four Elden Lord endings grants the Trophy/Achievement", so three
  endings (one Elden Lord ending, Age of the Stars, Lord of Frenzied Flame) cover the achievements.
- Fextralife trophy guide: all three can be done in one playthrough by saving after the final boss, before
  touching Marika, uploading or backing up the save, finishing an ending and restoring the backup. RTH: one
  ending per playthrough otherwise. Intro states both options.
- Six endings and mapping (Fextralife Endings, RTH notes, Game Progress Route): Age of Fracture, Age of the
  Duskborn (Mending Rune of the Death-Prince, Fia), Age of Order (Mending Rune of Perfect Order, Corhyn and
  Goldmask), Blessing of Despair (Mending Rune of the Fell Curse, Dung Eater) -> Elden Lord; Age of the Stars
  (Ranni's summon sign) -> Age of the Stars; Lord of Frenzied Flame (Three Fingers) -> Lord of Frenzied Flame.
  Miquella's Needle at Placidusax's arena cures the Frenzied Flame (Fextralife Endings).
- RTH says "There are 4 confirmed variations" of the Elden Lord ending: matches the four Elden Lord endings.

### Legendary item lists

All sources agree on the 9 / 6 / 7 / 8 items. Differences were only in name form and location detail:

- **Ashen Remains names**: Fextralife's trophy guide and RTH use "Redmane Knight Ogha", "Ancient Dragon Knight
  Kristoff" and "Mimic Tear"; scripterswar and the Spirits tab use the Fextralife page titles "Redmane Knight
  Ogha Ashes" and "Ancient Dragon Knight Kristoff Ashes". Parts use the in-game item names (Mimic Tear Ashes
  is the in-game item name; Ogha, Kristoff and Finlay have no "Ashes") with `wiki:` pointing at the
  Fextralife "... Ashes" pages.
- **Moon of Nokstella**: RTH says to give Ranni the Fingerslayer Blade first (that opens the Renna's Rise
  waygate to Nokstella); Fextralife and the Talismans tab only give the chest under the throne. Nokstella is
  also reachable on foot through the Ainsel River, so the part text gives only the location.
- **Devourer's Scepter**: RTH's missable warning (Bernahl stops invading if you finish Rykard before his
  Volcano Manor request, or beat Maliketh) is kept as the part's `missable`; Fextralife and the Weapons tab
  agree on the two ways to get it.
- **Bolt of Gransax**: Fextralife and RTH both warn it is lost once Leyndell becomes the Ashen Capital;
  part `missable`.
- **Legendary Armaments bug**: Fextralife's patch 1.03 note (store all nine in the chest and take them out)
  is in the text.
- **Radagon's Soreseal / Old Lord's Talisman / Erdtree's Favor +2 / Dragoncrest Greatshield Talisman**:
  locations agree between Fextralife, RTH and the Talismans tab; short forms used.

### Other

- **Great Rune**: RTH "Easy to unlock at Stormveil, after defeating Godrick"; Fextralife route: restore it at
  the top of the Divine Tower of Limgrave. Text combines both.
- **Erdtree Aflame**: Fextralife route: Melina at the Forge of the Giants grace, or "Listen to the sound of
  flames" if you have the Frenzied Flame. Text uses that.
- **Roundtable Hold**: RTH "story progression"; Fextralife route: Melina offers it after you have rested at
  enough graces; the Limgrave walkthrough tab adds the other triggers (beating Margit, a grace outside
  Limgrave/Weeping Peninsula).

## Links and indexing

Achievement items and Legendary parts repeat names from the collection tabs. `tools/build.py` already
excludes the `achievements` (and `bosses`) pages from the `get` name index, so these duplicates do not make
other tabs' `get` references ambiguous. A full build to a scratch file reports 0 warnings.
