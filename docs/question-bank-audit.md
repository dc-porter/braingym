# Question bank audit

Date: Dec 23, 2026. Based on main at `db54ea6`. This is a read-only audit: no question, code or saved data was changed.

## Summary

- Lessons can draw from 423 questions: 155 Grammar, 98 Word Choice, 85 Vocabulary and 85 Spelling, under 40 tags.
- No tag has 15 questions at any level. Fifteen at every level from 3 to 10 would take 4,439 more questions.
- Many skills cannot honestly reach level 10. Stopping each tag at the highest level it can honestly reach lowers that to 3,852.
- Of 71 skills rated, 13 reach level 10 and 58 do not. These ratings are one reviewer's judgment, not test data.
- Repeats show the same questions because the code never looks at past lessons. In a 7-question Commas lesson, 82% of the questions came from the lesson before.
- A finished lesson does not save question IDs, so past questions can be matched only by their exact wording.

## Part 1: Question counts

### What lessons draw from

This is the code in js/app.js that builds the list:

```js
const LESSON_POOL = PLACEMENT_POOL
    .filter(function(q){ return CATEGORY_NAMES[q.category] && isPlacementActive(q); })
    .concat(GRAMMAR_BANK.map(function(q){
      return {
        id: q.id, category: q.type, type: q.type, sub: q.sub,
        difficulty: clamp(q.level * 2, 1, 10),
        prompt: q.prompt, options: q.options,
        correctIndex: q.correctIndex, explanation: q.explanation
      };
    }));
```

The placement pool has 401 questions. Lessons leave out 50 in categories lessons do not use and 3 marked inactive, which leaves 348. The Grammar bank adds 75. 348 + 75 = 423.

### How Grammar bank levels are converted

```js
difficulty: clamp(q.level * 2, 1, 10),
```

Bank levels run from 1 to 5, with 15 questions at each. Doubling them gives only 2, 4, 6, 8 and 10. **Bank questions can never be level 1, 3, 5, 7 or 9.** The limits of 1 and 10 never come into play.

Tags that exist only in the bank therefore have nothing at any odd level: Ambiguous Pronouns, Apostrophes, Clarity & Structure, Comma Usage, Comparative Forms, Concision, Dangling Modifiers, Faulty Comparison, Faulty Predication, Formal Register, Pronoun Case, Semicolons & Colons, Sequence of Tense, Subjunctive Mood, That vs. Which and Word Usage. They need odd levels added by another route, such as storing the 1 to 10 level directly.

The Grammar bank is not only grammar: 19 of its 75 questions are Word Choice questions.

### Tags in two categories

One: **Word Usage** is in Grammar (3 questions: g1-7, g2-9 and g2-11) and in Word Choice (19 questions). Saved skill records keep them apart as `error::Word Usage` and `blank::Word Usage`.

### Questions at each level

| Tag | L1 | L2 | L3 | L4 | L5 | L6 | L7 | L8 | L9 | L10 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ambiguous Pronouns | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| Apostrophes | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 |
| Clarity & Structure | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 4 |
| Comma Usage | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 2 | 0 | 1 | 4 |
| Commas After Introductory Parts | 0 | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 0 | 0 | 8 |
| Commas in Lists | 0 | 1 | 1 | 1 | 2 | 1 | 1 | 1 | 0 | 0 | 8 |
| Comparative Forms | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 |
| Concision | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| Dangling Modifiers | 0 | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 0 | 1 | 5 |
| Faulty Comparison | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| Faulty Predication | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| Formal Register | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| Modifier Placement | 1 | 0 | 2 | 2 | 1 | 2 | 0 | 2 | 0 | 0 | 10 |
| Parallel Structure | 0 | 3 | 2 | 2 | 3 | 3 | 1 | 1 | 1 | 1 | 17 |
| Pronoun Agreement & Reference | 1 | 1 | 1 | 3 | 0 | 0 | 0 | 2 | 0 | 1 | 9 |
| Pronoun Case | 0 | 3 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | 7 |
| Punctuation | 0 | 0 | 1 | 2 | 5 | 1 | 0 | 0 | 0 | 0 | 9 |
| Run-ons & Comma Splices | 1 | 1 | 4 | 0 | 2 | 0 | 1 | 0 | 0 | 0 | 9 |
| Semicolons & Colons | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 2 | 4 |
| Sentence Fragments | 0 | 1 | 4 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 7 |
| Sentence Variety | 0 | 0 | 2 | 1 | 4 | 0 | 0 | 0 | 0 | 0 | 7 |
| Sequence of Tense | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| Subject-Verb Agreement | 0 | 2 | 1 | 4 | 4 | 1 | 1 | 1 | 0 | 0 | 14 |
| Subjunctive Mood | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 5 |
| That vs. Which | 0 | 2 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 4 |
| Verb Tense Consistency | 2 | 0 | 0 | 3 | 2 | 1 | 2 | 0 | 0 | 0 | 10 |
| Word Usage (Grammar) | 0 | 1 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| **Grammar & Sentence Errors total** | **5** | **22** | **19** | **32** | **26** | **19** | **7** | **14** | **1** | **10** | **155** |
| Commonly Confused Words | 1 | 1 | 3 | 3 | 4 | 4 | 4 | 1 | 0 | 0 | 21 |
| Idiomatic Usage | 2 | 1 | 1 | 3 | 1 | 3 | 1 | 2 | 1 | 0 | 15 |
| Precision & Connotation | 4 | 5 | 12 | 6 | 6 | 7 | 2 | 1 | 0 | 0 | 43 |
| Word Usage (Word Choice) | 0 | 0 | 0 | 1 | 0 | 4 | 0 | 8 | 0 | 6 | 19 |
| **Word Choice total** | **7** | **7** | **16** | **13** | **11** | **18** | **7** | **12** | **1** | **6** | **98** |
| Antonyms & Contrast | 0 | 1 | 1 | 3 | 5 | 4 | 5 | 1 | 0 | 0 | 20 |
| Roots & Prefixes/Suffixes | 0 | 1 | 3 | 3 | 3 | 2 | 1 | 4 | 1 | 0 | 18 |
| Synonyms & Nuance | 0 | 1 | 0 | 3 | 9 | 2 | 4 | 1 | 2 | 0 | 22 |
| Word Meaning in Context | 2 | 1 | 0 | 2 | 6 | 5 | 5 | 2 | 2 | 0 | 25 |
| **Vocabulary total** | **2** | **4** | **4** | **11** | **23** | **13** | **15** | **8** | **5** | **0** | **85** |
| Commonly Misspelled Words | 1 | 1 | 2 | 3 | 4 | 6 | 1 | 0 | 0 | 0 | 18 |
| Double Letters & Irregular Spellings | 0 | 1 | 1 | 3 | 5 | 10 | 0 | 0 | 0 | 0 | 20 |
| Homophones | 1 | 2 | 2 | 3 | 3 | 5 | 0 | 0 | 1 | 0 | 17 |
| Prefixes & Suffixes | 2 | 3 | 2 | 2 | 0 | 4 | 0 | 1 | 0 | 0 | 14 |
| Silent Letters | 2 | 2 | 4 | 2 | 3 | 2 | 0 | 0 | 1 | 0 | 16 |
| **Spelling total** | **6** | **9** | **11** | **13** | **15** | **27** | **1** | **1** | **2** | **0** | **85** |
| **All** | **20** | **42** | **50** | **69** | **75** | **77** | **30** | **35** | **9** | **16** | **423** |

### Questions missing to reach 15 at each level, 3 to 10

"Up to ceiling" counts only the levels the tag can honestly reach, using Part 2. A tag that covers several skills uses the highest of their ceilings. Grammar Word Usage uses the Word Choice rating.

| Tag | L3 | L4 | L5 | L6 | L7 | L8 | L9 | L10 | Missing | Ceiling | Up to ceiling |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ambiguous Pronouns | 15 | 15 | 15 | 15 | 15 | 14 | 15 | 15 | 119 | 10 | 119 |
| Apostrophes | 15 | 15 | 15 | 14 | 15 | 15 | 15 | 15 | 119 | 9 | 104 |
| Clarity & Structure | 15 | 14 | 15 | 14 | 15 | 14 | 15 | 15 | 117 | 10 | 117 |
| Comma Usage | 15 | 14 | 15 | 15 | 15 | 13 | 15 | 14 | 116 | 10 | 116 |
| Commas After Introductory Parts | 14 | 14 | 13 | 14 | 14 | 14 | 15 | 15 | 113 | 8 | 83 |
| Commas in Lists | 14 | 14 | 13 | 14 | 14 | 14 | 15 | 15 | 113 | 8 | 83 |
| Comparative Forms | 15 | 15 | 15 | 14 | 15 | 15 | 15 | 15 | 119 | 7 | 74 |
| Concision | 15 | 15 | 15 | 15 | 15 | 14 | 15 | 15 | 119 | 9 | 104 |
| Dangling Modifiers | 15 | 13 | 15 | 14 | 15 | 15 | 15 | 14 | 116 | 9 | 102 |
| Faulty Comparison | 15 | 14 | 15 | 15 | 15 | 15 | 15 | 15 | 119 | 10 | 119 |
| Faulty Predication | 15 | 14 | 15 | 15 | 15 | 15 | 15 | 15 | 119 | 8 | 89 |
| Formal Register | 15 | 15 | 15 | 15 | 15 | 15 | 15 | 14 | 119 | 7 | 75 |
| Modifier Placement | 13 | 13 | 14 | 13 | 15 | 13 | 15 | 15 | 111 | 10 | 111 |
| Parallel Structure | 13 | 13 | 12 | 12 | 14 | 14 | 14 | 14 | 106 | 10 | 106 |
| Pronoun Agreement & Reference | 14 | 12 | 15 | 15 | 15 | 13 | 15 | 14 | 113 | 10 | 113 |
| Pronoun Case | 15 | 14 | 15 | 14 | 15 | 15 | 15 | 13 | 116 | 10 | 116 |
| Punctuation | 14 | 13 | 10 | 14 | 15 | 15 | 15 | 15 | 111 | 10 | 111 |
| Run-ons & Comma Splices | 11 | 15 | 13 | 15 | 14 | 15 | 15 | 15 | 113 | 9 | 98 |
| Semicolons & Colons | 15 | 15 | 15 | 13 | 15 | 15 | 15 | 13 | 116 | 9 | 103 |
| Sentence Fragments | 11 | 14 | 14 | 15 | 15 | 15 | 15 | 15 | 114 | 9 | 99 |
| Sentence Variety | 13 | 14 | 11 | 15 | 15 | 15 | 15 | 15 | 113 | 9 | 98 |
| Sequence of Tense | 15 | 14 | 15 | 15 | 15 | 15 | 15 | 15 | 119 | 10 | 119 |
| Subject-Verb Agreement | 14 | 11 | 11 | 14 | 14 | 14 | 15 | 15 | 108 | 10 | 108 |
| Subjunctive Mood | 15 | 14 | 15 | 14 | 15 | 14 | 15 | 14 | 116 | 10 | 116 |
| That vs. Which | 15 | 14 | 15 | 14 | 15 | 15 | 15 | 15 | 118 | 8 | 88 |
| Verb Tense Consistency | 15 | 12 | 13 | 14 | 13 | 15 | 15 | 15 | 112 | 10 | 112 |
| Word Usage (Grammar) | 15 | 13 | 15 | 15 | 15 | 15 | 15 | 15 | 118 | 9 | 103 |
| **Grammar & Sentence Errors total** | **386** | **373** | **379** | **386** | **398** | **391** | **404** | **395** | **3112** |  | **2786** |
| Commonly Confused Words | 12 | 12 | 11 | 11 | 11 | 14 | 15 | 15 | 101 | 9 | 86 |
| Idiomatic Usage | 14 | 12 | 14 | 12 | 14 | 13 | 14 | 15 | 108 | 8 | 79 |
| Precision & Connotation | 3 | 9 | 9 | 8 | 13 | 14 | 15 | 15 | 86 | 10 | 86 |
| Word Usage (Word Choice) | 15 | 14 | 15 | 11 | 15 | 7 | 15 | 9 | 101 | 9 | 92 |
| **Word Choice total** | **44** | **47** | **49** | **42** | **53** | **48** | **59** | **54** | **396** |  | **343** |
| Antonyms & Contrast | 14 | 12 | 10 | 11 | 10 | 14 | 15 | 15 | 101 | 9 | 86 |
| Roots & Prefixes/Suffixes | 12 | 12 | 12 | 13 | 14 | 11 | 14 | 15 | 103 | 8 | 74 |
| Synonyms & Nuance | 15 | 12 | 6 | 13 | 11 | 14 | 13 | 15 | 99 | 10 | 99 |
| Word Meaning in Context | 15 | 13 | 9 | 10 | 10 | 13 | 13 | 15 | 98 | 9 | 83 |
| **Vocabulary total** | **56** | **49** | **37** | **47** | **45** | **52** | **55** | **60** | **401** |  | **342** |
| Commonly Misspelled Words | 13 | 12 | 11 | 9 | 14 | 15 | 15 | 15 | 104 | 8 | 74 |
| Double Letters & Irregular Spellings | 14 | 12 | 10 | 5 | 15 | 15 | 15 | 15 | 101 | 8 | 71 |
| Homophones | 13 | 12 | 12 | 10 | 15 | 15 | 14 | 15 | 106 | 9 | 91 |
| Prefixes & Suffixes | 13 | 13 | 15 | 11 | 15 | 14 | 15 | 15 | 111 | 8 | 81 |
| Silent Letters | 11 | 13 | 12 | 13 | 15 | 15 | 14 | 15 | 108 | 7 | 64 |
| **Spelling total** | **64** | **62** | **60** | **48** | **74** | **74** | **73** | **75** | **530** |  | **381** |
| **All** | **550** | **531** | **525** | **523** | **570** | **565** | **591** | **584** | **4439** |  | **3852** |

