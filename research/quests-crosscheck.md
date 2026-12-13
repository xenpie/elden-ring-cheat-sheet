# quests.yaml: cross-check report

File: `data/quests.yaml` (page `quests`, kind `steps`, tab_order 30).
Validation: `python tools/build.py --check data/quests.yaml` reports
341 checkboxes in 45 sections, 0 errors and 0 warnings.

## Sources used

| Key | Source | What it covered |
| --- | --- | --- |
| RTH | Roundtable Hold `quests.yaml` + `quest_order_tldr.yaml` (also gestures, armor, talismans, spirit ashes, ashesofwar, bell_bearings) | 42 base-game NPC entries, no DLC quests (DLC items appear only in the item lists) |
| SW | scripterswar `EldenRing.json` `quests` | 29 base-game quests (unique items + notes), no DLC |
| D1 | REFS docs `16jVG...` (base-game chronological guide) | all base quests; its DLC part is cut off |
| D2 | REFS docs `1aq_l...` (Tolnin) | base + DLC route |
| D3 | REFS docs `11TgZ...` (firesynth) | base + DLC route |
| WGG | eldenring.wiki.gg NPC pages (raw wikitext, 78 pages in `REFS/work-quests/wgg/`) | every section |
| FX | Fextralife NPC pages (71 pages in `REFS/work-quests/fx/`) | every section except Iji and Pidia (the fetches returned error pages; WGG + RTH used instead) |

Each fact comes from at least two sources. Where only one source described a detail, the
text says less or carries a `verify`.

## Coverage per section

Y = the source describes this questline. D = number of the three guides that mention the NPC.

| Section | Steps | RTH | SW | D | WGG | FX |
| --- | ---: | :-: | :-: | :-: | :-: | :-: |
| varre | 10 | Y | Y | 3 | Y | Y |
| melina | 7 | Y | - | 3 | Y | Y |
| kale | 2 | Y (gesture) | - | 3 | Y | Y |
| blaidd | 3 | Y | Y | 3 | Y | Y |
| boc | 8 | Y | Y | 3 | Y | Y |
| yura | 5 | Y | Y | 3 | Y | Y |
| patches | 11 | Y | Y | 3 | Y | Y |
| alexander | 9 | Y | Y | 3 | Y | Y |
| kenneth-haight | 5 | Y | Y | 3 | Y | Y |
| d-fia | 14 | Y | Y (D, Fia) | 3 | Y | Y |
| gurranq | 9 | Y | Y | 3 | Y | Y |
| roderika-hewg | 9 | Y | Y | 2 | Y | Y |
| irina-edgar | 5 | Y | Y (Edgar) | 3 | Y | Y |
| gostoc | 5 | Y | - | 3 | Y | Y |
| rogier | 8 | Y | Y | 3 | Y | Y |
| nepheli-loux | 11 | Y | Y | 3 | Y | Y |
| gideon | 6 | Y | - | 3 | Y | Y |
| ensha | 3 | Y | - | 1 | Y | Y |
| enia | 4 | Y (pouch) | - | 3 | Y | Y |
| sellen-jerren | 11 | Y | Y | 3 | Y | Y |
| thops | 4 | Y | Y | 3 | Y | Y |
| diallos | 6 | Y | Y | 3 | Y | Y |
| jar-bairn | 4 | Y | - | 3 | Y | Y |
| hyetta-shabriri | 8 | Y | Y (Hyetta, Vyke) | 3 | Y | Y |
| rya-tanith-bernahl | 17 | Y | Y (Rya, Bernahl, Volcano Manor) | 3 | Y | Y |
| blackguard-big-boggart | 4 | Y | Y | 3 | Y | Y |
| ranni (Iji, Blaidd, Seluvis, Pidia) | 27 | Y | Y (Ranni, Seluvis) | 3 | Y | Y (no Iji/Pidia page) |
| latenna | 4 | Y | Y | 3 | Y | Y |
| millicent-gowry | 15 | Y | Y | 3 | Y | Y |
| corhyn-goldmask | 9 | Y | Y | 3 | Y | Y |
| miriel | 3 | Y | - | 2 | Y | Y |
| dung-eater | 7 | Y | Y | 3 | Y | Y |
| great-jar | 2 | Y | - | 1 | Y | Y |
| dlc-leda | 10 | - | - | 3 | Y | Y |
| dlc-hornsent | 8 | - | - | 3 | Y | Y |
| dlc-freyja | 6 | - | - | 3 | Y | Y |
| dlc-ansbach | 7 | - | - | 3 | Y | Y |
| dlc-moore | 11 | - | - | 3 | Y | Y |
| dlc-thiollier (St. Trina) | 9 | - | - | 2 | Y | Y |
| dlc-dane | 5 | items only | - | 2 | Y | Y |
| dlc-hornsent-grandam | 4 | - | - | 2 | Y | Y |
| dlc-ymir (Jolán, Anna) | 14 | items only | - | 2 | Y | Y |
| dlc-igon | 4 | - | - | 2 | Y | Y |
| dlc-dragon-communion-priestess | 3 | - | - | 2 | Y | Y |
| dlc-queelign | 5 | items only | - | 2 | Y | Y |

