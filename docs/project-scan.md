# Project scan

Date: Dec 24, 2026. Based on main at `fc397ca`, plus the new `skillId` field. This part was read only: nothing it found was fixed.

## Summary

- 22 findings, ranked by how hard each would be to change later, then by harm to learning or saved data.
- The most urgent question problem: in the older lesson bank, the right Grammar answer is the last choice in 49 of 55 questions, and it is never B or C.
- The most urgent data problem: the server backup cannot be brought back into the app, and a full phone loses finished lessons without a warning.

**How it was tested.** The real app ran in an emulated iPhone browser on a local server with made-up data. The api files ran against a made-up database in memory. The live site and its database were never touched.

**CONFIRMED** means it was seen happening, or can be read directly in the file. **SUSPECTED** means it is likely or a matter of judgment.

## Findings

### 1. Editing a question mixes old and new answers in the answer log. CONFIRMED

- **Proof** (js/app.js, `logAnswer`): an entry stores `questionId: questionId` and `picked: order ? orNull(order[idx]) : null`, where `picked` is only the position of the choice in the file. It stores no question version.
- **Reproduced:** by reading a saved entry. It has nine fields, and none shows which wording was answered.
- **Why it matters:** if a question is repaired or its choices are reordered under the same ID, its old answers look like answers to the new version. Findings 6 and 7 call for repairs, so this comes first. Finished lessons do keep the wording, so part of it could be worked out later.
- **Fix:** add a version number to each question and save it in the log before repairing any question. Or give a new ID to any question whose meaning changes. Never reorder choices in the file; shuffle them on screen.

### 2. Saved skill levels use the old tags, which mix skills. CONFIRMED

- **Proof** (js/app.js): `function skillKey(cat, sub){ return cat + "::" + sub; }`. The Punctuation tag alone holds six skills: GRM-009, GRM-011, GRM-039, GRM-044, GRM-056 and GRM-057.
- **Reproduced:** by comparing old tags with the new skill IDs. 8 tags hold more than one skill, and 13 skills are split across two or three tags.
- **Why it matters:** a level for "Punctuation" cannot be split into six levels later. Taking turns in lessons, spaced review and the menu also follow old tags. The map already plans a later move, but each lesson until then adds more mixed levels.
- **Fix:** do that move early. Rebuild levels per skill from the answer log, and start from the old level only where the log has nothing.

### 3. The server backup cannot be restored. CONFIRMED

- **Proof** (js/app.js): "Upload only. Nothing here reads progress from the server". The backup is filed under a random ID kept only on the phone, and Export leaves that ID out.
- **Reproduced:** finished a lesson, let it upload, then cleared the phone's storage. The server held the lesson. The app made a new ID, sent the server no request and showed "Let's find your starting point."
- **Why it matters:** if the phone is lost or its storage is cleared, the backup exists but nobody can tell the app which one it is. Only an exported file brings progress back.
- **Fix:** add a restore code the learner can save, and a "Restore from backup" button. Until then, export often.

### 4. Retaking the placement test erases the result first and barely changes lessons. CONFIRMED

- **Proof** (js/app.js, `confirmRetakePlacement`): `placementResult = null; save("placementResult", null);` runs before the new test starts. `getSkill` uses placement only `if(!skillState[key])`, meaning only for a skill with no saved level.
- **Reproduced, part 1:** tapped Retake, then left. The old result was gone and lessons showed "Locked for now" until a whole new test was finished. The detailed test record is kept, but the app does not use it to unlock lessons.
- **Reproduced, part 2:** one 3-question mixed lesson gave all 40 skills a saved level. A retake with every answer wrong scored level 1 in all four areas, but 32 of the 40 lesson levels did not move.
- **Why it matters:** the message promises "This will recalculate your Grammar & Punctuation level."
- **Fix:** keep the old result until the new test is finished. Dee decides how much a retake should reset lesson levels.

### 5. When the phone's storage is full, finished lessons vanish without a warning. CONFIRMED

- **Proof** (js/app.js, `save`): `catch(e){ /* storage unavailable — app still works in-memory for this session */ }`
- **Reproduced:** filled the storage, then finished a lesson. The screen said "Lesson complete" with no warning. After reopening, the lesson was gone: 1 saved before, 1 after.
- **How soon:** saved data grew by about 917 characters per answer. The server backup stops at 4 MB, near 4,600 answers, and says so only in Settings. The phone's own limit was not measured.
- **Fix:** show a clear message when a save fails, and ask the learner to export. Later, stop saving the full question text in every lesson.

