# Red team: Story v3

*A hostile read of `docs/STORY.md` (v3) and `docs/story/LEDGER.md`, checked against the five panel reports and the v3 rewrite of `dev/src/chapter1.js`. "§n" is a STORY.md section, "#n" is a LEDGER row, and "L n" is a line in chapter1.js.*

---

## Verdict

- **v3 closes most of what the panel broke.** These are now fixed: one held memory instead of two, the overclock defined, survivors decided by rule, the seal separate from 100%, physics vs decree, provisioned officers, an Act 3 clock, the quieter-city line in Iris's mouth, the manifest moved out of Chapter 1, and the sweep orders. The shape of the twist is sound, and chapter1.js follows v3 closely.
- **What's still broken is the arithmetic and the definitions underneath.**
  - The count has three definitions, and the Act 3 clock uses the wrong one.
  - Dash's read-only record breaks "one of one" and gives him a veto that makes the wipe unnecessary.
  - The restore price makes both good endings unaffordable.
  - Both restoring endings walk straight back into 2052.
- **"Iris decides" holds in intent, but it isn't defended.** The bible leaves four cheaper ways to stop Final Count in plain sight: the Auditor's veto, Weil's LIVE feed, an analog room, and a car through the Abacus. Until each one is closed, players won't read the wipe as a tragedy. They'll read it as a blunder.
- **The frame leaks in three places.**
  - The second tape is analog, so Moth could just play it.
  - The informant branch lets a replay change who is alive in the present.
  - The arm, the one anchor that "can't lie", says FOR THE MONEY.
- **It's getting heavy.** The bible has five kinds of body, five symbols for her, a six-tier price list, two Act 2 guilt mechanisms and two tapes. The LEDGER also marks as "CH1" several answers that a first-time player won't get. See the cut list at the end.

---

## Findings

### BREAKS

**1. The count has three definitions, and the Act 3 clock uses none of them. (BREAKS)**
- **Where:** §2 "The count" (IDs over bodies; twelve bodies without an ID, "Iris among them"). §5 NULL row ("Counting skips a NULL… 'count = 100%' can never come out true"). §9 Act 3 clock ("If four million see her at once, she's counted, the city hits 100%"). §12 count-bolts ("one sticks: COUNTED"). #21, #23. L68: "One null in a sum and the answer's 'unknown'."
- **Problem:**
  - Twelve bodies are uncounted. Counting Iris leaves eleven, so the Recount can't reach 100%.
  - If a NULL made the sum "unknown", Weil couldn't broadcast 99.9997% two zones earlier.
  - In SQL, COUNT and SUM *skip* NULLs, so a NULL would be harmless. Programmers are exactly the audience for the NULL joke, and they'll catch this first.
  - "IDs = chips answering 'present'", but a sighting isn't a chip answering, so neither the Lamplighter nor the Recount could count anyone.
  - §5 says she "can't be counted by chip". §12 has a count-bolt write a Tally into her that can stick.
- **Fix:** one definition, in §2:
  > "A body counts when a live record holds it: its own Tally answering 'present', or, under lockdown law, enough witnesses. The percentage is held bodies over known bodies. Twelve known bodies are unheld: Iris and eleven of Moth's people. The eleven can be caught and chipped. Iris can't: her fused chip burns out any Tally put into her. That's what a count-bolt does, until one sticks. Witnesses are the only way to hold her."

  The Recount then threatens all twelve, because it searches rooms, Pier 9 included. That raises the stakes for Moth's people.
  - New §5 NULL row: "The Ledger can't attribute her writes or select her by ID. That's why she can't be locked or deleted. NULL isn't why the count is short; her body is."
  - #21: "Rounding off is losing someone, and the Act forbids it."
  - L68: REM, "Ninety-nine point nine nine nine seven. They can chip the others once they catch them. Every chip they put in you burns."

**2. Dash's record breaks "one of one", Rule 2 and the audit. (BREAKS)**
- **Where:** §2 "his record has been frozen since Halden night and nothing can write to it". §10 "The Ledger holds one live record, hers". Rule 2 "No record is off-limits". §14.5 "Only analog things and Dash are out of reach, because there's nothing to write". §6 "only the Auditor can close a count". L146 "Auditor reports: audit failed."
- **Problem:**
  - A record nothing can delete is still in the Ledger after the wipe. That makes two records, not one.
  - A chip that "can sign nothing" can't answer "present". So Dash is an unheld body, and he blocks 100% just as Iris does.
  - A frozen record inside the Ledger is an off-limits record. Rule 2 forbids that, and §14.5 says there's nothing to write.
  - A man who can sign nothing can't renew sweep orders, file an audit or "report" anything. The Census's only certifier could never certify.