## Names checked against the assignment list

- "Queen of the Bedchamber" is not a questline. Queen's Bedchamber is only a grace in the
  Ashen Capital, mentioned in the Nepheli section (her Godfrey summon sign). No section was made.
- Count Ymir and Jolán both exist and share one section, `dlc-ymir`, together with Anna.
- Ancient Dragon-Man (DLC) is a boss/invader with no quest, so it gets no section.
- Kalé's only quest content is the Finger Snap gesture, so his section is small. Tragoth is
  covered inside Patches (the Letter to Patches) and Volcano Manor (Casual Greeting).
- Pidia, Iji, Seluvis and Blaidd's later steps are inside the Ranni section, as the
  assignment asked. Albus is with Latenna, Shabriri and Vyke are with Hyetta, and the Twin
  Maiden Husks are with Enia. St. Trina is with Thiollier, and the Forager Brood is with Moore.

## Discrepancies and how they were resolved

Base game:

1. **Fia's Weathered Dagger.** RTH and D1 say you get it "after reaching Altus". FX and WGG say
   "after the Radahn Festival starts". The festival starts when you reach Altus or Mt. Gelmir
   (or through Blaidd/Iji), so both are right. The text uses the festival condition.
2. **Nepheli and Kenneth.** RTH implies Kenneth is needed to reach the throne-room ending. WGG
   and FX both say he is optional, so he is written as optional. Roderika must be a Spirit Tuner
   before The Stormhawk King step (3 sources). RTH's "+4 spirit ash" applies only to the Curtsy
   gesture.
3. **Nepheli failure conditions.** Two sources each give one condition: resting at the Forge
   before the Omenkiller step and her Roundtable dialogue, and Maliketh dying before she gets
   The Stormhawk King. The throne-room step needs Morgott dead (WGG).
4. **Enia's death.** RTH's tldr places it earlier. WGG and FX both say she is found dead after
   Maliketh, with her shops still at the body. The text follows WGG and FX.
5. **Alexander at the Fire Giant.** RTH says summoning him "may be required". WGG and FX both
   say it is optional, so it is written as optional.
6. **Alexander's Liurnia hole.** WGG says "above Jarburg, south of the Artist's Shack"; FX says
   "south of the Carian Study Hall". This is the same cliff, so the text combines them.
7. **Rogier and Ranni order.** FX and SW say Rogier's quest must be done before you talk to Ranni
   at the Three Sisters. WGG makes the Ranni visit part of Rogier's quest. Resolution: give him
   the Knifeprint before your first talk with Ranni (missable). No source says whether his gear
   still appears if the order is wrong, so this carries a `verify`.
8. **Diallos' death trigger.** WGG says to rest about five times; FX says it comes after talking
   to Alexander once Radahn is dead. Both are given, with a `verify`.
9. **Dung Eater summon for Morgott.** Only FX mentions it, as a parenthetical in the step.
10. **Boc's Gold Sewing Needle.** RTH and FX both say he only takes it while you own alterable
    demigod armor bought from Enia, and only at East Raya Lucaria Gate, Altus Highway Junction
    or East Capital Rampart. Included.
11. **Yura after the Mountaintops.** FX says most items stay obtainable (Nagakiba at his last
    spot, Eleonora still invades). The Raya Lucaria sign (Raptor of the Mists) does not, so
    only that step is marked missable.
