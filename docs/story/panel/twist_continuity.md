# Twist architecture and continuity — OUTLIERS: Overclock

*Panel role: twist architect and continuity editor. Sources: `docs/STORY.md` (v2, canon), `docs/STORY_v1.md`, `dev/src/chapter1.js`, in-world text in `dev/src/main.js`, `level.js`, `landmarks.js`, `cyber.js`, `facade.js`, `dev/template.html`, `README.md`. Line numbers are from the current tree.*

---

## 1. Verdict

The twist is the right one, and Chapter 1 already teaches how it works: cordons lapse when nobody renews them, and Root Access lands every write in one tick. What's missing is the story machinery underneath it.
The bible has two different "burned memories", a REM that "searches" for a memory the rules say it already holds, a Census that "wants" a memory that only exists after the Census is gone, a survivor list that forgets Moth's own unchipped people, and endings that undo themselves.
All of these can be closed with rules Chapter 1 already implies. Counted people are renewed like cordons. Read-only can't be written to. REM holds everything that gets evicted. Each replay costs one tally mark. Overclocking is how she got ahead of the tick back then, and it's how the replays run now.
Fix the 12 BREAKS below and the twist becomes the tightest part of the game.

---

## 2. Master timeline

**Layers.** REAL PAST = what happened, once. REPLAY = what the player plays: REM's live re-run of a memory inside her overclocked chip while she sits in Moth's chair. PRESENT = the empty city and the parlor, now. **FLAG** marks a gap or contradiction.

| # | Layer | Event | Flags |
|---|---|---|---|
| 1 | REAL PAST | Constance Weil's son vanishes at nine. | **FLAG:** no year anywhere. Proposal: about 2040; it's why she pushes the Lost Persons Act. |
| 2 | REAL PAST, 2049 | Lost Persons Act: everyone gets a Tally, which answers "present" 9 times a second. Moth refuses and is never chipped. | **FLAG:** v2 never states the Act or the tick rate. Ch1 says "nine times a second" (`chapter1.js` L154) and also "every second" (L153). |
| 3 | REAL PAST, 2052 | The Tidelines "flood": the Census deletes 60,000 people. Claim 4471: "Property does not exist." | **FLAG:** the sources give three different fates. v2 says they were "deleted". Ch1 shows them under the water ("Lights. Under the water.", L121). The boxcar manifest has them shipped ("60,000 units ... Destination: DENOMINATOR", L105). **FLAG:** deleting counted people doesn't raise a percentage, and you can't delete unchipped people by record. So the Tidelines must have been chipped but out of sync. |
| 4 | REAL PAST, 2052–58 | Iris, an insurance adjuster, keeps getting Tidelines claims back. The billboard reads ENUMERATION 97.2%. | — |
| 5 | REAL PAST, 2055 | Weil dies. The Census keeps renewing her record. | **FLAG:** STORY L46 says "six years ago" with nothing to measure from. Use 2055. |
| 6 | REAL PAST, ~2058 | The count stalls short of 100%. A few chips can't hold the tick. The Halden Protocol overclocks them to force them into sync. | **FLAG:** v2 never says what Halden is or why anyone gets overclocked. Only v1 does. The title question is unanswered in canon (F12). |
| 7 | REAL PAST, ~2059 | Iris tests as an Outlier and volunteers. On the consent form, someone else's handwriting fills the WHY line. She rides the ferry to Halden holding someone's hand. | **FLAG:** the handwriting and the hand belong to no one. v1 has Dash "already there", which rules out holding his hand on the ferry (F24). |
| 8 | REAL PAST, Halden | Dash (Subject One) locks read-only. Iris's chip fuses and she can write. REM wakes, and its first word is her name. | — |
| 9 | REAL PAST, Halden's last night | Iris deletes Halden's records and her own. Every chipped mind forgets her **except Dash (read-only) and Moth (no chip)**. She comes back alone. | **FLAG:** STORY L59 calls *this* choice the burned memory. STORY L91 says the burned memory is the wipe (F1). **FLAG:** "the last ferry" contradicts Halden still running in 2061 (F19). |
| 10 | REAL PAST, 2059–61 | The Census rebuilds Dash as the Auditor ("I count you as one") and restarts Halden. Iris lives as Null, meets Moth, starts her ink and paints her mark. | **FLAG:** the title card says "The Census wiped every record of her", which is a narrator lie (F18). |
| 11 | REAL PAST, 2061 | **Chapter 1 night:** count sweep, relays, Cold Storage rescue, lockdown, informant, Auditor ×2, Moth's door. | **FLAG:** "Forty-two marks" can't be both the real-past count and the present count (F11). |
| 12 | REAL PAST | Acts 1–2: Depository, Tallyfield (the flood never happened), Diagonal, Tidelines, Halden (she erased herself on purpose). | — |
| 13 | REAL PAST | Act 3: Recount, Cold Room, Abacus. Weil is about to finish Final Count. | **FLAG:** no hard deadline, so the slow path of winning witnesses the way Rook was won is never ruled out (F25). |
| 14 | REAL PAST | **The choice:** she decides everyone goes. REM floated it first, back in Ch1 ("Then we'll need a quieter city"). | **FLAG:** the bible says REM ran the edit, that Iris alone decided, *and* that the player's hands did it (F13). |
| 15 | REAL PAST | **The wipe:** at the Abacus she uses Root Access on the whole Ledger. Every record is deleted on one tick, and on the next tick nobody is left to agree anything back. Four million counted people, Rook and Weil lapse. | **FLAG:** Rule 4 forbids this unless it all lands on one tick, and the bible doesn't say so (F7). **FLAG:** if walls are records, the city's walls go too (F4). |
| 16 | REAL PAST | **Survivors:** Iris (no record; she keeps herself present), Dash (read-only), Moth (no chip), Moth's unchipped people (the caged four, about twelve in all) and REM (in her chip). | **FLAG:** the bible lists only Moth, REM and Dash, and says the caged civilians were records. Ch1 says "No chips on them" (F5). |
| 17 | REAL PAST | The Ledger reads 100%: one chip can still answer, hers. It is not committed, because Weil, who signs, is gone. | **FLAG:** if 100% commits automatically, the Ledger locks empty and no ending is possible (F8). |
| 18 | REAL PAST | She can't afford to write the Tidelines back. She runs hot on purpose and hands the memory of choosing to REM. | **FLAG:** STORY says REM is "searching" for this memory, but by Rule 3 REM already has it (F2). |
| 19 | PRESENT, day 0 | Moth finds her and brings her below Pier 9. He inks IRIS CALLOWAY. THAT'S YOU. and RAIN = SAFE. | — |
| 20 | PRESENT | Replays 1–41. REM overclocks her chip to re-run memories, and each run costs one memory: one mark. Leftovers of those runs: the tram ticket punched 41 times, the audit blacked out 41 times. | **FLAG:** nothing yet says marks count replays. v1 says they count lost memories. Both can be true if each replay costs exactly one (F11). |
| 21 | REPLAY 42 | **Chapter 1 as the player plays it.** Things from the present that cross into the replay: Moth's voice, the smell of ink and coffee, ink earned mid-run, and REM's "He always does." Everything else plays as it was. | **FLAG:** the bible has no rule for what may cross between layers (F15). |
| 22 | PRESENT | "You're late. Sit. Arm." 42 marks. "Don't worry, Iris. I've got it." | **FLAG:** the count stays 42 on REPLAY CHAPTER (`main.js` L2481, L2717). |
| 23 | REPLAY 43–50 | Chapters 2–9. Each ends in the parlor, so the hub *is* the present. | — |
| 24 | REPLAY | The Abacus. The player performs the wipe, and REM finally lets the last fragment through: the choice. | — |
| 25 | PRESENT | The rain stops. The streets are dry and empty. The parlor was the only dry place all game. | — |
| 26 | PRESENT | Endings: COMMIT, DIVIDE BY ZERO, LET REM. | **FLAG:** as written, the endings either undo themselves or have nothing to restore people from (F8–F10). |