**Status, Dec 24, 2026:** Bloom now warns when a save fails, keeps the unsaved progress in memory and includes it in Export. Trimming is not done; see docs/storage-report.md.

### 6. The last choice is nearly always right in the older Grammar questions. CONFIRMED

- **Proof:** among the 55 active Grammar questions in the lesson bank, the right answer is A 6 times, B 0, C 0 and D 49. Lessons do not shuffle Grammar choices: `const shuffled = orig.type === "error" ? pairs : shuffle(pairs);`
- **Reproduced:** always tapped the last choice in 28 questions of each kind.

| Lesson | Aimed at level | Right |
| --- | --- | --- |
| All Grammar | 5 | 57% |
| All Grammar | 8 | 71% |
| Pronoun Case | 5 | 100% |

- **Why it matters:** a learner can score well by habit, and the app then raises their level for skills they may not have. In 12 tags, D is the only right answer.
- **Fix:** shuffle on screen, keeping "NO CHANGE" first. Fifteen explanations point to a choice by position, such as "the last option," and need rewording first: ge27, ge28, ge32, ge33, ge34, ge46, ge47, ge49, ge50, gx13, gx22, gx23, gx24, gx29 and g4-1.

**Status, Dec 24, 2026:** the on-screen shuffle is done in this pull request.

**Note, Dec 24, 2026:** the explanations that pointed to a choice by position were already reworded in PR #64.

### 7. Four questions have no correct answer. CONFIRMED

Reproduced by placing the marked answer in the sentence and reading the whole sentence.

- **g1-8:** "The reason the flight was cancelled was that a mechanical issue discovered during the pre-flight inspection." The sentence is unfinished. *Fix:* end it with "a mechanical issue was discovered."
- **g2-15:** "Unlike the previous CEO, whose priority was short-term profit, the new CEO's strategy emphasizes long-term sustainability." It still compares a person with a strategy, which is the error being tested. *Fix:* use "the new CEO emphasizes."
- **g3-11:** the answer adds one semicolon, but the last two items are still split by a comma: "...over a year; insufficient staff training, particularly for new hires, and a systemic failure..." *Fix:* the sentence also needs a semicolon before "and." University guides that show AP style do the same.
- **g5-11:** the same fault: "...typically thirty days; those filed late, but accompanied by a valid extension request, and those filed under subsection four..." *Fix:* the same.

### 8. Four questions have a second good answer or the wrong key. CONFIRMED

- **g3-1:** the key is "more than they trust the COO." The sentence then says this became clear after the COO publicly questioned the CFO's numbers. That fits "more than the COO does" better. This is the only one of 421 questions where the answer chosen without the key was different. *Fix:* rewrite the clue.
- **g4-2:** the key is "overturned a precedent" and "overruled" is marked wrong. Cornell's legal dictionary uses "overrule" for exactly this. The explanation says the opposite, so it is wrong too. *Fix:* replace that choice.
- **wb6:** "The new bylaws explicitly ___ the use of company funds for political donations." Both "proscribe" and "authorize" fit, and nothing in the sentence says the use is banned. The explanation never mentions "authorize." *Fix:* add a clue, or replace "authorize."
- **g3-3:** the unchanged sentence, "unambiguous, the pilot program having failed to reduce...", is acceptable. It is the same structure that g1-2 and g2-13 teach as correct. *Fix:* make the original a clear error.

**SUSPECTED, for Dee to judge:**

- **g5-1:** ", and consequently, the CFO ordered" is accepted by many editors.
- **g5-9:** "questionable at best" is as formal as "overstated," and the explanation does not mention it.
- **g3-9:** "circumspect" and "equivocal" also suit a letter with one vague sentence.
- **g5-3:** "elusive" can suit a treaty written to be vague.
- **g5-13:** "platitudinous" and "hackneyed" also contrast with "controversial when first proposed."
- **wb4:** nothing points to bribery, so "vengeful" and "venomous" also fit.

### 9. One damaged saved item can leave Bloom blank or erase lesson history. CONFIRMED