12. **Pest Threads timing.** RTH says Gowry sells it once Millicent has the Valkyrie's
    Prosthesis. The Desperate Prayer step was placed after that step.
13. **Golden Order Totality.** RTH says "tell Goldmask by the colosseum". WGG says it is
    received from Goldmask after you tell him the truth (Law of Regression at the Radagon
    statue). Both agree once combined.
14. **Absolution.** It is not done by talking to Miriel. You use a Celestial Dew at the basin at
    the back of the Church of Vows (FX dialogue + WGG). The intro and Miriel section say so.
15. **Gostoc's shop.** It is not open at the first gatehouse talk. It opens once he starts
    lurking, or after Godrick (WGG). A claim to the contrary was removed during review.
16. **Bernahl's Bell Bearing.** Only from killing him at the Warmaster's Shack (FX + RTH bell
    bearings). It is put in a note, not in a step, because doing so ends his quest.
17. **Tonic of Forgetfulness lockout.** WGG says killing Juno Hoslow before giving Rya the
    Serpent's Amnion locks the tonic. Added as missable; FX does not contradict it.

Shadow of the Erdtree:

18. **Moore's question and cookbook [7].** Tolnin (D2) says answering "I don't know" locks
    cookbook [7]. FX says only "Put it behind you", "Remain sad forever" or killing Moore before
    collecting all seven locks the rest. WGG lists [7] as "after cookbooks 1-6". Resolution:
    collect [1] to [6], get [7], then answer; "I don't know" is described as deferring. FX says
    [7] comes after [4] and WGG says after [1] to [6], so step 9 carries a `verify`.
19. **Dane's Hat.** RTH places it under the waterfall at the Ruins of Unte. FX and WGG
    (Dane's Hat page) say it is dropped by Dane after the gesture duel, and the rest of the
    set is at the Ruins of Unte. The text follows FX and WGG.
20. **Beloved Stardust timing.** WGG's progression list puts it with the third Ruins Map. WGG's
    item table, FX and RTH all put it with the second map (after the first bell). The text
    follows the majority.
21. **Ansbach's Storehouse signs.** FX (Leda page) says the second pair of signs only appears
    after Ansbach has received the Secret Rite Scroll. Included.
22. **Helping Hornsent (1B).** FX says Leda then goes to Enir-Ilim and the Ansbach choice never
    happens. That locks out both Crossed-Tree talismans and Ansbach's Longbow. Written into
    step 6.
23. **Breaking Miquella's charm.** All sources agree: approach the Shadow Keep front gate, or go
    north from the Bridge Leading to the Village grace past Bonny Village.
24. **Igon's drakes.** WGG says "the Jagged Peak Drake"; FX says the two drakes before the Grand
    Altar. The text uses FX's two drakes.
25. **Iris locations.** FX lists two Iris of Grace and one Iris of Occultation. D2 adds the
    Omenkiller in the Fort of Reprimand well as the second Occultation. Both Irises are in the
    Ymir section, because Queelign needs one too.

## Remaining `verify` items (5)

1. `rogier` step 6: whether Rogier's gear still appears if you join Ranni before giving him the
   Knifeprint.
2. `diallos` step 6: the exact trigger of the Jarburg attack (resting about five times vs.
   talking to Alexander after Radahn).
3. `dlc-ansbach` step 7: the exact spot where his gear lies after the final boss.
4. `dlc-moore` step 9: whether cookbook [7] needs [4] only or all of [1] to [6].
5. `dlc-thiollier` step 8: the exact spot where his gear lies after the final boss.

## Notes for the integrator

- `get:` only lists uniquely named rewards. Golden Seeds, Ancient Dragon Smithing Stones,
  Deathroot, the Talisman Pouch, Larval Tears and quest-only multiplayer items are not in `get`.
  Armor sets use the set name when the whole set drops at once, for example "Twinned Set".
  Dane's Set is the exception: its hat drops separately, so the pieces are listed individually.
- Gesture names follow the in-game spelling, for example "Nod In Thought", "Calm Down!",
  "Bravo!" and "O Mother". If the gestures page spells them differently, `build.py` will report
  `unknown:` warnings on the full build.
- Linked actions are written once and referenced elsewhere, for example "Rya section, step 3"
  or "Needle Knight Leda, steps 5 to 7". Step ids must therefore stay stable.
