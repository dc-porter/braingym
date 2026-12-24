# Skill tags for grammar questions

Date: Dec 24, 2026. Based on main at `fc397ca`.

## Summary

- 155 grammar questions were read. 151 now have a `skillId` and 4 do not.
- They cover 28 of the 58 active skills in the skill map. The other 30 skills have no question yet.
- Nothing else in any question changed. The old tags still run lessons, placement and saved records. The app does not use `skillId` yet.

## How the skill was chosen

The skill is the one a learner needs to tell the right answer from the wrong ones. If three of the four options already avoid the obvious error, the skill is whatever separates those three. When a sentence has a comma splice and the fix is a semicolon, the skill is the splice (GRM-056). When the semicolon was correct all along, it is the semicolon (GRM-043).

## Questions with no skillId

| Question | Old tag | Why |
| --- | --- | --- |
| g1-7 | Word Usage | Left out as instructed. It tests "comprises." |
| g2-9 | Word Usage | Left out as instructed. It tests "will comprise." |
| g2-11 | Word Usage | Left out as instructed. It tests "suspicious of." |
| g1-11 | Parallel Structure | Fits no skill. Options B, C and D are all parallel ("interested with," "interested for" and "interested in"), so the answer turns on knowing which preposition follows "interested." That is word choice. If Dee prefers a grammar skill, the nearest is GRM-033. |

## Unsure choices

| Question | Chosen | Other choice | Reason |
| --- | --- | --- | --- |
| ge41 | GRM-011 | GRM-009 | It needs both "its" and "employees'." GRM-009 comes before GRM-011 in the map, so a learner on GRM-011 should already know possessives. It is also the only question for GRM-011. |
| g3-14 | GRM-020 | GRM-033 | "Was," "is" and "has been" are all parallel. Only the tense picks the answer. |
| ge24 | GRM-033 | GRM-020 | The options differ in tense, but the clue is the matching list "reviewed, cross-checked." |
| ge17 | GRM-020 | GRM-054 | The "if" half is already right. The answer is the tense of the result, "would be operating." |
| g5-5, g2-4 | GRM-054 | GRM-020 | The answer is the form used for something that did not happen ("had reviewed," "Had the inspector checked"). The map does not say where these belong. |
| gx7, gx28 | GRM-020 | GRM-019 | A time word picks the tense. The map calls GRM-020 "consistency," which is narrower than choosing a tense. |
| ge43, gx20 | GRM-044 | GRM-060 | The colon does not belong. The rule used is the colon rule, so the colon skill was chosen. |
| ge32, g5-1 | GRM-056 | GRM-043 | A splice before "however" or "consequently," fixed with a semicolon. |
| ge31, ge44, gx16 | GRM-056 | GRM-043 | Comma splices whose right answer is a semicolon. In ge31 a colon is also offered, so the semicolon matters there most. |
| gx5 | GRM-056 | GRM-026 | "It" makes a splice and also has no clear noun to refer to. |
| ge42 | GRM-039 | GRM-018 | The clause is essential, so it takes no commas. The map gives the comma side to GRM-039. |
| ge53, ge58 | GRM-036 | GRM-060 | The error is a comma between the subject and the verb, not between list items. No skill names that error. |
| ge47 to ge50, gx23 to gx25 | GRM-053 | none that fits better | These test joining ideas with the right word ("because" or "although") and avoiding splices and dangling openers. No skill names that. Transitions are parked in the map. |
| ge11 | GRM-027 | GRM-039 | The answer is "which," not the commas. |
| g2-15 | GRM-029 | none | The skill is clear, but the marked answer is itself a faulty comparison. See docs/project-scan.md. |
| gx6 (retired) | GRM-024 | GRM-023 | "Than whom" is a rare fixed phrase. |

## Where the old tag or the crosswalk looks wrong

Nothing was changed in the skill map or in the old tags.

