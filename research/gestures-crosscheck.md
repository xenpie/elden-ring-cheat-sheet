# Gestures cross-check (data/collectibles-gestures.yaml)

Scope: every gesture in the base game and Shadow of the Erdtree.

Data file: `data/collectibles-gestures.yaml`. It sets page `collectibles` and kind `list`, and
holds one section, `{id: gestures, title: Gestures, wiki: Gestures, order: 80}`, with items in
in-game menu order. The page title, nav and intro come from the main collectibles author's file.

Validation results:

- `python tools/build.py --check data/collectibles-gestures.yaml` reports one error: "no file
  defines a 'title'". This is expected, because the header lives in another author's file.
- With a stub header (`REFS/work-spells/stub/collectibles-header.yaml`, title only) the check
  passes with 0 errors and 0 warnings.

Fextralife has no individual gesture pages (tested: they return 404), so every item sets
`wiki: Gestures`.

## Sources used

| Source | What was used |
| --- | --- |
| scripterswar (`rainingchain/EldenRing.json`) | Name list, menu order and DLC flags |
| Roundtable Hold (`rth/data/checklists/gestures.yaml`) | Location and NPC per gesture, used as facts only and rewritten |
| wiki.gg | All 52 gesture pages (Acquisition and Notes sections, including missable notes), plus NPC pages (Great Horned Tragoth, Hornsent Grandam, Lightseeker Hyetta, White Mask Varré, Juno Hoslow, Boc, Alberich) |
| Fextralife | "Gestures" list page (how to obtain each one), NPC pages (Thops, Great Horned Tragoth, Brother Corhyn), "Finger Ruins of Dheo" |

## Counts per source

| | scripterswar | Roundtable Hold | wiki.gg category | Fextralife list | data file |
| --- | --- | --- | --- | --- | --- |
| Gestures | 52 (5 DLC) | 53 rows = 52 unique | 52 | 52 (5 DLC) | 52 (5 DLC) |

Breakdown of the data file:

- 12 gestures known from the start.
- 35 base-game gestures obtained in play.
- 5 DLC gestures.
- 26 items carry `missable`.

Name differences (spelling only):

- **Roundtable Hold:**
  - Lists Casual Greeting twice, as option 1 (Magma Wyrm Makar) and option 2 (Radahn).
  - Writes "Nod in Thought".
- **scripterswar:** writes "May The Best Win".
- **wiki.gg:** titles one page "The Two Fingers (Gesture)".
- **Data file:** uses "Nod In Thought", "May the Best Win" and "The Two Fingers". These match the
  wiki.gg and Fextralife names, and the `get:` references in other authors' files.

## Discrepancies and resolutions

| # | Gesture | Disagreement | Resolution |
| --- | --- | --- | --- |
| 1 | The Two Fingers | wiki.gg puts the corpse in the Hinterland, at the bottom of the cliffs east of the crater northeast of the Fingerstone Hill grace. Roundtable Hold and the Fextralife list say the north side of the Finger Ruins of Dheo, and the Fextralife Dheo page lists it among that area's items | The same spot described two ways (Dheo is in the Hinterland), so both landmarks are given |
| 2 | May the Best Win | wiki.gg says "Highway Cross" grace; Fextralife and Roundtable Hold say "Highroad Cross" | Highroad Cross (the wiki.gg name is a typo) |
| 3 | Fire Spur Me | Fextralife says the camp south of the Church of Vows; Roundtable Hold says a camp in southern Liurnia; wiki.gg says either camp works | Both camps are named |
| 4 | As You Wish | Fextralife says Hyetta is at the Church of Irith; wiki.gg says near the Lake-Facing Cliffs grace | The two places are adjacent, so both are named |
| 5 | Rapture | Roundtable Hold says it needs your first Great Rune; Fextralife and wiki.gg only say "interact with the Two Fingers" | The Great Rune condition is left out (single source) |
| 6 | Calm Down! | Fextralife names only the Murkwater trap chest; Roundtable Hold adds Mt. Gelmir; wiki.gg lists three chances (Murkwater chest, Scenic Isle after the Abductor Virgin, Mt. Gelmir cliff) | All three chances listed; missable only if all are missed |
| 7 | Casual Greeting | Fextralife names Makar and Radahn; wiki.gg adds the Draconic Tree Sentinel | All three bosses listed (Fextralife's Tragoth page also names all three) |
| 8 | Heartening Cry | Roundtable Hold says talk before the Radahn fight and again after the cutscene; wiki.gg says on the podium at the start of the festival; Fextralife just says "talk to Jerren at Redmane Castle" | Combined. Not marked missable, because no source says it can be lost |
| 9 | Triumphant Delight | All sources: Stormhill or Liurnia. Only wiki.gg gives the lockout (festival started, then Mt. Gelmir reached before meeting him at Jarburg) | Kept as the `missable` text; it is consistent with Fextralife naming both locations |

Missable conditions come mainly from the wiki.gg Notes sections. In every case Fextralife and/or Roundtable Hold confirm the acquisition step itself, and the lockout follows from it (for example, an NPC who dies, leaves or turns hostile). Erudition, Polite Bow and Casual Greeting are also confirmed by Fextralife NPC or list pages. Gestures marked missable:

- Nod In Thought
- Calm Down! (only if all three chances are missed)
- Triumphant Delight (wiki.gg lockout, see the table above)
- Grovel for Mercy, Extreme Repentance, Patches' Crouch
- Finger Snap
- Sitting Sideways
- Bravo!
- Prayer
- What Do You Want?
- Reverential Bow
- As You Wish
- Spread Out
- Erudition (which also locks Cannon of Haima and Gavel of Haima)
- Casual Greeting
- Desperate Prayer
- Polite Bow
- Outer Order
- By My Sword
- My Lord
- Golden Order Totality
- Fancy Spin
- Hoslow's Oath
- The Ring and Ring of Miquella (they need a pre-order or online play)

## Remaining verify items

None.