These totals count today's tags. The skill map has more skills than there are Grammar tags, so a bank built by skill ID would need more.

### Current questions rated above their ceiling

13 current questions carry a level above the ceiling in Part 2. That is a sign to check their level, not proof that it is wrong.

- Word Choice · Idiomatic Usage (ceiling 8): wb32 at 9
- Vocabulary · Roots & Prefixes/Suffixes (ceiling 8): vc17 at 9
- Spelling · Silent Letters (ceiling 7): sx15 at 9
- Grammar & Sentence Errors · Semicolons & Colons (ceiling 9): g5-1 at 10, g5-11 at 10
- Word Choice · Word Usage (ceiling 9): g5-2 at 10, g5-3 at 10, g5-4 at 10, g5-8 at 10, g5-13 at 10, g5-15 at 10
- Grammar & Sentence Errors · Formal Register (ceiling 7): g5-9 at 10
- Grammar & Sentence Errors · Dangling Modifiers (ceiling 9): g5-14 at 10

## Part 2: True top level of each skill

### The scale

- **Level 3:** one rule, with the clue next to the answer. The wrong version sounds wrong to most fluent adults.
- **Level 5:** one rule, but something nearby pulls toward the wrong answer.
- **Level 7:** one rule in disguise, through distance, unusual order or a word doing two jobs. The ear often gives the wrong answer. One test settles it.
- **Level 9:** two rules or two readings compete, or several look-alikes must be cleared. At least two options survive a quick check.
- **Level 10:** nearly every option is correct English in some other situation, or the rule most people learned gives the wrong answer. The solver has to work out the whole structure or a fine shade of meaning, and experts would still agree on the answer.

Levels 4, 6 and 8 fall between these.

A hard case counts only if a working adult could meet it and the difficulty comes from the language. Obscure rules, padding, trick wording and points style guides disagree on do not count.

### How the ratings were made

Each skill was rated once. A second pass then argued that the rating was too low and that it was too high. One reviewer, Claude, did both passes, so they are not independent. Nobody has answered these questions yet. Real answers from learners should replace these ratings over time.

### Results

| Top level | Number of skills |
| --- | --- |
| 10 | 13 |
| 9 | 18 |
| 8 | 17 |
| 7 | 17 |
| 6 | 4 |
| 5 | 2 |

**Reach level 10:**

- GRM-018 · Restrictive versus nonrestrictive clauses
- GRM-020 · Verb tense consistency
- GRM-021 · Subject-verb agreement
- GRM-024 · Who and whom
- GRM-026 · Pronoun reference, including ambiguous pronouns
- GRM-029 · Faulty comparisons
- GRM-031 · Misplaced modifiers
- GRM-033 · Parallel structure
- GRM-039 · Commas for extra information, including appositives
- GRM-058 · Clarity: confusing sentence structure
- GRM-054 · Subjunctive mood
- Word Choice · Precision & Connotation
- Vocabulary · Synonyms & Nuance

**Below 10, and what stops them:**

| Skill | Top level | What stops it |
| --- | --- | --- |
| GRM-009 · Possessives | 9 | Once you know who owns what, the mark is mechanical. AP and Chicago also differ on names ending in s, which rules out harder forms. |
| GRM-013 · Subject | 9 | Turning the sentence around settles it. Longer versions would be padding. |
| GRM-017 · Independent versus dependent clauses | 9 | A 10 would need longer stacks of clauses than people really write. |
| GRM-023 · Pronoun case: I or me (subject and object pronouns) | 9 | Finishing the comparison in your head gives the answer. In everyday speech "than me" carries both meanings, which rules out harder forms. |
| GRM-025 · Pronoun agreement | 9 | The hardest cases, such as singular "they" and group nouns, are points where style guides differ. |
| GRM-030 · Sentence fragments | 9 | Finding the main verb settles it, and longer versions would be padding. |
| GRM-032 · Dangling modifiers | 9 | One test, "who is doing this?", settles every option. Accepted openers such as "considering" are disputed. |
| GRM-056 · Comma splices | 9 | Each option is settled by one test: can both halves stand alone? Very short splices are a style dispute. |
| GRM-038 · Commas joining two sentences | 9 | Guides let writers drop the comma between very short sentences, which limits harder items. |
| GRM-043 · Semicolons, including in lists | 9 | The other two options are splices, so the real choice is between two. |
| GRM-060 · Improper punctuation | 9 | A harder item would really test the skill that owns the mark, so it belongs there. |
| GRM-050 · Concision | 9 | Past this point the choice depends on taste. |
| GRM-053 · Sentence variety | 9 | Beyond meaning, the best combination is a matter of taste. |
| Word Choice · Commonly Confused Words | 9 | Once both words are known, the meaning decides. Rarer pairs would be obscure. |
| Word Choice · Word Usage | 9 | The tag mixes several kinds of question. Its hardest meaning questions belong to Precision & Connotation, and its grammar points, such as "fewer," stop near 6. |
| Vocabulary · Antonyms & Contrast | 9 | Harder items need rarer words, which is obscurity and not difficulty. |
| Vocabulary · Word Meaning in Context | 9 | In one or two sentences, the clue that makes the answer fair also points straight at it. A 10 would need a longer passage. |
| Spelling · Homophones | 9 | Only two spellings compete. Rarer pairs, such as "complaisant," are obscure. |
| GRM-002 · Pronouns: what a pronoun is | 8 | It is one test applied once. A few modern grammars also refuse to call this "that" a pronoun, so pushing further would test a dispute. |
| GRM-007 · Conjunctions | 8 | The choice of word is still narrow. Fixing the double reading itself is a clarity skill (GRM-058). |
| GRM-014 · Predicate | 8 | Asking "which one?" separates the description from the predicate every time. |
| GRM-016 · Phrases versus clauses | 8 | The test is one question: is there a subject with a working verb? |
| GRM-019 · Verb forms, including irregular verbs | 8 | It is still memory of forms. Rarer verbs would be obscure. |
| GRM-022 · Faulty predication | 8 | Matching the verb to the bare subject settles it. |
| GRM-027 · That versus which | 8 | "That" for needed clauses is a style rule. Some guides allow "which" there, so harder items would lean on a dispute. |
| GRM-035 · Run-ons | 8 | Once found, the break is certain. A 9 would need text people rarely write. |
| GRM-036 · Commas in lists | 8 | The serial comma itself may not be tested, and AP and Chicago differ there, so little else is left. |
| GRM-037 · Commas after introductory parts | 8 | Commas after short openers are optional in many guides, so harder cases are not fair. |
| GRM-045 · Hyphens, including hyphenated compounds like "well-known" | 8 | AP leaves many compounds to judgment, so harder cases have no single answer. |
| GRM-057 · Quotation marks: where other punctuation goes | 8 | Finding who asked settles it. Two questions at once is an obscure rule. |
| Word Choice · Idiomatic Usage | 8 | An idiom is known or not known. Past the common ones, difficulty comes only from rarity. |
| Vocabulary · Roots & Prefixes/Suffixes | 8 | Once the parts are known, the meaning follows. Rarer roots would be obscure. |
| Spelling · Commonly Misspelled Words | 8 | Spelling is recall. Beyond this, only rarer words are left. |
| Spelling · Double Letters & Irregular Spellings | 8 | It is still recall, word by word. |
| Spelling · Prefixes & Suffixes | 8 | No full rule separates -able from -ible, so the rest is recall. |
| GRM-003 · Verbs: action, linking and helping | 7 | Replacing the verb with "was" settles every fair case. Forms such as "was closed" can be read two ways, and grammars disagree on them. |
| GRM-004 · Adjectives | 7 | One question, "description or action?", settles each blank. Cases such as "slice it thin" are disputed. |
| GRM-005 · Adverbs | 7 | Harder placement questions belong to misplaced modifiers (GRM-031). |
| GRM-006 · Prepositions | 7 | The test is fixed: noun or clause? Choosing the idiomatic preposition is a Word Choice skill. |
| GRM-008 · Plurals, including irregular plurals | 7 | Each plural is known or worked out from one rule. Rarer plurals would be obscure. |
| GRM-011 · Its and it's | 7 | Saying "it is" in the blank always settles it. |
| GRM-015 · Capitalization part 1: first words, proper versus common nouns | 7 | Each word is settled by one convention. Titles and headlines are GRM-055. |
| GRM-028 · Comparative and superlative forms | 7 | The forms are few and fixed. Words such as "unique" are disputed. |
| GRM-041 · Commas between back-to-back adjectives | 7 | The "and" test settles clear cases. In borderline cases careful editors disagree. |
| GRM-044 · Colons, including before lists | 7 | Colon or semicolon between sentences is often a free choice, and AP may accept a fragment before a list. Harder items would test a dispute. |
| GRM-059 · Dashes: em dash (breaks in thought and asides) | 7 | Most dash choices are style. Only pairing and hyphen mix-ups have one right answer. |
| GRM-047 · Parentheses and brackets | 7 | The rest is choice between commas, dashes and parentheses. AP also discourages brackets. |
| GRM-048 · Quotation marks: exact words, including a quote within a quote | 7 | Marks alternate by a fixed rule. A third layer is rare. |
| GRM-051 · Clarity: vague or unclear words | 7 | Only wording with one stored right answer can be tested, and most vagueness is a matter of degree. |
| GRM-052 · Formal register | 7 | Register runs on a scale. Beyond clear cases, good editors choose differently. |
| GRM-055 · Capitalization part 2: job titles, headlines, titles of works | 7 | These are conventions, and guides differ. A harder item would be an obscure rule. |
| Spelling · Silent Letters | 7 | Words with harder silent letters, such as "chthonic," are ones a working adult rarely meets. |
| GRM-001 · Nouns: common and proper | 6 | Once you ask "does it name something?" the job is settled. Harder cases, such as -ing words that take an object, are analyzed differently in different grammars. |
| GRM-010 · Contractions | 6 | Every contraction expands to one or two known forms, and the sentence shows which. |
| GRM-012 · What makes a complete sentence (simple version) | 6 | The map calls this the simple version. Harder cases belong to fragments (GRM-030). |
| GRM-034 · End marks | 6 | There are three end marks and one test: is it asking directly? |
| GRM-040 · Commas in direct address | 5 | There is one rule, and a name spoken to is easy to spot. |
| GRM-046 · Dashes: en dash (ranges) | 5 | AP does not use the en dash at all, and other uses are disputed or obscure. |

### Ratings that changed in the second pass

50 of 71 changed: 32 up and 18 down.