- **Fix:** make him Iris's mirror.
  > "Halden moved Dash's record out of the Ledger into his own chip, frozen, as it moved hers. Hers is read-write; his is read-only. He still receives every frame. The Census counts him through the suit: it's provisioned, carries the Auditor's ID, answers 'present' for him, holds his sweep orders and files what he counts. His count is the only one nobody can edit, which is why only the Auditor can close a count. The suit can't file while it's being re-provisioned, so walking into the sea voids the audit."

  At the wipe the suit comes apart, and he's a body with no record, like Moth. "One of one" holds. Rule 2 holds too: no record *in the Ledger* is off-limits. L146 becomes "Auditor's suit reports: audit void."

**3. Four cheaper ways to stop Final Count sit in plain sight. (BREAKS)**
- **Where:** §9 Act 3 clock. §10 "Why". §6 Weil ("exists because the city keeps watching her"). §10 "the Registrar's seal went with Weil". §12 relays and L46: "Hit one with a car and it's an accident."
- **Problem:** the bible offers persuasion and the son's policy as the roads not taken. Players will find four more, all cheaper than four million lives:
  - (a) Dash fails audits on purpose, and only the Auditor can close a count, so he can veto Final Count forever.
  - (b) The seal dies with Weil, and Weil lives only while she's watched, so cutting the LIVE feed would do.
  - (c) The Recount counts by sight, so she could sit out the dawn in an analog room below Pier 9.
  - (d) Chapter 1 spends a whole zone teaching "hit it with a car", so put one through the Abacus.

  If any of these works, the wipe isn't a choice. It's a blunder.
- **Fix:** close each with one line.
  - (a) "After Chapter 1, Weil knows the Auditor fails her. The Recount is built to need no Auditor: four million witnesses close a count by weight."
  - (b) "The seal belongs to the Registrar's office, not to Weil. If she lapsed, her deputy would seal by morning. After the wipe, nobody is left to hold the office."
  - (c) "The Recount is a lockdown of the whole city, and it never lifts. From dawn, a sighting by anyone is a sighting by everyone, and officers search rooms."
  - (d) "The Abacus isn't where the Ledger lives; every Tally holds it. Smashing it stops nothing. It's only the place where every record is in reach at once."

**4. "Holding" is undefined, and 2052, Weil and the wipe each need it to mean something different. (BREAKS)**
- **Where:** §2 "Every Tally holds a copy". §7 2052 "Nobody on time held their records". §6 Weil "exists because the city keeps watching her". Rule 4 "Every chip that still holds the old version re-asserts it". §10 "On the next tick nobody is left to write anything back".
- **Problem:**
  - If every Tally holds the whole Ledger, then four million chips held the Tidelines' records, and the district couldn't have lapsed.
  - Weil wouldn't need watching, and any single deletion anywhere would heal.
  - In the wipe, bodies take a moment to come apart (the in-game dissolve is 1.6 s, about fourteen ticks). Their chips are still there on the next tick to re-assert everything.
- **Fix:** add to §2:
  > "Every Tally stores the whole Ledger but only holds (renews and defends) what its wearer attends to: themselves, who they see, what they own, who they love. A record nobody holds lapses like a lease. A late chip's 'present' doesn't count, so an Outlier is held only by the people around them. A chip whose own record has closed stops signing on that tick. The body takes a second to come apart, but it stopped voting at once."

  One rule now covers all of these:
  - 2052: late chips, and nobody else was looking.
  - Weil: she's watched.
  - Pre-Halden Iris: a late chip, held by her office and her family.
  - A single deletion: healed by the people who love that person.
  - The wipe: everyone at once.

