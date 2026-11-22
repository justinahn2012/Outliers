# Script doctor report: OUTLIERS: Overclock

*Panel role: script doctor / story editor. Sources: `docs/STORY.md` (v2), `docs/STORY_v1.md`, `dev/src/chapter1.js`, in-world text in `level.js`, `cyber.js`, `landmarks.js`, `facade.js`, `main.js`, `progress.js`, `template.html`.*

---

## 1. Verdict

- **Works:** the premise (reality by vote, one woman who can veto), the five-rule table, the cordon/relay logic of Chapter 1, Dash's "One", Moth's "You're late. Sit. Arm.", and a twist that mirrors the Census ("the Census run backwards").
- **Broken:** v2 dropped the overclock and the Outliers entirely, so the game title and Halden have no explanation in canon. There are two different "burned memories" that contradict each other.
- **Broken:** the twist's own math doesn't add up. Deleting four million should cost more than she has, a 100% count should lock the Ledger and make every ending impossible, and the survivors list leaves out people the rules say must survive.
- **Broken:** the rules as written make the wipe forced, not chosen, and REM both suggests it and runs it. Both undercut "Iris decides."
- **Missing:** a present-tense antagonist and clock. Once you know the Census is gone, the frame has no stakes unless REM is the threat and every replay costs her something.

---

## 2. Findings

Ordered by severity, then by how much they affect other findings.