---

## 3. Findings

### BREAKS

**F1. Two different "burned memories."** — BREAKS
- **Where:** `STORY.md` L59: "REM is searching the replays for the one memory Iris burned: the reason she erased herself". L91: "REM has been searching for one memory: the moment she decided. It's the memory she burned." `STORY_v1.md` §Backstory: "Then she burned the memory of choosing it" (Halden).
- **Problem:** She erased herself at Halden, years before Chapter 1. She decided on the wipe at the end of Act 3. Those are two choices, and both are called "the one memory she burned". The Act 2 twist and the Act 3 twist end up sharing one secret.
- **Fix:** Only one memory is burned: the moment she chose the wipe. She lost the Halden choice to ordinary heat, not on purpose. Because she knew she'd lose it, she recorded "If you're hearing this, I chose this" on **analog tape**, which survives the wipe under Rule 5. Act 2 recovers the Halden choice through that tape. Right before the wipe she records a second tape that opens with the same sentence. The Ch1 fragment (L92) doesn't say which tape it is, so it pays off fairly in both Act 2 and Act 3. Rewrite L59: "REM holds the one memory Iris gave away: the moment she chose. Iris doesn't know she's looking for it."

**F2. REM can't be searching for something it holds.** — BREAKS
- **Where:** `STORY.md` L25 (Rule 3): "Evicted memories collect in her chip and became REM." L47: REM is "Built from every evicted memory". L59 and L91: "searching". `chapter1.js` L155: "Oh. That one was in my pile. Keep it." L162: "Don't worry, Iris. I've got it."
- **Problem:** Under Rule 3 an evicted memory goes to REM. If the burned memory was evicted, REM has it and has nothing to search for. If it was destroyed, no replay can contain it and no search can find it.
- **Fix:** She burned it by running hot on purpose, and told REM: "Hold this. Don't give it back until I'm ready." REM has had it all game, so "I've got it" is literally true, which makes it a fair seed. REM isn't searching. It chooses the order of the replays and puts the Abacus last. Iris is the one searching, without knowing it. REM stalls because holding that memory is what makes it more Iris than Iris; once she takes it back, REM is just her pile. The build already has the rule that limits REM: touching a fragment takes it back. So REM can't refuse a fragment she reaches. All it controls is order and timing.

**F3. The Census "wants" a memory from its own future.** — BREAKS
- **Where:** `STORY.md` L59: "The Census wants it, REM wants it". L137: "privately the Census must catch her before Final Count because she holds the burned memory."
- **Problem:** In the real past the memory doesn't exist yet; the choice comes at the end of Act 3. In the present the Census doesn't exist. Inside a replay, the Census only does what it did in the real past. No version of the Census can want this memory.
- **Fix:** Cut "The Census wants it". The Census's real-past motive is the one Ch1 already gives (L112): she's a chip that never answers "present" (the −1), and Final Count needs every chip to answer, so it can't finish while she's loose. Rewrite L137 to say that.