- **gx32** is tagged Parallel Structure but tests a faulty comparison (GRM-029). The crosswalk sends the whole tag to GRM-033.
- **g3-14** is tagged Parallel Structure but turns on tense (GRM-020).
- **g1-11** is tagged Parallel Structure but turns on word choice.
- **Modifier Placement** is mostly about dangling modifiers: 7 of its 10 questions are GRM-032.
- **Verb Tense Consistency:** the crosswalk lists GRM-019, but no question tests verb forms.
- **Run-ons & Comma Splices:** the crosswalk lists GRM-038, but no question has it as its single skill.
- **Punctuation:** the crosswalk lists GRM-043 and GRM-060, but no question has either as its single skill.
- **Clarity & Structure:** the crosswalk marks its mapping provisional. This reading agrees with it for all 4 questions.
- **gx6 and g1-9** are retired, but the crosswalk still lists them with no note.
- **wx1** ("its") is a Word Choice question that tests GRM-011, and **wx3** ("lie" and "lay") is one that tests GRM-019. They got no `skillId` because only grammar questions were in scope.

## Former Clarity & Structure questions

| Question | Active | New skill | Question text |
| --- | --- | --- | --- |
| g1-9 | no | GRM-031 · Misplaced modifiers | Although the manager waited a week to request it, [the report she had asked to be finished quickly contained] several typos, evidence of how rushed the writing really was. |
| g2-7 | yes | GRM-031 · Misplaced modifiers | To encourage faster reporting, the company revised its policy so that [employees who report safety violations promptly receive] a confidential review of their complaint. |
| g3-1 | no | GRM-029 · Faulty comparisons | Some board members trust the CFO [more than the COO], a distinction that became clear only after the COO publicly questioned the CFO's numbers. |
| g4-9 | no | GRM-031 · Misplaced modifiers | Applicants who [only submit their materials by the posted deadline] will be considered for the fellowship. |

## Ten random questions for Dee to check

Picked by a script from the other active questions.

1. **gx28** · old tag Verb Tense Consistency · new skill **GRM-020 · Verb tense consistency**
   - Question: By the time the merger closes next spring, the two firms [will negotiate] for nearly three years.
   - Right answer: will have been negotiating

2. **ge54** · old tag Commas in Lists · new skill **GRM-036 · Commas in lists**
   - Question: The starter kit includes[, a hammer, a level, and a tape measure].
   - Right answer: a hammer, a level, and a tape measure

3. **gx24** · old tag Sentence Variety · new skill **GRM-053 · Sentence variety**
   - Question: Which choice most effectively combines the sentences? [The startup switched to a four-day workweek last year. Productivity metrics have remained essentially unchanged since then.]
   - Right answer: Although the startup switched to a four-day workweek last year, productivity metrics have remained essentially unchanged since then.

4. **gx32** · old tag Parallel Structure · new skill **GRM-029 · Faulty comparisons**
   - Question: The average salaries of nurses in the city are now higher than [teachers].
   - Right answer: those of teachers

5. **gx27** · old tag Pronoun Agreement & Reference · new skill **GRM-024 · Who and whom**
   - Question: The candidate [whom] the board insisted would bring stability resigned within a year.
   - Right answer: who

6. **g5-12** · old tag Pronoun Case · new skill **GRM-023 · Pronoun case: I or me (subject and object pronouns)**
   - Question: No board member has raised more objections during deliberations than [him], whose skepticism, according to colleagues, stems from having witnessed two prior mergers collapse.
   - Right answer: he

7. **ge29** · old tag Modifier Placement · new skill **GRM-031 · Misplaced modifiers**
   - Question: The startup [nearly lost] half of its workforce during the economic downturn, a blow from which it never fully recovered.
   - Right answer: lost nearly

8. **ge3** · old tag Subject-Verb Agreement · new skill **GRM-021 · Subject-verb agreement**
   - Question: Neither the plaintiffs nor the defendant [were] willing to settle before last month's trial date.
   - Right answer: was

9. **g2-6** · old tag Faulty Predication · new skill **GRM-022 · Faulty predication**
   - Question: [Inflation is when] prices across the economy rise persistently over time, eroding purchasing power.
   - Right answer: occurs when