### 1. The overclock is never explained (Justin's question). **BREAKS**
- **Where:** `STORY.md` mentions "Halden" three times and "overclock" zero times. "Outlier" never appears. The game's title is *OUTLIERS: Overclock*, the start button says `OVERCLOCK`, and `level.js:533` has the sign `OUTLIERS ARE NOT A CRIME`.
- **Problem:** v1 explained all of it (Outliers, Halden as conversion, why Dash and Iris came out differently, the tick). v2 cut it and kept only "Halden fused her chip and brain." The audience can't tell why anyone would overclock a chip, why it made her a writer, or why she runs hot.
- **Fix:** add one short "The overclock" section to v2:
  - **Outliers:** about one brain in a few hundred thousand sits too far from the median for the Tally to sync. Their chip reads the Ledger but never confirms "present" on the city's tick. Each one is a standing "no" vote, and Final Count needs everyone.
  - **The overclock (the Halden Protocol):** syncing is a timing problem, so Halden runs an Outlier's chip faster than the city's tick (9 Hz) until the brain gives up and locks to it. Weil's mercy option: convert, don't delete. It works on most subjects.
  - **Dash, Subject One:** the chip won. He locked to the overclocked chip, not the city. He reads every tick (he can't stop counting) but can't write. The chip never slowed down, so he runs hot, and the armor is a freezer.
  - **Iris, Subject Zero:** chip and cortex fused and both run above the tick. She is ahead of the city's frame, so her writes land before the city can reconcile them (Rule 2). Root Access means running fast enough to work inside the gap between two ticks. Surge means dumping raw, unreconciled writes.
  - **Why she still "overclocks":** every edit pushes her further above the tick. That makes heat, and heat evicts memories (Rule 3). The power and the cost are the same thing. That's the title.

### 2. Two different "burned memories" and a timeline paradox. **BREAKS**
- **Where:** `STORY.md:59` says "the one memory Iris burned: the reason she erased herself, which is also the only thing that can stop Final Count… The Census wants it." `STORY.md:91` says "the moment she decided" (the wipe). `STORY.md:137` says "privately the Census must catch her… because she holds the burned memory."
- **Problem:** these are two different events: the self-erasure at Halden (Act 2) and the wipe (Act 3). Also, the Census lives in the past, before the wipe, so it can't want a memory of something that hasn't happened yet.
- **Fix:** keep one burned memory, the moment she chose the wipe. The Halden self-erasure becomes an ordinary evicted memory that she gets back in Act 2 (the memory levels). Remove the Census from the hunt for the burned memory. The Census hunts her because she is the −1 that blocks Final Count (see 10). Only REM and Moth, in the present, care about the burned memory.

### 3. The twist's cost math contradicts Rule 3. **BREAKS**
- **Where:** Rule 3 says "bigger costs more… Deleting something the whole city honors (a wall, a building, a person) costs a memory she'd notice." The twist section says she deleted every record in the Ledger.
- **Problem:** if one person costs a noticeable memory, four million people cost four million memories. She doesn't have that many, yet she did it, and she still has 41 marks' worth of self left.
- **Fix:** redefine the cost so it scales with what the edit contradicts, not with its size. **Cost = how many minds still need the old version at the moment the edit commits.** That already matches Chapter 1:
  - Catching a bullet is nearly free because nothing needs it.
  - A torn wall costs heat, and the city needs the wall, so it heals.
  - A cordon is agreed back by the officers renewing it.

  Deleting everyone in a single tick (Root Access on the Ledger itself) leaves no one at the commit to need anything, so it costs almost nothing. **Writing people back** is what's expensive, because she has to supply what she writes (see 13). Line for Act 3: *"The biggest edit in history was the cheapest. Putting anyone back costs everything."* Then "she has spent nearly all of hers" refers to the replays and the restore attempt, not the deletion.

### 4. The rules make the wipe forced, not chosen. **BREAKS**
- **Where:** `STORY.md:79`: "Rule 4 means she can never win an argument with four million chips." Also the Cast flaw: "she decides for everyone."
- **Problem:** if the rules leave only one option, the wipe is arithmetic, not a decision, and her flaw isn't a flaw. The fixed decision is that she *decides*. A fair twist needs a visible alternative that she turns down.
- **Fix:**
  - Make the slow road real. Rule 4 already says "every person who accepts her edit weakens the push." Show it working: from Rook on, her edits near witnesses who believe them last longer, and cordons read `RENEWED ×(N−1)` when Rook is on station. Persuasion works. It's just slow.
  - Add a clock that makes slow too slow: Weil's citywide count-by-sight (see 10).
  - Give the alternative a face: Weil's son (see Unanswered questions, Q6). Iris has the paper proof that would turn Weil and doesn't use it.
  - Her flaw is now concrete. She is an adjuster: she prices it, decides the restore is cheaper than the argument, and doesn't ask anyone.

### 5. REM suggests the wipe and runs it, which undercuts "Iris decides." **BREAKS**
- **Where:** `chapter1.js:153`, REM: "Then we'll need a quieter city." `STORY.md:91`: "I've got it" is "what REM said when she asked it to run the final edit." `STORY.md:76`: "Not the Census, not REM. She decides."
- **Problem:** if REM proposes it in Chapter 1 and pushes the button in Act 3, any audience will say REM did it. That also breaks "the player's hands were on it."
- **Fix:**
  - Give the line to Iris. Null: "And when it's the whole city writing it back?" REM: "Then you lose." Null: "Then I'd need a quieter city." On a first pass it reads as a dry joke. On a replay it's a confession.
  - Iris runs the final edit herself with Root Access, tagging every bead in the Abacus. That's the player's gesture and the last playable input of the game.
  - "Don't worry, Iris. I've got it." becomes REM taking the *memory* of choosing as it's evicted, not running the edit. It's still literally true at the end of every chapter: REM has it.

### 6. The survivors list breaks the bible's own rules. **BREAKS**
- **Where:** `STORY.md:85-89`: "Who's left: Moth, REM, Dash… Every Census trooper, every caged civilian and the informant were records."
- **Problem:**
  - Moth's people are uncounted with no chips (`chapter1.js:76`, "No chips on them"). By Rule 5 they're not records, so they survive exactly like Moth.
  - The caged civilians *are* Moth's people, so they can't have been records.
  - Dash has a chip, so "he always counted her as one" is poetry, not a reason he survives.
- **Fix:**
  - Survivors are Moth, the uncounted (the people she rescued in Cold Storage among them), REM and Dash. That's stronger: the only people left are the ones the Census never counted, the ones she fought for.
  - Dash survives because Iris deleted every Halden subject file on the last night, including his. The Census re-provisioned the *Auditor* as an asset record, but Dash himself has no record. The wipe deletes the armor and leaves the man, out of the armor and still counting: "One."
  - Rewrite line 89: the troopers were records. The caged civilians and the informant were people, and they're still out there.

### 7. 100% should lock the Ledger and make every ending impossible. **BREAKS**
- **Where:** `STORY.md:17`: "the count finally reaches 100%, because there is one person left to agree." `STORY.md:80`: Final Count "would lock the Ledger at 100%."
- **Problem:** if 100% means commit (read-only), her wipe sealed an empty city forever. COMMIT (writing the Tidelines back) and DIVIDE BY ZERO (writing four million back) would both be impossible.
- **Fix:** the commit needs two things, 100% *and* the Registrar's seal. Weil exists by agreement, so she went with everyone else. The Ledger now sits at 1/1 = 100%, unsealed, and only Iris can write to it. Keep "She reached 100% first, the only way it could be reached" as the irony, but don't treat it as a mechanical lock.

### 8. The Act 1 twist is the game's premise. **BREAKS**
- **Where:** spine line 12 and the Cast table (Iris "volunteered for Halden to find out where 60,000 people went") vs the Act 1 twist, "The Tidelines flood never happened." In `chapter1.js:105` a Chapter 1 fragment reads: "A boxcar manifest: 60,000 units. Origin: Tidelines. Destination: DENOMINATOR."
- **Problem:** if Iris starts out knowing 60,000 people were deleted, Act 1 has nothing to reveal. Chapter 1 also states the answer outright, two chapters early.
- **Fix:**
  - The bible needs a "who knows what, when" line. At Chapter 1, past-Iris has lost the Tidelines motive (evicted at Halden), and her arm says `FOR THE MONEY`. She has only the *question*: Claim 4471, "Property does not exist" (keep that fragment).
  - Move the manifest to Chapter 3. Also correct its math (see 25).
  - The spine should say this is what she *will* fight for, not what she knows at the start.

### 9. Killing troopers makes her a mass killer in Chapter 1. **BREAKS**
- **Where:** `landmarks.js:76`: plaza count = `4118227 - kills`. End screen: `CENSUS DOWN`. Deaths are the "counted out" dissolve.
- **Problem:** the game literally subtracts her kills from the city's population, so troopers are counted citizens. That makes her a killer of ordinary people from minute one. It also burns Act 2's "maybe she's the villain" before it arrives and muddies the final twist (she was already deleting citizens).
- **Fix:**
  - Troopers are **provisioned**: records the Census issues, staffed by agreement, counted in the population to pad the count. The bible already says "re-provisioning" for the Auditor and merges v1's "padding" into people-by-agreement.
  - The dissolve is a record closing, and the plaza number dropping is the padding coming off.
  - Act 2 turns this: some provisioned staff have lives, kids and memories. Iris's Act 1 logic, "they're only records," is the Census's own logic about the Tidelines. That's the road to the wipe.
  - The plaza counter stays. It's a great seed: every kill takes the count closer to one.

### 10. There is no Act 3 clock, and nothing explains why they don't just kill her. **BREAKS**
- **Where:** "Iris believes: She's racing Weil to 100%." Also v1/v2: as long as she's uncounted, Final Count can't commit.
- **Problem:** if she's a permanent block, there's no race. Weil can wait forever and Iris has no reason to hurry. And if they want her gone, why don't troopers just kill her?
- **Fix:**
  - **Why −1 can't be killed off:** she's a *tombstone*, a deleted record with a body. Killing her leaves the −1 standing. The Ledger has to *count her once* to close it, which is why troopers tag ("Find it. Count it."), the Lamplighter writes her in (`COUNTED`, `main.js:1539`), and HP loss is *being counted*.
  - **The clock:** the Lamplighter's count-by-sight in Chapter 1 is the prototype. In Act 3 Weil scales it up: the Morning Count at the Tallyfield, four million eyes on one feed, counting her by sight. If four million see her at once, she's agreed into the count, Final Count commits and the Tidelines are gone forever.
  - The only way to hide from four million eyes is for there to be no four million. Now the wipe is motivated by principle *and* survival, and it's still a choice, because the slow road (Rook, Weil's son) is still open.
  - Change the "Iris believes" cell to "She's racing to stop Weil reaching 100%."