| Skill | First | Final | Why |
| --- | --- | --- | --- |
| GRM-001 · Nouns: common and proper | 5 | 6 | Naming a noun by its job, not its look, is harder than picking out things and places. |
| GRM-002 · Pronouns: what a pronoun is | 7 | 8 | The matched pair is harder than a level 7 because both sentences start the same way. |
| GRM-003 · Verbs: action, linking and helping | 6 | 7 | Verbs that do both jobs make it harder than a list of linking verbs. |
| GRM-005 · Adverbs | 6 | 7 | Sentence adverbs are harder than choosing "quick" or "quickly." |
| GRM-006 · Prepositions | 6 | 7 | Words with three jobs are harder than naming "in" and "on." |
| GRM-007 · Conjunctions | 7 | 8 | "Not ... because" gives two competing readings, which a level 7 does not. |
| GRM-008 · Plurals, including irregular plurals | 6 | 7 | Joined nouns are harder than "children" or "criteria." |
| GRM-009 · Possessives | 8 | 9 | A single joint-ownership item is an 8. Two opposite cases in one sentence make every option plausible. |
| GRM-010 · Contractions | 5 | 6 | The two meanings of 'd are harder than "don't" or "they're." |
| GRM-011 · Its and it's | 5 | 7 | Tried to prove 5 too low. A phrase that works both ways fools careful readers. |
| GRM-013 · Subject | 8 | 9 | Reversed order plus two inner clauses is structure, not length. |
| GRM-014 · Predicate | 7 | 8 | The false first verb makes it harder than a long but plain predicate. |
| GRM-015 · Capitalization part 1: first words, proper versus common nouns | 6 | 7 | Words that are proper in one use and common in another are harder than first words. |
| GRM-016 · Phrases versus clauses | 7 | 8 | Clauses without "that" and phrases with verb-like words are harder than plain cases. |
| GRM-017 · Independent versus dependent clauses | 8 | 9 | A whole clause used as a subject is harder than a missing-"because" question. |
| GRM-018 · Restrictive versus nonrestrictive clauses | 9 | 10 | One clause judged from context is a 9. Two opposite cases with four correct sentences meet the level 10 test. |
| GRM-019 · Verb forms, including irregular verbs | 7 | 8 | Two crossed verbs in one sentence are harder than "had went." |
| GRM-022 · Faulty predication | 9 | 8 | Cutting the sentence to "the cost has become expensive" exposes the fault at once. |
| GRM-023 · Pronoun case: I or me (subject and object pronouns) | 10 | 9 | It has one blank and one decision, and two of the four options fail quickly. |
| GRM-025 · Pronoun agreement | 10 | 9 | "Publishes" shows the singular. |
| GRM-026 · Pronoun reference, including ambiguous pronouns | 9 | 10 | One unclear pronoun is an 8 or 9. Several, with a near-miss repair, meet the level 10 test. |
| GRM-027 · That versus which | 9 | 8 | Counting the freezers gives both answers. |
| GRM-028 · Comparative and superlative forms | 6 | 7 | A nearby correct "lowest" makes it harder than a bare two-item choice. |
| GRM-029 · Faulty comparisons | 9 | 10 | One faulty comparison is an 8 or 9. Two different faults, one reversing the usual rule, meet the level 10 test. |
| GRM-030 · Sentence fragments | 8 | 9 | Strange-looking complete sentences beside a natural-sounding fragment go beyond an 8. |
| GRM-031 · Misplaced modifiers | 9 | 10 | Four correct sentences that differ only in meaning are above a 9. |
| GRM-032 · Dangling modifiers | 10 | 9 | The options do not interact and one test clears each. |
| GRM-056 · Comma splices | 8 | 9 | Correct look-alikes with "having" and "however" are harder than a plain splice. |
| GRM-036 · Commas in lists | 7 | 8 | A list inside a longer sentence is harder than separating items. |
| GRM-038 · Commas joining two sentences | 8 | 9 | A comma that changes who said what goes beyond "two sentences need a comma." |
| GRM-039 · Commas for extra information, including appositives | 9 | 10 | One name is an 8. Four names with mixed answers and a misleading comma meet the level 10 test. |
| GRM-041 · Commas between back-to-back adjectives | 8 | 7 | The test works at once here. |
| GRM-043 · Semicolons, including in lists | 10 | 9 | Only two options survive a quick check. |
| GRM-044 · Colons, including before lists | 8 | 7 | One test settles every option. |
| GRM-059 · Dashes: em dash (breaks in thought and asides) | 8 | 7 | Seeing the opening dash settles it. |
| GRM-047 · Parentheses and brackets | 8 | 7 | It is one convention applied once. |
| GRM-048 · Quotation marks: exact words, including a quote within a quote | 8 | 7 | The alternation is mechanical. |
| GRM-050 · Concision | 8 | 9 | Shorter but wrong options need a check for meaning that a level 8 does not. |
| GRM-051 · Clarity: vague or unclear words | 8 | 7 | Counting to 26 settles it. |
| GRM-058 · Clarity: confusing sentence structure | 9 | 10 | Two competing readings with a near-miss repair meet the level 10 test. |
| GRM-052 · Formal register | 8 | 7 | The two conditions are stated in the question. |
| GRM-053 · Sentence variety | 8 | 9 | Smooth options that quietly change the facts are harder than ones with grammar errors. |
| GRM-054 · Subjunctive mood | 9 | 10 | One demand is a 7. The same verb with both meanings reverses the rule. |
| Word Choice · Idiomatic Usage | 9 | 8 | Most fluent speakers feel at least one of the two. |
| Word Choice · Word Usage | 10 | 9 | Two options contradict "rather than false." |
| Vocabulary · Roots & Prefixes/Suffixes | 9 | 8 | The two blanks help each other. |
| Vocabulary · Word Meaning in Context | 10 | 9 | The opening branches settle it. |
| Spelling · Double Letters & Irregular Spellings | 7 | 8 | The pair is harder than either word alone. |
| Spelling · Homophones | 8 | 9 | Two linked blanks with related meanings are above an 8. |
| Spelling · Silent Letters | 8 | 7 | Once the b is known, only the vowels remain. |

### Every skill

The example questions are original and are not in the app.

#### Section 1. Parts of speech

##### GRM-001 · Nouns: common and proper

**Top level: 6** (first pass 5). Confidence: medium.

Which word is working as a noun? "Still worrying about the deadline, the lawyers said a complete rewording was needed, and the tired staff agreed."

- A. worrying
- B. rewording
- C. complete
- D. tired

**Answer: B.** "Rewording" names a thing: "a" and "complete" sit in front of it. "Worrying," "complete" and "tired" all describe something.

**Compared with a level 7:** It is not harder than a level 7. The solver must test the job a word does, because "worrying" and "rewording" look alike.

**What stops it below 10:** Once you ask "does it name something?" the job is settled. Harder cases, such as -ing words that take an object, are analyzed differently in different grammars.

**Tried to prove it too low:** Naming a noun by its job, not its look, is harder than picking out things and places. Raised one level.

**Tried to prove it too high:** Many adults have forgotten the term, but the sentence itself is easy. Level 6 holds.

##### GRM-002 · Pronouns: what a pronoun is

**Top level: 8** (first pass 7). Confidence: medium.

In which sentence does "that" stand in for a noun, which makes it a pronoun?

- A. The claim that the auditors made was wrong.
- B. The claim that the auditors made mistakes was wrong.
- C. The claim was that the auditors had made mistakes.
- D. The auditors were so rushed that they made mistakes.

**Answer: A.** In the first sentence "that" means the claim: the auditors made the claim. In the others "that" only connects two parts.

**What makes it harder than a level 7:** The first two sentences match word for word until "mistakes." The solver has to read to the end and rebuild the structure.

**What stops it below 10:** It is one test applied once. A few modern grammars also refuse to call this "that" a pronoun, so pushing further would test a dispute.

**Tried to prove it too low:** The matched pair is harder than a level 7 because both sentences start the same way. Raised.

**Tried to prove it too high:** The school rule gives one clear answer, so 8 stands, with medium confidence because of the dispute.

##### GRM-003 · Verbs: action, linking and helping

**Top level: 7** (first pass 6). Confidence: medium.

In which sentence does the verb link the subject to a description instead of showing an action?

- A. The inspector smelled the milk and threw it out.
- B. The milk smelled sour by the time the inspector arrived.
- C. The cook tasted the sour milk by mistake.
- D. The manager appeared suddenly at the door.

**Answer: B.** "Smelled" links "milk" to "sour." In the other sentences someone does something, and "appeared" there means arrived.

**Compared with a level 7:** It sits at level 7: the same verb appears in both jobs, and "appeared" is often a linking verb but is not one here.

**What stops it below 10:** Replacing the verb with "was" settles every fair case. Forms such as "was closed" can be read two ways, and grammars disagree on them.

**Tried to prove it too low:** Verbs that do both jobs make it harder than a list of linking verbs. Raised.

**Tried to prove it too high:** The substitution test works every time, so nothing above 7.

##### GRM-004 · Adjectives

**Top level: 7** (first pass 7). Confidence: medium.

The new lock looked ____ to the tenant, who had looked ____ at the old one for weeks.

- A. suspiciously / suspicious
- B. suspicious / suspicious
- C. suspicious / suspiciously
- D. suspiciously / suspiciously

**Answer: C.** The first "looked" links the lock to a description, so it takes an adjective. The second is an action, so it takes an adverb.

**Compared with a level 7:** It sits at level 7: one verb appears in two jobs, so one habit cannot answer both blanks.

**What stops it below 10:** One question, "description or action?", settles each blank. Cases such as "slice it thin" are disputed.

**Tried to prove it too low:** Tried three adjectives in a row and adjectives placed after the noun. Both became easier, not harder.

**Tried to prove it too high:** Two linked decisions keep it above a level 6.

##### GRM-005 · Adverbs

**Top level: 7** (first pass 6). Confidence: medium.

Which sentence says that the speaker, not the director, is being frank?

- A. The director spoke frankly about the cuts.
- B. The director did not speak frankly about the cuts.
- C. The director, speaking frankly, described the cuts.
- D. Frankly, the director did not speak about the cuts.

**Answer: D.** At the front with a comma, "frankly" comments on the whole statement. In the others it describes how the director spoke.

**Compared with a level 7:** It sits at level 7: all four sentences are correct, and position alone changes the meaning.

**What stops it below 10:** Harder placement questions belong to misplaced modifiers (GRM-031).

**Tried to prove it too low:** Sentence adverbs are harder than choosing "quick" or "quickly." Raised.

**Tried to prove it too high:** The front position is a strong clue, so not above 7.

##### GRM-006 · Prepositions

**Top level: 7** (first pass 6). Confidence: high.

In which sentence is "before" a preposition?

- A. The office closed before the parcel arrived.
- B. The office closed before the arrival of the parcel we had ordered.
- C. The office had never closed early before.
- D. Before the parcel we had ordered arrived, the office closed.

**Answer: B.** A preposition takes a noun: "before the arrival." In the first and last, "before" starts a clause with its own subject and verb. In the third it stands alone as an adverb.

**Compared with a level 7:** It sits at level 7: the right answer also contains a clause ("we had ordered"), so spotting a verb nearby is not enough.

**What stops it below 10:** The test is fixed: noun or clause? Choosing the idiomatic preposition is a Word Choice skill.

**Tried to prove it too low:** Words with three jobs are harder than naming "in" and "on." Raised.

**Tried to prove it too high:** One test settles it. Holds at 7.

##### GRM-007 · Conjunctions

**Top level: 8** (first pass 7). Confidence: medium.

The committee did not reject the bid ____ it was the most expensive. It rejected it because the forms arrived late.

- A. although
- B. so
- C. because
- D. unless

**Answer: C.** The bid was rejected, but price was not the reason. Only "because" lets "not" deny the reason and leave the rejection true.

**What makes it harder than a level 7:** The first sentence first reads as "the bid was not rejected." The second sentence forces the other reading.

**What stops it below 10:** The choice of word is still narrow. Fixing the double reading itself is a clarity skill (GRM-058).

**Tried to prove it too low:** "Not ... because" gives two competing readings, which a level 7 does not. Raised.

**Tried to prove it too high:** The second sentence repeats "because," which helps. It stays at 8.

#### Section 2. Plurals, possessives and apostrophes

##### GRM-008 · Plurals, including irregular plurals

**Top level: 7** (first pass 6). Confidence: high.

Two ____ and three ____ watched the signing.

- A. attorney generals / passerbys
- B. attorneys general / passersby
- C. attorneys general / passerbys
- D. attorney generals / passersby

**Answer: B.** The main noun takes the plural: the people are attorneys and passers.

**Compared with a level 7:** It sits at level 7: the ear gives the wrong answer in both blanks.

**What stops it below 10:** Each plural is known or worked out from one rule. Rarer plurals would be obscure.

**Tried to prove it too low:** Joined nouns are harder than "children" or "criteria." Raised.

**Tried to prove it too high:** Both forms are common in news writing, so it is a fair 7.

##### GRM-009 · Possessives

**Top level: 9** (first pass 8). Confidence: high.

Lena and Marco own one bakery together, but each keeps separate tax records. The accountant asked for ____ tax records and then visited ____ bakery.

- A. Lena and Marco's / Lena's and Marco's
- B. Lena's and Marco's / Lena's and Marco's
- C. Lena's and Marco's / Lena and Marco's
- D. Lena and Marco's / Lena and Marco's

**Answer: C.** Separate records need two marks. One shared bakery needs one mark, on the second name.

**What makes it harder than a level 7:** All four versions are correct English in some situation. Only the facts decide, and the two blanks need opposite answers.

**What stops it below 10:** Once you know who owns what, the mark is mechanical. AP and Chicago also differ on names ending in s, which rules out harder forms.

**Tried to prove it too low:** A single joint-ownership item is an 8. Two opposite cases in one sentence make every option plausible. Raised.

**Tried to prove it too high:** The facts are stated outright, so not a 10.

##### GRM-010 · Contractions

**Top level: 6** (first pass 5). Confidence: high.

"She'd have called if she'd known the office had moved." What do the two 'd endings stand for, in order?

- A. would / would
- B. had / had
- C. would / had
- D. had / would

**Answer: C.** "She would have called" and "if she had known."

**Compared with a level 7:** It is not harder than a level 7. It is above a level 5 because one ending has two meanings in one sentence.

**What stops it below 10:** Every contraction expands to one or two known forms, and the sentence shows which.

**Tried to prove it too low:** The two meanings of 'd are harder than "don't" or "they're." Raised.

**Tried to prove it too high:** Trying each expansion aloud settles it. Holds at 6.

##### GRM-011 · Its and it's

**Top level: 7** (first pass 5). Confidence: high.

Keep clear of the robot arm while ____ moving parts from the belt to the crates.

- A. its
- B. it's
- C. its'
- D. it has

**Answer: B.** The arm is moving the parts, so the blank means "it is."

**Compared with a level 7:** It sits at level 7: "its moving parts" is a real and very common phrase, so the eye accepts the wrong form.

**What stops it below 10:** Saying "it is" in the blank always settles it.

**Tried to prove it too low:** Tried to prove 5 too low. A phrase that works both ways fools careful readers. Raised two levels.

**Tried to prove it too high:** The one-step test still works, so not an 8.

#### Section 3. The sentence

##### GRM-012 · What makes a complete sentence (simple version)

**Top level: 6** (first pass 6). Confidence: high.

Which one is a complete sentence?

- A. The report on the storm damage, written last week and sent to every office.
- B. Wait here.
- C. Because the report on the storm damage was late.
- D. A storm that damaged the office and closed every road.

**Answer: B.** "Wait here" is a full command with "you" understood. The longer ones never finish a main statement.

**Compared with a level 7:** It is not harder than a level 7. Length misleads: the shortest option is the only complete one.