- **Proof** (js/app.js): `load` hides unreadable data with `catch(e){ return fallback; }`. Only the answer log keeps a copy of damaged data.
- **Reproduced, part 1:** cut five characters off the saved history of 3 lessons, then finished one more. Only the new lesson was left, and no damaged copy was kept. The next upload would replace the good server copy.
- **Reproduced, part 2:** set the lesson in progress to `{}`, and separately put an empty entry in the history. The screen was completely blank, with no way to reach Settings, Import or Reset.
- **How likely:** rare in normal use. An import can also cause it, because the file's contents are not checked.
- **Fix:** keep a copy of anything unreadable, as the answer log does. Check each item on opening and on import. Show a simple recovery screen instead of a blank one.

### 10. The server keeps one copy, and Reset is not complete. CONFIRMED

- **Proof** (js/app.js, `confirmResetAll`): the list of items to clear leaves out `placementRecords` and `profile`.
- **Reproduced:** after "Reset all progress," every past placement answer, the age and the education level were still on the phone. The server still held the old lesson. After the next placement result uploaded, the server's copy had 0 lessons.
- **Why it matters:** Reset keeps things a person may expect it to erase. A mistaken reset also loses the only backup as soon as the next result uploads.
- **Fix:** Dee decides whether Reset should clear those records. If they stay, say so in the message. Keep a few older server copies.

### 11. The skill map has gaps that will cause wrong tags on new questions. CONFIRMED

- **Choosing a tense** has no clear home. GRM-020 is called "consistency," yet 13 questions sit there and most ask which tense fits.
- **"If" sentences about things that did not happen** are not assigned. They could be GRM-020 or GRM-054.
- **A comma between subject and verb** (ge53 and ge58) has no skill of its own.
- **Joining ideas with the right word**, such as "because" or "although," has no skill. Seven questions sit under Sentence variety (GRM-053) only because nothing fits better.
- **GRM-060, Improper punctuation,** overlaps every other punctuation skill. The map gives no rule for choosing between them.
- **Out-of-date lines:** the map says "Nothing in the app uses this file yet," lists gx6 and g1-9 as if active and still calls the Clarity & Structure mapping provisional.
- **Status, Dec 24, 2026:** the out-of-date lines in the skill map are fixed. The gaps in the first five points above are still open.
- **Reproduced:** by tagging every grammar question. The unsure cases are in docs/skill-tags.md.
- **Fix:** add one line to each of these skills saying what belongs in it, before writing new questions.

### 12. New questions still have to fit the old structure. CONFIRMED

- **Proof** (js/data.js): lesson bank questions use `level` 1 to 5, and js/app.js doubles it: `clamp(q.level * 2, 1, 10)`. They can never be level 3, 5, 7 or 9. The audit found this, and it is still true.
- **Menu:** a new tag that is not listed in `GRAMMAR_GROUPS` appears under "Other." The seven menu groups are not the map's seven sections.
- **Placement:** the test asks 14 Grammar questions and takes turns through 11 tags. Each new tag added to the placement pool leaves fewer questions for the others.
- **Coverage:** 30 of the map's 58 active skills have no question.
- **Reproduced:** by reading the code and counting the tags.
- **Fix:** before writing questions, let the lesson bank store levels 1 to 10 directly, decide where new skills go in the menu and keep new tags out of the placement pool.

### 13. The backup can pause for good. Behavior CONFIRMED, cause SUSPECTED

- **Proof** (js/app.js, `resolveConflict`): `syncPausedUntilOpen = "the saved copy was changed somewhere else";`
- **Reproduced:** removed the phone's saved version number once, then reopened the app three times with new lessons. Each time Settings said "Sync paused" and nothing uploaded.
- **Likely cause:** a full phone that could not save the version number, or part of the storage being cleared. This was not seen in normal use.
- **Why it matters:** the only notice is one small line in Settings. "Will try again next time Bloom opens" is true, but it fails each time. Only an import clears it.
- **Fix:** offer "Replace the saved copy with this phone's progress," and show the problem on the home screen.

### 14. The README says nothing is uploaded, but progress is. CONFIRMED

- **Proof** (README.md): "nothing is uploaded anywhere" and "no server." The app uploads all progress a few seconds after a change, including age and education level.
- **Reproduced:** watched the uploads arrive at the local server.
- **Fix:** correct the README, and say in the app what is backed up.