**F4. Nothing says what deletion does to a person, or why the streets survive.** — BREAKS
- **Where:** `STORY.md` L81: "she deletes every record in the Ledger, and everyone who exists by agreement stops existing". L23 (Rule 1): "The Census can create walls, erase districts and keep dead people alive by issuing records". L89: "the streets with no one in them".
- **Problem:** Nothing says what a record is to a living person, or why deleting it removes a body. And if walls are records, "every record" takes the walls too. Then there are no empty streets left to walk.
- **Fix:** Add one line under Rule 1: **"A counted person is renewed every tick, like a cordon. Pull the record and they lapse at the next tick."** The same goes for things the Census made: cordons, Census walls, and the harbour laid over the Tidelines. Things the Ledger never made don't need renewing and stay: brick, paint, iron, unchipped bodies. Chapter 1 teaches this all night ("No officers, no order", RENEWED ×N, the cordon lapsing). The enemy death in the build (the ring greys out, the body dissolves, "counted out") is the same event: a counted body that stops being renewed. Weil is the reverse case, a body that died while the record kept being renewed. Iris has no record and stays alive because her fused chip renews her itself: she writes herself present. That pays off DIVIDE BY ZERO (F9).

**F5. Moth's unchipped people survive the wipe too.** — BREAKS
- **Where:** `STORY.md` L85–87 (survivors: Moth, REM, Dash). L89: "Every Census trooper, every caged civilian and the informant were records". Against that: `chapter1.js` L76: "No chips on them. Once they're out, the Census can't follow." `STORY.md` L118: "No chips". `README.md` L23: "Civilians (Moth's uncounted, the informant)".
- **Problem:** The bible's own reason Moth survives is "he never had a chip, so he was never a record". The caged four have no chips either, so by the same reason they survive.
- **Fix:** The survivors are Iris, Dash, REM, Moth and the unchipped. The build already gives their number: 99.9997% of 4,118,227 (the plaza floor) leaves about **12 people**. Make it canon: "There were twelve of us." In the present they live below Pier 9. They're the only people the wipe helped, and they know what she did. That makes them the jury for the ending, and it lets the hub have people in it without breaking "empty city". The Cold Storage rescue becomes the only lives she actually saved. Optional: the Census paid the informant with a Tally. If you catch him (`chaseCaught`) he stays unchipped and survives. If he gets through (`chaseLost`) he got counted, and the wipe took him. Rewrite L89 as "Every Census trooper, every citizen on the street, Rook and Weil were records."

**F6. Dash's survival is poetry, not a rule, and "the count is one" double-counts.** — BREAKS
- **Where:** `STORY.md` L87: "Dash: he always counted her as one. Now the count is one." L17: "the count finally reaches 100%, because there is one person left to agree."
- **Problem:** Dash is chipped and works for the Census, so he's a record and the wipe should take him. If he survives as a counted person, the count is two.
- **Fix:** Read-only works both ways: he can't write, and nothing can be written into him. Deletion is a write. He survives for the same reason he was the only chipped person who still remembered her after Halden (timeline #9). Define **the count** as the chips that can answer "present"; the 9 Hz answer is a vote meaning "I agree". Dash's chip receives but can't answer, so he isn't counted. Moth's people have no chips, so they aren't counted. One chip still answers: hers. One of one is 100%. That makes L17 literal. Iris *is* the consensus now: whatever she agrees to is real (Rule 1), which is why she could write anyone back with nothing pushing back. Put this on the page too: **Halden night is a rehearsal of the wipe, with the same survivors.** It's the best closed loop in the story.

**F7. The wipe breaks Rule 4 as written.** — BREAKS
- **Where:** `STORY.md` L26 (Rule 4). L81: "The only edit with no pushback is one with no witnesses left. So she makes the city quiet". `chapter1.js` L154: "There's a gap between their ticks, Iris. Nine times a second. You used to live in it."
- **Problem:** At the moment she deletes, all four million witnesses still exist, and Rule 4 says they agree it straight back.
- **Fix:** Say how she did it: Root Access over the whole Ledger, from the Abacus. Root Access works in the gap between ticks, and everything it does lands on one tick ("everything hangs, then flung at once"). The deletions and the lapses land on the same tick, and on the next tick there's no one left to agree anything back. Chapter 1 teaches the two halves separately: the cordon rewrite (L153: "You write it open, they write it back... Take them off the street and it lapses") and Root Access. The wipe is both at once. Add this to "Why the rules make her do it".

**F8. Reaching 100% would lock the empty Ledger.** — BREAKS
- **Where:** `STORY.md` L67: "She reached 100% first, the only way it could be reached." `STORY_v1.md` §World: "At 100%, the Ledger is committed, which means written read-only."
- **Problem:** If reaching 100% commits the Ledger automatically, the wipe locked it read-only with the city empty. Nothing can ever be written back, so all three endings are impossible.
- **Fix:** Reaching 100% only makes Final Count possible. Committing is a separate act: the Registrar signs. Weil lapsed with everyone else, so since the wipe the Ledger has sat at 100%, unsigned. That makes the COMMIT ending literal: Iris signs it.