**What stops it below 10:** The map calls this the simple version. Harder cases belong to fragments (GRM-030).

**Tried to prove it too low:** Tried nested clauses. Those test fragments, not this skill.

**Tried to prove it too high:** Commands and long fragments still catch adults, so not lower.

##### GRM-013 · Subject

**Top level: 9** (first pass 8). Confidence: medium.

What is the subject of the main verb "was"? "Among the reasons the panel gave for rejecting the plan the mayor had backed was its cost."

- A. reasons
- B. panel
- C. plan
- D. cost

**Answer: D.** Turn it around: "Its cost was among the reasons."

**What makes it harder than a level 7:** The subject comes last, and three other nouns sit before the verb, two of them subjects of their own clauses.

**What stops it below 10:** Turning the sentence around settles it. Longer versions would be padding.

**Tried to prove it too low:** Reversed order plus two inner clauses is structure, not length. Raised.

**Tried to prove it too high:** "Was" is singular, which rules out "reasons" quickly. Not a 10.

##### GRM-014 · Predicate

**Top level: 8** (first pass 7). Confidence: medium.

What is the complete predicate of the sentence? "The samples shipped to the lab last week arrived damaged."

- A. shipped to the lab last week
- B. shipped to the lab last week arrived damaged
- C. last week arrived damaged
- D. arrived damaged

**Answer: D.** "Shipped to the lab last week" tells which samples. What the samples did is "arrived damaged."

**What makes it harder than a level 7:** "The samples shipped" reads like a finished subject and verb until "arrived" appears.

**What stops it below 10:** Asking "which one?" separates the description from the predicate every time.

**Tried to prove it too low:** The false first verb makes it harder than a long but plain predicate. Raised.

**Tried to prove it too high:** One rereading fixes it, so not a 9.

##### GRM-015 · Capitalization part 1: first words, proper versus common nouns

**Top level: 7** (first pass 6). Confidence: high.

Which sentence is capitalized correctly?

- A. After ten years in the South, my uncle drove west to see Aunt Rosa and my mom.
- B. After ten years in the south, my uncle drove West to see Aunt Rosa and my Mom.
- C. After ten years in the South, my Uncle drove west to see aunt Rosa and my mom.
- D. After ten years in the South, my uncle drove West to see Aunt Rosa and my mom.

**Answer: A.** Regions take capitals and directions do not. Family words take capitals only when used as names.

**Compared with a level 7:** It sits at level 7: two pairs of look-alike cases have to be judged separately.

**What stops it below 10:** Each word is settled by one convention. Titles and headlines are GRM-055.

**Tried to prove it too low:** Words that are proper in one use and common in another are harder than first words. Raised.

**Tried to prove it too high:** Each check is quick, so not an 8.

##### GRM-016 · Phrases versus clauses

**Top level: 8** (first pass 7). Confidence: medium.

Which marked group is a clause? "With **[1] the contract signed by both owners**, the terms **[2] the vendor chose** took effect **[3] after a review by the city**, **[4] despite being opposed in March**."

- A. 1
- B. 2
- C. 3
- D. 4

**Answer: B.** "The vendor chose" has a subject and a working verb. "Signed," "review" and "being opposed" are not working verbs here.

**What makes it harder than a level 7:** The clause is the shortest group and has no "that." The longest group looks most like a clause.

**What stops it below 10:** The test is one question: is there a subject with a working verb?

**Tried to prove it too low:** Clauses without "that" and phrases with verb-like words are harder than plain cases. Raised.

**Tried to prove it too high:** Each group can be tested alone, so not a 9.

##### GRM-017 · Independent versus dependent clauses

**Top level: 9** (first pass 8). Confidence: medium.

Which one could stand alone as a sentence?

- A. Whenever what the lender approved before the appraisal surprised no one
- B. That the lender approved the loan before the appraisal surprised no one
- C. Unless the loan the lender approved before the appraisal surprised no one
- D. Because the loan that the lender approved before the appraisal surprised no one

**Answer: B.** "That the lender approved the loan before the appraisal" is the subject, and "surprised no one" is the main verb and object.

**What makes it harder than a level 7:** The right answer opens with a word that usually signals a dependent clause, and all four share the same ending.

**What stops it below 10:** A 10 would need longer stacks of clauses than people really write.

**Tried to prove it too low:** A whole clause used as a subject is harder than a missing-"because" question. Raised.

**Tried to prove it too high:** The other openers are familiar signals, so not a 10.

##### GRM-018 · Restrictive versus nonrestrictive clauses

**Top level: 10** (first pass 9). Confidence: medium.

Every applicant was interviewed, but only four asked for feedback. Which version matches those facts?

- A. The office wrote to the applicants who had been interviewed and called the applicants, who had asked for feedback.
- B. The office wrote to the applicants, who had been interviewed, and called the applicants, who had asked for feedback.
- C. The office wrote to the applicants, who had been interviewed, and called the applicants who had asked for feedback.
- D. The office wrote to the applicants who had been interviewed and called the applicants who had asked for feedback.

**Answer: C.** Being interviewed is true of all of them, so it is extra information with commas. Asking for feedback picks out four, so it takes no commas.

**What makes it harder than a level 7:** All four sentences are correct. The commas change who is meant, and the two clauses need opposite answers.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** One clause judged from context is a 9. Two opposite cases with four correct sentences meet the level 10 test. Raised.

**Tried to prove it too high:** The last option is redundant rather than false, which is why confidence is medium.

#### Section 4. Making the parts fit

##### GRM-019 · Verb forms, including irregular verbs

**Top level: 8** (first pass 7). Confidence: high.

The signed forms had ____ on the counter for a week before the clerk ____ them in the file room.

- A. laid / laid
- B. laid / lay
- C. lain / lay
- D. lain / laid

**Answer: D.** Forms lie, lay, have lain. A clerk lays, laid, has laid something.

**What makes it harder than a level 7:** "Lay" and "laid" belong to two overlapping verbs, so three wrong pairs sound normal.

**What stops it below 10:** It is still memory of forms. Rarer verbs would be obscure.

**Tried to prove it too low:** Two crossed verbs in one sentence are harder than "had went." Raised.

**Tried to prove it too high:** Knowing the two lists settles it, so not a 9.

##### GRM-020 · Verb tense consistency

**Top level: 10** (first pass 10). Confidence: high.

If the city had replaced the pipe when engineers first gave their warning, the street would ____ right now, and the crew that ____ it since Monday would be working on the bridge instead.

- A. not have been closed / has been repairing
- B. not be closed / has been repairing
- C. not be closed / had been repairing
- D. not have been closed / had been repairing

**Answer: B.** "Right now" asks for a present result of a past condition. The crew's work is real and still going on, so it takes "has been."

**What makes it harder than a level 7:** An unreal past, an unreal present and a real present meet in one sentence. Matching all the verbs to "had replaced" gives the wrong answer.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** Already 10.

**Tried to prove it too high:** Tried to lower it. "Right now" and "since Monday" are clues, but each points to a different time frame and both must be weighed. Holds.

##### GRM-021 · Subject-verb agreement

**Top level: 10** (first pass 10). Confidence: high.

The only one of the six proposals that ____ with both the budget and the rules the trustees set last spring ____ from a firm in Ohio.

- A. comply / comes
- B. complies / come
- C. complies / comes
- D. comply / come

**Answer: C.** "Only one" complies, and that one comes from Ohio. "Proposals," "rules" and "trustees" are not the subject.

**What makes it harder than a level 7:** "One of the ... that" usually takes a plural verb. "The only one" reverses it, and plural nouns sit next to both verbs.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** Already 10.

**Tried to prove it too high:** Plain "one of those who" is disputed, but "the only one of" is not. Holds.

##### GRM-022 · Faulty predication

**Top level: 8** (first pass 9). Confidence: medium.

The cost of the parts the shop orders from overseas ____ since the spring.

- A. has become more expensive
- B. costs nearly twice as much
- C. is pricier to buy
- D. has risen sharply

**Answer: D.** The subject is "cost." A cost can rise. It cannot be expensive, be bought or cost something.

**What makes it harder than a level 7:** Each wrong ending fits "parts," the noun next to it, and people say these things every day.

**What stops it below 10:** Matching the verb to the bare subject settles it.

**Tried to prove it too low:** Tried longer subjects. They added length, not difficulty.

**Tried to prove it too high:** Cutting the sentence to "the cost has become expensive" exposes the fault at once. Lowered.

##### GRM-023 · Pronoun case: I or me (subject and object pronouns)

**Top level: 9** (first pass 10). Confidence: medium.

Dana trusts the new accountant more than ____. I check everything he sends, but she signs his reports unread.

- A. me
- B. I
- C. myself
- D. mine

**Answer: B.** The sentence means "more than I trust him." "Me" would mean she trusts him more than she trusts me.

**What makes it harder than a level 7:** Both "I" and "me" are correct English with different meanings, and the ear prefers the wrong one.

**What stops it below 10:** Finishing the comparison in your head gives the answer. In everyday speech "than me" carries both meanings, which rules out harder forms.

**Tried to prove it too low:** Already rated 10 on the first pass.

**Tried to prove it too high:** It has one blank and one decision, and two of the four options fail quickly. Lowered.

##### GRM-024 · Who and whom

**Top level: 10** (first pass 10). Confidence: high.

The panel hired the engineer ____ the reviewers considered best prepared and ____ they predicted would stay the longest.

- A. who / whom
- B. who / who
- C. whom / who
- D. whom / whom

**Answer: C.** The reviewers considered him or her, so "whom." They predicted he or she would stay, so "who."

**What makes it harder than a level 7:** The two clauses look the same, and each has its own subject in the way. They need opposite forms.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** Already 10.

**Tried to prove it too high:** The he-or-him test works, but only after each clause is taken apart correctly. Holds.

##### GRM-025 · Pronoun agreement

**Top level: 9** (first pass 10). Confidence: medium.

Fairview is the only one of the district's schools that publishes ____ test scores next to those of ____ neighbors.

- A. their / their
- B. its / their
- C. its / its
- D. their / its

**Answer: C.** Both words refer to Fairview, one school.

**What makes it harder than a level 7:** "Schools" sits right before the verb and pulls toward "their," and the second blank has a plural noun after it.

**What stops it below 10:** The hardest cases, such as singular "they" and group nouns, are points where style guides differ.

**Tried to prove it too low:** Tried "neither ... nor" with mixed numbers. Good writers reword those, so the answer is not fair.

**Tried to prove it too high:** "Publishes" shows the singular. Lowered from 10.

##### GRM-026 · Pronoun reference, including ambiguous pronouns

**Top level: 10** (first pass 9). Confidence: medium.

The editor must say that the reporter should phone the source. Which version can be read only that way?

- A. The editor told the reporter that her source had called and that she needed to phone her back.
- B. The editor told the reporter that the source needed to phone her back.
- C. The editor told the reporter that the source had called and that the reporter needed to phone her back.
- D. The editor told the reporter, "Your source called. Please phone the source back."

**Answer: D.** Every other version leaves at least one "she" or "her" that could mean two people.

**What makes it harder than a level 7:** The third option repairs one pronoun and leaves another. The solver must check every pronoun against three people.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** One unclear pronoun is an 8 or 9. Several, with a near-miss repair, meet the level 10 test. Raised.

**Tried to prove it too high:** Quoting is an easy repair to trust, so confidence is medium.

##### GRM-027 · That versus which

**Top level: 8** (first pass 9). Confidence: medium.

The lab has one freezer in the basement and four upstairs. The outage ruined samples in the basement freezer____ has no alarm, and in the two upstairs freezers____ share its circuit.

- A. that / , which
- B. , which / , which
- C. , which / that
- D. that / that

**Answer: C.** There is only one basement freezer, so its clause is extra. Only two of the four upstairs freezers share the circuit, so that clause picks them out.

**What makes it harder than a level 7:** The facts, not the sound, decide each blank, and the two answers differ.

**What stops it below 10:** "That" for needed clauses is a style rule. Some guides allow "which" there, so harder items would lean on a dispute.

**Tried to prove it too low:** Tried "in which." It tests a different point.

**Tried to prove it too high:** Counting the freezers gives both answers. Lowered.

##### GRM-028 · Comparative and superlative forms

**Top level: 7** (first pass 6). Confidence: high.

Both bids were among the lowest the city had ever received, but of the two, the second was the ____.

- A. lowest
- B. lower
- C. more low
- D. most lowest

**Answer: B.** Two things are compared, so it takes "lower."

**Compared with a level 7:** It sits at level 7: "lowest" is correct earlier in the same sentence and pulls the reader toward it.

**What stops it below 10:** The forms are few and fixed. Words such as "unique" are disputed.

**Tried to prove it too low:** A nearby correct "lowest" makes it harder than a bare two-item choice. Raised.

**Tried to prove it too high:** "Of the two" is a clear signal. Holds at 7.

##### GRM-029 · Faulty comparisons

**Top level: 10** (first pass 9). Confidence: medium.

The Elm Street clinic is not a hospital, yet it sees more children a year than ____ in the county, and its waits are shorter than ____.

- A. any other hospital / any other hospital's
- B. any hospital / any hospital's
- C. any hospital / any hospital
- D. any other hospital / any hospital's

**Answer: B.** The clinic is outside the group, so "other" is wrong. Waits must be compared with waits, so it takes "hospital's."