**5. The restore price makes both good endings unaffordable and turns the motive into a straight trade. (BREAKS)**
- **Where:** §3 price list item 6 ("a person's worth of her"). §10 "She priced the delete right and the restore wrong… Four million is more than any mind holds." §11 COMMIT ("she can afford sixty thousand"), DIVIDE BY ZERO ("spends everything… then REM, then herself"). §15.1, the default motive.
- **Problem:**
  - If one person costs a person's worth of her, she can restore about one person. Sixty thousand is out of reach.
  - "More than any mind holds" rules out DIVIDE BY ZERO outright, because Iris plus REM is still one mind.
  - Worse, the motive collapses. If she priced the delete right, she knew the boost would take nearly everything. She trusts only her own sums, so she also knew nothing would be left for the restore. The reboot was never her plan, and the default motive falls back into the "straight trade" alternative.
- **Fix:** price by size, and move her mistake to the boost.
  - Price list item 6: "Write a person back from a tombstone: nobody pushes back any more, but a whole life is a big record. Sixty thousand is a fortune. Four million is everything she has, REM included."
  - §10: "She priced the restore right and the boost wrong. She expected the delete to cost a night's memories; fitting four million tags into one gap took nearly all of her. On paper the restore was still affordable. She had nothing left to pay with. Everything the boost took is in REM."

  Now the replays (buying back enough for COMMIT) and DIVIDE BY ZERO (spending REM) are plain arithmetic.

**6. Both restoring endings walk straight back into 2052. (BREAKS)**
- **Where:** §11 COMMIT and DIVIDE BY ZERO. §7 2052: the Tidelines lapsed because their chips ran late.
- **Problem:**
  - The 60,000 come back with the same late chips that lapsed them.
  - In DIVIDE BY ZERO they're back among four million on-time chips, nobody holds them, and they lapse again within the week. The ending undoes itself.
  - In COMMIT their chips don't answer "present", so the count isn't 100% and she can't seal.
  - DIVIDE BY ZERO also has her choose who comes back ("only the living": not Weil, not the officers) in the same breath as "she gives the decision back, which undoes her flaw".
- **Fix:** have the two endings answer 2052 in opposite ways.
  - **COMMIT:** "To seal, she has to count them, and their chips still run late. She writes all sixty thousand onto the tick without asking: convert, don't lose. Then she seals." She becomes exactly Weil, and Weil's creed as her last line lands harder.
  - **DIVIDE BY ZERO:** "She writes back every record the wipe closed, Weil and the officers too, and writes the truth back with them: every chip holds 2052 as it happened. Four million people now know the Tidelines exist, and knowing is holding. Whether they keep holding them is theirs to decide. She leaves the paper policy on the Registrar's desk."

  DIVIDE BY ZERO now really gives the decision back, and it hands Weil the card Iris never played. Weil's son is among the 60,000.

**7. Everyone written back is "provisioned" by v3's own definition. (BREAKS)**
- **Where:** §2 "Provisioned: a body made entirely of grain, built from a record". §2 counted bodies ("when a counted record closes, the grain takes the body apart"). §11 "She writes back only the living". §9 Act 2 officers. §12 "the light column is a delivery".
- **Problem:**
  - Every restored body was taken apart and has to be rebuilt from a record, out of grain. That is the definition of provisioned.
  - So the four million and the 60,000 come back as what Weil is. The line between "the living" and "Weil and the provisioned officers" has no mechanism behind it.
  - It's also unclear what an officer is. Either they're people who died once, like Weil, or they're living people at home whose posted body is grain. Act 2's guilt and the plaza counter depend on which.
- **Fix:**
  - Own it, in both endings' closing beat: "Anything written back from a tombstone is grain. The restored are provisioned, as Weil is, and like her they don't know." It's the price nobody priced.
  - For officers, pick: "Sweep officers are people who fell in an earlier sweep and were re-provisioned. The Census staffs sweeps with them because they can't be lost." That matches "a fallen one is re-provisioned", the plaza count and Act 2.

**8. The arm, the anchor that "can't lie", contradicts itself. (BREAKS)**
- **Where:** Rule 3 "ink keeps it forever". Rule 5 "REM can't touch them". §8 memory layer "skills go cold when their memory is evicted". §8 "The arm in a replay is her present arm, which is why it can't lie". §9 Act 1 "Her arm says FOR THE MONEY". §12 "A level is a memory clear enough to ink".
- **Problem:**
  - If ink keeps a memory forever, inked skills can't go cold.
  - If the arm in a replay is her present arm, it already carries forty-one replays' worth of ink, so the skill arm should start nearly full.
  - FOR THE MONEY is Dash's cover story, a lie. Who inked it? Moth knows the truth, and the arm is the one thing in the game that can't lie.