### 11. The frame has no present-tense antagonist or clock. **BREAKS**
- **Where:** `STORY.md:55-59`, "REM is searching the replays for the one memory Iris burned." `chapter1.js:159`, "Forty-two marks. One more than this morning."
- **Problem:** once Act 3 reveals that the Census is gone, nothing in the present is at risk. "REM searching" is passive. And why replay at all if replaying is safe?
- **Fix:**
  - **Every replay costs one memory.** She runs the powers, the heat is real, one mark per chapter. That's what "One more than this morning" means. Chapter 1's fragment "A tram ticket to Pier 9, punched forty-one times" means this is her 42nd ride, so keep it.
  - **REM already holds the burned memory** (it was evicted into the pile the moment it formed) and leads her toward it one paid replay at a time. The search *is* the drain.
  - **Moth** inks what survives to slow it down.
  - **The present-tense question:** does she reach the memory before there's nothing left of her but REM? That's what makes LET REM a real threat.
  - "Don't worry, Iris. I've got it." works on every level.

### 12. Nobody authored the Tidelines deletion. **BREAKS** (theme)
- **Where:** "the Census deleted 60,000 people." Weil is one of "two people who are both right."
- **Problem:** someone had to issue the record. If Weil ordered it, she's a monster and the "both right" spine collapses. If nobody did, the bible has to say how it happened.
- **Fix:**
  - Nobody ordered it. The Tidelines was the city's holdout district: low Tally take-up and dense with Outliers. The Ledger reconciles toward agreement, and when the district couldn't be reconciled it was dropped, like a rounding. The flood is the story four million minds agreed on afterward to explain the gap.
  - Weil found out later and buried it. Her sin is concealment, not murder.
  - This dramatizes the central question exactly: the Census erased 60,000 with *no one* deciding, and Iris erases four million with *one* person deciding. "Everyone or the one who remembers" becomes a literal pair of events.