### 15. Anyone can fill the backup database. CONFIRMED

- **Proof** (api/progress.js): any ID of 16 or more characters is accepted. There is no sign-in, no limit on how often or how many, and no way to delete a copy.
- **Reproduced:** 200 of 200 saves with invented IDs were accepted, and so was a 4 MB save of junk.
- **Not a leak:** a wrong ID returned "Nothing saved yet," and the IDs are long and random. The risk is cost or a full database, not someone reading progress.
- **Not checked:** the hosting company may add limits of its own.
- **Fix:** limit new copies per hour, or require a secret set by Dee.

### 16. Two open Bloom windows can erase a lesson. CONFIRMED

- **Proof** (js/app.js, `finishLesson`): `history.unshift(record); save("history", history);` uses the list read when that window opened.
- **Reproduced:** opened two windows in one browser and finished a lesson in each. Only 1 lesson was saved. The answer log kept all 6 answers.
- **Fix:** read the saved history again just before adding to it.

### 17. "Make lessons harder" can be tapped again and again. CONFIRMED

- **Proof** (js/app.js, `adjustModuleLevel`): each tap runs `skillState[k].level + delta * 2` for every skill. The button stays on screen, and nothing says the change worked.
- **Reproduced:** with the overall level at 1, tapping it on one results screen moved a skill from 5.3 to 7.3, 9.3 and then 10.
- **Why it matters:** a second tap to make sure raises every practiced skill by 2 more. "Make lessons easier" runs the same code downward.
- **Fix:** allow one tap per lesson, then show "Done."

### 18. Bloom will not open on a connection that hangs. CONFIRMED

- **Proof** (sw.js): it waits for `fetch(event.request, { cache: "no-store" })` and uses the saved copy only if that fails. There is no time limit.
- **Reproduced:** with the app fully saved, a server that never answered kept Bloom from opening for the 30 seconds measured. With no connection at all, it opened normally.
- **Also seen:** if the connection drops during an update, new questions can load with old app code. No harm was seen in this test.
- **Fix:** use the saved copy after about 3 seconds, and update all files together.

### 19. Three questions show broken text. CONFIRMED

- **gx13:** only "Barking loudly all night" is underlined, but each choice is a whole sentence. The marked answer reads "...the neighbors finally called the police., the neighbors finally called the police about the dog."
- **g2-6:** "Inflation is when" is underlined, but the choices leave out "Inflation." The marked answer reads "occurs when prices across the economy rise..."
- **g2-8:** the choices begin with three dots, "...timeline established earlier," so they do not match the underlined words.
- **Reproduced:** by placing each answer in its sentence.
- **Fix:** make the underlined part and the choices cover the same words.

### 20. Two more explanations are wrong or misleading. CONFIRMED

The explanation for g4-2 is covered in finding 8.

- **sx5:** it says "resuscitate" has a "single-s / double-s / double-c pattern" and a "doubled letter." The word has no doubled letter.
- **gx21:** it says "having fallen" leaves the phrase "dangling." The real problem is the full clause joined on after it, "and further delay risked insolvency."
- **Reproduced:** by checking each claim against the word or sentence.
- **Fix:** rewrite both.

### 21. A doctored backup file can run code in Bloom. CONFIRMED

- **Proof** (js/app.js, `renderHistory`): `data-id="' + h.id + '"` puts the ID on the page without cleaning it. The score fields are the same.
- **Reproduced:** imported a made-up backup with code in a lesson's ID, then opened Lesson history. The code ran and read the phone's Bloom ID.
- **Risk:** low. The learner would have to import a file from someone else.
- **Fix:** clean those values with the app's own `esc()`.

### 22. Some questions break the map's style rules. CONFIRMED

- **Numbers:** 11 questions still spell out numbers of 10 or more, where the map says AP uses figures: ge26, wb44, wx26, sx25, g1-3, g1-4, g2-12, g3-14, g4-2, g5-11 and g5-15. The map planned this fix for the skill ID run, but this run was told to change nothing else.
- **Dashes:** 47 explanations use a dash with spaces around it. The map's lead style has no spaces.
- **Reproduced:** by searching the text and reading each match.
- **Fix:** one cleanup run, after finding 1 is settled.

## Smaller notes