- **Fix:**
  - Rule 3: "Ink keeps the words forever, not the memory. A tattoo she can't remember is a fact, not a skill."
  - Skills are ink gone cold, and XP (recall) relights them. At replay 42 her arm is full of cold ink from earlier runs. The skill screen lights ink; it doesn't add it.
  - Act 1: "Her arm says CLAIM 4471": the question she brought back, not an answer. FOR THE MONEY lives only on the consent form fragment (L53).

**9. The informant branch lets a replay change the present. (BREAKS)**
- **Where:** §10 "The informant, if she caught him… If he got through… he went with everyone else". #59. §8 "Retries drift in small details; the arm settles what really happened." L186 `endingInformant`: "Squad came knocking an hour ago. Somebody in armor sent them to the wrong pier."
- **Problem:**
  - The chase is replay 42 of a night that happened once. Whether a man is alive in the parlor now can't depend on how the player plays a memory.
  - Theorists will use this to argue that replays rewrite the past, which breaks the frame.
  - L186 makes it worse. Present-Moth, in the present parlor, reports a Census raid "an hour ago" in a city that has had no Census for six weeks, and the line only plays on one branch.
- **Fix:** fix the fact and let the branch be memory.
  > "In the real past she caught him. He's in the parlor, one of the twelve, and he's the one who sold them out."

  If the player loses the chase, it's a corrupt recall, and Moth corrects it. Replace L186 with: Moth, "You caught him. You always forget that you caught him." Rewrite #59 to match.

**10. The second tape is analog, so it survives, so Moth can just play it. (BREAKS)**
- **Where:** §10 "she records a second tape… She gives REM one memory to keep: the choice and the reason". Rule 5. §6 Moth "won't tell her: telling isn't remembering". L99: "Your own voice on a tape".
- **Problem:** an analog tape survives the wipe (Rule 5), and it's her own voice giving the reason. That short-circuits REM's hold on the choice and the whole reason to replay. "Telling isn't remembering" covers Moth's words, not her own recording.
- **Fix:**
  - "The second message is recorded on the Abacus's own recorder, which is grain. It came apart with everything else. The only copy is the memory REM holds."
  - The Halden tape stays analog and turns up in Act 2.
  - L99: change "on a tape" to "on a recording", so the fragment still doesn't say which one.

### CONFUSING

**11. The Abacus is grain, so the endings take place at a pile of dust. (CONFUSING)**
- **Where:** §10 "How". §11 "carried out at the Abacus". §10 "The last playable input of the game is the Root Access gesture". §10 "There's no tick".
- **Problem:**
  - Census hardware is grain, and the wipe took all grain. After the wipe the only full copy of the Ledger is in her chip anyway, so she doesn't need the place.
  - §10 calls the wipe gesture the game's last input, then §11 has the player walk and act after it.
  - With no city tick, there's no "gap between ticks" to write in.
- **Fix:**
  - "The Abacus stood inside the old Harbour Exchange. The machine is dust; the stone shell stands. She walks there because it's where she did it. The Ledger is in her chip, so she could end it anywhere."
  - Change "last playable input of the game" to "last input of the last replay".
  - Add: "With no city tick, every moment is the gap. Nothing pushes back; only heat limits her."

**12. Who picks the chapter, and what forces REM to ever play the Abacus? (CONFUSING)**
- **Where:** §6 REM "chooses their order". §8 "It controls only order and timing, which is how it keeps the Abacus for last". The hub-and-chapters structure (fixed).
- **Problem:** if REM controls the order and wants to keep the choice, it never has to run the Abacus. It could loop Chapter 1 forever, and maybe it has: that's 41 runs. REM choosing the order also clashes with a hub where the player picks chapters.
- **Fix:** split the jobs.
  > "She picks the night (the hub). REM picks what surfaces inside it: fragments, powers, rain. Each chapter's last fragment opens the next. The Abacus opens when she's taken back enough of Act 3. REM can slow that by burning her heat, but it can't stop it."

  Also say what the 41 were: "Forty-one runs of Chapter 1, each ending at Moth's door with less than it cost."