### 13. The endings don't close. **BREAKS**
- **Where:** `STORY.md:69-72`.
- **Problem:**
  - COMMIT writes 60,000 back, yet says "The count is one."
  - DIVIDE BY ZERO writes four million back "with no memory of being gone," with Iris gone. That restores Weil and the Census at about 100% with the blocker removed, so Final Count commits and the Tidelines are deleted forever. The "sacrifice" ending hands Weil the win, and it doesn't say whether the Tidelines come back.
  - Neither ending says *where the deleted records are* to be written back from.
- **Fix:**
  - **Where the four million are:** in her chip. A record deleted in a tick she holds has to go somewhere, and evicted things go to REM's pile (Rule 3). The city is in the pile. That's why REM is so strong in the present and why "That one was in my pile. Keep it." chills on a replay.
  - **Where the 60,000 are:** on paper. Her adjuster's claim files, policy schedules and Moth's ledgers are analog (Rule 5), the only surviving record of the Tidelines. Her old job becomes the key to restoring them.
  - **COMMIT:** she writes the Tidelines back from paper. They come back unchipped, so "the count is one" stays literally true, because they don't count. She lives in a city of 60,000 uncounted people and is the only one who remembers the four million.
  - **DIVIDE BY ZERO:** she spends the pile, REM included, and herself to write everyone back in one tick: the four million from the chip, the 60,000 from paper. Weil isn't written back, because she was dead and nothing in the pile agrees her alive. The Registrar's seal goes with her, so Final Count can never commit. "Count me out."
  - **LET REM:** REM keeps the four million in the pile and the body. "REM would do it again" now has teeth.

### 14. Rule 3 is never felt in Chapter 1. **CONFUSING**
- **Where:** `main.js` uses "NO FOCUS" with a draining focus bar. The bible says "heat (her focus bar)". On clear: `COOLING DOWN`. Moth's tally goes 41 → 42 whatever the player did, and recovered fragments are never mentioned.
- **Problem:** the most important rule (edits cost memories) never touches the player. The bar drains when the fiction says it should fill. Picking up fragments ("takes it back from REM") changes nothing Moth says.
- **Fix:**
  - Make the bar *heat* that fills, or keep the word "focus" and call it headroom in the bible. Pick one.
  - When it maxes out, play the v1 line "Something just went. I don't know what." and drop a fragment somewhere in the level.
  - Moth's count = 41 + 1 (the replay) + any overheats − fragments recovered, e.g. "Forty-two marks. One more than this morning. You brought two back; I'll ink them."

