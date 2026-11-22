# Story panel: hard sci-fi worldbuilding

*Lens: does every rule have a mechanism, and does every mechanism obey the rules? Read against `docs/STORY.md` (v2, canonical), `docs/STORY_v1.md`, `dev/src/chapter1.js`, `docs/art/cyberpunk_addendum.md`, and the in-world text in `dev/src`.*

---

## 1. Verdict

The structure is strong: five rules, a twist that follows from them, and a Chapter 1 where cordons, relays and RENEWED ×N teach Rule 4 better than any text could.
But v2 removed v1's physics and never replaced it. Canon doesn't say what "overclock" means, how agreement becomes physical, or why deleting a record removes a body.
That leaves five holes the twist falls through: skin vs. bodies, who pushes back, how she paid for the final edit, where the dead come back from, and why Dash and the uncounted survive.
All of them close with one substance (grain), one clock (the 9 Hz tick) and one cost equation. They're set out below. None of them touches Justin's fixed decisions.

---

## 2. The system, stated cleanly

**The substance: grain.** Since the Lost Persons Act (2049), everything made in Cantor Sound has been made with *grain*: programmable matter, finer than dust. Grain holds a thing's shape, hardness, position, colour and light the way its record says. The old city wasn't torn down. It was re-pointed, so grain mortar runs through the 1920s brick. Grain is why agreement is physical. The chips don't make a wall solid; the grain does. The chips decide what the grain should do. AR is grain lighting up, which is why it needs no projector: every surface is the projector. Players never need to hear the word, because they already see it. The violet cubes on anything she holds (`digitize.js`) are the grain under her lock.

**A record** is one entry in the Ledger per thing: what it is, its shape, owner, history, and who is holding it. Its fields come in two kinds:
- **Physical fields:** position, speed, damage, temperature. Physics updates them every tick, and nobody argues with physics.
- **Declared fields:** existence, shape, identity, ownership, locks. These change only when someone writes them.

**The Ledger and the tick.** Every Tally holds a copy of the Ledger, so there are 4.1 million copies, plus the Spire's. Nine times a second (the *tick*), every chip does three things: it reports "present", receives the new frame, and signs the frame if it matches what its owner perceives. The rate is tuned to the median human alpha rhythm so the chip can pace its wearer's perception. Grain obeys whatever frame the copies broadcast. A copy only cares about records its owner has met, and that is a record's **reach**: a bin is held by a handful of chips, a wall by everyone who walks past it, a person by everyone who knows them, and "the Tidelines drowned" by the whole city.

**Who can write:**

| Writer | How | Speed | Cost |
|---|---|---|---|
| Physics | cause and effect | instant | free; every copy accepts it |
| The Census | by quorum: it shows the city something (broadcasts, PSAs, feeds) until the chips sign it | **new facts**: slow (weeks of broadcasts) · **under a standing ordinance** (ORD 7781: cordons, locks, sweeps): instant, because the city agreed once | free; nobody resists |
| Iris | directly, in the gap between two ticks | instant | heat |
| Everyone else | can only sign or refuse | — | — |
| Dash | can't write at all | — | — |

**Pushback (Rule 4, with a mechanism).** Every copy that still holds the old version broadcasts it again every tick. To keep an edit, she has to out-shout those copies every tick. That gives three cases:
- **An edit that looks like physics is free to keep.** A thrown car stays thrown, and whatever it breaks stays broken.
- **An edit against physics lasts only while she pays for it.** A torn wall heals in seconds.
- **A permanent edit is affordable only when nobody holds the old version any more.** The copies let go (Rook), stop renewing (a lapsed cordon), or are gone.

**Leases.** A cordon or lock order lives about one second unless its holder renews it. Holders are officers on station, a relay, a Warden's shield unit or a Clerk's stamp timer. Every chip honours a lease while it's live, and nobody needs a dead one. She can write a cordon open, but every holder renews it in the same tick (RENEWED ×N). Stop the renewals and the cordon lapses on its own.

**Bodies come in three kinds.**
- **Counted:** flesh with a Tally. The Tally seeds grain through the body. That is how "no one gets lost": the grain tracks you and heals you toward your record. When a counted person's record closes, the grain takes the body apart. Cantor Sound has no corpses; the amber dissolve is its funeral.
- **Provisioned:** a body made entirely of grain, built from a record. Examples: Weil since 2055, re-provisioned officers, the Auditor's armour. Delete the record and nothing is left.
- **Uncounted:** flesh with no Tally and no grain, like Moth and his people. No write touches them.

