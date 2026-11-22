# Story panel: game narrative designer

*Lens: ludonarrative consonance. Every button, bar, popup and enemy habit needs a reason inside the fiction that doesn't fight the five rules. Read: STORY.md v2, STORY_v1.md, chapter1.js, CLAUDE.md, main.js (missions, UI strings, dialogue, ending), template.html, progress.js, cyber.js.*

---

## 1. Verdict

1. Most systems already have a good in-world reason (cordons, relays, Warden lock orders, Clerks, catching, held = written, Rewrite healing). Chapter 1 is closer to closed-loop than most shipped games.
2. The one rule the premise is built on, Rule 3 (every edit costs a memory), never happens in play. The bar says FOCUS, drains like mana, and running out costs nothing but a dropped object.
3. The two title words, OUTLIERS and OVERCLOCK, mean nothing in the v2 bible or on screen. That is the direct answer to "why is there any overclocking": v2 cut the reason. It has to come back, and it explains the heat bar.
4. Three missions contradict their own reasons. The "never open" cordons stay shut after she clears the garrison behind them. The lockdown doesn't lock anything. The informant's outcome changes nothing.
5. On screen, downed people are deleted (the code says so), Dash included. That breaks Rule 3, breaks Dash's continuity and spoils the Act 2 "maybe she's the villain" beat. Make it a knockout plus a Census recall.

---

## 2. Mechanic → in-world reason

Key: **Holds** = consistent now. **Partial** = there's a reason, but it's not on screen or has a hole. **None** = no reason. **Breaks** = the current reason contradicts the rules or the code.

Two master rules carry most of this table. Both are already implied by the build, so I'd put them in STORY.md:

- **"Physics is agreed; edits are argued."** Anything that happens physically (a thrown car, a smashed relay, a broken pane) is seen by every chip, so the city agrees it happened. Anything she writes directly (a torn wall, a raised slab, a cordon written open) contradicts what every chip expects, so the city agrees it back (Rule 4). This is why throwing works, why damage sticks and why edits heal.
- **"She can move what the city expects to move."** Cars, bins, crates, drones and people have position records that change all the time, so moving them contradicts nothing. Walls, buildings, relays and lamp posts are expected to stay put. Moving them is an edit, so it needs Rewrite and gets agreed back.

### Powers and costs

| System | Current in-world reason | Holds? | Fix / proposed reason |
|---|---|---|---|
| Lift (props, enemies, fliers) | She writes the object's position (v1 "write-lock"; v2 Rule 2) | Partial | Add "she can move what the city expects to move". That rule also says why walls need Rewrite and relays must be smashed. |
| Lift range, `TOO FAR` | None | Partial | Her write range. Fine as is: HEAVY LIFTING ink extends it. |
| Flick/throw, damage sticks | Implied | Partial | "Physics is agreed": every chip sees the hit, so it stays. |
| Held object = voxel light cubes, grab = violet scan, settle = amber re-render | `digitize.js` "held = written" | **Holds** | Keep. While she holds it, she's the only one writing it, so it renders as raw record. On release the city agrees the new position (amber = Census). This is the best-closed loop in the build. |
| Prop HP / shield bars ("CAR 420") | v1 "record density" (the better documented, the tougher). Cut from v2 | Breaks (dangling) | REM still relies on it: "Something with paperwork" (`chapter1.js:25`). Put one line back in STORY.md: "Object toughness is record density." |
| Catch bullets | A bullet is a tiny record nothing else needs (bible) | **Holds** | Keep. |
| Catch grenades | "Grenades are countdowns. Countdowns are just counts." | **Holds** | Keep. |
| Surge | Floods lock orders with raw writes | **Holds** | Keep. |
| Surge cooldown (3.2 s) | None | None | The block has to reconcile (the amber re-render sweep) before she can flood it again. One REM line or none. The cooldown ring can be amber. |
| Rewrite: wall tear, street cover | Rule 2 + Rule 4 heal | Partial | Contradicts REM's "delete that wall... cost you a memory" (finding 10). Rule: **cost scales with how long the edit must hold.** A tear that heals in 10 s is a loan; a delete that sticks is a sale. |
| Rewrite a cordon → `RENEWED ×N` | Every officer renews it in the same instant | **Holds** | Keep. Best on-screen proof of Rule 4. |
| Root Access | Acting in the gap between the city's ticks, 9 Hz | **Holds** | Keep. Banner sub "EVERYTHING IS EDITABLE" (`main.js:1722`) contradicts Rule 4: use "BETWEEN TICKS". |
| Root Access meter charges from damage and kills | None | None | Every officer she downs is a chip that stops renewing nearby, so the local tick runs late and the gap she lives in widens. The ring is the width of the gap. |
| First Root Access is free | `main.js:1588` "the first one is free" | Holds | REM hands the memory back fully warm. Fine. |
| Lift + catch from the start; Surge/Rewrite/Root unlocked by REM | "Powers are memories she lost; REM gives them back" | Partial | Why does she still have lift? Eviction is least-recently-used: she lifts every day, so it never goes cold. The big powers went cold because big edits are rare. One line of bible, no code. |
| Focus bar | Bible: "heat (her focus bar)". UI: "FOCUS", drains, `NO FOCUS` | **Breaks** | Make it HEAT: it fills when she edits and cools over time. Code already calls it `spendHeat`; the COOLANT ink and the "COOLING DOWN" banner already assume heat. The bar is her clock: she runs overclocked, ahead of the city's tick (see finding 2). |
| Overheat (bar hits limit while holding) | `FOCUS BROKEN`, drops hold (`main.js:907-913`) | **Breaks** | This is where Rule 3 should fire: an **eviction** (finding 1). |
| "CLEAR · COOLING DOWN" between waves | Heat | Holds once the bar is heat | Also the reason waves stop: she cools, the sweep loses her heat signature. |