### 15. Eviction rules conflict between v1 and v2. **CONFUSING**
- **Where:** v1 evicts by least-recently-used (tattoos keep memories warm). v2: big edits cost "a name, a face," and "By Act 3 she's choosing which memories to spend."
- **Problem:** involuntary eviction and chosen spending are two different systems, and the bible uses both without saying how they relate.
- **Fix:** state both, by scale.
  - Heat from small edits evicts automatically, least-recently-used: the oldest untouched trivia goes first, and that's why she doesn't know what she lost.
  - Big edits need a *payment* she chooses: she offers a specific memory (the Recount set-piece, Act 3).
  - Tattoos protect a memory from automatic eviction, not from being spent.

### 16. "−1" is never defined. **CONFUSING**
- **Where:** `chapter1.js:29`: "Harrow sweep came back... minus one. That's not a number." `chapter1.js:137`: "Count stands at minus one." Title tagline: `THEY CAN'T COUNT ZERO`.
- **Problem:** a headcount can't be negative, and the tagline says zero. Three numbers float around (−1, 0, 1) with no rule tying them together.
- **Fix:** make the three numbers deliberate and write them in the bible.
  - **−1** is the Ledger: she deleted her own record at Halden, so the Ledger holds a deletion that is still walking around.
  - **0** is her: Null, "my zero," "I'm not here."
  - **1** is Dash, who counts bodies, not records.
  - The ending, "the count is one," proves Dash right.

### 17. Why the sweep ends. **CONFUSING**
- **Where:** `chapter1.js:137`, "Sweep terminated." This comes after one Auditor loss.
- **Problem:** there's no reason for the Census to give up because one enforcer lost a fight.
- **Fix:**
  - The Auditor is the certifier: only he can close a count. Dash is read-only, so he can't write anything to help her. The only thing he can do is *fail*. Losing is the one move he has, and that's his whole character.
  - Radio: "Auditor certifies: nothing to count. Sweep terminated."
  - Null: "...He said one." He told them zero and told her one. That gives Dash a reason to come back after the sea and fight again: he has to be *seen* to fail in front of the feed.

### 18. "Honoring" vs "renewing" a cordon is conflated. **CONFUSING**
- **Where:** `chapter1.js:153`, REM: "Every chip on this street renews that order every second… Take them off the street and it lapses." The bible says "officers on station." The crowd on Harrow is chipped civilians.
- **Problem:** if every chip renews a cordon, clearing the officers can't make it lapse, because the civilians are still there.
- **Fix:** add the distinction to Rule 1 or 4, two kinds of record.
  - **Standing records** (walls, buildings, people) persist while anyone expects them and get agreed back by everyone.
  - **Orders** (cordons, Warden locks, Clerk stamps) exist only while someone renews them.
  - Every chip *honors* an order; only officers and relays *renew* it. Change REM's line to "Every officer on this street renews that order every second." This one sentence also explains why Clerk stamps and Warden locks expire.

### 19. Torn walls heal, but smashed relays, windows and cars don't. **CONFUSING**
- **Where:** Rewrite (the wall heals; "the torn piece was never there") vs relays ("It can't agree back a car"). Facade glass stays broken.
- **Problem:** the bible never says why the city restores one kind of damage and not the other.
- **Fix:** add one principle: **the city agrees back claims and records events.**
  - An edit is a claim with no visible cause, so it gets rejected.
  - A car through a relay is an event everyone saw, so it gets recorded.
  - She wins by causing things, not by claiming them.
  - This also settles the slab question: the slab disappears, but anything it hit stays hit.

### 20. Rook turns ally with no motive and no channel. **CONFUSING**
- **Where:** `chapter1.js:43`, 103 and 109: curious, then witness, then ally in about 25 minutes, and he tips her off against his own employer. v2 cut his Tidelines backstory and gave him nothing in its place.
- **Problem:** there's no reason he'd betray the Census, and no explanation of how he talks to someone with no Tally.
- **Fix:**
  - Rook keeps a **paper headcount notebook** (analog, Rule 5) that has disagreed with the Ledger for years. He has never been off by one, and the Ledger has. She's the first proof he's right.
  - He talks on the Census band knowing her chip hears it (REM reads Census chatter anyway).
  - The informant booked his in-person report *with Rook*, so tipping her off costs Rook his own case. That's a choice with a price.