**F9. DIVIDE BY ZERO undoes itself.** — BREAKS
- **Where:** `STORY.md` L71: "spend every memory, REM included, to write the four million back. They return with no memory of being gone; she doesn't return."
- **Problem:** Writing four million *counted* people back restores the Ledger, the Census, Weil (who is a record) and Final Count. The Tidelines are still deleted and there's no Iris left to object. That's Weil's ending. It also has nothing to restore from: she deleted the records.
- **Fix:** (a) The source is **Dash.** Read-only, he saw every record exactly and can't forget any of it, so he's the city's backup. His want, "for the counting to stop", is paid when he hands her the count. (b) She writes everyone back, the 60,000 included, as people rather than records: no Ledger, no chips answering. Weil was only ever a record, so she doesn't come back. (c) She stops writing herself present (F4) and lapses. "Count me out." The count is zero of zero: divide by zero.

**F10. COMMIT has nothing to restore from, and its last line is wrong.** — BREAKS
- **Where:** `STORY.md` L70: "Write the 60,000 Tidelines back into a city that has room for them, and be the only one who remembers the four million. 'The count is one.'"
- **Problem:** (a) The 60,000 were deleted in 2052, and nothing says where they could be written back from. (b) Moth, his people and Dash also remember the four million, so she isn't "the only one". (c) If the 60,000 come back counted, the count is 60,001, not one. (d) The ending doesn't say what happens to REM.
- **Fix:** (a) Use **the Denominator.** The Census never destroys a record (Weil's creed is that no one is lost); it moves them out of the live Ledger into an archive. Ch1 already seeds this (L105, "Destination: DENOMINATOR"). Make the Denominator Act 3's Cold Room. The wipe hit the live Ledger, and the archive survived. (b) Change the line to "be the one who has to remember the four million". (c) The 60,000 come back unchipped. Iris signs the Ledger with only her own chip in it, and it locks: nobody can ever be counted or deleted again. Now "The count is one" is true. (d) She takes the memory back from REM and keeps it, and REM goes quiet.

**F11. "Forty-two marks" can't be true in both layers.** — BREAKS
- **Where:** `chapter1.js` L159: "Forty-two marks. One more than this morning." `main.js` L2481 `tally(42)`, and L2717 (the arm shows 41, then 42 forever). `STORY_v1.md` L73: marks = memories lost, "The game opens on 41 marks."
- **Problem:** The parlor scene is the seam between layers: it's both the real-past arrival and the present. If marks count lost memories, the present count can't be 42, because she spent "nearly all" her memories on the wipe (`STORY.md` L82). And the number never changes when you replay, which undercuts "levels that change on replay".
- **Fix:** **The marks count replays, and each replay costs one memory**: the heat of the run, taken by REM with "I've got it". Moth started marking when she first sat in the chair; whatever the wipe cost was never marked. The player's first run is replay 42, with 41 before it. That's why the tram ticket is punched forty-one times (L46) and the audit is blacked out forty-one times (L117): same 41. In the build, Moth's number and both fragment numbers should come from a saved run counter: 42 on the first completion, 43 after REPLAY CHAPTER, and so on.

**F12. Canon never defines "overclock".** — BREAKS
- **Where:** `STORY.md` never says what Halden does or what overclocking is. `template.html` L211: "Subject Zero in a neural overclock trial". The start button reads OVERCLOCK.
- **Problem:** The title names the one thing canon leaves unexplained. Justin's question ("why is there any overclocking of the device") has no answer in v2.
- **Fix:** The overclock has to mean the same thing in all three layers (one-line answers in Q1):
  - **Then:** Halden pushed chips past the 9 Hz tick to force out-of-sync brains into sync. In her it overshot and she got ahead of the tick.
  - **The twist:** only a mind ahead of the tick can land a city-wide edit in one tick. The overclock is the weapon she used.
  - **Now:** REM overclocks her chip to run the replays. That heat costs one mark per run, and it's what the OVERCLOCK button starts.

### CONFUSING

**F13. Who actually did the wipe.** — CONFUSING
- **Where:** `STORY.md` L91: "is what REM said when she asked it to run the final edit". L76: "Not the Census, not REM. She decides." L91: "The player's hands were on it the whole time".
- **Problem:** REM runs it, Iris decides it, and the player's hands do it, all at once.
- **Fix:** Her hands and her Root Access did it. REM said "I've got it" when she handed it the memory. Also say plainly that REM proposed the idea first (`chapter1.js` L153: "Then we'll need a quieter city"). REM suggests, Iris decides. So LET REM's "REM would do it again" means REM agrees with the choice, not that REM made it.

**F14. Three motives for the replays, and Rule 3 doesn't say what the frame cites it for.** — CONFUSING
- **Where:** `STORY.md` L55: "(Rule 3: using a memory keeps it)". Rule 3 at L25 says no such thing; only v1 has the least-used eviction idea. L59 says REM is searching. L89 says Moth is "making her walk back through it".
- **Fix:** Add to Rule 3: "Heat evicts the least-used memory. Recalling a memory keeps it." Then give each character one job:
  - **Moth asks for the replays.** She has to know why she did it before she can choose an ending, and only she can write anyone back.
  - **REM runs them**, because only REM can. It agrees because every Surge inside a replay is real heat in the chair, and that heat feeds REM. It also controls the order, so it can push the Abacus back.
  - **Mechanical tie:** picking up a fragment moves a memory to Iris; a heat eviction moves one to REM. Unlock LET REM if REM ends the game bigger than Iris.

**F15. No rule for what crosses between layers.** — CONFUSING
- **Where:** `STORY.md` L39 says "break one layer at a time" but never says who may cross. In Ch1: REM's L135 "He'll survive it. He always does." is the present REM talking. Moth's lines at L67, L76 and L149 come through comms, though he has no chip. Level-ups ("NEW INK AVAILABLE · TAP THE ARM") happen mid-replay.
- **Fix:**
  - **Rule:** three things cross from the present into a replay. **Moth**, because he's in the room: his voice, the needle, the coffee. **REM**, because it runs the replay and can lie in it. **The arm**, because it's on her body in the chair. So the arm in a replay is her present arm, and that's why it can't lie. Nothing else in a replay may know about the present.
  - **Second rule:** no scene without Iris in it. If a chapter needs one, REM narrates it in REM's voice, and REM can be wrong.
  - **Opportunity:** since the arm is her present arm, give Chapter 1 one tattoo dated after Chapter 1 that she can't explain.

**F16. A fragment from after Chapter 1.** — CONFUSING
- **Where:** `chapter1.js` L128: "The lights under the water. You've seen them from below." She goes under the harbour in Act 2.
- **Fix:** This is legal only under a stated rule, so state it: fragments come from REM's pile, which runs all the way to the present, so a fragment can come from after its chapter. In Act 1, allow at most one such fragment per chapter.

**F17. "COUNT: 1" has no painter, and it may not appear at all.** — CONFUSING
- **Where:** `STORY.md` L100: "'COUNT: 1' sprayed on a shuttered shop: the present leaking into the replay." `facade.js` L321 picks it at random from five tags, three per shutter texture.
- **Problem:** Nobody in the present could paint into a replay, and the leak breaks F15. A seed that might not spawn isn't a seed.
- **Fix:** Make it real-past graffiti: the street's answer to Rook's −1, meaning "she counts". Place one by hand where the camera will catch it (the first shutter on Harrow). After the twist it reads as the final count, which is fair and needs no leak.

**F18. The narrator lies.** — CONFUSING
- **Where:** `template.html` L211: "The Census wiped every record of her." `README.md` L3: "was erased by the Census".
- **Problem:** Act 2 reveals that she did it. A character can mislead the player; an unattributed narrator stating it as fact is a cheat.
- **Fix:** "There is no record of her." It's true before and after the twist.

**F19. The Halden ferry contradicts itself in five places.** — CONFUSING
- **Where:** Rook, `chapter1.js` L132: "The last ferry to Halden Island left without passengers." Against: `level.js` L1544 "LAST SAILING CANCELLED"; `landmarks.js` L216–218 "23:40 CANCELLED · NO FURTHER SAILINGS"; `cyber.js` L22 "HALDEN LINE · SUSPENDED"; the ferry docked at the pier in the level; the fragment at L139 "The last ferry to Halden. You were on it."; Cold Storage L73 "They're still running it."; the title card's "went dark".
- **Fix:** Tell one story. Halden's trial went dark in 2059 and the Census restarted it. The public line was cancelled then; the unchipped now go by Census charter. Tonight's charter is docked, waiting for the four she freed.
  - Rook's line becomes: "The Halden boat's still at the pier. It was waiting for your four. Something else is waiting with it."
  - The board becomes: "HALDEN ISLAND 23:40 · CENSUS CHARTER · 0 PASSENGERS".
  - The fragment drops "last": "The ferry to Halden. You were on it. You came back alone."

**F20. Moth's hidden door has a lit sign, and the informant's motive is missing.** — CONFUSING
- **Where:** `level.js` L1541, a lit sign "MOTH · INK ▾" at the door. L1144, a painted arrow "INK ▾ PIER 9". `chapter1.js` L109: the informant sold "an address: below Pier 9". Null herself says it aloud at L21.
- **Problem:** Selling an address that's on a lit sign is pointless. And nothing says why he has to report in person.
- **Fix:** Take the name off the sign: a chalk moth glyph, no lamp, and keep the warm light leaking from below. What the informant sold is *which door* and *when she'd be there*. Add one Rook line that explains the in-person run: "He's got no chip. He has to say it to a face." The Census was paying him with a Tally, which ties into F5.

**F21. One memory, two outcomes.** — CONFUSING
- **Where:** `chapter1.js` L148, `chaseLost`: "He got through. They know about Moth now." The chapter ends the same way either way.
- **Problem:** A memory happened one way. If both outcomes are playable, which one is true, and does Chapter 2 care?
- **Fix:** Add a rule: replays can drift in the details ("props shifting between retries"), and the arm settles what really happened, because Moth inks the true outcome. Or turn `chaseLost` into a fight penalty with no story change. Either way it can tie into the optional informant branch in F5.

**F22. "Rain is safe" has no first-read meaning.** — CONFUSING
- **Where:** `STORY.md` L57. `chapter1.js` L21: "Rain is safe."
- **Problem:** Neither v2 nor Ch1 gives a cover story. v1 had one ("Rain is the one thing nobody counts"). A seed with no cover reads as a riddle.
- **Fix:**
  - **First read:** add a REM line in Harrow: "Rain scatters their optics. They count worse in the rain."
  - **The truth:** Moth inked RAIN = SAFE so she'd know when she was in a replay. If it's raining, she's in the chair and nothing can hurt her.
  - **Supporting rules:** never show the real past's weather. Make the parlor (the hub) the only dry place in the game, and make the present dry.

**F23. Are the kills deaths?** — CONFUSING
- **Where:** `landmarks.js` L76–77, where the plaza count is `base − G.stats.kills`. The death dissolve. "CENSUS DOWN" on the end screen.
- **Problem:** If troopers die, she has killed hundreds before the twist, and Act 2's "maybe she's the villain" comes late. If they don't die, why does the city's count go down?
- **Fix:** They die. A body hit hard enough stops being renewed and lapses (F4); that's the dissolve. It costs her no memory because physical force isn't an edit. This is a seed: every death you cause shows what she later does to four million. In Act 2, show the plaza number lower than it was when she first arrived.

**F24. Seeds with no owner.** — CONFUSING
- **Where:** `chapter1.js` L46: "Someone else's handwriting on the line that says WHY." L105: "holding someone's hand. You can't see whose." L80: "For Aunt Iris." v2 cut v1's answers (Moth as Halden's night nurse). REM didn't exist before Halden, so REM can't be the writer.
- **Fix:**
  - **The handwriting:** Dash wrote "FOR THE MONEY" on the WHY line so she wouldn't get flagged. That's why the tattoo is a different black: she inked it later to match the form.
  - **The hand:** the hand on the ferry is Dash's. Drop v1's "Dash was already there".
  - **The niece:** decide whether she was chipped. If chipped, she's gone, and that's the loss that will land hardest. If not (the drawing was found in the cages), she's one of the twelve and she's in the parlor.