**What makes it harder than a level 7:** The learned habit "add other" fails here, and a second comparison needs a different repair.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** One faulty comparison is an 8 or 9. Two different faults, one reversing the usual rule, meet the level 10 test. Raised.

**Tried to prove it too high:** The opening states that the clinic is not a hospital, which helps. Confidence is medium.

#### Section 5. Bigger sentences

##### GRM-030 · Sentence fragments

**Top level: 9** (first pass 8). Confidence: high.

Which one is a fragment?

- A. What the council wants to know is when.
- B. Never had the panel rejected a proposal the mayor backed.
- C. The proposal that the council rejected in March and that the mayor, who had once opposed it, now supports.
- D. That the mayor now supports the proposal surprised the council.

**Answer: C.** It names a proposal and describes it twice, but the proposal never does anything.

**What makes it harder than a level 7:** The fragment ends on a strong verb and sounds finished. Two complete sentences look incomplete.

**What stops it below 10:** Finding the main verb settles it, and longer versions would be padding.

**Tried to prove it too low:** Strange-looking complete sentences beside a natural-sounding fragment go beyond an 8. Raised.

**Tried to prove it too high:** The options can be tested one at a time. Not a 10.

##### GRM-031 · Misplaced modifiers

**Top level: 10** (first pass 9). Confidence: medium.

Under the bylaws the treasurer cannot turn down a loan or change its terms, and other officers may approve loans too. Which sentence can state that limit?

- A. Only the treasurer can approve loans.
- B. The treasurer can approve only loans.
- C. The treasurer can only approve loans.
- D. The treasurer can approve loans only.

**Answer: C.** Approving is the one thing the treasurer may do to a loan, so "only" limits "approve."

**What makes it harder than a level 7:** All four are correct sentences. The usual advice, to move "only" next to the noun, gives a wrong answer here.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** Four correct sentences that differ only in meaning are above a 9. Raised.

**Tried to prove it too high:** The right answer can also be read loosely, so the question asks which one can state the limit. Confidence is medium.

##### GRM-032 · Dangling modifiers

**Top level: 9** (first pass 10). Confidence: high.

Which sentence is correct as written?

- A. Having reviewed the claim, the adjuster's decision was to pay it.
- B. After being repaired twice, the owner finally sold the truck.
- C. Its brakes repaired twice, the truck was finally sold.
- D. To qualify for the refund, the receipt must be submitted.

**Answer: C.** "Its brakes repaired twice" carries its own subject. In the others the opening describes a decision, an owner and a receipt.

**What makes it harder than a level 7:** The correct sentence looks the most like an error, and "the adjuster's" hides the missing person.

**What stops it below 10:** One test, "who is doing this?", settles every option. Accepted openers such as "considering" are disputed.

**Tried to prove it too low:** Already rated 10 on the first pass.

**Tried to prove it too high:** The options do not interact and one test clears each. Lowered.

##### GRM-033 · Parallel structure

**Top level: 10** (first pass 10). Confidence: high.

The agency never told Congress about the spending. The report faulted the agency not for spending too much but ____.

- A. for failing to record the spending and informing Congress of it
- B. for failing to record the spending and to inform Congress of it
- C. failing to record the spending and to inform Congress of it
- D. for failing to record the spending and for informing Congress of it

**Answer: B.** "Not for ... but for" is one pair. "Failing to record ... and to inform" is a second pair inside it.

**What makes it harder than a level 7:** Two options are neatly parallel but accuse the agency of informing Congress. Form and meaning must both be checked.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** Already 10.

**Tried to prove it too high:** Tried to answer by matching endings alone. That leads to a wrong option, so 10 holds.

#### Section 6. Punctuation

##### GRM-034 · End marks

**Top level: 6** (first pass 6). Confidence: high.

Which one needs a question mark?

- A. The question is whether the clerk will open the office on Monday
- B. I wonder who approved the new hours
- C. You checked with the clerk before you wrote that the office was closed, didn't you
- D. Tell me what time the office opens

**Answer: C.** Only the third asks directly. The others report a question or give a command.

**Compared with a level 7:** It is not harder than a level 7. Three statements contain question words.

**What stops it below 10:** There are three end marks and one test: is it asking directly?

**Tried to prove it too low:** Tried long indirect questions. The test still settles them.

**Tried to prove it too high:** Indirect questions do catch adults, so not a 5.

##### GRM-035 · Run-ons

**Top level: 8** (first pass 8). Confidence: medium.

Two sentences run together here. Where does the second one begin? "When the power failed the crew that had been fixing the elevator climbed down the tenants on the upper floors had already called for help."

- A. at "the crew"
- B. at "climbed"
- C. at "the tenants"
- D. at "had already"

**Answer: C.** "When the power failed, the crew ... climbed down. The tenants ... had already called for help."

**What makes it harder than a level 7:** "Climbed down the tenants" reads on without a pause, and "failed the crew" is a second false trail.

**What stops it below 10:** Once found, the break is certain. A 9 would need text people rarely write.

**Tried to prove it too low:** Tried a third clause. It added length only.

**Tried to prove it too high:** Two false trails keep it above a 7.

##### GRM-056 · Comma splices

**Top level: 9** (first pass 8). Confidence: high.

Which sentence has a comma splice?

- A. The longer the review takes, the more the repairs will cost.
- B. The permits arrived late, the contractor having mailed them to the old office.
- C. The permits arrived late, the contractor then mailed a complaint to the office.
- D. The permits arrived late, however carefully the contractor had planned.

**Answer: C.** Only the third joins two complete sentences with a comma. "Then" does not join sentences.

**What makes it harder than a level 7:** The other three look like splices and are correct for three different reasons.

**What stops it below 10:** Each option is settled by one test: can both halves stand alone? Very short splices are a style dispute.

**Tried to prove it too low:** Correct look-alikes with "having" and "however" are harder than a plain splice. Raised.

**Tried to prove it too high:** Each option can be tested alone. Not a 10.

##### GRM-036 · Commas in lists

**Top level: 8** (first pass 7). Confidence: medium.

The caterer ____.

- A. delivered plates, cups, napkins, and set up the tables
- B. delivered plates, cups, and napkins and set up the tables
- C. delivered plates cups, and napkins and set up the tables
- D. delivered plates, cups, and napkins and, set up the tables

**Answer: B.** The list has three items. "Set up the tables" is a second action, not a fourth item.

**What makes it harder than a level 7:** The first option looks like a tidy four-item list. The solver has to see where the list ends.

**What stops it below 10:** The serial comma itself may not be tested, and AP and Chicago differ there, so little else is left.

**Tried to prove it too low:** A list inside a longer sentence is harder than separating items. Raised.

**Tried to prove it too high:** Once the verb "set" is noticed it is clear. Not a 9.

##### GRM-037 · Commas after introductory parts

**Top level: 8** (first pass 8). Confidence: medium.

Which sentence needs a comma after "building"?

- A. Behind the old bank building stood a row of empty shops.
- B. Renovating the old bank building took most of a year.
- C. While they were renovating the old bank building the crew found a safe.
- D. What remains of the old bank building is being sold.

**Answer: C.** Only the third has an opening clause followed by a full sentence. In the others a comma would cut off the verb.

**What makes it harder than a level 7:** Three openers are part of the main sentence. A pause in speech gives the wrong answer.

**What stops it below 10:** Commas after short openers are optional in many guides, so harder cases are not fair.

**Tried to prove it too low:** Tried stacked openers. They were padding.

**Tried to prove it too high:** Openers that must not take a comma keep it above a 7.

##### GRM-038 · Commas joining two sentences

**Top level: 9** (first pass 8). Confidence: medium.

The inspector said one thing: the wiring was safe. The tenants moved back in that night. Which version says that?

- A. The inspector said the wiring was safe and the tenants moved back in that night.
- B. The inspector said the wiring was safe, and the tenants moved back in that night.
- C. The inspector said the wiring was safe, the tenants moved back in that night.
- D. The inspector said, the wiring was safe and the tenants moved back in that night.

**Answer: B.** The comma ends what the inspector said. Without it, the inspector may be reporting the move as well.

**What makes it harder than a level 7:** The first option is also grammatical, but it can put words in the inspector's mouth.

**What stops it below 10:** Guides let writers drop the comma between very short sentences, which limits harder items.

**Tried to prove it too low:** A comma that changes who said what goes beyond "two sentences need a comma." Raised.

**Tried to prove it too high:** Two of the options are plain errors. Not a 10.

##### GRM-039 · Commas for extra information, including appositives

**Top level: 10** (first pass 9). Confidence: medium.

Dr. Osei has two sons and one daughter. She has written several plays but only one novel. Which version matches those facts?

- A. Her daughter Esi acted in her play, "Harvest," and her son, Kofi, reviewed her novel "Tides."
- B. Her daughter, Esi, acted in her play, "Harvest," and her son Kofi reviewed her novel, "Tides."
- C. Her daughter, Esi, acted in her play "Harvest," and her son Kofi reviewed her novel, "Tides."
- D. Her daughter, Esi, acted in her play "Harvest," and her son, Kofi, reviewed her novel, "Tides."

**Answer: C.** One daughter and one novel: the names are extra, so commas. Two sons and several plays: the names are needed, so none.

**What makes it harder than a level 7:** Four separate decisions, with a comma after "Harvest" that belongs to the joined sentences and not to the name.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** One name is an 8. Four names with mixed answers and a misleading comma meet the level 10 test. Raised.

**Tried to prove it too high:** Some guides are relaxed about a single name such as a spouse's, so confidence is medium.

##### GRM-040 · Commas in direct address

**Top level: 5** (first pass 5). Confidence: high.

Ellen asks Sam who broke the printer. Sam has no idea. What should Sam write back?

- A. I don't know Ellen.
- B. I don't know, Ellen.
- C. I, don't know Ellen.
- D. I don't, know Ellen.

**Answer: B.** The comma shows that Sam is talking to Ellen. Without it, Sam says the two have never met.

**Compared with a level 7:** It is not harder than a level 7. Two versions are correct, but the situation makes the choice plain.

**What stops it below 10:** There is one rule, and a name spoken to is easy to spot.

**Tried to prove it too low:** Tried a name in mid-sentence. It could also be read as extra information, so it had no single answer.

**Tried to prove it too high:** The missing comma changes the meaning, so not below 5.

##### GRM-041 · Commas between back-to-back adjectives

**Top level: 7** (first pass 8). Confidence: medium.

The movers dropped a ____ crate.

- A. heavy awkward wooden
- B. heavy, awkward, wooden
- C. heavy awkward, wooden
- D. heavy, awkward wooden

**Answer: D.** "Heavy and awkward" works, so they take a comma. "Awkward and wooden" does not, because "wooden crate" acts as one unit.

**Compared with a level 7:** It sits at level 7: two pairs need opposite answers.

**What stops it below 10:** The "and" test settles clear cases. In borderline cases careful editors disagree.

**Tried to prove it too low:** Tried four adjectives. Editors would split on them.

**Tried to prove it too high:** The test works at once here. Lowered.

##### GRM-043 · Semicolons, including in lists

**Top level: 9** (first pass 10). Confidence: medium.

The first offer was low. Which sentence follows logically and is punctuated correctly?

- A. The second was better; however, it covered the full cost.
- B. The second was better, however, it covered the full cost.
- C. The second was better, however; it covered the full cost.
- D. The second was better however, it covered the full cost.

**Answer: C.** "However" contrasts the two offers, so it belongs with "better." Covering the full cost explains why it was better.

**What makes it harder than a level 7:** The first option is perfect punctuation with the wrong logic. Most people have learned that pattern as a rule.

**What stops it below 10:** The other two options are splices, so the real choice is between two.

**Tried to prove it too low:** Tried lists with inner commas. Those reach 8.

**Tried to prove it too high:** Only two options survive a quick check. Lowered from 10.

##### GRM-044 · Colons, including before lists

**Top level: 7** (first pass 8). Confidence: medium.

Which sentence uses the colon correctly?

- A. The things the insurer asked the owners to photograph before repairs began were: the roof, the porch, and the fence.
- B. The insurer asked the owners to photograph three things before repairs began: the roof, the porch, and the fence.
- C. The insurer asked the owners to photograph things such as: the roof, the porch, and the fence.
- D. The insurer asked the owners to: photograph the roof, the porch, and the fence.

**Answer: B.** Only the second has a complete sentence before the colon.

**Compared with a level 7:** It sits at level 7: the first option is long enough to feel complete before the colon.

**What stops it below 10:** Colon or semicolon between sentences is often a free choice, and AP may accept a fragment before a list. Harder items would test a dispute.

**Tried to prove it too low:** Tried colon against semicolon. Both answers were defensible.

**Tried to prove it too high:** One test settles every option. Lowered.

##### GRM-045 · Hyphens, including hyphenated compounds like "well-known"

**Top level: 8** (first pass 8). Confidence: medium.

The building has ____ apartments.

- A. newly-renovated two- and three-bedroom
- B. newly renovated two and three-bedroom
- C. newly renovated two- and three-bedroom
- D. newly renovated two- and three- bedroom

**Answer: C.** No hyphen follows an -ly adverb. "Two-" keeps its hyphen because it shares the word "bedroom."

**What makes it harder than a level 7:** Two rules pull in opposite directions, and the hanging hyphen looks like a mistake.

**What stops it below 10:** AP leaves many compounds to judgment, so harder cases have no single answer.