### 21. The informant has no reason to report in person. **CONFUSING**
- **Where:** `chapter1.js:109`: "heading for the transit shed to report it in person." `main.js:2373`: catching him shows floating text `ROUTE KEY` (a v1 leftover).
- **Problem:** in a chipped city, nobody needs to walk to a station to file a report.
- **Fix:**
  - He's uncounted, one of Moth's own people. With no chip he can only report in person, and selling Moth buys him a Tally. Billboard tie-in: `REPORT THE UNCOUNTED / IT IS KIND` (`cyber.js:50`).
  - Betrayal from inside also raises the stakes for Moth.
  - Change `ROUTE KEY` to `NOT REPORTED`.

### 22. Halden is "dark", "still running" and "suspended" at once. **CONFUSING**
- **Where:**
  - v1: "the night the Halden Protocol went dark."
  - `chapter1.js:73`: "They're still running it."
  - `chapter1.js:132`, Rook: "The last ferry to Halden Island left without passengers."
  - `level.js:1544`: `LAST SAILING CANCELLED`.
  - `cyber.js:22`: `HALDEN LINE · SUSPENDED`.
- **Problem:** the ferry both sailed and was cancelled, and the protocol both went dark and is still running.
- **Fix:** pick one fact. She deleted Halden's records, not the institute, and the Census restarted it. The Cold Storage four were meant to be the last sailing's passengers. She freed them, so it sailed empty. Sign: `LAST SAILING · DEPARTED · 0 PASSENGERS`. Zero again.

### 23. Iris covered her own tattoo and nobody knows why. **CONFUSING**
- **Where:** `STORY.md:134`: "`FOR THE MONEY` now covers `FIND THE TIDELINES`, inked by Iris herself." `chapter1.js:46`: "Your signature. Someone else's handwriting on the line that says WHY."
- **Problem:** the handwriting is a loaded gun with no owner, and nothing explains why Iris would hide her own clue.
- **Fix:**
  - The handwriting is **Dash's**. Halden would never admit an adjuster who was investigating the Tidelines, so he wrote `FOR THE MONEY` on her consent form to get her in. He was covering for her from the first day, which fits his secret.
  - She later inked the same lie over her real tattoo so her arm, readable by sight (Lamplighter), would match her file.

### 24. The title-screen narrator lies. **CONFUSING** (twist fairness)
- **Where:** `template.html`: "The Census wiped every record of her."
- **Problem:** this is narration, not Iris's belief, and Act 2 reveals she did it herself. A fair twist can mislead through characters but not through the narrator.
- **Fix:** "Every record of her is gone." Same mood, still true.

### 25. The numbers don't reconcile (an actuary will notice). **CONFUSING**
- **Where:**
  - `99.9997%`: Weil, the market banner, REM.
  - `99.97%`: roof ad, `cyber.js:49`.
  - Plaza count `4,118,227`.
  - "DESTINATION: DENOMINATOR."
- **Problem:**
  - 4,118,227 counted at 99.9997% means about **12** uncounted people in the whole city. At 99.97% it's about 1,236.
  - The manifest has the math backwards. To raise a percentage you remove the uncounted *from* the denominator. You don't send anyone *to* it.
  - It also only works if the Tidelines were mostly uncounted, which the bible never says.
- **Fix:**
  - Use 99.9997% everywhere and make it canon: **the last twelve.** Moth's whole network is a dozen people, and the four in Cold Storage are a third of every uncounted person in the city. That raises the rescue's stakes for free.
  - Manifest text: "60,000. Origin: Tidelines. Removed from: DENOMINATOR."
  - State that the Tidelines were the holdout district (see 12). The fragment "ENUMERATION 97.2%" (before the deletion) then reconciles too.

### 26. Does agreement bind people without chips? **CONFUSING**
- **Where:** Rule 1 says "true for all four million." Moth and his people have no chip. The parlor is listed as an analog anchor.
- **Problem:** the bible never says whether a cordon stops Moth, or whether the "drowned" harbor is real to him.
- **Fix:** add one sentence. **Agreement is physically real for everyone in the city, but it can't edit or occupy analog things.**
  - An agreed wall stops Moth.
  - An agreed wall can't be placed through his parlor.
  - An agreed sea can't fill it.
  - The uncounted are free from tracking and editing, not from walls. This is also what keeps the parlor dry under the harbor (Q4).