10. **gx4** · old tag Pronoun Agreement & Reference · new skill **GRM-025 · Pronoun agreement**
   - Question: The committee members finished [his] report a day early, well before the deadline imposed by the board.
   - Right answer: their

## Active lesson questions per skill at each level

The level is the one the lesson picker uses: the stored difficulty for placement questions, and the bank level times 2 for lesson bank questions. Retired questions are left out. The "1-2" column is there so each row adds up.

| Skill | 1-2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GRM-009 · Possessives | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 2 |
| GRM-011 · Its and it's | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| GRM-020 · Verb tense consistency | 3 | 0 | 4 | 2 | 2 | 2 | 0 | 0 | 0 | 13 |
| GRM-021 · Subject-verb agreement | 2 | 1 | 4 | 4 | 1 | 1 | 1 | 0 | 0 | 14 |
| GRM-022 · Faulty predication | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| GRM-023 · Pronoun case: I or me (subject and object pronouns) | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 5 |
| GRM-024 · Who and whom | 1 | 0 | 0 | 0 | 1 | 0 | 2 | 0 | 1 | 5 |
| GRM-025 · Pronoun agreement | 2 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| GRM-026 · Pronoun reference, including ambiguous pronouns | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 2 |
| GRM-027 · That versus which | 2 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 5 |
| GRM-028 · Comparative and superlative forms | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 |
| GRM-029 · Faulty comparisons | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 4 |
| GRM-030 · Sentence fragments | 1 | 4 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 7 |
| GRM-031 · Misplaced modifiers | 0 | 1 | 2 | 1 | 0 | 0 | 1 | 0 | 0 | 5 |
| GRM-032 · Dangling modifiers | 2 | 1 | 3 | 0 | 3 | 0 | 2 | 0 | 1 | 12 |
| GRM-033 · Parallel structure | 2 | 2 | 2 | 3 | 2 | 1 | 1 | 0 | 1 | 14 |
| GRM-035 · Run-ons | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| GRM-036 · Commas in lists | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 0 | 0 | 8 |
| GRM-037 · Commas after introductory parts | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 0 | 0 | 8 |
| GRM-039 · Commas for extra information, including appositives | 0 | 0 | 1 | 1 | 0 | 0 | 2 | 0 | 1 | 5 |
| GRM-043 · Semicolons, including in lists | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 1 | 3 |
| GRM-044 · Colons, including before lists | 0 | 0 | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 4 |
| GRM-050 · Concision | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| GRM-052 · Formal register | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| GRM-053 · Sentence variety | 0 | 2 | 1 | 4 | 0 | 0 | 0 | 0 | 0 | 7 |
| GRM-054 · Subjunctive mood | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 5 |
| GRM-056 · Comma splices | 1 | 5 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 9 |
| GRM-057 · Quotation marks: where other punctuation goes | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 2 |
| **Total** | 24 | 19 | 30 | 26 | 19 | 7 | 14 | 1 | 9 | 149 |

The 4 questions with no `skillId` are not in this table.

**Skills with no question at all (30):** GRM-001, GRM-002, GRM-003, GRM-004, GRM-005, GRM-006, GRM-007, GRM-008, GRM-010, GRM-012, GRM-013, GRM-014, GRM-015, GRM-016, GRM-017, GRM-018, GRM-019, GRM-034, GRM-038, GRM-040, GRM-041, GRM-045, GRM-046, GRM-047, GRM-048, GRM-051, GRM-055, GRM-058, GRM-059, GRM-060.

## Every question