**F25. Act 3 needs a deadline.** — CONFUSING
- **Where:** `STORY.md` L26 (Rule 4): "Every person who accepts her edit weakens the push." Rook proves persuasion works.
- **Problem:** With no deadline, the wipe looks like a shortcut rather than a tragedy.
- **Fix:** Give Final Count a fixed time, such as the Morning Count at the Tallyfield or a signing at the Abacus. Show her trying the slow way, Rook's way, in Act 3 and running out of time.

### NITPICK

**F26. "Count me out." gets used up early.** — NITPICK
- **Where:** `main.js` L2500 (the Chapter 1 complete quote) and `level.js` L1143 (graffiti).
- **Problem:** It's DIVIDE BY ZERO's last line.
- **Fix:** Keep the graffiti: it's her slogan, and the ending pays it off. Change the chapter-complete quote to the chapter's last parlor line.

**F27. Numbers that drift.** — NITPICK
- `cyber.js` L49 says "99.97%"; everything else says 99.9997%.
- `cyber.js` L745/L758: the plaza relay rings read "COUNT n / 2114", but 2,114 is Harrow's block count. The plaza is BLK 9, 3,806 (`cyber.js` L20).
- `chapter1.js` L153 says "every second"; L154 says "Nine times a second".
- `STORY.md` L46 "six years ago" needs an anchor: 2055.
- Moth is "she" in v1 and "he" in v2. v2 wins; check the art brief and any voice casting.