### 27. Why tonight? The cold open has no inciting act. **CONFUSING**
- **Where:** `chapter1.js:21`, "You're running hot, Iris."; `chapter1.js:23`, "Heat signature, no Tally."
- **Problem:** she starts the chapter already overheated and the sweep already running, with no cause.
- **Fix:** open on one small, unasked-for edit. She "fixes" a stranger's broken door or umbrella or flickering sign. It's an unreconciled write, and the sweep homes in on it.
  - REM: "That's what you get for fixing a stranger's door."
  - It seeds her flaw in the first ten seconds: she edits things for people without asking them.

### 28. REM hands back powers with no stated motive. **NITPICK**
- **Where:** `STORY.md:124`: "REM's own agenda." `chapter1.js:151`: REM hands Surge back ("Say it.").
- **Problem:** the bible never says what REM gains by handing the powers back.
- **Fix:** say it outright. Every Surge feeds REM (heat evicts memories into the pile), so REM hands back the *expensive* powers first. Fragments REM lets her keep are comps from the house, small change to keep her playing.

### 29. "Count me out." is spent in Chapter 1. **NITPICK**
- **Where:** `main.js:2500`: the win quote is "Count me out." That's the DIVIDE BY ZERO ending line.
- **Problem:** the ending's final line is already used up as a chapter-complete quote.
- **Fix:** Chapter 1's win quote becomes "It is now." (her reply to "That's not a number"). Keep the `COUNT ME OUT` graffiti on Yard Road; as street slogan it works.

### 30. Small continuity fixes. **NITPICK**
- Moth is "she" in v1 and "he" in v2. Pick one and update both docs.
- "Read-only… can change nothing" (Rule 2) clashes with Dash punching and charging. Make it "can write nothing."
- The recording "If you're hearing this, I chose this." should be on **tape**. Analog can't be faked, so the seed is fair on a replay.
- Gut Lane "Then we'd better be inside it." Say why she walks into a lockdown: "It's the only way round."
- Each clue should belong to one twist. The unrippled harbor now means "the replay" (v2), so the lights under the water must carry the Tidelines (see Q4), not the ripples.
- Surge collateral (Act 2) has no seed in Chapter 1. Add one civilian who stays glitched after a Surge near the crowd, or one shopfront that stays pixelated.

---

## 3. Unanswered questions (with proposed answers)

1. **Why overclock a chip at all?** Outliers can't sync to the city's 9 Hz tick. Halden runs their chip faster until the brain locks on. It converts them instead of deleting them, which is Weil's mercy. See Finding 1.
2. **Why did Halden make Iris a writer and Dash read-only?** In Dash the chip won: he locked to it, reads every tick and can't write. In Iris chip and cortex fused and both run above the tick, so she writes before the city can reconcile.
3. **Why did she volunteer?** Her Tidelines claims came back "property does not exist; refer Halden." Halden was the one Census door open to someone who wasn't counted. She tested as an Outlier and walked in. Dash forged the WHY line.
4. **What are the lights under the water?**
   - Moth's oil lamps. His parlor is a Tidelines building kept off the Ledger (paper deeds, no smart fittings), so the agreed sea can't fill it (Finding 26).
   - It sits literally "below Pier 9," reached by stairs from the old ferry terminal.
   - "You've seen them from below": she's sat in the chair and looked up.
5. **How did Moth meet Iris, and why does he care?** Moth is the Tidelines' only survivor. He had no chip, so the deletion missed him, which is the same rule that later saves him from Iris's wipe. He was the one claimant who came to her desk in person with a paper policy for a house that "didn't exist." That's how she knew the flood was a lie.
6. **Why does Weil's son matter?**
   - He vanished at nine (before 2049, which led to the Lost Persons Act). He ran to the uncounted Tidelines and was deleted with it in 2052. Weil doesn't know.
   - Iris's paper files prove it. That's the slow road with a face: show Weil, and Weil stops Final Count herself. Iris doesn't.
7. **Does Weil know she's dead?** No. That keeps her motive pure (no child ever lost again). The reveal hits her and the player at the same time. Under Surge her chair is empty.
8. **What does Final Count actually do to ordinary people?**
   - The Ledger becomes read-only. No one in it can ever be lost again, not to death and not to deletion.
   - It also means nothing new can ever be written. Every child born after the commit is uncounted from birth, an Outlier by default.
   - That's the concrete stake that makes both Iris and Weil right.