**13. Halden night is called a rehearsal, but of what? (CONFUSING)**
- **Where:** §7 2059 ("she deletes Halden's records and her own"). §7 "Halden night, 2052 and the wipe leave the same survivors… Halden night was a rehearsal." Rule 4.
- **Problem:**
  - "Same survivors" means some people didn't survive. Did Halden's staff come apart?
  - If they did, she deleted people before Chapter 1, and that, not "her Surges wear the city down", is the real Act 2 twist.
  - If they didn't, it isn't a rehearsal.
  - Deleting her own record was also a decree. By Rule 4, her mother, her sister and her office should have written it straight back.
- **Fix:**
  > "Halden ran on provisioned staff. She deleted the island in one Root Access tick: every file, every officer, her Subject Zero record, all held only by people on the island, all gone on the same tick. Dash survived because nothing could write to him. The Census re-provisioned the staff and restarted Halden."

  For her family, see Still unanswered, item 3.

**14. What she can lift doesn't follow the rules. (CONFUSING)**
- **Where:**
  - §2 uncounted: "No write touches them; they can only be caught." L119: "Grab him". The build's catch check (main.js 2439) counts `held`/`gripped`.
  - §12 and L133: the Auditor, "Read-only: there's nothing to grab", yet §2 lists the suit as provisioned grain.
  - #36: "Why not lift herself? There's no record of her to write", vs §2 "her record lives in her own head".
- **Problem:**
  - The build lets her lift an uncounted man, which "no write touches them" forbids.
  - The Auditor's suit is grain, so there is plenty to write.
  - She does have a record, in her chip; she even writes herself into the Ledger at the Abacus. So #36 is a hard "can't", and it's false.
- **Fix:**
  - (a) "She can't write him, but she can write his jacket: post-2049 cloth is grain." Keep `grip: true`. This also explains why she can't lift Moth's people, who wear analog clothes.
  - (b) Auditor, L133: "The suit carries a lock lease his count renews nine times a second, and he never stops counting. She could hold it. It would cost more than anything else on the street. Put something real in his way."
  - (c) #36: "She can. Her record is in the chip that's already running at triple clock, so every write to herself is heat straight into her head. One jump would cost a memory."

**15. "It renews faster than you can write" is false at 27 Hz. (CONFUSING)**
- **Where:** L57 (Clerks): "You can't hold a stamped thing: it renews faster than you can write." L47 (Wardens): "No grip through it." #35: "It renews faster than you can." Against: Rule 2 (she runs at three times the tick) and §3 "Locks are leases, not walls… holding it means overriding it every tick. Not worth it."
- **Problem:** she writes three times for every renewal, so "faster than you can" is wrong. "Can't" also breaks Justin's costs-not-contradictions rule. The player is told the wrong rule in the zone that teaches it.
- **Fix:**
  - L57: "Clerks. They stamp lock orders into anything near you. You could hold a stamped thing, but you'd be fighting the stamp nine times a second. Not worth the heat. Stamps expire. And Clerks are light. Throw them."
  - L47: "No grip worth having through it."
  - #35: "She can, but she'd be overriding the lease every tick."

**16. Resupply cites Rule 4, but Rule 4 says physics sticks. (CONFUSING)**
- **Where:** §12 Resupply ("The street still expects its bins, so the city puts them back (Rule 4)"). L163: "The street wants its bins back." Rule 4: "whatever physics does sticks". §12 relays.
- **Problem:** a bin smashed by physics should stay smashed, like a relay. If the street's expectations bring bins back, they should bring relays back too, and the plaza objective undoes itself.
- **Fix:** §12: "Street furniture is posted under a standing order: when a bin's gone, the street posts a new one. That's ordinance, not Rule 4. Relays are posted the same way, but only by a Census crew after the sweep." Keep L163 as it is; it now reads as ordinance. The amber ring is unchanged.

**17. REM's rain explanation is contradicted in the same minute. (CONFUSING)**
- **Where:** §8 "First read: rain cools her and hides a hot head from a heat sweep". L26 REM: "Rain's cold. It hides your heat." L29 radio, seconds later: "Heat signature, no Tally. Find it."
- **Problem:** the first thing the game explains is disproved by the next radio line and by the whole chapter. That isn't a seed that reads as something else. It's an error the player notices.
- **Fix:** make it a deliberate lie. §8: "REM's explanation is a lie. They find her in the rain all night; RAIN = SAFE is Moth's, and REM is steering her off it." Then give the doubt a voice. After L29, Null: "So much for the rain." REM: "Keep walking." Or cut L26 and leave RAIN = SAFE unexplained until Act 3.