**Analog means anything grain can't hold.** There are three ways to get there:
- never chipped (Moth's skin);
- made before 2049 and never re-pointed (old paper, Moth's timber parlour);
- burned clean by iron-gall ink. Its acid iron salts corrode grain the way they eat old manuscripts.

The tattoos are iron-gall lines in her grained skin, so they are holes in her own record. Nobody can edit them: not the Census, not Iris, not REM. Analog things can't be lifted, locked, deleted or counted by chip. They can be counted by sight.

**Her reach (this squares Rule 5 with Justin's "she writes reality directly").** She can write anything in the Ledger, and inside the Ledger every limit is a price. Outside it (analog things, and Dash) there is nothing to write. Moth is no more a limit on her power than air is a limit on a pen.

**Iris** is an Outlier fused to her chip at three times the tick (§3). Her record isn't in the Ledger. Her own chip holds it, so her grain answers to her, not to the city. Her writes reach the Ledger unsigned: **author NULL**. A NULL can't be selected by ID, so the Census can't edit or delete her. All it can do is:
- shoot her;
- see her (Dash);
- count her by sight for a few seconds (the Lamplighter).

**Cost:**

> **heat = running at triple clock (always) + what she holds (per second) + what she writes (size) + who she overrides (copies × seconds)**

When heat passes her headroom, the chip throttles and moves her least-recently-used memories into its cold store. That cold store is REM. Tattoos and replays keep memories in use, so they don't get evicted.

**Conservation.** Writes move and reshape grain; they can't make it. Cover rises out of the street, a slab comes out of a wall, and provisioning draws on stock.

**The one deliberate exception is the rain.** It's outside the system (see Keep).

### The five rules, rewritten to match

| # | Rule | One line |
|---|---|---|
| 1 | **Agreement is real.** | Nine times a second every chip votes on what the grain should do, and the grain does what the city signs. The Census writes by persuasion (slow) or by standing ordinance (instant). |
| 2 | **Iris writes directly.** | She's fused at triple clock and writes into the gap between ticks, unsigned (NULL). Dash is fused read-only and can't write at all. |
| 3 | **Every edit costs heat.** | Holding + writing + overriding. Past her headroom, the chip evicts the least-recently-used memory into REM. |
| 4 | **The city writes back.** | Every chip that still holds the old version re-asserts it every tick. Physics is never fought; anything done by decree always is. An edit is free to keep only once nobody holds the old version. |
| 5 | **Ink can't be edited.** | Grain can't hold unchipped flesh, pre-2049 paper or iron-gall ink, and the Ledger can't see what grain can't hold. |

---

## 3. Overclock and Null

### The answer (recommended)

**The device** is the Tally. In Iris, it's the Tally plus the cortex it's fused to.

**The clock** is the city's tick, 9 Hz. Every Tally is locked to it and paces its wearer's perception to it. The human alpha rhythm sits around 8–12 Hz, and 9 is the city's median. That shared frame is what lets four million people sign the same reality.

**Outliers** are people whose brain rhythm is too far from 9 Hz for a chip to lock onto (past three sigma). Their chips can't sign, so they can never be fully counted, and Final Count needs everyone. The Census calls them *residuals*. That's the first word of the title.

**The overclock** is the street name for the Halden Protocol. Halden overdrives an Outlier's chip, running it faster and harder than spec, to drag the brain into the city's rhythm. This is real physics: a stronger drive widens the range an oscillator can be pulled into lock. Most subjects synced. Two didn't:
- **Dash** locked, but his chip's transmit side burned out. He receives every tick and can sign nothing: **read-only**.
- **Iris** locked onto the third harmonic: 27 Hz, three cycles for every one of the city's. Chip and cortex fused to keep up, and the chip took over part of her memory indexing.

**Why that's power.** The city writes once per tick, and she gets three turns inside every tick. She can write into the gap before anyone else votes (Rule 2). On the next tick, every copy broadcasts the old version again (Rule 4).

**Why it's heat.** A chip running at triple clock inside living cortex is always hot, and every write adds more. Neurons start cooking a couple of degrees above body temperature, so the chip has to throttle. It can't slow down, though. If it drops out of 27 Hz, the tick catches her: she syncs, she's counted, her powers are gone, and Halden gets what it wanted. So the chip sheds the next most expensive job, which is keeping memories alive. It stops refreshing the least-recently-used ones and moves them out. That's eviction, and the evicted memories land in REM.

**The tragedy in one line:** she has to keep running hot to stay uncounted, and running hot eats her memory.

**Null.** Every write in the Ledger carries its author's ID, and hers arrive with that field empty. The Census logs them as `author: NULL`, and Halden's deletion log (v1) reads "authorized by: NULL". NULL is not zero, and the difference does real work:
- **Moth is a zero:** a body with no Tally. **Iris is a NULL:** a writer with no ID.
- **Counting skips NULLs.** The sweep counts bodies, then counts Tally IDs. She's in the first count and not the second, which gives **"minus one"**.
- **Anything compared with NULL comes out unknown.** So "count = 100%" can never come out true while she's alive, which is **why she blocks Final Count**.
- **A NULL can't be found by ID.** `delete where id = NULL` deletes nothing. That's **why the Census needs guns**, a read-only Auditor and a searchlight.
- **Her ID tag is literally an empty field**, `[   ]`, which the build already draws. Above 70% heat "NULL" glitches into it (`cyber.js`): she's flooding the area with unsigned writes.
- **Keep the tagline.** Subject Zero is her Halden file name; NULL is what the Ledger calls her writes. Two names, one person nobody can count.

These are real database rules (`NULL = NULL` is unknown, `WHERE id = NULL` returns no rows, `COUNT(column)` skips NULLs), so the nerds in the audience get a payoff.

### Where it shows up in play

**UI**
- Treat the bar as **headroom**. It already empties as she spends, so the bar itself stays; change the words around it. "NO FOCUS" and "FOCUS BROKEN" become **"THROTTLED"**. Skill text: *COOLANT: +15 headroom, cools 15% faster*; *HEAVY LIFTING: holding runs 15% cooler*.
- Optional: a temperature readout in her pixel font beside the bar (37.4° → 39.9°).
- Keep the nape chip glow that brightens with heat (addendum), the NULL tag above 70%, the "CLEAR · COOLING DOWN" banner and the **OVERCLOCK** start button.

**Mechanics** (all small)
- **Heat makes her easier to find.** The sweep is hunting "a heat signature, no Tally", and her overclocked head is the hottest one on the street. Above 70% heat, the Lamplighter's lock time drops (1.4 s → 1.0 s) and spawn columns land closer. The bar becomes a stealth meter as well.
- **Cold cools her.** Faster regen in Cold Storage (the build already shows breath there), near sea spray, and out in the rain rather than under cover. That gives RAIN = SAFE an honest first-pass meaning.
- **Throttling evicts.** When headroom hits zero, one collected memory fragment greys out ("Something just went."). Picking it up again on a replay restores it. Moth's count becomes 41 + evictions not yet recovered. It teaches "using a memory keeps it" in Chapter 1 and needs no new art.
- **Root Access ends in a throttle:** headroom goes to 0 and regen pauses for about 1.5 s, because she boosted (finding 16). This is what makes the final edit's price believable.

**Dialogue** (drop-ins, same voice)
- Halden fragment: *"Halden intake. A nurse reading your chart: 'Outlier. The city runs at nine, Ms Calloway. You don't. We're going to fix that.'"*
- First throttle: NULL *"Something just went."* / REM *"Least recently used. You won't miss it."*
- Appended to `unlockRoot`: REM *"Three of your thoughts to one of theirs. That's the overclock. That's why you're hot."*
- Radio, after the first Surge: *"Signature's running hotter. It's using something."*
- Rook, Act 1 late: *"Zero I could file. Zero's a number. You're not even that."*

### Alternative A: the title is also the final edit (recommended as an add-on)

Keep everything above, and add one thing. The final edit was Iris running Halden on the whole city. At the Abacus, holding the Census's real root authority, she pulled every chip in Cantor Sound up to her clock for one tick so all four million were in the gap with her. No chip survives triple clock without a fused brain. Each one throttled, evicted everything, and its owner's record closed.

Every chapter starts with the player pressing **OVERCLOCK**. In Act 3, that button is revealed as the command.

- **Pro:** the title, the start button, Halden, Root Access and the twist become one act. "She becomes the Census run backwards" becomes "she becomes Halden, run on everyone".
- **Con:** it's grimmer, and the Act 3 script has to sell "the button was the command".

### Alternative B: the Census is overclocking the city

The tick rises across the game as Weil tightens the count toward Final Count: 9 Hz in Act 1, 10 in Act 2, 12 in Act 3. Billboards show it, and civilians get headaches and lose small moments. Outliers get rarer because the lock range is growing. Iris's triple clock is the only thing still faster than the city.

- **Pro:** a ticking clock at world scale, and Act 2's "every Surge wears the city down" gets a co-culprit.
- **Con:** it splits the meaning of "overclock" between her and the city. Use it only if the main answer feels too small for a title.

---

## 4. Findings

Ordered BREAKS → CONFUSING → NITPICK.

### BREAKS

**1. BREAKS: neither title word is defined in canon, and heat has no cause.**
*Where:* `STORY.md` uses "Overclock" only in its heading; "Outlier" doesn't appear. Rule 3: "Edits make heat (her focus bar)". Title card: "a neural overclock trial".
*Problem:* v2 cut v1's Halden, overclock and Outlier backstory. Canon never says what is overclocked, why editing makes heat, or why heat costs memory rather than health. Justin's question has no canonical answer.
*Fix:* Add §3 to the bible: the tick, Outliers, Halden as the overclock, triple clock, throttling by eviction, and NULL. It takes half a page.

**2. BREAKS: "skin is analog" and "exists by agreement" can't both hold for the twist.**
*Where:* Rule 5: "Nothing analog is in the Ledger: skin, paper, iron-gall ink." Weil: "exists because the city agrees she does" (presented as a secret). Twist: "everyone who exists by agreement stops existing". Moth survives because "he never had a chip, so he was never a record."
*Problem:* If skin is outside the Ledger, deleting records can't remove four million flesh-and-blood people. And if everyone exists by agreement, Weil's secret isn't a secret. The bible uses "by agreement" for two different things.
*Fix:* Use the three kinds of body from §2: counted, provisioned, uncounted. Rule 5 becomes "Nothing grain can't hold is in the Ledger: unchipped flesh, pre-2049 paper, iron-gall ink." Weil's secret becomes "she's provisioned: there's no living body under her record."

**3. BREAKS: Rule 4, as written, would undo every throw.**
*Where:* Rule 4: "If she edits something the city still expects, the Census agrees it straight back." Relays: "a thrown car is a real object, so smashing works."
*Problem:* The city expects every parked car to be where it was, so by Rule 4 every lift would be agreed back like a torn wall. "A real object" doesn't separate the cases either: the torn slab is a real object, and it heals.
*Fix:* State the principle: **the Ledger accepts causes, not decrees.** Physics is the one writer every copy trusts. Position and speed are physical fields. Lifting writes them, and everything after the throw is cause and effect, so it sticks. Shape and existence are declared fields, and editing them gets fought every tick. This also explains why her fighting style is throwing things rather than deleting them.

**4. BREAKS: who pushes back, the Census or the city? The twist depends on the answer.**
*Where:* Rule 4: "the Census agrees it straight back". Rewrite row: "the city agrees it back". Twist: "she can never win an argument with four million chips".
*Problem:* If the Census does the pushing, her best move is to take out the Census (the Spire, Weil), not the city. The twist only follows if the pushback comes from the citizens' own chips.
*Fix:* Replace the Rule 4 wording with "every chip that still holds the old version writes it back." The Census is the city's biggest writer, not its immune system. REM's `rewriteGate` exchange already nearly says this. Fix its first line (finding 19) and it teaches it.

**5. BREAKS: under Rule 3, she couldn't have afforded the final edit.**
*Where:* Rule 3: "Deleting something the whole city honors (a wall, a building, a person) costs a memory she'd notice." Twist: "she deletes every record in the Ledger" and "she has spent nearly all of hers."
*Problem:* If one person costs a memory she'd notice, four million people plus every grained object cost more memories than anyone has. Without a mechanism, the twist reads as "she just did".
*Fix:* The final edit was a Root Access with the Census's *real* root, taken at the Abacus in Act 3. A write signed as the Census meets no pushback, so the deletion itself was cheap. What wasn't cheap was the boost needed to tag every record in the city inside one tick. That throttle evicted nearly all of her. Chapter 1 then has to make Root Access cost heat (finding 16), so the rule is taught before it's paid.

**6. BREAKS: there's nothing to write anyone back from.**
*Where:* Endings. COMMIT: "Write the 60,000 Tidelines back". DIVIDE BY ZERO: "spend every memory, REM included, to write the four million back."
*Problem:* If she deleted every record, there's nothing to restore from. And the 60,000 were deleted in 2052, so where have their records been since?
*Fix:* Three parts.
- (a) **Deletion leaves tombstones.** A deleted record is kept, marked deleted and with its full history, until someone purges history. Final Count does exactly that: it seals the Ledger and purges history. That's why it would make the Tidelines permanent. The lights under the water are the Tidelines' tombstones.
- (b) **REM is the only backup.** The final Root Access read every record in the city through her chip, and REM kept them. REM is the only backup of Cantor Sound. That's why DIVIDE BY ZERO spends REM, and why LET REM is dangerous.
- (c) **Writing people back costs by size.** 60,000 is affordable with what she has left. 4.1 million is 68 times bigger and costs everything. The endings' prices become arithmetic instead of decree.

**7. BREAKS: by the bible's own logic, the caged civilians survive the final edit.**
*Where:* Twist: "Every Census trooper, every caged civilian and the informant were records: replays of people who no longer exist." Cold Storage: "Moth's uncounted people … No chips." Moth survives because "he never had a chip."
*Problem:* Moth's people have no chips either, so they can't have been deleted.
*Fix:* Let them survive. The present isn't quite empty: it holds Moth and about a dozen uncounted, which is the 0.0003% already in Weil's broadcast (99.9997% of 4,118,227 leaves about 12). "The count is one" still holds, because the uncounted never count. Show a few faces from the Cold Storage rescue in the parlour in Act 3. Null's "Four more of us." becomes the most important line in Chapter 1.

**8. BREAKS: Dash's survival has no mechanism.**
*Where:* "Dash: he always counted her as one. Now the count is one."
*Problem:* That's a reason he matters, not a reason he still exists. He has a chip and a record, and deleting every record deletes him.
*Fix:* Halden cut him loose from the Ledger the same way it cut her loose. His chip can't sign, and his record is frozen as it was the night Halden ran, so nobody can write to it. That includes the Census (it can't heal or reprogram him, only armour him) and Iris's delete. Keep the emotional line on top. The build already agrees: the Auditor has `grip: false` in `enemies.js`, because she can't lift what she can't write.

**9. BREAKS: "the burned memory" is two different memories.**
*Where:* "REM is searching the replays for the one memory Iris burned: the reason she erased herself" (Halden, revealed in Act 2) vs. "The burned memory. … the moment she decided" (deleting everyone, Act 3).
*Problem:* She erased herself at Halden (she's already NULL in Chapter 1) and deleted the city at the end. That's two events sharing one "burned memory".
*Fix:* Make it one decision, made at Halden:
1. She worked out the maths: the only edit with no pushback is one with no witnesses left.
2. She erased her own record as step one, so nobody could count her and Final Count could never commit.
3. She asked REM to hold the plan, and burned the memory of deciding.

"Don't worry, Iris. I've got it." is REM accepting the plan at Halden. At the Abacus she runs it, and the boost evicts that night too. Act 2 reveals half of the memory (she erased herself on purpose); Act 3 reveals the rest (why).

**10. BREAKS: hard "can't" limits contradict Justin's fixed decision.**
*Where:* STORY, Warden: "no grip through it". `chapter1.js`, Clerks: "so you can't lift it". `main.js` `grabbables()` excludes props with `lockT > 0`.
*Problem:* Justin's rule is that Null writes reality directly, and costs are fine but contradictions aren't. A lock order is just another record in the Ledger, so "can't" contradicts it.
*Fix:* Reword it as a price. A lock is a lease renewed every tick, and overriding it means out-shouting the renewals, which costs more heat than the crate is worth. REM: *"I can lift it. It'll cost you three times. Or wait four seconds."* Optional in code: grabbing a locked prop, or a Warden through his shield order, works at 3× cost with an "OVERRIDE" pop. Analog things and Dash stay unliftable because they aren't in the Ledger at all (§2, "Her reach").

### CONFUSING

**11. CONFUSING: bodies dissolve and appear in light columns, with no city-layer cause.**
*Where:* CLAUDE.md: "Deaths are a pixel dissolve … ('counted out')". `main.js` `spawnColumn`. Addendum: "every digital artefact must have a city-layer cause." `landmarks.js` plaza floor: `4118227 - kills`.
*Problem:* Players will ask what a Census trooper is. If troopers are people, Iris kills dozens a chapter and their bodies turn to cubes. If they're not, the plaza count shouldn't drop.
*Fix:* They're counted people, and the dissolve is the city's ordinary funeral: when a counted record closes, the grain takes the body apart. The column is the reverse. The Census re-provisions officers from their closed records on site, which is why reinforcements never run out and why the Auditor "can't be killed, only re-provisioned". The moral weight stays: the plaza count drops with every kill, and that's a seed. Optionally, each column adds 1 back. In Act 3 the same dissolve happens to civilians.

**12. CONFUSING: "Slow, free, needs everyone" vs. a Census that acts instantly.**
*Where:* Rule 1: "Slow, free, needs everyone." Meanwhile Clerks stamp locks mid-fight, and cordons and spawn columns appear in seconds.
*Problem:* If every Census write needed the whole city, a Clerk couldn't stamp a crate mid-fight.
*Fix:* Standing ordinances. The city agreed once, in law, that a Census lock, a cordon and a sweep are real, so each instance needs no new vote. The build already prints the ordinance everywhere ("CORDON ORD 7781", "LOCKED ORD 7781"); make **ORD 7781 the Sweep Ordinance** in the bible. New facts (a drowned district, a dead woman who's still alive) are the slow kind: months of broadcasts until the city signs.

**13. CONFUSING: if the Census can count by sight, why is anyone uncounted?**
*Where:* Lamplighter: "its beam counts by sight, chip or no chip". `main.js` `lampCounted` shows COUNTED, then a 6.5 s cooldown.
*Problem:* Then Lamplighters would sweep the whole city and Final Count would be done.
*Fix:* Counting by sight is counting without consent, which the Lost Persons Act allows only under lockdown. That's what the lockdown is for, legally, and why the timer is the Lamplighter's arrival. A sight count is one witness, so it makes a weak record that lasts seconds. It gives every chip in range her position (troops drop on her), then she writes herself back to NULL. The 6.5 s cooldown is that record lapsing.

**14. CONFUSING: why does the informant have to report "in person"?**
*Where:* STORY: "running to report it in person". Rook: "heading for the transit shed to report it in person."
*Problem:* Everyone has a chip, so why not just report it?
*Fix:* A chip reports in records: it can only describe things already in the Ledger. "Below Pier 9" isn't in it, because Moth's door is AR-dark. Adding something new means filing it in person at a Census desk, and the transit shed has one. One REM line covers it: *"His chip can't say it. There's no record of Moth to point at. He has to file it."*

**15. CONFUSING: why doesn't she persuade the city instead of deleting it?**
*Where:* Rule 4: "Every person who accepts her edit weakens the push." Rook "chooses to believe" his eyes. Twist: "she can never win an argument with four million chips."
*Problem:* Rule 4 offers a non-violent path: witnesses. The twist needs a reason that path fails. Otherwise she's a villain by choice rather than by the rules. That's allowed, but then the bible should say so.
*Fix:* The consensus corrects disagreement. Every tick, each chip signs what the Common shows its owner, and the Census owns the screens; the PSAs are writes in progress. Rook is the exception because he chose his eyes over his feed. Persuasion works one Rook at a time, and Final Count is weeks away. She does the maths. Her flaw stays hers: she takes the fast way and decides for everyone, exactly as the Census did to the Tidelines (Q4).

**16. CONFUSING: Root Access's freeze, charge and cost don't match the fiction.**
*Where:* `unlockRoot`: "There's a gap between their ticks … Nine times a second." In `main.js` the meter charges from damage, kills and catches, and `startUlt` costs no focus. Banner: "EVERYTHING IS EDITABLE".
*Problem:* At triple clock the world would look like one-third speed, not frozen. Nothing explains why hurting troopers charges the meter. It's the one power with no heat cost, and the final edit (finding 5) needs it to have one.
*Fix:*
- **The ring is stolen authority.** Every trooper, relay and bolt carries Census signing keys, and breaking them shakes keys loose. A caught bolt is a caught signature, which is why catches charge the ring.
- **A full ring lets her sign one tick as the Census.** That's root, and root writes meet no pushback.
- **The freeze is her clock, not the world's.** To tag everything within one tick she boosts far past triple clock.
- **Cost:** the boost dumps her headroom (THROTTLED for about 1.5 s).
- **Banner:** keep "EVERYTHING IS EDITABLE" as her boast, though analog things aren't.

**17. CONFUSING: running out of heat never costs a memory.**
*Where:* Rule 3: "heat evicts memories". `main.js` `spendHeat`/`noFocus` only block the power. Ending: "Forty-two marks. One more than this morning."
*Problem:* The mechanic in the title has no teeth in play, and Moth's +1 mark isn't caused by anything the player did.
*Fix:* Make zero headroom evict a memory, as described in §3 (fragment greys out, a replay restores it, Moth's count follows). Fragments already sit on the memory layer in Chapter 1, so this doesn't break the rule about bending one layer per act.

**18. CONFUSING: "the torn piece was never there" erases its own consequences.**
*Where:* Rewrite row: "the gap closes, the torn piece was never there". `main.js` `updateEdits` comment: "the piece of it she's holding was never torn out".
*Problem:* If the slab was never there, nothing it crushed was crushed. Rewriting history after the fact is a much bigger power than this.
*Fix:* "The slab goes back where it came from; what it hit stays hit." Null's own line already says it: "Borrowing." Visual: stream the slab's cubes back into the wall instead of bursting them where it lies.

**19. CONFUSING: who renews a cordon, every chip or the officers?**
*Where:* `rewriteGate`: "Every chip on this street renews that order every second." STORY: "Every officer on station renews it". `main.js` counts live enemies plus relays for RENEWED ×n, and shows "SWEEP STILL OPEN" when n = 0.
*Problem:* "Every chip" would include every civilian, and then clearing the officers wouldn't help.
*Fix:* Change the line to *"Every officer on this street renews that order every second."* For the two gates that never open, show "RENEWED · FAR SIDE" instead of "SWEEP STILL OPEN": the garrison is out of sight, not absent.

**20. CONFUSING: Dash "can change nothing", yet the Auditor smashes cars.**
*Where:* Rule 2: "he perceives everything exactly and can change nothing."
*Fix:* Read-only means he can't sign records. He can't lock or stamp anything, can't count anyone in or out, and can't write himself well. His fists are physics. This also explains why the Census pairs him with the Lamplighter: Dash can *find* her because he sees what the Ledger filters out, but only the Lamplighter can *count* her.

**21. CONFUSING: how Iris found the Tidelines, and why Halden was the way in.**
*Where:* Iris: "Insurance adjuster whose Tidelines claims kept coming back *property does not exist*; volunteered for Halden to find out where 60,000 people went." Fragment: "Claim 4471 … Property does not exist."
*Problem:* If the people were deleted and the city forgot them, who filed the claims? And why would joining an Outlier trial help find them? v2 never says she's an Outlier.
*Fix:*
- (a) **Insurance runs on paper.** The law requires it, and insurers love paper. Her firm's paper books still held 60,000 policies the Ledger had forgotten. When the "flood" was declared, the paper system opened a claim for every one, and the Ledger answered *property does not exist*. She noticed because she worked in the one medium the Census can't edit, so Rule 5 pays off.
- (b) **State that she tested as an Outlier.**
- (c) **Halden is where the Census does its subtraction.** The Tidelines' records were routed through Halden's denominator programme (the rail-yard fragment reads "Destination: DENOMINATOR"), so Halden was the only way in.

**22. CONFUSING: which layer is Moth's end scene in, and what do the tally marks count?**
*Where:* Ending: "Forty-two marks. One more than this morning." `main.js` arm tally shows 41/42. The frame puts every chapter's end in Moth's chair. Twist: "she has spent nearly all of hers."
*Problem:* If the chair is the present, she has lost nearly everything and 42 is far too few. If it's the memory, the frame clue goes slack.
*Fix:* Set a rule: Moth's *words* come from the memory and the *chair* is the present; the scene is the seam between them. The marks count memories she noticed losing, so 41 and 42 are that night's numbers. The Act 3 reveal shows the present arm: both arms filled, and Moth has started on paper.

**23. CONFUSING: is the sea agreed or not?**
*Where:* Addendum §9: wireframe means "nothing is agreed out there", and the sea grid "never ripples (story clue)". v1 Tidelines twist: "The 'water' is a render mask". STORY: "the sea cools him."
*Problem:* The harbour can't be both "nothing agreed" and the Census's agreed mask over a district. And if it's only a render, it shouldn't be able to cool a 650 kg suit.
*Fix:* Two zones. From Pier 9 out to the old Tidelines line is agreed sea: grain told to be water, so it's wet, cold and deep, and real by Rule 1. It cools the Auditor fine. Beyond that line, the Census survey grid lies over what it doesn't hold, and the ghost skyline sits where the agreed sea ends. The Act 2 Surge cracks the agreed part.
Physics note: the armour is a heat pump, and a heat pump needs somewhere to dump heat. Water carries heat away about 25 times better than air, so "freezer" works if REM adds "…and the air's not enough tonight."

**24. CONFUSING: the title card's narrator contradicts canon.**
*Where:* `dev/template.html` / `index.html`: "The Census wiped every record of her." and "Run too hot and her brain starts deleting memories."
*Problem:* She deleted herself (Act 2 twist), and evicted memories aren't deleted; they go to REM. A narrator who lies isn't planting a seed, it's cheating.
*Fix:* "Every record of her was wiped." and "Run too hot and her chip starts throwing memories away." Both read as true on replay.

### NITPICK

**25. NITPICK: 99.97% vs. 99.9997%.** `cyber.js` PSA cell 5 and the addendum §3 say "99.97% · FINAL COUNT IS COMING". Weil and `level.js` ("ENUMERATION 99.9997%") disagree. Use 99.9997% everywhere: it's about 12 people, which gives the number a meaning (finding 7).

**26. NITPICK: wrong rule citations and unclear wording.**
- Cold Storage: "No chips (Rule 1): once out, the Census can't follow" should cite Rule 5 and say "can't follow *by chip*"; sweeps and Lamplighters still can.
- Rule 3: "collect in her chip and became REM" should be "become".
- "Rook's tip turns him from witness to ally": unclear whether "him" is the informant or Rook.
- Moth's door is "below Pier 9" in some lines and "in the old ferry terminal" in others. Say once that the ferry terminal sits under Pier 9.

**27. NITPICK: where is the chip?** v1 says "behind the ear", the addendum puts Null's chip glow at the nape, and `tally.js` puts an amber dot on every Census crown. Put the implant at the nape (that's what the top-down camera sees). The crown light on troopers is a uniform beacon wired to it, not the chip itself.

**28. NITPICK: her mark.** "Someone painted my mark. My zero." The Census mark for her is UNCOUNTED (IIII, no slash), and graffiti says 'NULL WAS HERE'. Make her mark **∅**: a zero with the tally slash through it. It's the empty set, a sealed count of nothing, and it fits the tally-code language. Line: *"Someone painted my mark."*

**29. NITPICK: the last ferry.** Rook says "The last ferry to Halden Island left without passengers." The departure board (`landmarks.js`) says "CANCELLED · NO FURTHER SAILINGS", and `level.js` says "LAST SAILING CANCELLED". Pick one. I'd keep Rook's line and make the board read "DEPARTED · 0 ABOARD", a count seed for the present.

**30. NITPICK: "the one witness REM can't edit."** That's Moth's secret in the cast table, but Dash is a second one, since he's read-only. Change it to "one of two witnesses REM can't edit, and the only one without a chip."

---

## 5. Unanswered questions, with proposed answers

1. **What is REM, physically?** The chip's memory-consolidation process. Sleeping brains replay memories to keep them (that's real neuroscience), and her chip does the same with the pages it evicts. Run on enough of a person, the replay becomes a model of her, and the model talks. The name covers all three meanings: Remainder, REM sleep, and a line of code that doesn't run.
2. **Why doesn't the Census just delete her?** It can't select her, because NULL matches nothing. That's why sweeps, guns, the Auditor and the Lamplighter exist.
3. **Why doesn't it delete Moth and the uncounted?** There's nothing to delete. They can only be removed physically: caught, caged, and shipped to Halden to be chipped. Cold Storage is that pipeline.
4. **What were the 60,000, technically?** Chipped people whose chips refused to sign: the Tidelines voted no as a district. Unanimity was impossible while they existed. The Census couldn't persuade them, so it deleted them and persuaded everyone else they had drowned. Iris does the same thing, for the opposite reason, one level up. That's the spine.
5. **Why 9 Hz?** It's the city's median alpha rhythm. The chip paces perception in frames of about 110 ms so that four million people see the same frame. Outliers are people whose rhythm is too far off for the chip to lock.
6. **Who lights the lamps under the water?** Pick one for Act 2. (a) The tombstones' glow: deleted records still sitting in history. (b) The Tidelines' uncounted, the ones without chips, who survived the deletion by the same rule as finding 7 and live behind the mask by oil lamp. I recommend (b), with (a) as the Chapter 1 first-pass reading. It gives Act 2 a population and gives Moth a supply line.
7. **Why is Weil always on screen?** Being seen is what keeps her alive. A provisioned record lasts as long as copies hold it, and every chip that watches "REGISTRAR C. WEIL · LIVE" (`level.js` already prints it) renews her. Final Count would make that permanent.
8. **Why can't the Census bring back Weil's son?** He vanished before 2049, so there's no record of him. That's why she wrote the Lost Persons Act and why she wants Final Count: she knows exactly what "no record" means.
9. **What does Final Count actually do?** Three things:
   - It seals the declared fields, so nobody can be deleted, added or changed.
   - It purges history, so the Tidelines' tombstones are gone for good.
   - It re-provisions any counted person who dies, which ends death for the counted.

   Mirror: Weil's Final Count is a closed city of 4,118,227 forever; Iris's is a closed city of one.
10. **Why does Dash serve the Census?** It controls his cooling. Being read-only means he can't stop counting, and only cold quiets the counting. The Census keeps the armour cold. The sea is the one cold the Census doesn't own, which makes his retreats a minute of freedom.
11. **Why does the Census shoot if it needs her alive?** Census bolts are "count rounds" built to drop a body, not kill it. SIGNAL LOST means her chip has gone dark and she's been caught. An optional sharpener: REM is a dead man's switch, so if her chip dies, REM runs the plan. That's why the Census wants her caught, not dead.
12. **Is someone written back from a record the same person?** Own the question. Restored people come back *as counted*: everything the Ledger knew, nothing it didn't, so no secrets and no unrecorded memories. Weil is the test case all game. This turns COMMIT and DIVIDE BY ZERO from undo buttons into real prices, and gives Moth's ink one last job: holding what the record never did.
13. **What's left of the city in the present?** The bones: brick, iron, timber, stone. Everything made with grain went with its records: cars, signs, AR, cordons, and the Spire if it's grain-built. Only the art bible's first layer remains, wet but with no rain. There's no tick either, so her overclock has nothing left to be faster than.
14. **Where does the mass come from?** Writes reshape grain; they don't create it. Cover comes out of the street, the slab out of the wall, and re-provisioned troopers out of Census stock (the columns are deliveries). The 60,000 would be rebuilt from the grain of the four million. It's grim, and it's the detail that makes COMMIT land.
15. **In Act 1 terms, why doesn't the rain ripple the water?** Don't explain it. It's the one thing outside the system. Give RAIN = SAFE a first-pass meaning (rain hides a hot head from a heat sweep and cools her) and let the ripples sit there for the careful player.

---

## 6. Keep

- **The count's arc:** "minus one" in Harrow, "…One." from the Auditor, "the count is one" at the end. The NULL logic in §3 makes it literal, so don't lose any of the three.
- **Cordons as renewed orders, RENEWED ×N, relays.** This is the best demonstration of a world rule in the build. It's a lease (real distributed-systems design), so it will survive any expert.
- **"Held = written" voxels and the amber re-render sweep.** Grain under her lock and the city writing back: already the right picture.
- **The Auditor's `grip: false`, the sea retreat, and "Overheating. Re-provisioning."** All three are correct under the model.
- **"Something with paperwork"** and **"Grenades are countdowns. Countdowns are just counts."** They explain how much a thing's record holds and how its fields work, in the player's language.
- **REM's "Then we'll need a quieter city."** The whole twist, in Chapter 1, readable as a joke.
- **The plaza floor count dropping with every kill.**
- **Moth as the AR-dark place:** analog type is never AR, and the strips stop 15 m from his door.
- **The act discipline:** one layer at a time, and a city-layer cause for every Chapter 1 artefact. It's what forces the rigour; keep enforcing it (finding 11).
- **The rain that never ripples**, as the single deliberate exception.
- **COOLANT, "CLEAR · COOLING DOWN", the OVERCLOCK start button, and the empty violet brackets over her head.**
- **v1's least-recently-used eviction** ("the tattoos aren't a diary; they're a keep-alive"). v2 lost it. Put it back: it's the best single idea in either draft, and it's what makes heat cost memory instead of health.
- **Levelling up mid-chapter.** It already makes sense in the frame: Moth is inking her arm in the chair while she replays.