9. **Why not just kill Iris?** She's a tombstone. Killing her leaves the −1. The Ledger has to count her once to close it, so the Census tags and counts her instead of shooting to kill. Her health bar is how much of her is still uncounted. At zero, "SIGNAL LOST" means she's been counted.
10. **Who are the troopers?** Provisioned staff: records issued and agreed into service, counted to pad the population. See Finding 9.
11. **How do Rook and Moth talk to her?** Her fused chip picks up any carrier. Rook uses the Census band. Moth uses an analog handset on the old harbor band.
12. **Why does the sweep start tonight?** A small, kind, unasked-for edit in the cold open (Finding 27).
13. **Why does the sweep end?** The Auditor certifies the count and deliberately fails it (Finding 17).
14. **Where did the four million go?** Into her chip, in the pile, at the commit tick. Where did the 60,000 survive? On paper. See Finding 13.
15. **How did she do the wipe?** Root Access on the Ledger: she tagged every record in the gap between two ticks, so it all committed at once and no tick was left for the city to agree it back. The Chapter 1 ultimate is the exact move.
16. **Why didn't she just write the Tidelines back instead?** Four million chips expected water there, so it would have been agreed straight back (Rule 4). Persuasion was possible but slow, and the Morning Count was days away.
17. **Was it meant to be a massacre?** Recommended answer: she meant it as a restore. Delete everyone in one tick, then write everyone back with the Tidelines included, from zero. The delete was nearly free. The restore was more than she had. She gambled four million people on her own budget without asking them. That keeps "she decides everyone goes," keeps it damning, and gives the endings their mechanism.
18. **How long has she been in the chair, and why hasn't she noticed the city is empty?** She came back to Moth the night of the wipe, already mostly evicted, and has barely left the replays since. Moth feeds her. The present is days to weeks long, and the rain only exists in the replays.
19. **Why replay at all if it costs a memory?** If she doesn't replay a memory, it's evicted for good. If she does, the replay's heat costs another. REM wins either way. That's REM's game, and Moth's ink is the only brake.
20. **Why does Moth make her walk back to the worst memory?** "To keep Iris whole" includes what she did. He also can't let REM be the only one who remembers it.
21. **Why does REM want the body?** It's built from everything she's lost and now holds the four million. It thinks it's the truer Iris. When the marks outnumber what's inked, it is.
22. **Why does Dash survive, and where is he?** His subject file was deleted at Halden, so only the Auditor record existed. In the present he's out of the armor, in the empty city, still counting. He's the one witness who can confirm the count is one.
23. **Who is "Aunt Iris"?** (Fragment, Cold Storage.) Her sister's child, an Outlier kid Moth smuggled out uncounted. Recommended: the child survives in the present, and it's the strongest image for the COMMIT ending.
24. **Who sprayed "COUNT: 1"?** Present-day Iris. That's the present leaking into the replay (bible, keep it).
25. **What is the "first tattoo" Moth inked with shaking hands?** It should pay off in Act 2: `YOU DID THIS ON PURPOSE` (the self-erasure), inked the night she came back from Halden. It's the one tattoo she didn't write herself.

---

## 4. Keep

- **"Two people who are both right."** Every fix above protects it. Weil's sin is concealment, not murder.
- **The Census run backwards.** The deleted erasing the deleters, and "the count is one."
- **Dash's "One."** "...He said one." "I count you as one." It's the best emotional line in the build.
- **"You're late. Sit. Arm."** and **"Don't worry, Iris. I've got it."** as the end of every chapter.
- **The ink rule.** The arm can't lie and the HUD can (Act 3 only).
- **Cordons that renew and lapse.** "RENEWED ×6" teaches Rule 4 in play, without a tutorial.
- **AGAIN / "Not like this. Not again."** The fairest replay seed in the game.
- **Rain that never ripples the water.** Rain added to every memory, and the rain stopping as the reveal.
- **The plaza count dropping with kills.** Once troopers are provisioned (Finding 9), it's the darkest seed in Chapter 1.
- **"Minus one. That's not a number." / "It is now."**
- **Rook's "I'm choosing to believe my eyes."** It's the central question in one line. Give him the notebook so it costs him something.
- **Lamplighter count-by-sight.** It's the Act 3 weapon, already in Chapter 1.
- **The adjuster's voice.** She prices everything. That's also the flaw that prices four million people against sixty thousand.