**F28. Nothing ends the sweep.** — NITPICK
- **Where:** `chapter1.js` L137: "Sweep terminated. Count stands at minus one."
- **Problem:** Nothing causes it.
- **Fix:** "Auditor reports: audit failed. Sweep terminated." Dash ends the sweep, which shows him letting her go.

**F29. Endings chosen "from the chair".** — NITPICK
- **Where:** `STORY.md` L69.
- **Problem:** In Act 3, a city-wide write needed the Abacus.
- **Fix:** She chooses in the chair, then walks the dry, empty city to the Abacus to carry it out. It's the first time the player moves in the present.

**F30. Moth isn't "the only" one.** — NITPICK
- **Where:** `STORY.md` L49: "The only person who remembers Iris without a chip".
- **Problem:** Moth's people have no chips, and Dash remembers her with one.
- **Fix:** "The only one who knew her before Halden and was never chipped."

---

## 4. Seed audit (Chapter 1)

*Fair = it reads as something else first, makes sense afterwards, and breaks no rule.*

| # | Seed (where) | First read | After the twist | Fair? | Fix |
|---|---|---|---|---|---|
| 1 | "Rain is safe." (`chapter1.js` L21) | A mantra off her arm. | Rain means you're in a replay. | Half | Add a first-read cover line (F22). |
| 2 | "minus one. That's not a number." / "It is now." (L29) | The Census can't process her. | She's the count run backwards. | Yes | Keep. |
| 3 | Consent form, someone else's WHY (L46) | Someone forged her motive. | Dash protected her. | Not yet | Assign Dash (F24). |
| 4 | Tram ticket "punched forty-one times" (L46) | She rides to Moth's a lot. | 41 earlier replays. | Yes, with F11 | Drive it from the run counter. |
| 5 | Dash: "Count to ten, Iris. Bet you can't." (L57) | Banter. | She's the one who can't be counted. | Yes | Keep. |
| 6 | First tattoo, Moth's hands shaking (L57) | Backstory. | Nothing yet. | Idle | Optional: make that tattoo YOU DID THIS ON PURPOSE. |
| 7 | Mom's piano, the C sharp (L32) | A warm memory. | Mom was one of the four million. | Yes | Confirm Mom was alive and chipped in 2061. |
| 8 | ENUMERATION 97.2% (L69) | A timeline anchor. | Same. | n/a | Keep. |
| 9 | Halden cage: "For keeping the world out." (L80) | Halden cages block the Ledger. | The parlor, and Dash's armor, are cages too. | Yes | Keep. |
| 10 | "For Aunt Iris." (L80) | A niece she forgot. | Either deleted, or one of the twelve. | Not yet | Decide (F24). |
| 11 | Her mark, "You did. Tuesday. You forgot.", COUNT ME OUT (L84; `level.js` L1143) | A memory-loss gag. | REM knows what she loses; the slogan becomes DIVIDE's line. | Yes | Stop reusing it as the chapter quote (F26). |
| 12 | "If you're hearing this, I chose this." (L92) | She chose Halden. | Act 2: she chose to erase herself. Act 3: she chose the wipe. | Yes, with F1 | Two analog tapes with the same first line. |
| 13 | Dash counting raindrops, stopping at zero (L92) | Dash's compulsion. | The rain (the replay) ends; the count goes to zero. | Yes | Keep. |
| 14 | Boxcar manifest, DENOMINATOR (L105) | People shipped like freight. | Archived records that can be restored (COMMIT). | Yes, with F10 | Make the Denominator the Cold Room. |
| 15 | A hand on the ferry, whose? (L105) | A lost loved one. | Dash. | Not yet | Assign it (F24). |
| 16 | Audit "blacked out. Forty-one times." (L117) | The Census keeps trying to record her. | 41 earlier replays. | Yes, with F11 | Run counter. |
| 17 | "Iron-gall ink and burnt coffee. Moth's. Safe." (L117) | A comfort memory. | She's smelling the parlor right now. | Yes | Keep. The best leak in the chapter. |
| 18 | "Lights. Under the water." / "Don't look too long." (L121) | Eerie. | Act 1–2: the Tidelines. Act 3: REM steering her away. | Yes | Keep. |
| 19 | "You've seen them from below." (L128) | She's been underwater? | A fragment from a later memory. | Yes, with F16 | State the rule about REM's pile. |
| 20 | "REM's first word was your name." (L128) | A creepy AI. | REM is made of her. | Yes | Keep. |
| 21 | "He'll survive it. He always does." (L135) | REM knows the Auditor's habits. | REM has watched 41 replays, and Dash really does survive everything, the wipe included. | Yes | Keep. |
| 22 | "...One." / "...He said one." (L144, L137) | Dash sees her as a person. | The count is one. | Yes, with F6 | Keep. |
| 23 | "The last ferry... You came back alone." (L139) | She lost someone at Halden. | She's alone in the city. | Broken | Fix the wording (F19). |
| 24 | "'One,' he says. 'I count you as one.'" (L139) | Devotion. | The final count. | Yes | Keep. |
| 25 | "Then we'll need a quieter city." (L153) | Clear the officers. | The wipe, and REM said it first. | Yes, barely | Keep. Own it in the bible (F13). |
| 26 | "You used to live in it." (L154) | At Halden. | She did the wipe in that gap. | Yes | Keep. |
| 27 | "That one was in my pile. Keep it." (L155) | REM hoards. | REM holds every eviction, including the burned one. | Yes, with F2 | Delete "REM is searching" from the bible. |
| 28 | "You're late. Sit. Arm." (L157) | She arrives at Moth's. | She returns from a replay to the chair. | Yes | Keep. The hub is the present. |
| 29 | "Forty-two marks. One more than this morning." (L159) | Memories lost. | Replays run. | Broken | F11. |
| 30 | "If I knew, it wouldn't be lost." (L161) | Wry. | Same, sharper. | Yes | Keep. |
| 31 | "Don't worry, Iris. I've got it." (L162) | REM will remember the way. | REM has the choice. | Yes, with F2 | Keep. |
| 32 | COUNT: 1 tag (`facade.js` L321) | Street support. | The final count. | Broken (random, leak) | F17. |
| 33 | Plaza floor, 4,118,227 minus kills (`landmarks.js` L76) | A kill counter. | She subtracts people. | Yes | Keep. Pay it off in Act 2 (F23). |
| 34 | Still harbour, puddles that never ripple (`level.js` L201) | The harbour is the Tidelines mask. | Everything is a replay; the puddles still don't ripple after Act 2 lifts the mask. | Yes | Keep. A two-stage seed. |
| 35 | Crowd render seam (`main.js` L2280) | A glitch. | A replay seam. | Yes | Keep it rare in Act 1. |
| 36 | AGAIN, "Not like this. Not again.", SIGNAL LOST (`main.js` L2499–2502) | Resolve after a death. | REM rewinds a corrupt recall. | Yes | Keep. |
| 37 | OVERCLOCK start button (`template.html` L219) | Flavor. | It starts a replay. | Yes, with F12 | Keep. |
| 38 | TIDELINES ghost sign (`level.js` L1289) | Old paint. | Rule 5 in the world: analog survives deletion. | Yes | Keep. |
| 39 | Title card: "The Census wiped every record of her." (`template.html` L211) | A fact. | A lie. | No | F18. |