### HUD, progression, failure

| System | Current in-world reason | Holds? | Fix / proposed reason |
|---|---|---|---|
| HP bar, out-of-combat regen | Body | Holds | Fine. |
| Lose screen "SIGNAL LOST" / "Not like this. Not again." / AGAIN | Frame clue (bible) | Partial | "SIGNAL LOST" is generic. Use **COUNTED**: losing means they caught her and counted her, which is the stake of the whole game. On a first pass, "Not like this. Not again." reads as her refusing Halden again; on a re-read it's the replay refusing a version that didn't happen. |
| Checkpoint restart | Frame: replay resumes | Holds | Rename the cordon banner so "checkpoint" only means the save (finding 9). |
| Props shift between retries | Frame clue | Holds | Keep. |
| XP | Bible: "each level is a memory Moth can ink" | None on screen | XP is **recall**: living the memory again warms it (Rule 3: using a memory keeps it). A level-up is a memory clear enough to ink. Only the bible and the arm subtitle need to say it. |
| Levels → "the arm" (skills are tattoos) | Rules 3 + 5 | Partial | Who inks her mid-chapter? Moth, in the chair, now. That's the frame, and it can be seeded without stating it (finding 20). |
| Locked arm skills "A power you haven't remembered yet." | Memory | **Holds** | Keep. |
| No ink for Rewrite | None | Gap | Add an 8th/9th ink: `BORROWING` (Rewrite edits hold 20% longer, cost 15% less heat). It's her own word for it. |
| Two progression tracks: arm ink (passive) and REM's power unlocks | Moth vs REM | **Holds** (by accident) | Make it deliberate: Moth keeps her in analog ink, which is permanent and earned; REM keeps her in the chip, which is big, given at REM's discretion and can be taken back. This is the twist's structure in the menus. |
| Memory fragments (violet octahedra, "MEMORY RECOVERED", +XP) | Evicted memories surfacing in the replay; picking one up takes it back from REM | Partial | They don't go anywhere. Write each recovered fragment onto the arm as an ink line (finding 21). Note they mostly sit where the memory happened (noodles in the market, boxcar manifest in the rail yard): memories surface where they happened. Keep that. |
| Moth's ending tally "Forty-two marks. One more than this morning." | Fixed text, `tally(42)` | **Breaks** | Unearned: nothing was lost on screen. Make it dynamic from evictions (finding 1). |
| Minimap / full map ("CANTOR SOUND") | None | Partial | It's the Ledger's block map, which she reads directly. She isn't on it (no record), so her own arrow is violet: hers. Cordons are drawn because they're Ledger orders. Fits Justin's "location, not directions": the Ledger knows places, not her way. |
| Place names + toasts | Ledger place tags (`cyber.js:20-22` "HARROW ST · BLK 14 · COUNT 2,114") | **Holds** | Keep. |
| Objective beacon (violet pillar at the next gate / Moth's door) | None | Partial | Violet = hers. It's her own memory of the way ("before you forget the way"). Moth's door isn't in the Ledger, so the only marker for it can be hers. No change needed; one bible line. |
| Wave counter "N CENSUS LEFT" | None | Partial | Change to **"N ON STATION"**. It's the same N as the cordon's `RENEWED ×N`, so the player sees why clearing officers opens the gate (finding 12). |
| Zones | Bible: the sweep "seals the district into cells" | Not on screen | The big map can label them as sweep cells ("SWEEP 7781 · CELL 3"). Optional. |
| Combo names PING / CASCADE / OVERFLOW / KERNEL PANIC | Census network straining | Holds | Keep. |
| Damage numbers, +XP floaters | None | Holds as flavor | She's an adjuster who prices everything. Keep. |
| Tutorial hints | Out of world | Fine | "aim assist does the rest" (`main.js:2632`) can stay; tutorials may break voice. |
| Start button "OVERCLOCK" | None | **None** | She spins up past the city's tick. Only works once "overclock" means something (finding 2). |
| End screen "CHAPTER 1 COMPLETE" / "Count me out." / "REPLAY CHAPTER" | None | Partial | See finding 27. |

### World, AR layer, enemies

| System | Current in-world reason | Holds? | Fix / proposed reason |
|---|---|---|---|
| AR layer (ID tags, holo-billboards, floor plates) | The Common, rendered by every chip; she reads the Ledger directly | **Holds** | Keep. |
| Null's tag: empty brackets; NULL glitches in when hot | No record | **Holds** | Keep. Strong. |
| Scanner arches show NO RECORD on her | No record | **Holds** | Keep. The clearest on-screen proof she's uncounted. |
| Prop records in her pixel font (OBJ 44-110 · BIN) | She's reading the record she's about to write | **Holds** | Fix the delivery drone, which reads "BAG" (`cyber.js:60`, `skydrone: 26`). |
| `LOCKED ORD 7781` (Clerk stamps) and `CORDON ORD 7781` | Lock orders | Partial | Same order number on both. Make it deliberate: **Sweep Order 7781** is the parent, and every cordon and stamp is a child order. When the sweep is terminated, every child lapses. This closes finding 3. |
| Enemy rings (shape + colour = type) | Her read of each record's role | Holds | Keep. |
| Spawn column (white light column where a trooper appears) | None | **None** | **Posting**: the Census writes an officer onto the street and every chip agrees he's there (Rule 1). Posting needs counted ground to land on, so it can't reach Cold Storage (NO RECORD) or Moth's. That's why Moth is safe, why squads must walk in, and why the informant has to go in person (findings 19, 23). Alternative if teleporting feels too big: drop lines from Census carriers. |
| Death: ring greys, limp fold, amber head-to-feet dissolve, `COUNTED OUT`, gone at 1.6 s | Code: "the record is deleted head to feet" (`main.js:1273`) | **Breaks** | KO plus **recall**: "counted out" as in boxing. The posting lapses and the Census writes him back to his station. Amber means the Census is doing it, not her (violet). Posting and recall are symmetric (finding 4). |
| Plaza floor count 4,118,227 minus kills (`landmarks.js:76`) | Seed? | **Breaks** with recall | Dip by one per downed officer, tick back up ~3 s later (re-counted at the station). Rule 4 shown live, and on a re-read the number that only ever goes down for good is the twist. |
| Counter (stun baton) | Close-range capture | Holds | Keep. Supports "they want her alive". |
| Marksman bolts | None | Partial | Capture-grade "tag bolts". "Grenades authorized" (`chapter1.js:87`) is fine if they're concussion. |
| Why the Census converges on her at all | "Heat signature, no Tally" | Partial | Tie it to the heat bar: the hotter she runs, the easier she is to find. Rain hides heat ("Rain is safe", which is the first-pass reading of the replay clue). |
| Warden shield | Own lock order: no grip through it. Surge floods it; side hits knock it off | **Holds** | The shield is physical (blocks throws from the front) and the lock order stops her gripping him. Both are true at once. Keep. |
| Clerk | Stamps temporary lock orders; light enough to throw | **Holds** | Keep. |
| Lobber | Countdowns | **Holds** | Keep. |
| Lamplighter | Beam counts by sight, chip or no chip | Partial | Being "COUNTED" (`main.js:1539`) has no lasting effect, but being counted is the one thing that can't happen. Make it **SIGHTED**: it files a sighting record, and the Census posts troops onto it (finding 13). |
| Auditor charges, overheats at half, walks into the sea, re-provisioned on the ferry pier | Read-only, runs hot, armor is a freezer | **Holds** | Keep. "Re-provision complete. Ferry pier." also fits posting. But his final defeat dissolves him (finding 4). |
| Auditor's back counter freezes on 0001 while attacking | Counts her as one | **Holds** | Keep. Best seed in the build. |
| Informant | Running to report Moth's address in person | Partial | Why in person, if every chip reports? (finding 19). Killable (finding 4). |
| Crowds flee when a fight starts | Census fights clear streets ("Remain countable") | **Holds** | Keep. |
| Crowd render seam (one citizen skips a frame every ~20 s) | Seed | **Holds** | Keep, as long as it stays rare. |
| Flying traffic she can pluck | It moves, so it's liftable | Partial | Are there people in a spinner she rips out of the sky? Tag them `AUTOPILOT · EMPTY` (finding 28). |
| Resupply props appearing between waves with violet rings (`main.js:2134`) | None | **Breaks** | Violet means she conjured them, for free, and they never get agreed back. Make the ring amber: **the city puts its furniture back**, because the street still expects its bins (Rule 4). Same mechanic, opposite meaning, and it shows Rule 4 every wave break (finding 11). |
| Cordons (amber walls) | Cordon orders renewed by officers or relays | **Holds** | Keep. |
| The two cordons that never open | "Renewed by whole garrisons on the far side" | **Breaks** | She clears both far sides (finding 3). |
| Gates never close behind her | None | Fine generally | Except the lockdown (finding 5). |
| Tally relays | Census uplink. Editing one gets agreed back; a thrown car is physical | **Holds** | Keep. |
| Cold Storage cages, doors pinned until lifted | Halden pipeline; physical cages | **Holds** | Freed civilians fade out with violet psi FX (`main.js:2358`), which reads as her deleting them. Use a warm/neutral FX or walk them out a door. |
| Lockdown 90 s | Lamplighter's arrival time | Partial | Nothing locks (finding 5). |
| Chase 40 s | His distance to the transit shed | Holds | Keep. |
| Census radio in her head | REM taps the channel (v1) | Partial | Fine implicitly. |
| Moth's voice mid-mission | None | **Breaks** | Moth has no chip (finding 7). |
| Rook's voice mid-mission | None | Partial | A Census inspector offering to help her, on the Census channel (finding 7). |
| Weil's broadcast | The Common, to every chip | **Holds** | Keep. |
| REM dialogue box (pink, mono, chromatic split) | Voice in her chip | Partial | Never introduced (finding 15). |
| Rain that never ripples water | Replay clue | **Holds** | First-pass reading: "Rain is safe" because rain hides heat. Keep both. |
| Hub (Moth's parlor) + arm as menu between chapters | The chair frame | **Holds** | Keep. |

---

## 3. Findings

### BREAKS

**1. Rule 3 never happens in play. The premise is told, never shown.**
- Where: `template.html:184` focus bar; `main.js:524,711,739,1602` `'NO FOCUS'`; `main.js:907-913` `'FOCUS BROKEN'`; `main.js:2717` `tally(PROG.done ? 42 : 41)`; `chapter1.js:159` `'Forty-two marks. One more than this morning.'`
- Problem: STORY.md's premise sentence is "every time she does, she loses a memory". In play, the bar is a mana bar. At empty she drops what she's holding and nothing else happens. Moth's "one more than this morning" is hard-coded, so the one moment the game claims a loss, the player didn't see one. REM's opening "Get to Moth's before you forget the way" has no stakes.
- Fix (small, mostly UI):
  - Invert the bar to HEAT: fills on edits, cools over time. Strings: `NO FOCUS` → `TOO HOT`, `FOCUS BROKEN` → `OVERHEAT`, `.bar.focus.low` → `.hot`.
  - On `OVERHEAT` (the existing branch at `main.js:908`), fire an **eviction** at most once per zone:
    - Drop the hold. Pause heat regen for 2 s. Glitch the screen.
    - Queue `[['null', "Something just went. I don't know what."], ['rem', 'Got it.']]`. REM's "Got it." pays off the ending's "Don't worry, Iris. I've got it." On a first pass it's REM being kind; on a re-read it's REM eating.
    - Add one tally mark (pulse the arm button) and store `PROG.evicted`.
    - Optional: one already-recovered fragment goes grey on the arm ("EVICTED") and respawns in its zone on replay.
  - Ending: `${41 + PROG.evicted} marks. ${n === 1 ? 'One' : words(n)} more than this morning.` If n = 0: `'Forty-one. Same as this morning. You were careful.'` → `null`: `'Was I?'`
  - Keep it narrative-only in Ch1 (no stat loss). Skills going cold comes in Act 2, as the bible says.

**2. "Overclock" and "Outliers" are unexplained, in canon and on screen. This is Justin's question.**
- Where: title `template.html:207-209,219` (OUTLIERS / OVERCLOCK / start button "OVERCLOCK"); title card `template.html:211` "a neural overclock trial". STORY.md v2 never uses either word. `chapter1.js` never says either word.
- Problem: v1 had the answer and v2 dropped it. v1: the Halden Protocol, street name "the overclock", pushed an Outlier's chip faster than their thoughts until the brain gave up and synced. It was Weil's "merciful" alternative to deletion. Without it, the title, the start button, the "trial that went dark", Dash's read-only state and the heat bar are all unmotivated.
- Fix (canon, three sentences for STORY.md "The spine"):
  - **Outliers**: the Census's word for the few brains too far from the median for the Tally to sync. The last 0.0003% of the count.
  - **The overclock**: the Halden Protocol. To finish the count without deleting anyone (as it had already deleted the Tidelines), the Census ran Outliers' chips faster than the city's 9 Hz tick until the brain gave up and kept time. Most subjects synced and blurred. Dash locked read-only and can't stop counting. Iris's brain kept up: chip and cortex fused and now run *ahead* of the tick. Her writes land before the city can disagree (Rule 2). Running overclocked makes heat (Rule 3). Root Access is her running so far ahead that she works between two ticks.
  - **Why the bar is heat**: she's still overclocked. The HUD bar is her clock.
- On screen, the smallest set:
  - Weil, plaza (replace `chapter1.js:36` second line): `['weil', "The last few of us are outliers. Outliers can be helped. If you see someone who isn't counted, report them. It is kind."]` "It is kind" echoes the existing billboard `REPORT THE UNCOUNTED · IT IS KIND`.
  - Cold Storage enter (`chapter1.js:73`): `[['rem', "Halden. They're still running it."], ['null', 'The overclock. Same chair they put me in.'], ['rem', "Four cages. Rip the doors off. Moth's people know the way out."]]`. "Chair" quietly doubles Moth's chair.
  - Billboard `cyber.js:46` `HALDEN · BE BETTER` → `HALDEN · HELPING OUTLIERS KEEP TIME`.
  - Title card: see finding 15.

**3. The two "never open" cordons stay shut after she clears the garrison behind them.**
- Where: STORY.md "The two that never open: ...renewed by whole garrisons on the far side". `chapter1.js:30` "The market arch is staffed from the other side"; `chapter1.js:85` "A whole garrison keeps renewing it." `level.js:811-812`: the arch sits at z −26.9 between Harrow and the **market**; the Gut Lane cordon sits at z −92.4 between Gut Lane and the **Pier 9 docks**. `main.js:1882` `OPENABLE`: both stay closed until the sweep ends.
- Problem: she fights three full waves in the market (zone 3) and the Auditor on the docks (zone 8), exactly the far sides. The garrisons are gone and the cordons still stand. A player who walks back to the arch sees a contradiction.
- Fix: they aren't renewed by officers. They're **sweep orders**, issued by Sweep Order 7781 itself and renewed by whoever holds the count. The radio already gives the count to the Auditor (`chapter1.js:124` "Auditor, you have the count."). When he falls, the sweep is terminated and every sweep order lapses. The code already prints `SWEEP STILL OPEN` when she rewrites a cordon with no one on station (`main.js:565`), so the mechanic is half-built.
  - `chapter1.js:30`: `['rem', "No officers, no order. The side-street cordon lapsed. The market arch is a sweep order. It stands till they call the sweep off. We go around, through the plaza."]`
  - `chapter1.js:85`: `['rem', "That cordon at the end goes straight to Pier 9. Another sweep order. It won't lapse till the sweep does. We go around, through the yards."]`
  - `chapter1.js:137`: `['radio', 'Auditor down. Nobody holds the count. Sweep terminated at minus one.']`, then `['rem', "Sweep's over. Every order in the district just lapsed. Moth's door, Iris."]`
  - Cordon header for those two: `SWEEP ORD 7781 · HELD BY AUDIT` (the others keep `CORDON ORD 7781 · RENEWED ×N`).
  - STORY.md row "The two that never open": replace the reason column with the above.

**4. Downed people are deleted on screen, including Dash and a civilian.**
- Where: `main.js:1273` "counted out: the record is deleted head to feet"; `cyber.js:398-400` `COUNTED OUT` on every dead enemy including the informant; `main.js:425-447` `kill()` runs for the Auditor in `auditor2` and for the informant; `landmarks.js:76` the plaza population = 4,118,227 minus kills.
- Problem:
  - Rule 3 says deleting a person costs a memory she'd notice. She does it ~150 times a chapter for free.
  - The Auditor dissolves at the ferry pier, while REM says two lines earlier "He'll survive it. He always does." (`chapter1.js:135`). Dash is a continuing character.
  - The informant, an unarmed civilian, can be killed and erased, and Rook answers "Got him."
  - The city population visibly drops per kill. If Act 1 Iris is plainly killing people, Act 2's "maybe she's the villain" has nothing left to reveal.
- Fix:
  - Define **counted out = knocked out + recalled**. The officer's posting lapses and the Census writes him back to his station. Amber means it's the Census's act; her colour is violet. Change the code comment and the STORY.md line. Keep the visual and the tag: "counted out" already means KO.
  - Plaza count: dip by one per downed officer, then tick back up after ~3 s (re-counted). On a first pass it's Rule 4; on a re-read it's the twist.
  - Auditor: at 0 HP in `auditor2`, never dissolve. Pop `AUDIT FAILED`, play "...One.", then reuse `startRetreat` so he walks off the pier into the sea. REM's line becomes literally true.
  - Informant: no lethal damage. At ≤ 1 HP he goes `PINNED` → `chaseCaught()`.

**5. The lockdown doesn't lock anything.**
- Where: `chapter1.js:96` "Lockdown in effect"; `chapter1.js:99` REM "They're holding you here until it arrives"; `main.js:1989` `setGates`: gates only open, never re-close; gate 5 (Gut Lane → rail yard) stays open behind her.
- Problem: she can walk back into Gut Lane during a "lockdown". Also, every cordon in the chapter already exists when she arrives, so the player never sees Rule 1 (agreement makes walls) actually happen.
- Fix: on `lockdown` start, `level.gates[5].close()`, play the cordon materialising (amber scan up, `CORDON ORD 7781 · RENEWED ×N` header), and say `['radio', 'Lockdown in effect, Siding 2. Seal it.']`. Lapse it with the zone clear. It's the first time the player watches the city build a wall by agreement, and it's one gate call.

**6. The informant mission changes nothing either way.**
- Where: `chapter1.js:109,147,148`; `main.js:2376-2384` `chaseEscaped` only adds three enemies; `chapter1.js:113` the radio sends the Auditor to Pier 9 regardless; `chapter1.js:156-163` the ending is identical.
- Problem: lose the chase and REM says "They know about Moth now. Move.", then nothing happens. Win it and the Census goes to Pier 9 anyway, and the Auditor waits at Moth's door. The player learns the objective was fake.
- Fix:
  - Make the Auditor's presence about *her*, not Moth: Dash reads everything and knows where she's going; he never files it (his secret). Docks enter (`chapter1.js:121`) add: `['rem', "He's not here for Moth. He's here for you. He always knows where you're going."]`
  - Store `PROG.informantLost`. If set, add two lines to the ending after "You're late. Sit. Arm.": `['moth', 'Squad came knocking an hour ago. Somebody in armor sent them to the wrong pier.']`, `['null', '...']`. It pays off the choice and seeds Dash.
  - `chaseLost` radio: `'Informant reporting. Address filed: below Pier 9. Squads to the ferry pier.'`

### CONFUSING

**7. Moth talks to her mid-mission but has no chip; Rook offers to help on the Census channel.**
- Where: `chapter1.js:67,76,149` (Moth lines in play); `template.html:128` Moth's dialog style; `chapter1.js:43` Rook "This is Inspector Rook... I'd like to talk."
- Problem: Moth "never had a Tally" (STORY.md cast). A Census inspector openly offering to meet the fugitive on a logged channel would get him arrested.
- Fix, with Rule 5 doing the work: both use the **old analog band**, which isn't in the Ledger, so nobody logs it.
  - Dialog label `MOTH · SHORTWAVE` (`main.js:2443` `WHO.moth`).
  - Rook: `['rook', "This is Inspector Rook, on the old patrol band. Nothing logs it. Whoever you are, you just blinded a whole block. I'd like to talk."]`
  - How she hears it: Moth gave her a copper earpiece. Bible line only.
  - Bonus: Rook choosing an unlogged channel is the first step of his arc.

**8. The Census needs her alive, but the game never says so, and the lose screen says nothing about it.**
- Where: STORY.md v1/v2: "privately they must catch her"; `main.js:2499` `'SIGNAL LOST'`; `chapter1.js:87` "Grenades authorized."
- Fix: lose title `COUNTED`. Keep the quote "Not like this. Not again." Their kit reads as capture (stun batons already; call the bolts "tag bolts" in the bible; grenades are concussion). The lose state then states the stake: being counted is how she loses.

**9. "Checkpoint" means two things.**
- Where: `main.js:2046` banner `'CHECKPOINT DOWN'` when a cordon lapses; zone `CHECKPOINT PLAZA`; STORY.md "Checkpoints (amber walls)"; pause `RESTART CHECKPOINT` (`template.html:228`); `main.js:2501` `RESTART AT ...`.
- Fix: in-world the amber wall is a **cordon**. Banner `'CORDON LAPSED'`. Keep "Checkpoint Plaza" as a place name. "Checkpoint" then only means the save.

**10. Rewrite contradicts REM's own cost rule.**
- Where: `chapter1.js:27` "I could delete that wall. It would cost you a memory you would miss"; then Rewrite tears walls for 10 heat (`main.js:582`).
- Problem: the player hears "a wall costs a memory", then tears walls all fight for pocket change.
- Fix: the bible rule above (the cost is how long the edit has to hold). Lines:
  - `chapter1.js:27`: `['rem', "I could delete that wall for good. It would cost you a memory you'd miss, and the city would agree it right back."]`
  - `unlockRewrite` second line (`chapter1.js:152`): `['rem', "Hold on a wall and take a piece of it. Hold on the street and it stands up for you. It only has to last a few seconds, so it's cheap. The city agrees it all back."]`, then keep `['null', 'Borrowing.']`, which now carries the rule.

**11. Resupply props are conjured by her, in her colour, for free.**
- Where: `main.js:2125-2137` `resupply()` spawns bins/barrels/crates near her with violet rings `0x9b7bff`.
- Problem: violet = Null. It reads as her writing objects into existence at no cost, and they never heal back, which breaks Rules 3 and 4 every wave.
- Fix: amber rings plus the amber re-render line (`cyber.healSweep`). The city puts back what the street still expects. First time, REM: `['rem', 'The street wants its bins back. Let it.']`. Same gameplay, now teaching Rule 4.

**12. The wave counter hides the gate logic.**
- Where: `main.js:2115` `` `${n} CENSUS LEFT` ``; `main.js:565` `RENEWED ×${n}` uses nearly the same count.
- Fix: `` `${n} ON STATION` ``. When it reaches 0, `CORDON LAPSED` fires. The player connects "clear the officers" to "the wall opens" without a line of dialogue.

**13. The Lamplighter "counts" her with no consequence.**
- Where: `main.js:1539` `'COUNTED'`; `chapter1.js:101` "If it holds on you, it writes you down."
- Problem: being counted is supposed to be what loses the game (Final Count). Here it means two extra troopers and nothing else.
- Fix: popup `'SIGHTED'`. While `coolT > 0`, swap her empty-bracket tag for an amber `SIGHTING · CS-xxxx` tag (one tag slot), so the player sees she briefly *has* a record and that's why troops land on her. REM line: `['rem', "Its light counts by sight, chip or no chip. If it holds on you, it files a sighting and they post troops onto it. Stay out of the beam and throw high."]`. Reserve COUNTED for the lose screen (finding 8).

**14. Root Access: no reason it charges from violence; the banner overclaims.**
- Where: `main.js:392,429` `G.ult` charges from damage and kills; `main.js:1722` `'EVERYTHING IS EDITABLE'`; `main.js:1578` `'TIME STOPS · EVERYTHING GETS TAGGED · LET GO'`.
- Fix: bible line: every officer she drops is a chip no longer renewing nearby, so the local tick lags and the gap widens. Banner `'ROOT ACCESS', 'BETWEEN TICKS'`. Unlock sub `'BETWEEN TICKS · EVERYTHING HOLDS STILL · LET GO'`.

**15. The title card leaves out the three nouns the chapter relies on, and its narrator states the Act 2 twist as a lie.**
- Where: `template.html:211` "The Census wiped every record of her." Act 2 twist: she erased herself. The game's own narrator shouldn't lie. "Tally", "REM" and "Ledger" are never defined, yet `REM` speaks the first line and the radio says "no Tally" in the first ten seconds.
- Fix (replace the card, same length class):
  > In Cantor Sound everyone wears a **Tally**, a chip that answers *present* nine times a second, and the city is whatever four million chips agree on. **Iris Calloway** was Subject Zero of the Halden overclock, a trial to force outliers into sync. It went dark, and every record of her went with it. Now she is **Null**: no record, and she can write the city's.
  > *Every edit runs her hotter. Run too hot and her brain throws out a memory. She keeps backups in ink, which the Census can't edit, and a voice in her chip called **REM** keeps the rest.*

**16. Dialogue that carries the in-world reasons is the dialogue most likely to be cut.**
- Where: `main.js:2025` `DLG.q.length = 0; // stale lines from the last area are dropped` on every zone entry.
- Problem: each `clear` list ends with REM explaining the route ("we go around, through the plaza", "The tram cut cordon just expired"). It's the last line queued, and it plays while the player walks to the open gate. Harrow's clear runs ~15 s of text, and the Harrow → plaza gate is a few seconds away. The *why* gets dropped and only the *what* (the banner) survives.
- Also: the plaza queues Weil ×2, REM ×1 (enter), REM + Null (Surge unlock), REM ×2 (step): about 7 lines, roughly 45 s of reading at the `updateDialogue` pace, during the hardest fight so far.
- Fix: don't drop lines that came from `clear` (tag them `keep`). Move REM's relay explanation into the relays step and cut it from `enter`. Move "Those amber walls are cordon orders..." (`chapter1.js:25`) from the Marksmen wave to Harrow's enter, so it isn't competing with the shooting tutorial.

**17. "Someone painted my mark" plays before the mark is on screen.**
- Where: `chapter1.js:84` Gut Lane `enter`; `level.js:1140-1143` the ∅ mark and `COUNT ME OUT` are on the Yard Road south wall (x 7.2, z −82), beyond the Gut Lane → rail yard cordon, not in frame at Gut Lane's south end.
- Fix: fire the two lines on proximity (hero within ~10 m of x 7, z −82), or move them to Gut Lane's `clear`, when the gate opens toward the mark. This is the one place the chapter shows memory loss on screen; it has to land.

**18. The plaza clear line credits the wrong thing.**
- Where: `chapter1.js:41` radio "Wardens, hold the count by hand"; `chapter1.js:44` REM "No relays, no renewals."
- Fix: `['rem', 'Relays down, Wardens down. Nobody is renewing the tram cut. It just lapsed.']`

**19. Why does the informant have to report "in person"?**
- Where: `chapter1.js:109`.
- Problem: if every chip reports what its wearer sees, the Census already knows.
- Fix: Moth's place isn't in the Ledger (uncounted ground), and a chip can't file what has no record. Someone has to say it to an officer, who writes it in. Rook: `['rook', "Listen. Someone sold the Census an address: below Pier 9. Moth's place isn't in the Ledger, so his chip can't file it. He has to say it to an officer, in the transit shed."]`. This also explains "once they're out, the Census can't follow" and why Moth is safe at all.

**20. Who inks her arm in the middle of a fight?**
- Where: `main.js:2429` `'NEW INK AVAILABLE · TAP THE ARM'`; `renderArm` `main.js:2709`.
- Problem: Moth is at the end of the chapter, yet ink appears mid-chapter.
- Fix, a seed that reads as something else: opening the arm plays a needle buzz, and the first open shows a Moth line under the title: *"Hold still. This one's important."* That's the same line as the tram-cut fragment, so first-pass players read it as the memory. On a re-read it's Moth inking her now, in the chair. Arm subtitle: `RECALL ${xp}/${next}` instead of `XP TO NEXT`.

**21. Recovered memories go nowhere.**
- Where: `main.js:2400-2417`; `main.js:2717` armtally only shows "IRIS CALLOWAY. THAT'S YOU." plus tally marks.
- Fix: each recovered fragment adds a short ink line to `#armtally` (`MOM'S PIANO. C# STICKS.` · `CASH. 2 A.M. NOODLES.` · `DASH: COUNT TO TEN.`). Fragments become backups, which is what the bible says tattoos are. The arm becomes the codex v1 promised, with no new screen. If eviction (finding 1) takes one back, its line is struck through.

**22. Census troopers appear from columns of light with no reason, including on ground with no record.**
- Where: `main.js:1840` `spawnColumn` on every spawn; Cold Storage spawns `chapter1.js:72` with tag `COLD STORAGE 4 · NO RECORD`.
- Fix: posting (table above). On NO RECORD ground (Cold Storage) they come through the doors, with no column. Code: in zone 4, `spawnNow` skips `spawnColumn` and starts them at the rect edge. The rule becomes visible (Cold Storage feels different) and it explains why the Census needs physical squads, an informant, and Halden cages to deal with the uncounted.

**23. Nothing on screen says Rule 5 (ink can't be edited).**
- Where: the arm screen `template.html:239-244`; no line in `chapter1.js`.
- Problem: the analog anchor of the whole story structure is never stated in Ch1.
- Fix: arm screen header subtitle under `THE ARM`: `INK ISN'T IN THE LEDGER` (fixed), above the points line. One string.

### NITPICK

**24. Moth's door is on the Ferry Pier, but the ending says "below Pier 9".**
- Where: zones `PIER 9 DOCKS` and `FERRY PIER` (`level.js:797-798`); `template.html:247` `BELOW PIER 9`; `chapter1.js:21` "Pier 9. Under the pier."
- Fix: rename zone 9 `PIER 9 · FERRY TERMINAL` (tag `PIER 9 · FERRY TERMINAL · HALDEN LINE SUSPENDED`). REM `chapter1.js:126`: `"...Moth's door is under the old ferry terminal, end of Pier 9."`

**25. Numbers that disagree.**
- Billboard `99.97%` (`cyber.js:49`) vs Weil's 99.9997%: make the billboard `99.9997%`.
- Radio "Lockdown in effect, Zone 4" (`chapter1.js:96`) while the HUD calls Cold Storage "COLD STORAGE 4": use "Siding 2" to match `RAIL YARD · SIDING 2`.

**26. Informant leftovers.**
- `main.js:2373` floater `'ROUTE KEY'` is the v1 Act 2 MacGuffin: use `'ADDRESS KEPT'`.
- `chapter1.js:147` Rook "I owe you one": he tipped her off, so `"Got him. The address never made it in. You owe me one, whoever you are."`

**27. The Ch1 win screen spends the canon ending's last line.**
- Where: `main.js:2500` `'"Count me out."'` right after REM's "Don't worry, Iris. I've got it."
- Problem: it's DIVIDE BY ZERO's final line; using it on every chapter end flattens the payoff and steps on REM's line. It's fine as her graffiti slogan (`level.js:1142`).
- Fix: quote `'"It is now."'` (her Harrow comeback to "minus one... that's not a number"). Win button `AGAIN` instead of `REPLAY CHAPTER` (`main.js:2502`), since the bible lists AGAIN as a frame clue.

**28. Fliers and tags.**
- Delivery drones' ID tag reads `BAG` (`cyber.js:60` `skydrone: 26`): add a `DELIVERY` slot.
- Spinners: tag `SPINNER · AUTOPILOT` so the player knows she isn't ripping families out of the sky.
- Freed civilians fade with violet psi (`main.js:2358`): use a warm puff, or walk them out through the market.

**29. "HOLD THE MARKET" has nothing to hold.**
- Where: `chapter1.js:65`.
- Fix: `'LAST STALLS'`.

---

## 4. What the player can't tell from the screen

| Beat (exists only in the bible) | Smallest on-screen fix |
|---|---|
| What a Tally is; that the city is whatever the chips agree on | Title card (finding 15). REM's cordon line at Harrow enter (finding 16). |
| What REM is | Title card names it. Optionally the first REM line's label reads `REM · IN HER CHIP` once. |
| What "Outlier" and "Overclock" mean | Weil's broadcast + Cold Storage line + Halden billboard (finding 2). |
| What Halden is, and that the cages lead to the same procedure that made her | Cold Storage enter: "The overclock. Same chair they put me in." |
| Why Final Count matters (it locks the Ledger; she's why it can't finish) | Weil, plaza, add: `['weil', 'At one hundred, the count is final, and no one in this city is ever lost again.']` Trim REM's relay line from `enter` to make room. |
| Rule 3: edits cost memories | Eviction event at overheat + dynamic tally at Moth's (finding 1). |
| Rule 4: the city agrees edits back | Already visible: `RENEWED ×N`, heals. Strengthened by amber resupply (11) and `ON STATION` (12). |
| Rule 1: agreement makes walls | The lockdown cordon written live in front of her (finding 5). |
| Rule 5: ink can't be edited | `INK ISN'T IN THE LEDGER` on the arm screen (finding 23). |
| They want her alive | Lose screen `COUNTED` (finding 8). |
| Why the two cordons never open, and why they all open at the end | Sweep-order lines + `HELD BY AUDIT` header + "Nobody holds the count" (finding 3). |
| Why the informant has to go in person | Rook's line (finding 19). |
| That the Auditor is Dash | Optional fragment at the ferry pier only, plus "...One." / "...He said one." Good enough for Ch1. Optional: play the `Dash in the armor` fragment automatically on the Auditor's defeat if not yet found, so the main path gets it. |
| Why the Auditor waits at Moth's door | REM: "He's here for you. He always knows where you're going." (finding 6). |
| Who inks the arm mid-chapter | Needle buzz + "Hold still. This one's important." on the arm screen (finding 20). |
| The Tidelines (60,000) | Optional fragments only (claim 4471, boxcar manifest, TIDELINES ghost sign, lights under the water). Right for Act 1; the reveal is chapter 3. No change. |
| "Minus one" | Radio + Null's "It is now." Clear enough. Keep. |

---

## 5. Keep

- **Held = written.** Voxel light cubes while she holds it, an amber re-render when the city takes it back. The most closed-loop system in the game: it teaches Rules 2 and 4 without a word.
- **`RENEWED ×N` on a rewritten cordon** and REM's "Then we'll need a quieter city." The best gameplay-to-twist bridge in the chapter.
- **The Auditor's back counter freezing on 0001** while he attacks, then "...One." Seed and mechanic in one prop.
- **Three numbers for one woman**: the Census says −1, she calls herself 0 (Null, her painted ∅), Dash says 1. Keep it deliberate and never explain it.
- **Scanner arches finding NO RECORD on her**, and her empty-bracket tag that glitches into NULL when she runs hot.
- **"Grenades are countdowns. Countdowns are just counts."** and "Something with paperwork." REM teaches mechanics in the fiction's own logic.
- **Powers as memories REM hands back**, with locked arm skills reading "A power you haven't remembered yet." Two keepers of her memory: ink from Moth, powers from REM. That's the twist's structure inside the menus.
- **Fragments placed where the memory happened** (noodles in the market, the manifest in the rail yard, the ferry at the ferry pier).
- **"You did. Tuesday. You forgot."** The one place the chapter shows memory loss. Make sure it lands (finding 17).
- **Rain that never ripples**, read first as "Rain is safe" (it hides her heat) and later as the replay.
- **"Not like this. Not again."** and the AGAIN button. Keep both; use AGAIN on the win screen too.
- **The crowd render seam** and **"COUNT: 1" graffiti**. Rare, deniable, correct.
- **Rook's three-step arc** (curious → witness → ally) told entirely over the radio. Cheap and clear.
- **No route arrow.** "Location, not directions" fits a woman who is trying to remember the way herself.