**18. The sea: who owns it, and where does it end? (CONFUSING)**
- **Where:** §4 "The sea is the one cold the Census doesn't own". §7 "grain filled the district as sea". L155: the Auditor dumps heat "in the sea" at the Pier 9 docks, where "Lights. Under the water." plays. §10: "the Tidelines stand in the mud where the harbour was", while Dash sits "at the end of the ferry pier with his feet in the sea".
- **Problem:** the water at the docks is the agreed sea over the Tidelines (that's where the lights are), so the Census does own it. In the present the harbour is mud, yet Dash's feet are in the sea.
- **Fix:** draw the line. "The agreed sea fills the old Tidelines basin inside the harbour wall. The ferry pier runs out past the wall into the real Sound." Dash cools in the real Sound, walking off the seaward edge both times. In the present, the basin is mud and the Sound is still there at the end of the ferry pier. Or simply cut "the one cold the Census doesn't own".

**19. Act 2's guilt has no mechanism. (CONFUSING)**
- **Where:** §9 Act 2: "Her Surges leave raw, unsigned writes that wear the city down for innocent people", and officers come back "with a little less each time". Rule 4. §2 tombstones "holding everything the Ledger knew".
- **Problem:** Rule 4 heals every declared edit, so a Surge should leave nothing behind. And if a tombstone holds everything, a re-provisioned officer should come back whole.
- **Fix:** use NULL.
  - Surges: "Her writes have no author, and anything compared with NULL is unknown. When the city heals a field she touched, it can't check that it healed it right. Every Surge leaves records with a field nobody can read: a man whose name won't render, a door that's locked and open."
  - If you keep the officers too: "A record is a summary of a person. Provisioning builds a body from the summary, and the next record summarises the copy."
  - Then pick one of the two for Act 2 (see the cut list).

**20. Weil wrote the Lost Persons Act to find her son, then never looked him up? (CONFUSING)**
- **Where:** §6 Weil. §7 2040 and 2049 ("Weil's son, chipped in 2049"). §10 "a paper policy in the name of Weil's son".
- **Problem:** from 2049 to 2052 her son had a chip and a record. Looking him up is the first thing the Act's author would do, and players will spot this almost immediately.
- **Fix:** "He was chipped under the name he used on the street. She searched the Ledger for her son's name every night for nine years and never found it, and his chip never once answered 'present'." The card: "A Tidelines policy, 2051. Next of kin: C. Weil."

**21. Rook's "My desk" opens a hole in the chase. (CONFUSING)**
- **Where:** L117: "He has to say it to a face, at the transit-shed desk. My desk." L161 `chaseLost`: "Address filed… Tally issued."
- **Problem:** if the tip goes to Rook's desk, Rook can just not file it. Then there's no chase, and the lose branch makes no sense.
- **Fix:** cut "My desk." Or: "…at the transit-shed desk. I'm not at it tonight, and the man who is files everything."

**22. LEDGER rows marked CH1 that a first-time player won't get. (CONFUSING)**
- **Where and fix:**
  - **#3 Null:** the empty-bracket tag won't teach "NULL". L68 is the real answer (after finding 1's rewrite); point the row there.
  - **#9 Grain:** voxels show *that* held things change, not *why* a vote makes a wall solid. Mark it BIBLE.
  - **#10 The dissolve:** it shows a deletion but doesn't explain it. Mark it ACT 2.
  - **#22 What 100% costs:** Weil's line (L42) makes 100% sound good, and nothing in Chapter 1 says what it costs. Either add one line (Rook: "At a hundred they seal it. Nobody new, nobody back. Ever.") or mark it ACT 1 and accept that Chapter 1's stakes are personal.
  - **#25 The relay ring:** "BLK 9" won't read as "chips renewing". Mark it BIBLE.
  - **#42 Troopers dying:** no line in chapter1.js says they come back, so §12's "Act 1 Iris believes they come back" is never shown. Add one radio line, e.g. "Officer down. Re-post at station."
  - **#45 Weil "LIVE":** that's a twist seed, not an answer. Mark it ACT 3.
  - **#37:** "she'd be writing her own edits back" clashes with her writing herself in at the Abacus. Change it to: "A Tally makes her countable, and the count would be one closer to final."

### OVERREACH

**23. Final Count freezes too much, and that costs Weil her "both right". (OVERREACH)**
- **Where:** §2 Final Count, clause 1: "freezes every declared field: nobody added, deleted or changed, ever". Declared fields are existence, shape, identity, ownership and locks.
- **Problem:** freezing shape, ownership and locks means no new building, no sale and no lock, ever. No sane city signs up for that, so the "two people who are both right" spine buckles. The cost the bible actually wants is the purge plus no new people.
- **Fix:** clause 1 becomes "freezes existence and identity: nobody added, nobody deleted, ever." Keep clauses 2 and 3. COMMIT improves as well: her city can still build.

### NITPICK

**24. Marks, runs and "the same forty-one". (NITPICK)**
- **Where:** §7 "Forty-one replays so far". §8 "the tram ticket… and the audit… are the same forty-one". §8 "Overheating… costs more marks". #27 "one memory evicted per zone". L177 comment: "+1 per overheat". main.js `evict()`: once per area. L53 and L125 hard-code "forty-one".
- **Problem:**
  - Marks are runs plus overheats, so "the same forty-one" is only true if she never overheated in forty-one runs.
  - #27 and the code cap evictions at one per area; the bible doesn't.
  - On a second run Moth says forty-three, but the ticket still says forty-one.
- **Fix:**
  - Make the gap the seed: "The ticket and the audit count runs (REM's tally). The arm counts losses (Moth's). They match at 41 because the earlier runs never overheated. The first time the player does, they split."
  - Put the per-area cap in §8.
  - Feed L53 and L125 from a saved run counter, as Moth's count already is.
  - Fix the L177 comment to "+1 per eviction".

**25. Small errors. (NITPICK)**
- **§12 Powers and L167:** "expensive ones first", but the order is Surge, Rewrite, Root Access, which is cheapest first. Change to "cheapest first, so each costs more than the last."
- **§10:** the held memory "doesn't exist until the Census is gone", but she chose *before* the wipe. Change to "the night before the wipe". It's also given, not burned, so retire "burned memory".
- **§14.7:** "4,118,227 counted", but §2 uses that number as the body total. Change to "4,118,227 known bodies".
- **§2 writers table:** the Census persuaded the city of "a dead woman still alive". That means someone decided, which contradicts "she doesn't know". Cut it from the row; Weil persists because she's watched. (It makes a good mirror: the Tidelines died because nobody looked, and Weil lives because everybody does.)
- **Grain:** §2 says "since the 2040s", Rule 5 says "pre-2049". Pick one cut-off. Also, grain mortar in 1920s brick means the present city falls down. Change to "Grain skins the old brick; the lime mortar underneath is original."
- **§13 Halden cage:** "So do the parlor and Dash's suit." The suit is Census grain. Change to "So does the parlor."
- **§1:** "Iris erases four million so the 60,000 can come back" reads as the trade, not the default reboot. Change to "…so everyone, the 60,000 included, can come back."
- **§9:** "Final Count at dawn" vs "the Recount is days away". Change to "at dawn on the fourth day".
- **§7 2059:** she "tests as an Outlier", yet her chip had never answered in her life. Change to "registers for Halden".
- **§2 lease holders:** the list leaves out sweep orders. While the suit is in the sea, nobody renews them. Add: "Sweep orders are held by whoever has the count; while the suit re-provisions, the station holds it."
- **§6 Moth:** "He and Dash are the only two witnesses REM can't edit." The twelve can't be edited either. Change to "…the only two who saw all of it."
- **§11:** "the first time the player moves in the present", but the parlor is the present. Change to "the first time the player goes outside in the present".
- **#76:** "Moth and the twelve uncounted", but §2's twelve include Iris. Decide whether Moth is one of the twelve and use one number.
- **§6 REM:** "comps from the house" implies REM chooses which fragments to give, but §8 says REM can't refuse a fragment she reaches. Cut "comps from the house".
- **L174:** "Every one you drop, the gap gets wider" follows "every one of theirs", so it reads as "every thought you drop". Change to "Every officer you drop, the gap gets wider."
- **L33:** "They can't delete a row that doesn't exist" implies they'd delete her if they could, but the Act forbids that. Change to "You've got no row. So they send people to write one."

---

## Still unanswered

1. **What do the restored remember?** Up to the tick of the wipe. They wake weeks later in a city of dust. In DIVIDE BY ZERO they also know 2052, because she writes it in (finding 6).
2. **Why not copy the Tidelines' tombstones out before the purge?** She could, into her own head, but it's the restore cost paid early. And it doesn't help: once the Ledger is sealed, every chip defends it, so writing sixty thousand into it is a decree four million would fight forever.
3. **After Halden, did her mother and sister remember her?** Yes. But the fusion had already moved her record into her chip, so there was nothing in the Ledger for them to hold. To them she was a daughter the city couldn't find, like Weil's son.
4. **Why is her sister's girl unchipped?** She's an Outlier kid whose chip never answered, and her mother sent her to Moth before Halden could take her.
5. **Who painted COUNT: 1 on the Harrow shutter in 2061?** Moth's people, answering the radio's −1. It's real graffiti from the past; the after-twist meaning is irony, not a leak (the crossing rule allows nothing else).
6. **Does Iris die in DIVIDE BY ZERO?** Say so either way. Proposal: her body is flesh, so deleting her record doesn't kill her. She has spent everything, so what walks away has no memories and no power. Moth inks IRIS CALLOWAY. THAT'S YOU. on a clean arm.
7. **What happens to Dash in each ending?**
   - COMMIT: he stays outside the count, counting the Registrar as one.
   - DIVIDE BY ZERO: the restored Census re-provisions a suit, and he walks into the Sound instead.
   - LET REM: he counts the rain.
8. **What happens to the twelve in each ending?**
   - COMMIT: uncounted forever in a sealed city; never counted, never lost.
   - DIVIDE BY ZERO: hunted again, unless the city chooses otherwise.
   - LET REM: they live beside a woman who never leaves the chair.
9. **What does present-Iris believe between chapters, and can she leave the parlor?** She believes it's the same night. The parlor has no window, and Moth keeps the door shut. The first time she opens it is the walk to the ending.
10. **How does anyone know she did it, not REM?** The Abacus answers only to a live record, and REM isn't one. The Ledger's last entry is the only write she ever signed: *author CALLOWAY, I.* That makes "Iris decides" mechanical, and it's the best single line for the Act 3 reveal.
11. **What does the slow road look like in play?** Rook on station: cordons read `RENEWED ×(N−1)`. One chip that trusts its own eyes is one fewer pushing back. Show it once in Act 1 so the road not taken was seen.
12. **Why didn't Weil's own bureau notice she'd died?** In a city that can't lose anyone, nobody checks for death.

---

## Cut list

- **Two tapes become one.** Keep the Halden tape (analog, Act 2). The choice is a memory REM holds, and it opens with the same line (finding 10).
- **Five kinds of body become three, plus one exception.** Keep counted, provisioned and uncounted. Iris and Dash become one exception, "self-held": records in their own chips, hers read-write and his read-only (finding 2).
- **Two Act 2 guilt mechanisms become one.** Keep the NULL residue from Surges, because it's *her* sin. The copy loss in officers is the Census's sin and muddies hers (finding 19).
- **The informant branch becomes a fixed fact:** she caught him (finding 9).
- **The price list goes from six tiers to four:** catch a bolt (nearly free), lift and throw (physics), tear or override (a loan), write a life back (a fortune).
- **Five symbols become three.** Keep −1 (the Census), ∅ (her mark) and 1 (Dash). NULL stays a word, not a number. Cut "Moth is a zero" and THEY CAN'T COUNT ZERO. Subject Zero stays as a file name only. Also cut REM's third meaning ("a line of code that never runs").
- **The "local tick" explanation for Root Access charge:** keep L174's one line and never explain it further.
- **The seeds table:** thirty Chapter 1 seeds is too many to land. Put about ten on the critical path as forced lines, not fragments:
  - −1 / "It is now"
  - the plaza count
  - "quieter city"
  - "He'll survive it"
  - "…He said one"
  - RAIN = SAFE
  - "You're late"
  - the marks
  - "I've got it"
  - COUNT: 1

  Leave the rest as fragments, and accept that most players won't see them.
- **§15 alternative 2 (Weil's son is Moth):** don't seed it. It collides with Moth's own Tidelines backstory and with the paper policy.
- **"Halden night was a rehearsal":** keep it only if finding 13's fix is adopted.
- **"Physical / declared fields", "leases", "tombstones":** bible words only. Never put them on screen.