---

## 5. Unanswered questions, with proposed answers

**Six additions to STORY.md would close the loop. Every answer below depends on them.**
1. **Rule 1:** a counted person, and anything the Census made, is renewed every tick. Pull the record and it lapses at the next tick.
2. **Rule 2:** read-only means nothing can be written into Dash, deletion included. Iris has no record and renews herself.
3. **Rule 3:** heat evicts the least-used memory, and recalling a memory keeps it. Everything evicted goes to REM, including what she evicts on purpose.
4. **The count:** the count is the chips that can answer "present". Final Count needs all of them to answer, and then the Registrar signs.
5. **Overclock:** an overclocked mind runs ahead of the 9 Hz tick. Halden did it to her; she used it to land the wipe in one tick; REM uses it to run the replays, one mark each.
6. **Layers:** only Moth, REM and the arm cross from the present into a replay.

**Q1. Why is there any overclocking of the device?**
In three layers, all the same mechanism:
- **Then:** the Tally answers "present" 9 times a second. A few brains can't hold that rhythm, so their chips answer late and those people count as missing. Final Count needs every chip to answer. Halden overclocks the chip past the brain until the brain gives up and follows. In Dash it locked him to the tick: read-only, perfect, unable to answer back. In Iris it overshot: chip and brain fused and ran *ahead* of the tick, so she writes before the city reads.
- **The twist:** only a mind ahead of the tick can land a city-wide edit before anyone can disagree. The Census built the one tool that could beat consensus.
- **Now:** REM overclocks her chip in the chair to re-run memories live. That heat is why each replay costs one mark. When the player presses OVERCLOCK, a replay starts.