**Tried to prove it too low:** Tried "small-business owner." AP's carve-out for familiar phrases makes it a dispute.

**Tried to prove it too high:** The shared hyphen is still little known, so not a 7.

##### GRM-046 · Dashes: en dash (ranges)

**Top level: 5** (first pass 5). Confidence: medium.

Which sentence uses the en dash correctly?

- A. Read from pages 12–18 before Monday.
- B. The bus runs between 6–9 a.m.
- C. Read pages 12–18 before Monday.
- D. The well–known author will read before Monday.

**Answer: C.** The en dash means "to." It cannot replace "to" after "from" or "and" after "between," and "well-known" takes a hyphen.

**Compared with a level 7:** It is not harder than a level 7. There is one job and two common traps.

**What stops it below 10:** AP does not use the en dash at all, and other uses are disputed or obscure.

**Tried to prove it too low:** Looked for a harder use. Joining open compounds is an obscure rule.

**Tried to prove it too high:** The "from ... –" trap is common in real notices. Holds at 5.

##### GRM-059 · Dashes: em dash (breaks in thought and asides)

**Top level: 7** (first pass 8). Confidence: medium.

The three finalists—Ruiz, who runs a bakery; Chen, a nurse; and Patel____ will meet on Monday.

- A. ,
- B. ;
- C. no mark
- D. —

**Answer: D.** An aside that opens with a dash must close with one.

**Compared with a level 7:** It sits at level 7: two commas and two semicolons separate the pair, and "Patel" needs no comma of its own.

**What stops it below 10:** Most dash choices are style. Only pairing and hyphen mix-ups have one right answer.

**Tried to prove it too low:** Tried dash against colon. Both are often right.

**Tried to prove it too high:** Seeing the opening dash settles it. Lowered.

##### GRM-047 · Parentheses and brackets

**Top level: 7** (first pass 8). Confidence: medium.

Which version is punctuated correctly?

- A. The clinic moved in May. (The old building had flooded).
- B. The clinic moved in May. (The old building had flooded.)
- C. The clinic moved in May (the old building had flooded.)
- D. The clinic moved in May. (the old building had flooded).

**Answer: B.** A separate sentence in parentheses keeps its capital and its period inside.

**Compared with a level 7:** It sits at level 7: the capital, the period and the position all have to match.

**What stops it below 10:** The rest is choice between commas, dashes and parentheses. AP also discourages brackets.

**Tried to prove it too low:** Tried brackets inside quotations. AP and common practice differ.

**Tried to prove it too high:** It is one convention applied once. Lowered.

##### GRM-048 · Quotation marks: exact words, including a quote within a quote

**Top level: 7** (first pass 8). Confidence: high.

The clerk's exact words included a caller's exact words. Which version shows both?

- A. The clerk said, "A caller asked, "Is the office open?""
- B. The clerk said, 'A caller asked, "Is the office open?"'
- C. The clerk said, "A caller asked, 'Is the office open?'"
- D. The clerk said that, "A caller asked, 'Is the office open?'"

**Answer: C.** Double marks go outside and single marks inside. "That" would turn the words into a report.

**Compared with a level 7:** It sits at level 7: the second option is standard in Britain, and the last adds only one word.

**What stops it below 10:** Marks alternate by a fixed rule. A third layer is rare.

**Tried to prove it too low:** Tried deeper nesting. It was unrealistic.

**Tried to prove it too high:** The alternation is mechanical. Lowered.

##### GRM-057 · Quotation marks: where other punctuation goes

**Top level: 8** (first pass 8). Confidence: high.

The clerk is asking about the judge's words, which were a statement. Which version is correct?

- A. The clerk asked, "Did the judge say, 'Case dismissed?'"
- B. The clerk asked, "Did the judge say, 'Case dismissed'"?
- C. The clerk asked, "Did the judge say, 'Case dismissed'?"
- D. The clerk asked, "Did the judge say, 'Case dismissed.'?"

**Answer: C.** The clerk asked the question, so the mark goes inside the clerk's words and outside the judge's.

**What makes it harder than a level 7:** Three nested layers each could own the question mark, and only one does.

**What stops it below 10:** Finding who asked settles it. Two questions at once is an obscure rule.

**Tried to prove it too low:** Tried a question inside a question. It relies on the obscure rule.

**Tried to prove it too high:** The middle layer is harder than a plain inside-or-outside choice. Holds at 8.

##### GRM-060 · Improper punctuation

**Top level: 9** (first pass 9). Confidence: medium.

Which comma does not belong? "The director, who joined in May, said the plan, which the staff wrote, and the budget, were ready."

- A. the one after "director"
- B. the one after "May"
- C. the one after "plan"
- D. the one after "budget"

**Answer: D.** The first four commas work in pairs. The last one cuts "the plan and the budget" off from "were."

**What makes it harder than a level 7:** Five commas look alike and the wrong one falls at a natural pause. The solver has to pair them.

**What stops it below 10:** A harder item would really test the skill that owns the mark, so it belongs there.

**Tried to prove it too low:** Tried mixed marks. The hardest part always belonged to another skill.

**Tried to prove it too high:** Several rules must be applied to clear the correct commas. Holds at 9.

#### Section 7. Style

##### GRM-050 · Concision

**Top level: 9** (first pass 8). Confidence: medium.

"At this point in time, the committee is of the opinion that the fee may possibly need to be raised." Which version is shortest without losing a fact?

- A. The committee thinks the fee needs to rise.
- B. The fee may need to rise now.
- C. The committee now thinks the fee may need to rise.
- D. The committee now thinks the fee may possibly need to rise.

**Answer: C.** It keeps who, when and the doubt. The others lose one of those or say the doubt twice.

**What makes it harder than a level 7:** The shorter versions look better and each drops something small. Every word has to be checked for meaning.

**What stops it below 10:** Past this point the choice depends on taste.

**Tried to prove it too low:** Shorter but wrong options need a check for meaning that a level 8 does not. Raised.

**Tried to prove it too high:** The question names the test to apply. Not a 10.

##### GRM-051 · Clarity: vague or unclear words

**Top level: 7** (first pass 8). Confidence: medium.

Each worker gets 26 paychecks a year. Which sentence cannot be misread?

- A. Workers are paid biweekly.
- B. Workers are paid twice a month.
- C. Workers are paid every two weeks.
- D. Workers are paid semiweekly.

**Answer: C.** "Biweekly" has two meanings. Twice a month is 24 checks, and semiweekly is twice a week.

**Compared with a level 7:** It sits at level 7: the technical word looks precise and is the vague one.

**What stops it below 10:** Only wording with one stored right answer can be tested, and most vagueness is a matter of degree.

**Tried to prove it too low:** Tried "soon," "recent" and "significant." Readers would disagree on the best fix.

**Tried to prove it too high:** Counting to 26 settles it. Lowered.

##### GRM-058 · Clarity: confusing sentence structure

**Top level: 10** (first pass 9). Confidence: medium.

The manager resigned on Friday for a job he had accepted before the critical audit began. Which sentence says only that?

- A. The manager did not resign because the audit was critical.
- B. Because the audit was critical, the manager did not resign.
- C. The manager resigned, but not because the audit was critical.
- D. The manager did not resign simply because the audit was critical.

**Answer: C.** The first and last can mean he stayed. The second says he stayed.

**What makes it harder than a level 7:** Two options can carry the right meaning but also the opposite one. The solver must search for a second reading in a sentence that already seems clear.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** Two competing readings with a near-miss repair meet the level 10 test. Raised.

**Tried to prove it too high:** In speech the voice settles it, but not in writing. Holds.

##### GRM-052 · Formal register

**Top level: 7** (first pass 8). Confidence: medium.

The report must be formal and neutral. "The mayor ____ the plan at Monday's meeting."

- A. slammed
- B. criticized
- C. trashed
- D. excoriated

**Answer: B.** "Slammed" and "trashed" are informal. "Excoriated" is formal but far from neutral.

**Compared with a level 7:** It sits at level 7: the most formal word is a trap, so formality alone does not decide.

**What stops it below 10:** Register runs on a scale. Beyond clear cases, good editors choose differently.

**Tried to prove it too low:** Tried two words of nearly equal formality. No single answer held up.

**Tried to prove it too high:** The two conditions are stated in the question. Lowered.

##### GRM-053 · Sentence variety

**Top level: 9** (first pass 8). Confidence: medium.

Which choice combines these without changing the facts? "The bridge closed in June. Traffic on Route 9 then doubled. The city had already planned to widen Route 9."

- A. Because traffic on Route 9 doubled after the bridge closed in June, the city planned to widen it.
- B. When the bridge closed in June, the city planned to widen Route 9, where traffic had doubled.
- C. After the bridge closed in June, traffic doubled on Route 9, which the city had already planned to widen.
- D. The bridge closed in June, doubling traffic on Route 9, so the city had already planned to widen it.

**Answer: C.** It keeps the order: plan, closing, traffic. The others make the plan a result or move it later.

**What makes it harder than a level 7:** All four read smoothly. Only the order of events and the unstated causes tell them apart.

**What stops it below 10:** Beyond meaning, the best combination is a matter of taste.

**Tried to prove it too low:** Smooth options that quietly change the facts are harder than ones with grammar errors. Raised.

**Tried to prove it too high:** "Already" is a strong clue. Not a 10.

##### GRM-054 · Subjunctive mood

**Top level: 10** (first pass 9). Confidence: medium.

The witness insisted that the door ____ locked when she arrived, and her lawyer insisted that her statement ____ read into the record.

- A. be / be
- B. was / be
- C. was / was
- D. be / was

**Answer: B.** The witness insists on a fact, so "was." The lawyer demands an action, so "be."

**What makes it harder than a level 7:** The learned rule, "insisted that" takes "be," is wrong in the first blank. The same verb has two meanings in one sentence.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** One demand is a 7. The same verb with both meanings reverses the rule. Raised.

**Tried to prove it too high:** "When she arrived" is a clue to a fact, so confidence is medium.

##### GRM-055 · Capitalization part 2: job titles, headlines, titles of works

**Top level: 7** (first pass 7). Confidence: medium.

Which version capitalizes the job titles correctly in AP style?

- A. The speakers were mayor Dana Cole, architect Raj Patel, and Ana Ruiz, the council president.
- B. The speakers were Mayor Dana Cole, Architect Raj Patel, and Ana Ruiz, the council president.
- C. The speakers were Mayor Dana Cole, architect Raj Patel, and Ana Ruiz, the council president.
- D. The speakers were Mayor Dana Cole, architect Raj Patel, and Ana Ruiz, the Council President.

**Answer: C.** A formal title before a name takes a capital. A job description does not, and neither does a title after the name.

**Compared with a level 7:** It sits at level 7: three people need three separate decisions.

**What stops it below 10:** These are conventions, and guides differ. A harder item would be an obscure rule.

**Tried to prove it too low:** Tried titles of works. AP and the common standard conflict.

**Tried to prove it too high:** Job words such as "architect" do look like titles. Holds at 7.

#### Word Choice

##### Commonly Confused Words

**Top level: 9** (first pass 9). Confidence: medium.

The merger will ____ every department, but it will not by itself ____ the change in culture the board promised.

- A. effect / affect
- B. affect / affect
- C. affect / effect
- D. effect / effect

**Answer: C.** To affect is to influence. To effect a change is to bring it about.

**What makes it harder than a level 7:** Both words are verbs here, so the usual shortcut (affect is the verb) fails, and "affect the change" sounds right.

**What stops it below 10:** Once both words are known, the meaning decides. Rarer pairs would be obscure.

**Tried to prove it too low:** Looked for a 10. Pairs such as "disinterested" and "uninterested" are disputed.

**Tried to prove it too high:** The shortcut most people learned gives the wrong answer. Holds at 9.

##### Idiomatic Usage

**Top level: 8** (first pass 9). Confidence: medium.

The tenant agreed ____ the landlord's terms, though she did not agree ____ his account of the damage.

- A. with / to
- B. to / to
- C. to / on
- D. to / with

**Answer: D.** You agree to terms and agree with an account.

**What makes it harder than a level 7:** The same verb needs two prepositions with two meanings, and each works elsewhere.

**What stops it below 10:** An idiom is known or not known. Past the common ones, difficulty comes only from rarity.

**Tried to prove it too low:** Tried rarer idioms such as "inveigh against." That is rare, not hard.

**Tried to prove it too high:** Most fluent speakers feel at least one of the two. Lowered.

##### Precision & Connotation

**Top level: 10** (first pass 10). Confidence: medium.

The board ____ the merger: it raised no objection, gave no praise, and let the deadline for a vote pass.

- A. condoned
- B. acquiesced in
- C. endorsed
- D. resigned itself to

**Answer: B.** To acquiesce is to accept by not objecting. "Condoned" implies wrongdoing, "endorsed" implies support and "resigned itself to" implies unhappiness.

**What makes it harder than a level 7:** All four mean that the board let it happen. Each wrong word adds one claim the sentence does not make.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** Already 10.

**Tried to prove it too high:** "Gave no praise" removes only "endorsed." The other two need a real check of shade. Holds, medium confidence.

##### Word Usage

**Top level: 9** (first pass 10). Confidence: medium.

Her answer was ____ rather than false: it dealt at length with a question nobody had asked and left the real one standing.

- A. equivocal
- B. erroneous
- C. evasive
- D. spurious

**Answer: C.** She avoided the question. "Equivocal" would mean that her words had two meanings.