| Question | Old tag | New skillId | Skill | Note |
| --- | --- | --- | --- | --- |
| ge1 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| ge2 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| ge3 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| ge4 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| ge5 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| ge6 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| ge7 | Pronoun Agreement & Reference | GRM-026 | Pronoun reference, including ambiguous pronouns |  |
| ge8 | Pronoun Agreement & Reference | GRM-025 | Pronoun agreement |  |
| ge9 | Pronoun Agreement & Reference | GRM-023 | Pronoun case: I or me (subject and object pronouns) |  |
| ge10 | Pronoun Agreement & Reference | GRM-025 | Pronoun agreement |  |
| ge11 | Pronoun Agreement & Reference | GRM-027 | That versus which |  |
| ge12 | Pronoun Agreement & Reference | GRM-024 | Who and whom |  |
| ge13 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| ge14 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| ge15 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| ge16 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| ge17 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| ge18 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| ge19 | Parallel Structure | GRM-033 | Parallel structure |  |
| ge20 | Parallel Structure | GRM-033 | Parallel structure |  |
| ge21 | Parallel Structure | GRM-033 | Parallel structure |  |
| ge22 | Parallel Structure | GRM-033 | Parallel structure | retired |
| ge23 | Parallel Structure | GRM-033 | Parallel structure |  |
| ge24 | Parallel Structure | GRM-033 | Parallel structure |  |
| ge25 | Modifier Placement | GRM-032 | Dangling modifiers |  |
| ge26 | Modifier Placement | GRM-031 | Misplaced modifiers |  |
| ge27 | Modifier Placement | GRM-032 | Dangling modifiers |  |
| ge28 | Modifier Placement | GRM-032 | Dangling modifiers |  |
| ge29 | Modifier Placement | GRM-031 | Misplaced modifiers |  |
| ge30 | Modifier Placement | GRM-031 | Misplaced modifiers |  |
| ge31 | Run-ons & Comma Splices | GRM-056 | Comma splices |  |
| ge32 | Run-ons & Comma Splices | GRM-056 | Comma splices |  |
| ge33 | Run-ons & Comma Splices | GRM-035 | Run-ons |  |
| ge34 | Run-ons & Comma Splices | GRM-043 | Semicolons, including in lists |  |
| ge35 | Run-ons & Comma Splices | GRM-056 | Comma splices |  |
| ge36 | Sentence Fragments | GRM-030 | Sentence fragments | retired |
| ge37 | Sentence Fragments | GRM-030 | Sentence fragments |  |
| ge38 | Sentence Fragments | GRM-030 | Sentence fragments |  |
| ge39 | Sentence Fragments | GRM-030 | Sentence fragments |  |
| ge40 | Sentence Fragments | GRM-030 | Sentence fragments |  |
| ge41 | Punctuation | GRM-011 | Its and it's |  |
| ge42 | Punctuation | GRM-039 | Commas for extra information, including appositives |  |
| ge43 | Punctuation | GRM-044 | Colons, including before lists |  |
| ge44 | Punctuation | GRM-056 | Comma splices |  |
| ge45 | Punctuation | GRM-057 | Quotation marks: where other punctuation goes |  |
| ge46 | Run-ons & Comma Splices | GRM-056 | Comma splices |  |
| ge47 | Sentence Variety | GRM-053 | Sentence variety |  |
| ge48 | Sentence Variety | GRM-053 | Sentence variety |  |
| ge49 | Sentence Variety | GRM-053 | Sentence variety |  |
| ge50 | Sentence Variety | GRM-053 | Sentence variety |  |
| gx1 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| gx2 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| gx3 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| gx4 | Pronoun Agreement & Reference | GRM-025 | Pronoun agreement |  |
| gx5 | Run-ons & Comma Splices | GRM-056 | Comma splices |  |
| gx6 | Pronoun Agreement & Reference | GRM-024 | Who and whom | retired |
| gx7 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| gx8 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| gx9 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| gx10 | Parallel Structure | GRM-033 | Parallel structure |  |
| gx11 | Parallel Structure | GRM-033 | Parallel structure |  |
| gx12 | Parallel Structure | GRM-033 | Parallel structure |  |
| gx13 | Modifier Placement | GRM-032 | Dangling modifiers | retired |
| gx14 | Modifier Placement | GRM-032 | Dangling modifiers |  |
| gx15 | Modifier Placement | GRM-032 | Dangling modifiers |  |
| gx16 | Run-ons & Comma Splices | GRM-056 | Comma splices |  |
| gx17 | Run-ons & Comma Splices | GRM-056 | Comma splices |  |
| gx18 | Sentence Fragments | GRM-030 | Sentence fragments |  |
| gx19 | Sentence Fragments | GRM-030 | Sentence fragments |  |
| gx20 | Punctuation | GRM-044 | Colons, including before lists |  |
| gx21 | Punctuation | GRM-044 | Colons, including before lists | retired |
| gx22 | Punctuation | GRM-057 | Quotation marks: where other punctuation goes |  |
| gx23 | Sentence Variety | GRM-053 | Sentence variety |  |
| gx24 | Sentence Variety | GRM-053 | Sentence variety |  |
| gx25 | Sentence Variety | GRM-053 | Sentence variety |  |
| gx26 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| gx27 | Pronoun Agreement & Reference | GRM-024 | Who and whom |  |
| gx28 | Verb Tense Consistency | GRM-020 | Verb tense consistency |  |
| gx29 | Parallel Structure | GRM-033 | Parallel structure |  |
| gx30 | Punctuation | GRM-009 | Possessives |  |
| gx31 | Modifier Placement | GRM-032 | Dangling modifiers |  |
| gx32 | Parallel Structure | GRM-029 | Faulty comparisons |  |
| gx33 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| ge51 | Commas in Lists | GRM-036 | Commas in lists |  |
| ge52 | Commas in Lists | GRM-036 | Commas in lists |  |
| ge53 | Commas in Lists | GRM-036 | Commas in lists |  |
| ge54 | Commas in Lists | GRM-036 | Commas in lists |  |
| ge55 | Commas in Lists | GRM-036 | Commas in lists |  |
| ge56 | Commas in Lists | GRM-036 | Commas in lists |  |
| ge57 | Commas in Lists | GRM-036 | Commas in lists |  |
| ge58 | Commas in Lists | GRM-036 | Commas in lists |  |
| ge59 | Commas After Introductory Parts | GRM-037 | Commas after introductory parts |  |
| ge60 | Commas After Introductory Parts | GRM-037 | Commas after introductory parts |  |
| ge61 | Commas After Introductory Parts | GRM-037 | Commas after introductory parts |  |
| ge62 | Commas After Introductory Parts | GRM-037 | Commas after introductory parts |  |
| ge63 | Commas After Introductory Parts | GRM-037 | Commas after introductory parts |  |
| ge64 | Commas After Introductory Parts | GRM-037 | Commas after introductory parts |  |
| ge65 | Commas After Introductory Parts | GRM-037 | Commas after introductory parts |  |
| ge66 | Commas After Introductory Parts | GRM-037 | Commas after introductory parts |  |
| g1-1 | Pronoun Case | GRM-023 | Pronoun case: I or me (subject and object pronouns) |  |
| g1-2 | Dangling Modifiers | GRM-032 | Dangling modifiers |  |
| g1-3 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| g1-4 | Subjunctive Mood | GRM-054 | Subjunctive mood |  |
| g1-5 | That vs. Which | GRM-027 | That versus which |  |
| g1-6 | Parallel Structure | GRM-033 | Parallel structure |  |
| g1-7 | Word Usage | none | see above |  |
| g1-8 | Faulty Predication | GRM-022 | Faulty predication | retired |
| g1-9 | Clarity & Structure | GRM-031 | Misplaced modifiers | retired |
| g1-10 | Pronoun Case | GRM-023 | Pronoun case: I or me (subject and object pronouns) |  |
| g1-11 | Parallel Structure | none | see above |  |
| g1-12 | That vs. Which | GRM-027 | That versus which |  |
| g1-13 | Sequence of Tense | GRM-020 | Verb tense consistency |  |
| g1-14 | Pronoun Case | GRM-024 | Who and whom |  |
| g1-15 | Faulty Comparison | GRM-029 | Faulty comparisons |  |
| g2-1 | Pronoun Case | GRM-023 | Pronoun case: I or me (subject and object pronouns) |  |
| g2-2 | Dangling Modifiers | GRM-032 | Dangling modifiers |  |
| g2-3 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| g2-4 | Subjunctive Mood | GRM-054 | Subjunctive mood |  |
| g2-6 | Faulty Predication | GRM-022 | Faulty predication | retired |
| g2-7 | Clarity & Structure | GRM-031 | Misplaced modifiers |  |
| g2-8 | Comma Usage | GRM-039 | Commas for extra information, including appositives | retired |
| g2-9 | Word Usage | none | see above |  |
| g2-10 | Sequence of Tense | GRM-020 | Verb tense consistency |  |
| g2-11 | Word Usage | none | see above |  |
| g2-12 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement |  |
| g2-13 | Dangling Modifiers | GRM-032 | Dangling modifiers |  |
| g2-14 | That vs. Which | GRM-027 | That versus which |  |
| g2-15 | Faulty Comparison | GRM-029 | Faulty comparisons | retired |
| g3-1 | Clarity & Structure | GRM-029 | Faulty comparisons | retired |
| g3-3 | Semicolons & Colons | GRM-044 | Colons, including before lists | retired |
| g3-4 | Dangling Modifiers | GRM-032 | Dangling modifiers |  |
| g3-6 | Apostrophes | GRM-009 | Possessives |  |
| g3-7 | Parallel Structure | GRM-033 | Parallel structure |  |
| g3-8 | That vs. Which | GRM-027 | That versus which |  |
| g3-10 | Subjunctive Mood | GRM-054 | Subjunctive mood |  |
| g3-11 | Semicolons & Colons | GRM-043 | Semicolons, including in lists | retired |
| g3-12 | Comparative Forms | GRM-028 | Comparative and superlative forms |  |
| g3-14 | Parallel Structure | GRM-020 | Verb tense consistency |  |
| g3-15 | Pronoun Case | GRM-024 | Who and whom |  |
| g4-1 | Ambiguous Pronouns | GRM-026 | Pronoun reference, including ambiguous pronouns |  |
| g4-4 | Concision | GRM-050 | Concision | retired |
| g4-6 | Comma Usage | GRM-039 | Commas for extra information, including appositives |  |
| g4-7 | Subjunctive Mood | GRM-054 | Subjunctive mood |  |
| g4-9 | Clarity & Structure | GRM-031 | Misplaced modifiers | retired |
| g4-11 | Parallel Structure | GRM-033 | Parallel structure |  |
| g4-14 | Comma Usage | GRM-039 | Commas for extra information, including appositives |  |
| g5-1 | Semicolons & Colons | GRM-056 | Comma splices | retired |
| g5-5 | Subjunctive Mood | GRM-054 | Subjunctive mood |  |
| g5-6 | Parallel Structure | GRM-033 | Parallel structure |  |
| g5-7 | Pronoun Case | GRM-024 | Who and whom |  |
| g5-9 | Formal Register | GRM-052 | Formal register | retired |
| g5-10 | Comma Usage | GRM-039 | Commas for extra information, including appositives |  |
| g5-11 | Semicolons & Colons | GRM-043 | Semicolons, including in lists | retired |
| g5-12 | Pronoun Case | GRM-023 | Pronoun case: I or me (subject and object pronouns) |  |
| g5-14 | Dangling Modifiers | GRM-032 | Dangling modifiers |  |