**Q2. When is the present, and how long since the wipe?**
About six weeks: 42 replays at roughly one a day. Chapter cards stay stamped 2061. The Act 3 reveal shows the real date.

**Q3. Why did she burn the memory?**
She couldn't carry the choice and still keep going long enough to write the Tidelines back. So she gave it to REM ("hold this") and lost the reason she was doing anything at all. That's how she ends up empty in the chair.

**Q4. Why does REM run the replays?**
Moth asks, and only REM can. REM agrees because Surges inside a replay are real heat and that heat feeds it, and because it controls the order of the replays, which lets it postpone the Abacus.

**Q5. Why does Moth want her to remember?**
Only she can write anyone back, and she can't choose without knowing why she did it. Moth's own temptation is the drama: his people are the only ones the wipe helped.

**Q6. Who are the enemies in a replay, why do they react to her, and why can she fail?**
They're REM's live model of what she and REM saw at the time, not recordings, so they react. She can't die in a memory, because she's alive in the chair. A failed run is a corrupt recall: "Not like this. Not again." is Iris rejecting it, SIGNAL LOST is REM losing the thread, and AGAIN is the rewind. No one dies in a replay. They're already gone.

**Q7. How does a replay contain things she never witnessed?**
It mostly doesn't. Everything Census-side came through REM reading their channel at the time; that's the radio. Anything REM adds beyond that is in REM's voice and can be false. The rule: no scene without Iris.

**Q8. Where is Dash now?**
Outside, alive, counting. He's the backup for all four million (DIVIDE BY ZERO). Optional: make him the first person she sees in the dry present.

**Q9. What is Weil in the present?**
Nothing. Her chair in the Spire is empty and her billboards are dark. She was only a record.

**Q10. What happened to Weil's son?**
Optional, and big: he's Moth. He vanished at nine, before the Act, was never chipped, and stayed uncounted by choice. The woman who wanted no one lost is undone by the one person who chose to be. If that's too much, give the disappearance a year and leave it alone.

**Q11. Who is the player?**
Iris's hands in the chair. The touch controls are her fingers moving on the armrest, and Moth can see them. In LET REM, the hands become REM's.

**Q12. What happens to REM in each ending?**
- **COMMIT:** she takes the memory back and REM goes quiet.
- **DIVIDE BY ZERO:** REM is spent as fuel.
- **LET REM:** REM gets the body. The city stays empty, and the rain starts again, for good.

**Q13. Why the Tidelines?**
The district was chipped but chronically out of sync (salt and old harbour iron), so it counted as missing. Deleting it raised the percentage. Halden came later, for the few who were left.

**Q14. How did she get back from Halden?**
By the same route as everything else that crosses the water now: a Census charter, not the public ferry. Optional: she came back under the harbour, through the Tidelines, which pays off "You've seen them from below."

**Q15. Does anything still run in the empty city?**
Physical machines run until they fail, so there are lights on with no one under them. Anything the Census made out of records is gone. The rain was REM's, so it stops.

**Q16. Why "You're late"?**
Each replay is meant to take a set time, and REM stretches every one. Moth notices.

---

## 6. Keep

- The twist and its mirror sentence (`STORY.md` L17): the Census erased 60,000 so four million could agree, and Iris erases four million so the 60,000 can come back.
- The cordon and renewal mechanic, which quietly teaches the player how the wipe works.
- Root Access as the weapon: "Everybody hold still."
- The three numbers for her: Census −1, Dash 1, and she calls herself zero.
- The parlor as the hub, which is the present. Every chapter ending there is the best structural seed in the game.
- Still harbour and puddles that never ripple: the harbour gets explained in Act 2, but the puddles stay wrong.
- "Iron-gall ink and burnt coffee. Moth's. Safe."
- "He'll survive it. He always does."
- "That one was in my pile. Keep it."
- "If I knew, it wouldn't be lost."
- AGAIN, "Not like this. Not again.", SIGNAL LOST.
- The crowd render seam, at Act 1 rarity.
- The TIDELINES ghost sign as Rule 5 shown in the world.
- The plaza count dropping with every kill.
- Heat-sweep logic: the sweep finds her because she runs hot, not Moth's people.
- Rook's arc running on Rule 4.
- The writing rule "never state it before Act 3". Chapter 1 obeys it.