**What makes it harder than a level 7:** "Equivocal" and "evasive" both describe unhelpful answers, and the difference lies in how the answer fails.

**What stops it below 10:** The tag mixes several kinds of question. Its hardest meaning questions belong to Precision & Connotation, and its grammar points, such as "fewer," stop near 6.

**Tried to prove it too low:** Already rated 10 on the first pass, following the bank's labels.

**Tried to prove it too high:** Two options contradict "rather than false." Lowered.

#### Vocabulary

##### Antonyms & Contrast

**Top level: 9** (first pass 9). Confidence: medium.

The critic gave the film qualified praise. What is the opposite of "qualified" as used here?

- A. unskilled
- B. unreserved
- C. insincere
- D. private

**Answer: B.** Qualified praise has limits. Unreserved praise has none.

**What makes it harder than a level 7:** The common meaning of "qualified" offers a ready opposite that is wrong here.

**What stops it below 10:** Harder items need rarer words, which is obscurity and not difficulty.

**Tried to prove it too low:** Tried two near-opposites. Good judges could defend both.

**Tried to prove it too high:** The second sense is well known in print but easily missed. Holds at 9.

##### Roots & Prefixes/Suffixes

**Top level: 8** (first pass 9). Confidence: medium.

The jurors were not ____, so the witness had to be truly ____ to win them over.

- A. credible / credulous
- B. credulous / credible
- C. creditable / credulous
- D. incredulous / credible

**Answer: B.** Credulous people believe too easily. Credible people deserve belief.

**What makes it harder than a level 7:** Three endings on one root have to be told apart, and a "not" reverses the first blank.

**What stops it below 10:** Once the parts are known, the meaning follows. Rarer roots would be obscure.

**Tried to prove it too low:** Tried words whose roots mislead, such as "noisome." They test memory, not roots.

**Tried to prove it too high:** The two blanks help each other. Lowered.

##### Synonyms & Nuance

**Top level: 10** (first pass 10). Confidence: medium.

The chair approved two of the five bids simply because he felt like it, and the losing firms called the decision arbitrary. Which word is closest to "arbitrary" as used here?

- A. random
- B. tyrannical
- C. capricious
- D. unlawful

**Answer: C.** The decision rested on whim. It was not left to chance, and nothing says that it was cruel or illegal.

**What makes it harder than a level 7:** "Random," "tyrannical" and "capricious" are all real senses of "arbitrary." Only the context separates them.

**What stops it below 10:** Nothing. It reaches 10.

**Tried to prove it too low:** Already 10.

**Tried to prove it too high:** "Felt like it" is a clue, but it also draws people to "random." Holds, medium confidence.

##### Word Meaning in Context

**Top level: 9** (first pass 10). Confidence: medium.

The regulator's sanction came sooner than the bank had expected, and the new branches opened the same week. What does "sanction" most nearly mean here?

- A. penalty
- B. approval
- C. inspection
- D. demand

**Answer: B.** The branches opened as a result, so the regulator gave permission.

**What makes it harder than a level 7:** The word has two opposite meanings, and the more familiar one fits until the last few words.

**What stops it below 10:** In one or two sentences, the clue that makes the answer fair also points straight at it. A 10 would need a longer passage.

**Tried to prove it too low:** Tried a weaker clue. Both meanings then fit, so the question was unfair.

**Tried to prove it too high:** The opening branches settle it. Lowered from 10.

#### Spelling

##### Commonly Misspelled Words

**Top level: 8** (first pass 8). Confidence: medium.

Choose the correctly spelled word: "She painted the front door bright ____."

- A. fuschia
- B. fuchsia
- C. fuchia
- D. fushsia

**Answer: B.** The color is named after a botanist, Fuchs, so it is "fuchs" plus "ia."

**What makes it harder than a level 7:** Pronunciation hides the order of the letters, and the wrong spelling is seen often.

**What stops it below 10:** Spelling is recall. Beyond this, only rarer words are left.

**Tried to prove it too low:** Looked for a 9. Every candidate was rare.

**Tried to prove it too high:** Many strong spellers miss it, so not a 7.

##### Double Letters & Irregular Spellings

**Top level: 8** (first pass 7). Confidence: high.

The firm called the ____ claim an ____.

- A. harrassment / embarrassment
- B. harassment / embarrassment
- C. harassment / embarassment
- D. harrassment / embarassment

**Answer: B.** "Harassment" has one r and a double s. "Embarrassment" doubles both.

**What makes it harder than a level 7:** Two words that end alike follow different patterns, so one spelling misleads the other.

**What stops it below 10:** It is still recall, word by word.

**Tried to prove it too low:** The pair is harder than either word alone. Raised.

**Tried to prove it too high:** Both are everyday office words. Not a 9.

##### Homophones

**Top level: 9** (first pass 8). Confidence: medium.

The town has ____ the cost of a plan that was ____ in a county office.

- A. born / borne
- B. borne / borne
- C. born / born
- D. borne / born

**Answer: D.** To bear a cost gives "borne." A plan that began somewhere was "born" there.

**What makes it harder than a level 7:** Both spellings are real, both come from "bear," and the meanings touch.

**What stops it below 10:** Only two spellings compete. Rarer pairs, such as "complaisant," are obscure.

**Tried to prove it too low:** Two linked blanks with related meanings are above an 8. Raised.

**Tried to prove it too high:** "Borne the cost" is a set phrase that some will know. Not a 10.

##### Prefixes & Suffixes

**Top level: 8** (first pass 8). Confidence: medium.

The evidence was ____ but hardly ____.

- A. admissable / irrefutable
- B. admissible / irrefutible
- C. admissible / irrefutable
- D. admissable / irrefutible

**Answer: C.** "Admissible" takes -ible and "irrefutable" takes -able.

**What makes it harder than a level 7:** The endings sound the same, and the two words need different ones.

**What stops it below 10:** No full rule separates -able from -ible, so the rest is recall.

**Tried to prove it too low:** Tried double prefixes. They follow a rule and are easier.

**Tried to prove it too high:** Two unlike endings in one sentence keep it above a 7.

##### Silent Letters

**Top level: 7** (first pass 8). Confidence: medium.

The court sent her a ____ for the records.

- A. subpeona
- B. suppoena
- C. subpoena
- D. supoena

**Answer: C.** "Subpoena" keeps a silent b and has "oe."

**Compared with a level 7:** It sits at level 7: the silent letter and the vowel order can both go wrong.

**What stops it below 10:** Words with harder silent letters, such as "chthonic," are ones a working adult rarely meets.

**Tried to prove it too low:** Looked above 7. Every candidate was obscure.

**Tried to prove it too high:** Once the b is known, only the vowels remain. Lowered.

### Current Grammar tags and skill map IDs

The map's own crosswalk was used as the base, and each Grammar question was read again. "One to one" means the tag and the ID cover the same skill.

**One to one**

- Commas After Introductory Parts: GRM-037
- Commas in Lists: GRM-036
- Comparative Forms: GRM-028
- Concision: GRM-050
- Faulty Predication: GRM-022
- Formal Register: GRM-052
- Parallel Structure: GRM-033, except the two questions listed under "Differences"
- Sentence Fragments: GRM-030
- Sentence Variety: GRM-053
- Subject-Verb Agreement: GRM-021
- Subjunctive Mood: GRM-054, except the question listed under "Differences"

**One tag, several IDs (the map splits the tag)**

- Clarity & Structure: GRM-031 (g1-9, g2-7 and g4-9) and GRM-029 (g3-1). It matches neither clarity skill, GRM-051 or GRM-058.
- Modifier Placement: GRM-031 (ge26, ge29 and ge30) and GRM-032 (ge25, ge27, ge28, gx13, gx14, gx15 and gx31). Seven of its 10 questions are about dangling modifiers.
- Pronoun Agreement & Reference: GRM-025 (ge8, ge10 and gx4), GRM-026 (ge7), GRM-023 (ge9), GRM-024 (ge12, gx6 and gx27) and GRM-027 (ge11)
- Pronoun Case: GRM-023 (g1-1, g1-10, g2-1 and g5-12) and GRM-024 (g1-14, g3-15 and g5-7)
- Punctuation: GRM-009, GRM-011, GRM-039, GRM-043, GRM-044, GRM-056, GRM-057 and GRM-060
- Run-ons & Comma Splices: GRM-035, GRM-038, GRM-043 and GRM-056
- Semicolons & Colons: GRM-043 (g3-11 and g5-11), GRM-044 (g3-3) and GRM-056 with GRM-043 (g5-1)
- Verb Tense Consistency: GRM-019 and GRM-020 in the map. All 10 questions test the choice of tense, and none tests irregular forms, so in practice it is GRM-020 only.

**Several tags, one ID (the map merges the tags)**

- GRM-020 takes Verb Tense Consistency and Sequence of Tense.
- GRM-009 takes Apostrophes and part of Punctuation.
- GRM-023 and GRM-024 take Pronoun Case and part of Pronoun Agreement & Reference.
- GRM-026 takes Ambiguous Pronouns and part of Pronoun Agreement & Reference.
- GRM-027 takes That vs. Which and part of Pronoun Agreement & Reference.
- GRM-029 takes Faulty Comparison and part of Clarity & Structure.
- GRM-031 takes part of Modifier Placement and most of Clarity & Structure.
- GRM-032 takes Dangling Modifiers and most of Modifier Placement.
- GRM-039 takes Comma Usage and part of Punctuation. Comma Usage is narrower than its name: all four questions are about extra information.
- GRM-043 takes parts of Punctuation, Run-ons & Comma Splices and Semicolons & Colons.
- GRM-044 takes parts of Punctuation and Semicolons & Colons.
- GRM-056 takes parts of Punctuation, Run-ons & Comma Splices and Semicolons & Colons.

**No ID**

- Word Usage (g1-7, g2-9 and g2-11). The map sends it to the later Word Choice map.

**Differences from the map's crosswalk, for a later decision**