## Added Dec 24, 2026: replacement questions

These 12 Grammar questions replace older ones, which are now retired. Each keeps the old tag, skill and level, so the counts above still hold. The sections above describe the older questions. Full details are in docs/question-repairs.md.

| New question | Old tag | skillId | Skill | Replaces |
| --- | --- | --- | --- | --- |
| gx34 | Modifier Placement | GRM-032 | Dangling modifiers | gx13 |
| gx35 | Punctuation | GRM-044 | Colons, including before lists | gx21 |
| g1-16 | Faulty Predication | GRM-022 | Faulty predication | g1-8 |
| g2-16 | Faulty Predication | GRM-022 | Faulty predication | g2-6 |
| g2-17 | Comma Usage | GRM-039 | Commas for extra information, including appositives | g2-8 |
| g2-18 | Faulty Comparison | GRM-029 | Faulty comparisons | g2-15 |
| g3-16 | Clarity & Structure | GRM-029 | Faulty comparisons | g3-1 |
| g3-17 | Semicolons & Colons | GRM-044 | Colons, including before lists | g3-3 |
| g3-19 | Semicolons & Colons | GRM-043 | Semicolons, including in lists | g3-11 |
| g5-16 | Semicolons & Colons | GRM-056 | Comma splices | g5-1 |
| g5-19 (retired) | Formal Register | GRM-052 | Formal register | g5-9 |
| g5-20 | Semicolons & Colons | GRM-043 | Semicolons, including in lists | g5-11 |