- **Every answer resends everything.** With 860 answers saved, each of three slowly given answers uploaded the full 0.79 MB. Near the 4 MB limit, that means up to 4 MB of phone data per answer. CONFIRMED.
- **Giveaways, SUSPECTED:** g4-10, wx5, wx27 and g5-4 each offer two opposites, one of them right. In g3-13 and g4-15 some choices are the wrong kind of word, such as "affectation" and "marketable."
- **A second copy of the site, SUSPECTED:** each merge also publishes to GitHub Pages, which cannot run the api folder. Progress made there would be separate and never backed up. The live site was not opened to check.

## Balance of right answers

Active questions only, by position in the file. Lessons shuffle everything except Grammar. The placement test shuffles nothing.

| Group | A | B | C | D |
| --- | --- | --- | --- | --- |
| Placement Grammar | 18 | 26 | 27 | 27 |
| Placement Word Choice | 25 | 20 | 17 | 17 |
| Placement Vocabulary | 20 | 20 | 22 | 23 |
| Placement Spelling | 23 | 23 | 20 | 19 |
| Lesson bank Grammar | 6 | 0 | 0 | 49 |
| Lesson bank Word Choice | 19 | 0 | 0 | 0 |

- The placement groups are fairly even. The lesson bank's Word Choice answers are all A, but those are shuffled on screen, so it does no harm.
- "NO CHANGE" is right in 22 of 148 questions (15%). An even share would be 25%.

## Checked, with nothing noteworthy found

- **Answer length:** the right answer is not longer than the others often enough to give it away.
- **Oxford comma:** no question tests it.
- **Spelling:** all 85 active spelling questions have a sentence, so none has a sound-alike with no context.
- **Import:** if writing the file fails partway, the code puts the old progress back. This was read, not run.

## Grammar terms the learner is never told the meaning of

The app has no glossary. A term is listed if at least one explanation uses it without saying what it means. The audit counted terms. This list covers only the missing meanings.

**Never explained in any explanation**

- finite verb: ge35 to ge40, gx17, gx18, gx19 and gx31
- participle or participial phrase: ge22, ge23, ge38, ge40, gx18, gx19, g2-4 and g3-3
- gerund: ge19, ge21, gx10, gx12 and gx33
- infinitive: ge21, ge23, gx11 and gx12
- nominative, subjective or objective: ge9, ge12, g1-1, g1-10, g1-14, g2-1, g5-7 and g5-12
- subjunctive or indicative: g1-4, g3-10 and g4-7
- coordinating or subordinating conjunction: ge31 to ge34, ge46 and gx16
- conjunctive adverb: ge32 and g5-1
- independent clause: 17 questions, including ge31, ge43 and g5-1
- subordination: ge48 and gx25
- progressive: ge15, gx3, gx8 and gx28
- passive: ge1, ge4 and gx33
- reflexive or intensifier: ge9 and ge10
- reporting verb or backshift: ge14 and gx9
- counterfactual: g2-4
- uncountable or mass noun: g2-3
- compound subject or predicate: ge9, ge24, gx1 and gx26
- used once each: antecedent (ge8), appositive (g4-6), complement (gx3), hypercorrection (g2-9), literary present (ge18), mixed construction (g1-8), modal verb (g5-6) and quantifier (g2-12)

**Explained in some questions but not in others**

- restrictive and nonrestrictive: explained in ge11 and ge42, not in g2-8 or g5-10
- absolute phrase: partly explained in ge28, gx15, g1-2 and g2-13, not in gx21
- comma splice: explained in ge44 and ge46, not in gx24
- dangling: explained in ge27, only named in several others
- past perfect: explained in ge13, not in g1-13

## Not checked

- **A real iPhone.** The browser was an emulated iPhone, not Safari. Storage limits, the share sheet and home-screen behavior can differ.
- **The live site, its database and its hosting settings,** on purpose.
- **How the real database behaves** with two uploads at the same moment.
- **AP rules against the AP Stylebook itself.** Public sources were used.
- **An outside editor's view.** One reviewer judged the questions, so another good answer may have been missed.
- **How blind the answering was.** Each question was answered with the key removed. But this reviewer had worked on some of these questions in earlier runs, so it was not fully fresh.
- **The 50 held-back reading questions and the 5 retired questions,** because they are not active.