- gx32 is tagged Parallel Structure but compares salaries with teachers. That is a faulty comparison (GRM-029).
- g1-11 is tagged Parallel Structure but turns on "interested in," an idiomatic preposition.
- g5-5 is tagged Subjunctive Mood but tests a conditional ("If the committee had reviewed"), close to ge17, which is tagged Verb Tense Consistency.
- wx1 (its and it's) is a Word Choice question that tests GRM-011, and wx3 (lie and lay) is one that tests GRM-019. The map's crosswalk covers only Grammar tags, so it does not list them.

**IDs with no current Grammar tag:** 27, listed in the map under "New skills with no old tag."

## Part 3: Why repeats show the same questions

### How questions are picked

This code in js/app.js picks each question:

```js
function nearestLessonQuestion(cat, sub, target, usedIds){
  const candidates = LESSON_POOL.filter(function(q){
    return q.category === cat && q.sub === sub && !usedIds[q.id];
  });
  if(!candidates.length) return null;
  let best = Infinity;
  candidates.forEach(function(q){
    const dist = Math.abs(q.difficulty - target);
    if(dist < best) best = dist;
  });
  const tier = candidates.filter(function(q){ return Math.abs(q.difficulty - target) === best; });
  return tier[Math.floor(Math.random() * tier.length)];
}
```

**It does not look at past lessons.** `usedIds` starts empty in every lesson (`const usedIds = {};` in `drawQuestions`), so it only stops repeats inside one lesson. The pick is always the question closest to the learner's level, with a random choice only between ties. A level moves little from one lesson to the next, so the same closest questions win again.

Past lessons have one indirect effect. Each answer changes the skill's level and due date, which can change the order of skills in a mixed, category or group lesson. That is why mixed lessons repeat less. No code checks whether a question was seen before.

Lessons also do not check which questions the learner saw on the placement test.

### What a finished lesson saves

For each question, `finishLesson` saves:

```js
type:q.type, sub:q.sub, prompt:q.prompt, options:q.options,
correctIndex:q.correctIndex, explanation:q.explanation,
userIndex: a ? a.selectedIndex : null, isCorrect: a ? a.isCorrect : false
```

The question's ID, category and level are not saved. The lesson in progress has the ID (`sourceId`), but it is dropped when the lesson ends.

**Can past questions be identified reliably?** Only while their wording stays the same. All 423 prompts are different today, so matching on the exact prompt works now. It breaks when a prompt is edited, even by one character. That has already happened: commit a405c1c changed one capital letter in one prompt and added one comma to another. The options cannot be used in saved order, because most are shuffled. A lesson that is started and not finished never reaches the history.

### Test: one lesson, then 20 repeats

The real app code ran on a local server with made-up placement results: level 5 in every category, with each skill starting where its made-up answers put it. The made-up learner answered 85% of questions correctly, which is the app's own target. Each number is the average of 10 learners. A 5-minute lesson has 7 questions and a 2-minute lesson has 3. One full run for each lesson type was also done with real taps on an emulated iPhone, and it drew exactly the same questions as the scripted run.

**Repeats taken one after another**

| Lesson | Questions | From the lesson before | First repeat only | Lessons that were all repeats | Seen in any earlier lesson | Different questions seen in 21 lessons |
| --- | --- | --- | --- | --- | --- | --- |
| Mixed | 7 | 8% | 0% | 0% | 45% | 84.1 of 423 |
| Mixed | 3 | 2% | 0% | 0% | 18% | 52.1 of 423 |
| All Grammar | 7 | 15% | 0% | 0% | 66% | 54.2 of 155 |
| All Grammar | 3 | 5% | 0% | 0% | 39% | 39.4 of 155 |
| Commas group | 7 | 82% | 80% | 14% | 97% | 11.8 of 20 |
| Commas group | 3 | 72% | 67% | 37% | 92% | 7.7 of 20 |
| Commas in Lists | 7 | 99% | 91% | 91% | 100% | 7.7 of 8 |
| Commas in Lists | 3 | 86% | 83% | 61% | 97% | 4.8 of 8 |

**Repeats taken one day apart**

| Lesson | Questions | From the lesson before | Seen in any earlier lesson |
| --- | --- | --- | --- |
| Mixed | 7 | 0% | 48% |
| Mixed | 3 | 0% | 47% |
| All Grammar | 7 | 8% | 67% |
| All Grammar | 3 | 0% | 50% |
| Commas group | 7 | 82% | 97% |
| Commas group | 3 | 72% | 92% |
| Commas in Lists | 7 | 99% | 100% |
| Commas in Lists | 3 | 86% | 97% |

- Commas in Lists has only 8 questions, so a 7-question repeat must reuse at least 6 of them, or 86%. The rest of its repeats are avoidable.
- The Commas group has 20 questions. After one 7-question lesson 13 are unseen, so the first repeat could be entirely new. Most of it is not.
- In a mixed lesson, the lesson before is rarely repeated, but older questions come back often while hundreds stay unseen.

### Unseen questions available

This is for the 7-question lessons taken one after another. "Exact level" means the learner's level for that skill, rounded. Each number is an average, so it can be a fraction.

| Lesson | When | Unseen in total | At the exact level | Within 1 level | Within 2 levels |
| --- | --- | --- | --- | --- | --- |
| Mixed | After 1 lesson | 416.0 | 71.6 | 214.1 | 295.3 |
| Mixed | After 21 lessons | 338.9 | 32.6 | 138.9 | 221.3 |
| All Grammar | After 1 lesson | 148.0 | 25.2 | 66.0 | 99.7 |
| All Grammar | After 21 lessons | 100.8 | 4.6 | 27.6 | 56.4 |
| Commas group | After 1 lesson | 13.0 | 0.7 | 3.4 | 7.5 |
| Commas group | After 21 lessons | 8.2 | 0.0 | 0.7 | 3.0 |
| Commas in Lists | After 1 lesson | 1.0 | 0.0 | 0.0 | 0.4 |
| Commas in Lists | After 21 lessons | 0.3 | 0.0 | 0.0 | 0.0 |

### Proposed fix (not built)

1. Save each question's ID on the finished lesson. For older lessons, match on the exact prompt.
2. Build a list of when each question was last seen, from all saved lessons.
3. Choose the skill as today. Inside that skill, prefer questions never seen, and take the one closest to the learner's level.
4. When a skill has no unseen questions, use the one seen longest ago, with its options shuffled.
5. Leave out every question from the last lesson while the skill has any other. In a category or group lesson, try another skill in the same scope before using one from the last lesson.
6. If the scope is so small that nothing else is left, use the last lesson's questions, oldest first.

**The trade-off.** The rule puts new questions ahead of the right level. In a large pool the cost is small. In a small one it is large: in the Commas group after one lesson, 13 questions are unseen but only about 3 are within 1 level and about 7 are within 2. Later lessons would soon have to include questions 3 or more levels away, too easy or too hard.

That also affects scoring. `recordSkillAnswer` moves a level by the same amount whatever the question's level was. Many easy new questions would push the level up without real evidence, and many hard ones would push it down.

There are two ways to handle this:

- **Freshness first, as the rule says.** Simple, with almost no repeats until a pool runs out. Accept some questions far from the level.
- **Freshness first within 2 levels, then the oldest seen question near the level.** It stays closer to the level but repeats sooner. This bends the rule, so it is Dee's decision.

More questions near the learner's level is the lasting fix. No picking rule can make 8 questions feel like more.

**Shuffling options.** Grammar questions keep their option order today: `orig.type === "error" ? pairs : shuffle(pairs)`. Their first option is "NO CHANGE," which should stay first. Two things to handle:

- 150 of the 155 Grammar questions start with "NO CHANGE." The other three options could be shuffled. Five Sentence Variety questions (ge47, ge49, ge50, gx23 and gx24) have no "NO CHANGE," so all four could be.
- 18 Grammar explanations point to an option by position, such as "the last option." They would become wrong after a shuffle and need rewording first: ge27, ge28, ge32, ge33, ge34, ge46, ge47, ge48, ge49, ge50, gx13, gx22, gx23, gx24, gx25, gx29, g4-1 and g5-14.

**Decisions needed before building**

- Do questions seen on the placement test count as seen?
- Do questions answered in an unfinished lesson count as seen?
- Which of the two trade-offs above should the app follow?

## Part 4: Terms in explanations

Counted across all 423 explanations. A question counts once per term, however often the term appears. Uses with an everyday meaning were left out, such as "subject" meaning topic. Counts overlap, because "independent clause" also counts as "clause."

### Terms a skill map ID would teach

The map names few of these terms outright. Each match below is this audit's judgment of which skill covers the idea.

| Term | Questions | Skill map ID |
| --- | --- | --- |
| verb | 66 | GRM-003 |
| comma | 51 | GRM-036 to GRM-041 |
| clause (any kind) | 44 | GRM-016 |
| subject (including compound subject) | 41 | GRM-013 |
| phrase (any kind) | 27 | GRM-016 |
| noun | 20 | GRM-001 |
| plural | 19 | GRM-008 |
| semicolon | 18 | GRM-043 |
| independent clause | 17 | GRM-017 |
| singular | 16 | GRM-008 |
| modifier, modify, modifies | 16 | GRM-031 |
| dangling (dangles) | 16 | GRM-032 |
| pronoun | 13 | GRM-002 |
| nominative, subjective or objective case | 13 | GRM-023 |
| past, present or -ing tense in general | 13 | GRM-020 |
| parallel | 13 | GRM-033 |
| preposition or prepositional phrase | 12 | GRM-006 |
| agreement (agree, agrees) | 11 | GRM-021, GRM-025 |
| splice | 11 | GRM-056 |
| opening or introductory clause, phrase or opener | 11 | GRM-037 |
| complete sentence or main sentence | 10 | GRM-012 |
| possessive or possession | 9 | GRM-009 |
| fragment | 9 | GRM-030 |
| restrictive or nonrestrictive | 8 | GRM-018 |
| comparison | 8 | GRM-029 |
| conjunction (coordinating or subordinating) | 6 | GRM-007 |
| simple past | 6 | GRM-020 |
| present perfect | 6 | GRM-020 |
| base form or bare verb | 6 | GRM-019 |
| ambiguous or ambiguity (reference or placement) | 5 | GRM-026, GRM-058 |
| colon | 5 | GRM-044 |
| apostrophe | 4 | GRM-009 |
| past perfect | 4 | GRM-020 |
| question mark or period (the marks) | 4 | GRM-034, GRM-057 |
| register, colloquial or casual speech | 4 | GRM-052 |
| adjective | 3 | GRM-004 |
| essential or nonessential | 3 | GRM-018 |
| redundant | 3 | GRM-050 |
| subjunctive or indicative | 3 | GRM-054 |
| dependent clause | 2 | GRM-017 |
| adverb | 2 | GRM-005 |
| linking verb | 2 | GRM-003 |
| predicate | 2 | GRM-014 |
| relative pronoun or relative clause | 2 | GRM-018, GRM-027 |
| concise or concisely | 2 | GRM-050 |
| subordination | 2 | GRM-017, GRM-053 |
| contraction | 1 | GRM-010 |
| antecedent | 1 | GRM-026 |
| past participle | 1 | GRM-019 |
| superlative or degree | 1 | GRM-028 |
| run-on | 1 | GRM-035 |
| quotation marks | 1 | GRM-048, GRM-057 |
| appositive | 1 | GRM-039 |
| mixed construction | 1 | GRM-022 |

### Terms no skill teaches

These are not named in any skill entry in the map, and no entry clearly covers them. The last column gives the nearest place each could be added.

| Term | Questions | Nearest home | Question IDs |
| --- | --- | --- | --- |
| lookalike, confusable or near-homophone | 27 | later Word Choice and Vocabulary maps | wb1, wb2, wb3, wb4, wb5 and 22 more |
| silent letter | 20 | later Spelling map | wb10, wx6, sp21, sp22, sp23 and 15 more |
| Latin, Greek, French or Italian origin | 20 | later Vocabulary and Spelling maps | vc15, vc18, vc19, vc21, vc22 and 15 more |
| idiom or idiomatic | 17 | later Word Choice map | gx6, wb31, wb32, wb33, wb34 and 12 more |
| homophone or sound-alike | 16 | later Spelling map | wb6, wb9, vc30, sp11, sp12 and 11 more |
| vowel, consonant or syllable | 13 | later Spelling map | sp1, sp2, sp5, sp14, sp18 and 8 more |
| finite verb | 10 | GRM-019 or GRM-030 | ge35, ge36, ge37, ge38, ge39, ge40, gx17, gx18, gx19, gx31 |
| object (direct object, object of a verb or preposition) | 9 | GRM-014 or GRM-023 | ge2, ge10, ge43, gx6, gx20, wb7, wx3, g1-3, g1-6 |
| participle or participial phrase (not "past participle") | 7 | verbals (parked in the map) | ge22, ge23, ge38, ge40, gx18, gx19, g3-3 |
| prefix | 6 | later Vocabulary and Spelling maps | vc29, sp37, sp39, sx17, g4-10, g5-4 |
| gerund | 5 | verbals (parked in the map) | ge19, ge21, gx10, gx12, gx33 |
| absolute phrase or nominative absolute | 5 | GRM-032 | ge28, gx15, gx21, g1-2, g2-13 |
| active or passive | 5 | active and passive voice (parked in the map) | ge1, ge4, gx33, wb35, wb36 |
| infinitive | 4 | verbals (parked in the map) | ge21, ge23, gx11, gx12 |
| progressive | 4 | GRM-020 | ge15, gx3, gx8, gx28 |
| conditional or counterfactual | 4 | GRM-020 or GRM-054 | ge17, gx28, g2-4, g5-5 |
| countable, uncountable or mass noun | 4 | GRM-021 | wx2, g2-3, g4-13, g5-15 |
| noun phrase (including "noun clause") | 4 | GRM-016 | gx10, gx11, gx19, g4-4 |
| compound (subject or predicate) | 4 | GRM-013 or GRM-014 | ge9, ge24, gx1, gx26 |
| root (of a word) | 4 | later Vocabulary and Spelling maps | vc15, sp37, sx11, sx15 |
| inverted order | 3 | GRM-021 | ge6, gx26, g2-4 |
| elliptical comparison | 3 | GRM-023 | g1-1, g2-1, g5-12 |
| parenthetical (phrase or insertion) | 3 | GRM-021, GRM-024 or GRM-039 | ge5, g3-15, g5-7 |
| suffix | 3 | later Vocabulary and Spelling maps | sp1, sp35, sx18 |
| conjunctive adverb | 2 | GRM-043 | ge32, g5-1 |
| reflexive or intensifier | 2 | GRM-023 | ge9, ge10 |
| indirect speech, reporting verb or backshift | 2 | GRM-020 | ge14, gx9 |
| third person | 2 | GRM-021 or GRM-054 | g1-4, g3-10 |
| dialogue tag, attribution or frame sentence | 2 | GRM-048 or GRM-057 | ge45, gx22 |
| perfect aspect, future perfect | 2 | GRM-020 | ge19, gx28 |
| abstract noun | 1 | GRM-001 | ge21 |
| hypercorrection | 1 | later Word Choice map | g2-9 |
| verbal | 1 | verbals (parked in the map) | ge21 |
| complement (of a verb) | 1 | GRM-021 | gx3 |
| literary present | 1 | GRM-020 | ge18 |
| collective noun | 1 | GRM-021 or GRM-025 | g1-3 |
| quantifier | 1 | GRM-021 | g2-12 |
| modal verb | 1 | GRM-003 | g5-6 |
| transitional opener | 1 | transitions (parked in the map) | ge34 |
| collocation | 1 | later Word Choice map | g4-2 |

## Noticed while reading (nothing was changed)

- **g5-5:** the explanation says the sentence "already states correctly" the form "had reviewed." The sentence says "would have reviewed," and "had reviewed" is the correction. The answer key is right and the explanation is wrong.
- **gx6:** "than whom" is a rare fixed phrase, so by the scale above its difficulty comes from an obscure rule. The explanation's reasoning is also doubtful.
- **g1-9:** all four options leave "Under pressure to hit the deadline" attached to "the report," so every version still has a modifier problem.
- **g2-10:** "was at the scene twenty minutes before the fire started" is acceptable to many careful readers, because "before" already gives the order. The question may have two right answers.
- Several level 10 bank questions use the same rule as a level 2 question. For example, g5-12 and g1-1 both test "than he."

## Limits of this audit

- The ratings in Part 2 are judgment. They have not been tested on learners or checked by an outside editor.
- The question levels in Part 1 are the levels stored in the app. This audit did not re-rate the 423 questions.
- The repeat test uses made-up learners who start around level 5. A learner at a very high or low level has fewer questions nearby and would see more repeats.
- The term list in Part 4 was built by searching for a list of terms and then checking the matches outside Grammar by eye. A term that was not on the list would be missed.