Three more were replaced later the same day, on the same terms. Full details are in docs/question-additions.md.

| New question | Tag | skillId | Skill | Replaces |
| --- | --- | --- | --- | --- |
| gx36 | Sentence Fragments | GRM-030 | Sentence fragments | ge36 |
| gx37 | Parallel Structure | GRM-033 | Parallel structure | ge22 |
| g4-21 | Clarity & Structure | GRM-031 | Misplaced modifiers | g4-9 |

Two more were replaced after that because the old ones did not say what they test. Each keeps the old tag, skill and level.

| New question | Tag | skillId | Skill | Replaces |
| --- | --- | --- | --- | --- |
| g4-22 | Concision | GRM-050 | Concision | g4-4 |
| g5-25 | Formal Register | GRM-052 | Formal register | g5-19 |

## Added Dec 24, 2026: new questions

These 23 Grammar questions are new and replace nothing. The counts and tables above do not include them. Full details are in docs/question-additions.md.

| New question | Tag | skillId | Skill | Level |
| --- | --- | --- | --- | --- |
| g1-17 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement | 1 |
| g1-18 | Verb Tense Consistency | GRM-020 | Verb tense consistency | 1 |
| g1-19 | Sentence Fragments | GRM-030 | Sentence fragments | 1 |
| g1-20 | Comparative Forms | GRM-028 | Comparative and superlative forms | 1 |
| g2-19 | Verb Tense Consistency | GRM-020 | Verb tense consistency | 2 |
| g2-20 | Parallel Structure | GRM-033 | Parallel structure | 2 |
| g2-21 | Run-ons & Comma Splices | GRM-056 | Comma splices | 2 |
| g2-22 | Pronoun Agreement & Reference | GRM-025 | Pronoun agreement | 2 |
| g2-23 | Formal Register | GRM-052 | Formal register | 2 |
| g2-24 | Faulty Predication | GRM-022 | Faulty predication | 2 |
| g2-25 | Concision | GRM-050 | Concision | 2 |
| g2-26 | Sentence Variety | GRM-053 | Sentence variety | 2 |
| g3-21 | Parallel Structure | GRM-033 | Parallel structure | 3 |
| g3-22 | Apostrophes | GRM-009 | Possessives | 3 |
| g3-23 | Semicolons & Colons | GRM-043 | Semicolons, including in lists | 3 |
| g3-24 | Clarity & Structure | GRM-031 | Misplaced modifiers | 3 |
| g3-25 | Sentence Variety | GRM-053 | Sentence variety | 3 |
| g4-18 | Sequence of Tense | GRM-020 | Verb tense consistency | 4 |
| g4-19 | Faulty Comparison | GRM-029 | Faulty comparisons | 4 |
| g4-20 | Ambiguous Pronouns | GRM-026 | Pronoun reference, including ambiguous pronouns | 4 |
| g5-22 | Pronoun Case | GRM-024 | Who and whom | 5 |
| g5-23 | Subject-Verb Agreement | GRM-021 | Subject-verb agreement | 5 |
| g5-24 | Parallel Structure | GRM-033 | Parallel structure | 5 |
