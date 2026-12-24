# Skill map: grammar and punctuation (draft)

Status: draft for Dee's review, revised with the decisions of Dec 2, 2026. The app does not read this file. Since Dec 24, 2026, grammar questions in js/data.js carry these IDs in a `skillId` field, which the app does not use yet.

Category: **Grammar and Punctuation**. The seven groups below are Sections inside it. Hierarchy: Category > Section > Module > Part. Word Choice, Vocabulary and Spelling will be separate categories with a separate, lighter map later; they are not mapped here.

**How IDs work.** Each skill has a permanent ID (GRM-001, GRM-002 and so on). An ID is never renumbered or reused once saved records use it. The number only shows when the ID was created, not teaching order or section, because order can change. Entries are listed in teaching order, so ID numbers are not always in sequence. Loops, rungs and exercises inside a skill do not get IDs.

**Saved records today.** Saved lesson records currently key on the old tag names, in the form "category::sub-skill" (`skillKey` in js/app.js, for example `error::Subject-Verb Agreement`). This map does not change that. Migrating saved records is a separate, later run.

**Foundation.** A skill is foundation if (a) at least one other skill lists it under Prerequisites, or (b) it is on the most-common-writing-errors list or in a standard core grammar sequence, even with no dependents. Foundation skills are always taught in full, and the coverage tracker flags any that are left out. Test (a) is computed from the prerequisite links, recomputed Dec 3, 2026 after the link review. Test (b) is provisional until checked against a real writing textbook. The "Draws on" field is not used for this. Values: yes (test a), provisional (test b only), no. The clauses (GRM-016 to GRM-018) stay yes.

**AP baseline.** The baseline is the AP Stylebook 58th edition (2026-2028) as reported by public sources. Recheck when a new edition appears; AP can change rules mid-edition online. Each skill has a "Style standard" field (AP default unless an exception is named) and an "AP status" field: confirmed from public sources, Dec 2026; partly confirmed; unconfirmed; or not AP-specific.

**Foundation test-out rule (decided Dec 2, 2026).** A foundation skill is never skipped on a short check. It can be tested out only through the full mastery rule, which stops early once the evidence is clear. A tested-out skill gets an early first review. Placement results never count as a test-out. Non-foundation skills can be skipped on a short check. The full lesson always sits behind both. Warm-up answers feed the starting-level estimate but never count toward mastery.

**Starting levels (decided Dec 3, 2026).** The first-time module warm-up plus an evidence-weighted estimate sets starting levels. Placement gives a starting guess whose strength depends on how closely the old tag matches the skill; warm-up answers update it. Details will be recorded in the Decisions Log.

**Wrong-answer feedback convention (for later builds, decided Dec 3, 2026).** When a learner picks an answer that another style allows: "That's correct in another style, but Bloom practices this one."

## Index

**Section 1. Parts of speech**

- GRM-001 · Nouns: common and proper · Parts of speech (quick checks)
- GRM-002 · Pronouns: what a pronoun is · Parts of speech (quick checks)
- GRM-003 · Verbs: action, linking and helping · Parts of speech (quick checks)
- GRM-004 · Adjectives · Parts of speech (quick checks)
- GRM-005 · Adverbs · Parts of speech (quick checks)
- GRM-006 · Prepositions · Parts of speech (quick checks)
- GRM-007 · Conjunctions · Parts of speech (quick checks)

**Section 2. Plurals, possessives and apostrophes**

- GRM-008 · Plurals, including irregular plurals · Plurals, possessives and apostrophes
- GRM-009 · Possessives · Plurals, possessives and apostrophes
- GRM-010 · Contractions · Plurals, possessives and apostrophes
- GRM-011 · Its and it's · Plurals, possessives and apostrophes

**Section 3. The sentence**

- GRM-012 · What makes a complete sentence (simple version) · Complete sentences
- GRM-013 · Subject · Subject and predicate
- GRM-014 · Predicate · Subject and predicate
- GRM-015 · Capitalization part 1: first words, proper versus common nouns · Capitalization part 1
- GRM-016 · Phrases versus clauses · Clauses (foundation module)
- GRM-017 · Independent versus dependent clauses · Clauses (foundation module)
- GRM-018 · Restrictive versus nonrestrictive clauses · Clauses (foundation module)

**Section 4. Making the parts fit**

- GRM-019 · Verb forms, including irregular verbs · Verb tense (basic; taught before agreement)
- GRM-020 · Verb tense consistency · Verb tense (basic; taught before agreement)
- GRM-021 · Subject-verb agreement · Subject-verb agreement
- GRM-022 · Faulty predication · Faulty predication (short)
- GRM-023 · Pronoun case: I or me (subject and object pronouns) · Pronoun case
- GRM-024 · Who and whom · Pronoun case
- GRM-025 · Pronoun agreement · Pronoun agreement and reference
- GRM-026 · Pronoun reference, including ambiguous pronouns · Pronoun agreement and reference
- GRM-027 · That versus which · That versus which
- GRM-028 · Comparative and superlative forms · Comparatives and faulty comparisons
- GRM-029 · Faulty comparisons · Comparatives and faulty comparisons

**Section 5. Bigger sentences**

- GRM-030 · Sentence fragments · Fragments
- GRM-031 · Misplaced modifiers · Modifier placement and dangling modifiers
- GRM-032 · Dangling modifiers · Modifier placement and dangling modifiers
- GRM-033 · Parallel structure · Parallel structure

**Section 6. Punctuation**

- GRM-034 · End marks · Ending a sentence
- GRM-035 · Run-ons · Ending a sentence
- GRM-056 · Comma splices · Ending a sentence
- GRM-036 · Commas in lists · Commas
- GRM-037 · Commas after introductory parts · Commas
- GRM-038 · Commas joining two sentences · Commas
- GRM-039 · Commas for extra information, including appositives · Commas
- GRM-040 · Commas in direct address · Commas
- GRM-041 · Commas between back-to-back adjectives · Commas
- GRM-043 · Semicolons, including in lists · Semicolons and colons
- GRM-044 · Colons, including before lists · Semicolons and colons
- GRM-045 · Hyphens, including hyphenated compounds like "well-known" · Dashes, hyphens, parentheses and brackets
- GRM-046 · Dashes: en dash (ranges) · Dashes, hyphens, parentheses and brackets
- GRM-059 · Dashes: em dash (breaks in thought and asides) · Dashes, hyphens, parentheses and brackets
- GRM-047 · Parentheses and brackets · Dashes, hyphens, parentheses and brackets
- GRM-048 · Quotation marks: exact words, including a quote within a quote · Quotation marks
- GRM-057 · Quotation marks: where other punctuation goes · Quotation marks
- GRM-060 · Improper punctuation · Improper punctuation

**Section 7. Style**

- GRM-050 · Concision · Style
- GRM-051 · Clarity: vague or unclear words · Style
- GRM-058 · Clarity: confusing sentence structure · Style
- GRM-052 · Formal register · Style
- GRM-053 · Sentence variety · Style
- GRM-054 · Subjunctive mood · Style
- GRM-055 · Capitalization part 2: job titles, headlines, titles of works · Style

## Entries

### Section 1. Parts of speech

#### GRM-001 · Nouns: common and proper
- ID: GRM-001
- Name: Nouns: common and proper
- Type: skill
- Category: Grammar and Punctuation
- Section: Parts of speech
- Module: Parts of speech (quick checks)
- Part: Nouns and pronouns
- Prerequisites: none
- Easily confused partners: none
- Foundation: yes (test a: listed as a prerequisite by GRM-002, GRM-004, GRM-006, GRM-008, GRM-009, GRM-012, GRM-013, GRM-015, GRM-036, GRM-040; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "nouns (common and proper) and pronouns".

#### GRM-002 · Pronouns: what a pronoun is
- ID: GRM-002
- Name: Pronouns: what a pronoun is
- Type: skill
- Category: Grammar and Punctuation
- Section: Parts of speech
- Module: Parts of speech (quick checks)
- Part: Nouns and pronouns
- Prerequisites: GRM-001
- Easily confused partners: none
- Foundation: yes (test a: listed as a prerequisite by GRM-010, GRM-011, GRM-013, GRM-023, GRM-025; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "nouns (common and proper) and pronouns".

#### GRM-003 · Verbs: action, linking and helping
- ID: GRM-003
- Name: Verbs: action, linking and helping
- Type: skill
- Category: Grammar and Punctuation
- Section: Parts of speech
- Module: Parts of speech (quick checks)
- Part: Verbs
- Prerequisites: none
- Easily confused partners: none
- Foundation: yes (test a: listed as a prerequisite by GRM-005, GRM-010, GRM-012, GRM-014, GRM-019; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-004 · Adjectives
- ID: GRM-004
- Name: Adjectives
- Type: skill
- Category: Grammar and Punctuation
- Section: Parts of speech
- Module: Parts of speech (quick checks)
- Part: Adjectives and adverbs
- Prerequisites: GRM-001
- Easily confused partners: GRM-005 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-005, GRM-028, GRM-031, GRM-041, GRM-045; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "adjectives and adverbs".

#### GRM-005 · Adverbs
- ID: GRM-005
- Name: Adverbs
- Type: skill
- Category: Grammar and Punctuation
- Section: Parts of speech
- Module: Parts of speech (quick checks)
- Part: Adjectives and adverbs
- Prerequisites: GRM-003, GRM-004
- Easily confused partners: GRM-004 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-028, GRM-031; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "adjectives and adverbs".

#### GRM-006 · Prepositions
- ID: GRM-006
- Name: Prepositions
- Type: skill
- Category: Grammar and Punctuation
- Section: Parts of speech
- Module: Parts of speech (quick checks)
- Part: Prepositions and conjunctions
- Prerequisites: GRM-001
- Easily confused partners: GRM-007 (Dec 3, 2026 decision)
- Foundation: yes (test a: listed as a prerequisite by GRM-016; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "prepositions and conjunctions".

#### GRM-007 · Conjunctions
- ID: GRM-007
- Name: Conjunctions
- Type: skill
- Category: Grammar and Punctuation
- Section: Parts of speech
- Module: Parts of speech (quick checks)
- Part: Prepositions and conjunctions
- Prerequisites: none
- Easily confused partners: GRM-006 (Dec 3, 2026 decision)
- Foundation: yes (test a: listed as a prerequisite by GRM-017, GRM-033, GRM-038; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "prepositions and conjunctions".

### Section 2. Plurals, possessives and apostrophes

#### GRM-008 · Plurals, including irregular plurals
- ID: GRM-008
- Name: Plurals, including irregular plurals
- Type: skill
- Category: Grammar and Punctuation
- Section: Plurals, possessives and apostrophes
- Module: Plurals, possessives and apostrophes
- Part: Part 1: Plurals
- Prerequisites: GRM-001
- Easily confused partners: GRM-009 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-009; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-009 · Possessives
- ID: GRM-009
- Name: Possessives
- Type: skill
- Category: Grammar and Punctuation
- Section: Plurals, possessives and apostrophes
- Module: Plurals, possessives and apostrophes
- Part: Part 2: Possessives
- Prerequisites: GRM-001, GRM-008
- Easily confused partners: GRM-008 (added by Claude Code), GRM-011
- Foundation: yes (test a: listed as a prerequisite by GRM-011; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Punctuation; GB: Apostrophes
- Style standard: AP leads. Singular proper names ending in s take an apostrophe only (James' book). Singular common nouns ending in s always take 's (the witness's story); AP dropped the "next word begins with s" exception in 2017, so many college guides are out of date. Note: Chicago adds 's to names too.
- AP status: confirmed from public sources, Dec 2026
- Status: active

#### GRM-010 · Contractions
- ID: GRM-010
- Name: Contractions
- Type: skill
- Category: Grammar and Punctuation
- Section: Plurals, possessives and apostrophes
- Module: Plurals, possessives and apostrophes
- Part: Part 3: Contractions
- Prerequisites: GRM-002 (Dec 3, 2026 decision), GRM-003
- Easily confused partners: GRM-011
- Foundation: yes (test a: listed as a prerequisite by GRM-011; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "contractions including its and it's".

#### GRM-011 · Its and it's
- ID: GRM-011
- Name: Its and it's
- Type: skill
- Category: Grammar and Punctuation
- Section: Plurals, possessives and apostrophes
- Module: Plurals, possessives and apostrophes
- Part: Part 3: Contractions
- Prerequisites: GRM-002 (Dec 3, 2026 decision), GRM-009, GRM-010
- Easily confused partners: GRM-009, GRM-010
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Punctuation
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "contractions including its and it's".
- Note: The its/it's pair sits inside this one skill.

### Section 3. The sentence

#### GRM-012 · What makes a complete sentence (simple version)
- ID: GRM-012
- Name: What makes a complete sentence (simple version)
- Type: skill
- Category: Grammar and Punctuation
- Section: The sentence
- Module: Complete sentences
- Part: none
- Prerequisites: GRM-001, GRM-003
- Easily confused partners: none
- Foundation: yes (test a: listed as a prerequisite by GRM-013, GRM-015, GRM-030, GRM-034, GRM-044; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-013 · Subject
- ID: GRM-013
- Name: Subject
- Type: skill
- Category: Grammar and Punctuation
- Section: The sentence
- Module: Subject and predicate
- Part: none
- Prerequisites: GRM-001, GRM-002, GRM-012
- Easily confused partners: GRM-014 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-014, GRM-016, GRM-021, GRM-022, GRM-023, GRM-032; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-014 · Predicate
- ID: GRM-014
- Name: Predicate
- Type: skill
- Category: Grammar and Punctuation
- Section: The sentence
- Module: Subject and predicate
- Part: Includes the named part "Verb versus predicate"
- Prerequisites: GRM-003, GRM-013
- Easily confused partners: GRM-013 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-016, GRM-022; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Note: Taught from the start as the verb plus everything that goes with it. The difference between the verb and the predicate is a named part of the module, not a separate ID (decided Dec 2, 2026).

#### GRM-015 · Capitalization part 1: first words, proper versus common nouns
- ID: GRM-015
- Name: Capitalization part 1: first words, proper versus common nouns
- Type: skill
- Category: Grammar and Punctuation
- Section: The sentence
- Module: Capitalization part 1
- Part: none
- Prerequisites: GRM-001, GRM-012
- Easily confused partners: GRM-055 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-055; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-016 · Phrases versus clauses
- ID: GRM-016
- Name: Phrases versus clauses
- Type: skill
- Category: Grammar and Punctuation
- Section: The sentence
- Module: Clauses (foundation module)
- Part: Phrase versus clause
- Prerequisites: GRM-006 (Dec 3, 2026 decision), GRM-013, GRM-014
- Easily confused partners: none
- Foundation: yes (test a: listed as a prerequisite by GRM-017, GRM-031, GRM-033, GRM-037; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-017 · Independent versus dependent clauses
- ID: GRM-017
- Name: Independent versus dependent clauses
- Type: skill
- Category: Grammar and Punctuation
- Section: The sentence
- Module: Clauses (foundation module)
- Part: Independent versus dependent
- Prerequisites: GRM-007, GRM-016
- Easily confused partners: none
- Foundation: yes (test a: listed as a prerequisite by GRM-018, GRM-024, GRM-030, GRM-035, GRM-056, GRM-037, GRM-038, GRM-043, GRM-044, GRM-058, GRM-053; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-018 · Restrictive versus nonrestrictive clauses
- ID: GRM-018
- Name: Restrictive versus nonrestrictive clauses
- Type: skill
- Category: Grammar and Punctuation
- Section: The sentence
- Module: Clauses (foundation module)
- Part: Restrictive versus nonrestrictive
- Prerequisites: GRM-017
- Easily confused partners: GRM-027, GRM-039
- Foundation: yes (test a: listed as a prerequisite by GRM-027, GRM-039; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Note: The restrictive/nonrestrictive pair sits inside this skill; the comma side is GRM-039.

### Section 4. Making the parts fit

#### GRM-019 · Verb forms, including irregular verbs
- ID: GRM-019
- Name: Verb forms, including irregular verbs
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Verb tense (basic; taught before agreement)
- Part: Forms
- Prerequisites: GRM-003
- Easily confused partners: none
- Foundation: yes (test a: listed as a prerequisite by GRM-020, GRM-021, GRM-054; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Verb Tense Consistency
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "verb tense (forms including irregular verbs, and consistency)".

#### GRM-020 · Verb tense consistency
- ID: GRM-020
- Name: Verb tense consistency
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Verb tense (basic; taught before agreement)
- Part: Consistency
- Prerequisites: GRM-019
- Easily confused partners: none
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Verb Tense Consistency; GB: Sequence of Tense
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "verb tense (forms including irregular verbs, and consistency)".

#### GRM-021 · Subject-verb agreement
- ID: GRM-021
- Name: Subject-verb agreement
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Subject-verb agreement
- Part: none
- Prerequisites: GRM-013, GRM-019
- Easily confused partners: GRM-025 (Dec 3, 2026 decision)
- Foundation: yes (test a: listed as a prerequisite by GRM-025; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Subject-Verb Agreement; GB: Subject-Verb Agreement
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-022 · Faulty predication
- ID: GRM-022
- Name: Faulty predication
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Faulty predication (short)
- Part: none
- Prerequisites: GRM-013, GRM-014
- Easily confused partners: none
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): GB: Faulty Predication
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-023 · Pronoun case: I or me (subject and object pronouns)
- ID: GRM-023
- Name: Pronoun case: I or me (subject and object pronouns)
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Pronoun case
- Part: I or me
- Prerequisites: GRM-002, GRM-013
- Easily confused partners: GRM-024 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-024; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Pronoun Agreement & Reference; GB: Pronoun Case
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "pronoun case (I or me, who or whom)".

#### GRM-024 · Who and whom
- ID: GRM-024
- Name: Who and whom
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Pronoun case
- Part: Who or whom
- Prerequisites: GRM-017, GRM-023
- Easily confused partners: GRM-023 (added by Claude Code)
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Pronoun Agreement & Reference; GB: Pronoun Case
- Style standard: Teach the formal rule with a note that "who" is common in speech. Not an AP-specific rule; AP wording not found.
- AP status: unconfirmed
- Status: active
- Split: Split from "pronoun case (I or me, who or whom)".
- Note: The who/whom pair sits inside this skill.

#### GRM-025 · Pronoun agreement
- ID: GRM-025
- Name: Pronoun agreement
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Pronoun agreement and reference
- Part: Agreement
- Prerequisites: GRM-002, GRM-021
- Easily confused partners: GRM-021 (Dec 3, 2026 decision), GRM-026 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-026; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Pronoun Agreement & Reference
- Style standard: EXCEPTION (singular they). Common standard: singular they is acceptable, always use a person's stated pronouns, and rewording is the first choice in formal writing. AP allows it only in limited cases (the 2017 wording is confirmed; later wording is not). Google and Microsoft guides were not directly verified.
- AP status: partly confirmed
- Status: active
- Changed: Renamed from "Pronoun agreement and reference" to remove the overlap with GRM-026 (decided Dec 2, 2026). Agreement only: the pronoun matches its noun in number and person.

#### GRM-026 · Pronoun reference, including ambiguous pronouns
- ID: GRM-026
- Name: Pronoun reference, including ambiguous pronouns
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Pronoun agreement and reference
- Part: Reference, including ambiguous pronouns (full part)
- Prerequisites: GRM-025
- Easily confused partners: GRM-025 (added by Claude Code)
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Pronoun Agreement & Reference; GB: Ambiguous Pronouns
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Changed: Renamed from "Ambiguous pronouns" to remove the overlap with GRM-025 (decided Dec 2, 2026). Reference: it must be clear which noun the pronoun points to; ambiguous pronouns are part of this skill.

#### GRM-027 · That versus which
- ID: GRM-027
- Name: That versus which
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: That versus which
- Part: none
- Prerequisites: GRM-018
- Easily confused partners: GRM-018, GRM-039
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Pronoun Agreement & Reference; GB: That vs. Which
- Style standard: AP default (no known conflict)
- AP status: confirmed from public sources, Dec 2026
- Status: active
- Note: The that/which pair sits inside this skill. Linked to the comma "extra information" part (GRM-039).

#### GRM-028 · Comparative and superlative forms
- ID: GRM-028
- Name: Comparative and superlative forms
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Comparatives and faulty comparisons
- Part: Forms
- Prerequisites: GRM-004, GRM-005
- Easily confused partners: GRM-029 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-029; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): GB: Comparative Forms
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "comparatives and faulty comparisons".

#### GRM-029 · Faulty comparisons
- ID: GRM-029
- Name: Faulty comparisons
- Type: skill
- Category: Grammar and Punctuation
- Section: Making the parts fit
- Module: Comparatives and faulty comparisons
- Part: Faulty comparisons
- Prerequisites: GRM-028
- Easily confused partners: GRM-028 (added by Claude Code)
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): GB: Faulty Comparison; GB: Clarity & Structure
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "comparatives and faulty comparisons".

### Section 5. Bigger sentences

#### GRM-030 · Sentence fragments
- ID: GRM-030
- Name: Sentence fragments
- Type: skill
- Category: Grammar and Punctuation
- Section: Bigger sentences
- Module: Fragments
- Part: none
- Prerequisites: GRM-012, GRM-017
- Easily confused partners: GRM-035, GRM-056 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Sentence Fragments
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-031 · Misplaced modifiers
- ID: GRM-031
- Name: Misplaced modifiers
- Type: skill
- Category: Grammar and Punctuation
- Section: Bigger sentences
- Module: Modifier placement and dangling modifiers
- Part: Modifier placement
- Prerequisites: GRM-004, GRM-005, GRM-016
- Easily confused partners: GRM-032 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-032; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Modifier Placement; GB: Clarity & Structure
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "modifier placement and dangling modifiers".

#### GRM-032 · Dangling modifiers
- ID: GRM-032
- Name: Dangling modifiers
- Type: skill
- Category: Grammar and Punctuation
- Section: Bigger sentences
- Module: Modifier placement and dangling modifiers
- Part: Dangling modifiers
- Prerequisites: GRM-013 (Dec 3, 2026 decision), GRM-031; verbals (not in map yet)
- Easily confused partners: GRM-031 (added by Claude Code)
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Modifier Placement; GB: Dangling Modifiers
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Split: Split from "modifier placement and dangling modifiers".

#### GRM-033 · Parallel structure
- ID: GRM-033
- Name: Parallel structure
- Type: skill
- Category: Grammar and Punctuation
- Section: Bigger sentences
- Module: Parallel structure
- Part: none
- Prerequisites: GRM-007, GRM-016
- Easily confused partners: none
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Parallel Structure; GB: Parallel Structure
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

### Section 6. Punctuation

#### GRM-034 · End marks
- ID: GRM-034
- Name: End marks
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Ending a sentence
- Part: End marks
- Prerequisites: GRM-012
- Easily confused partners: none
- Foundation: yes (test a: listed as a prerequisite by GRM-035, GRM-056, GRM-048; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-035 · Run-ons
- ID: GRM-035
- Name: Run-ons
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Ending a sentence
- Part: Run-ons
- Prerequisites: GRM-017, GRM-034
- Easily confused partners: GRM-030, GRM-038, GRM-043, GRM-056 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Run-ons & Comma Splices
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Changed: Narrowed from "Run-ons and comma splices" (decided Dec 2, 2026). Comma splices are now GRM-056.

#### GRM-056 · Comma splices
- ID: GRM-056
- Name: Comma splices
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Ending a sentence
- Part: Comma splices
- Prerequisites: GRM-017 (added by Claude Code (revision)), GRM-034 (added by Claude Code (revision))
- Easily confused partners: GRM-030 (added by Claude Code (revision)), GRM-035 (added by Claude Code (revision)), GRM-038 (added by Claude Code (revision)), GRM-043 (added by Claude Code (revision))
- Foundation: provisional (test b only: on the most-common-writing-errors list, from an error study cited earlier, a secondary source; provisional until checked against a writing textbook)
- Replaces placement tag(s): Placement: Run-ons & Comma Splices; Placement: Punctuation; GB: Semicolons & Colons
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- New: New ID (Dec 2, 2026), split from GRM-035.

#### GRM-036 · Commas in lists
- ID: GRM-036
- Name: Commas in lists
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Commas
- Part: Part 1: Lists
- Prerequisites: GRM-001
- Easily confused partners: GRM-041 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-043; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Commas in Lists
- Style standard: EXCEPTION. The serial (Oxford) comma leads. AP omits it in a simple series but uses it when an item contains "and" or the series is complex. Reason: the common standard, also required by Google and Microsoft technical-writing guides, Chicago, APA and MLA. Practice questions test only clear errors, never the Oxford comma choice itself. The lesson names AP's way.
- AP status: confirmed from public sources, Dec 2026
- Status: active

#### GRM-037 · Commas after introductory parts
- ID: GRM-037
- Name: Commas after introductory parts
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Commas
- Part: Part 2: Introductory parts
- Prerequisites: GRM-016, GRM-017
- Easily confused partners: GRM-038 (Dec 3, 2026 decision)
- Foundation: provisional (test b only: on the most-common-writing-errors list, from an error study cited earlier, a secondary source; provisional until checked against a writing textbook)
- Replaces placement tag(s): Placement: Commas After Introductory Parts
- Style standard: AP default (no known conflict)
- AP status: partly confirmed
- Status: active

#### GRM-038 · Commas joining two sentences
- ID: GRM-038
- Name: Commas joining two sentences
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Commas
- Part: Part 3: Joining two sentences
- Prerequisites: GRM-007, GRM-017
- Easily confused partners: GRM-035, GRM-037 (Dec 3, 2026 decision), GRM-043, GRM-056 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Run-ons & Comma Splices
- Style standard: AP default (no known conflict)
- AP status: partly confirmed
- Status: active

#### GRM-039 · Commas for extra information, including appositives
- ID: GRM-039
- Name: Commas for extra information, including appositives
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Commas
- Part: Part 4: Extra information
- Prerequisites: GRM-018
- Easily confused partners: GRM-018, GRM-027, GRM-047 (added by Claude Code)
- Foundation: yes (test a: listed as a prerequisite by GRM-059, GRM-047; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Punctuation; GB: Comma Usage
- Style standard: AP default (no known conflict)
- AP status: partly confirmed
- Status: active

#### GRM-040 · Commas in direct address
- ID: GRM-040
- Name: Commas in direct address
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Commas
- Part: Light extras
- Prerequisites: GRM-001
- Easily confused partners: none
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: Standard grammar; AP-specific wording not found; no known conflict.
- AP status: unconfirmed
- Status: active
- Split: Split from "light extras (direct address, back-to-back adjectives)".

#### GRM-041 · Commas between back-to-back adjectives
- ID: GRM-041
- Name: Commas between back-to-back adjectives
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Commas
- Part: Light extras
- Prerequisites: GRM-004
- Easily confused partners: GRM-036 (added by Claude Code)
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: Standard grammar; AP-specific wording not found; no known conflict.
- AP status: unconfirmed
- Status: active
- Split: Split from "light extras (direct address, back-to-back adjectives)".

#### GRM-043 · Semicolons, including in lists
- ID: GRM-043
- Name: Semicolons, including in lists
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Semicolons and colons
- Part: Semicolons
- Prerequisites: GRM-017, GRM-036
- Easily confused partners: GRM-035, GRM-038, GRM-044 (added by Claude Code), GRM-056 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Run-ons & Comma Splices; Placement: Punctuation; GB: Semicolons & Colons
- Style standard: AP default (no known conflict)
- AP status: confirmed from public sources, Dec 2026
- Status: active
- Split: Split from "semicolons and colons, including lists".

#### GRM-044 · Colons, including before lists
- ID: GRM-044
- Name: Colons, including before lists
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Semicolons and colons
- Part: Colons
- Prerequisites: GRM-012, GRM-017
- Easily confused partners: GRM-043 (added by Claude Code), GRM-059 (Dec 3, 2026 decision)
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Punctuation; GB: Semicolons & Colons
- Style standard: AP leads on capitalization after a colon (capitalize a complete sentence or proper noun; lowercase a list or fragment; headlines always capitalize). EXCEPTION on the lead-in: teach a complete sentence before a colon that introduces a list (common standard; Chicago, APA, Google). AP may tolerate a fragment (unconfirmed). Note: Google lowercases after a colon.
- AP status: partly confirmed
- Status: active
- Split: Split from "semicolons and colons, including lists".

#### GRM-045 · Hyphens, including hyphenated compounds like "well-known"
- ID: GRM-045
- Name: Hyphens, including hyphenated compounds like "well-known"
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Dashes, hyphens, parentheses and brackets
- Part: Hyphens
- Prerequisites: GRM-004
- Easily confused partners: GRM-046, GRM-059 (added by Claude Code (revision))
- Foundation: yes (test a: listed as a prerequisite by GRM-046; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default, including the "commonly recognized phrase" carve-out and no hyphen after "very" or -ly adverbs.
- AP status: confirmed from public sources, Dec 2026
- Status: active
- Split: Split from "dashes, hyphens, parentheses and brackets".
- Note: Common standard: a hyphen joins words.

#### GRM-046 · Dashes: en dash (ranges)
- ID: GRM-046
- Name: Dashes: en dash (ranges)
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Dashes, hyphens, parentheses and brackets
- Part: Dashes
- Prerequisites: GRM-045 (added by Claude Code (revision))
- Easily confused partners: GRM-045, GRM-059 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: EXCEPTION. Common standard leads (en dash for ranges, no spaces). AP uses no en dash and uses a hyphen for ranges (Jan. 1-4).
- AP status: confirmed from public sources, Dec 2026
- Status: active
- Changed: Narrowed from "Dashes: en dash and em dash" (decided Dec 2, 2026). The em dash is now GRM-059. Prerequisite changed from GRM-039 to GRM-045.
- Split: Split from "dashes, hyphens, parentheses and brackets".
- Note: Common standard: an en dash for number and date ranges (March 3–5).

#### GRM-059 · Dashes: em dash (breaks in thought and asides)
- ID: GRM-059
- Name: Dashes: em dash (breaks in thought and asides)
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Dashes, hyphens, parentheses and brackets
- Part: Dashes
- Prerequisites: GRM-039 (added by Claude Code (revision))
- Easily confused partners: GRM-044 (Dec 3, 2026 decision), GRM-045 (added by Claude Code (revision)), GRM-046 (added by Claude Code (revision)), GRM-047 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: EXCEPTION. Common standard leads (no spaces around it). AP puts a space on both sides.
- AP status: confirmed from public sources, Dec 2026
- Status: active
- New: New ID (Dec 2, 2026), split from GRM-046.
- Note: Common standard: an em dash for breaks in thought, with no spaces around it.

#### GRM-047 · Parentheses and brackets
- ID: GRM-047
- Name: Parentheses and brackets
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Dashes, hyphens, parentheses and brackets
- Part: Parentheses and brackets
- Prerequisites: GRM-039
- Easily confused partners: GRM-039 (added by Claude Code), GRM-059 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: Parentheses follow AP (use sparingly). Brackets: EXCEPTION, common standard leads (editorial insertions inside quotes); AP discourages brackets (secondary sources only).
- AP status: partly confirmed
- Status: active
- Split: Split from "dashes, hyphens, parentheses and brackets".
- Note: Its dash partner moved from GRM-046 to GRM-059, because asides now belong to the em dash.

#### GRM-048 · Quotation marks: exact words, including a quote within a quote
- ID: GRM-048
- Name: Quotation marks: exact words, including a quote within a quote
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Quotation marks
- Part: Exact words
- Prerequisites: GRM-034
- Easily confused partners: GRM-057 (added by Claude Code (revision))
- Foundation: yes (test a: listed as a prerequisite by GRM-057; computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (periods and commas always inside; question marks and exclamation points inside only when part of the quote; dashes, semicolons and colons outside unless part of the quote; single quotes for a quote within a quote).
- AP status: confirmed from public sources, Dec 2026
- Status: active
- Changed: Narrowed from "Quotation marks, including a quote inside a quote and where other marks go" (decided Dec 2, 2026). Where other marks go is now GRM-057.

#### GRM-057 · Quotation marks: where other punctuation goes
- ID: GRM-057
- Name: Quotation marks: where other punctuation goes
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Quotation marks
- Part: Where other punctuation goes
- Prerequisites: GRM-048 (added by Claude Code (revision))
- Easily confused partners: GRM-048 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Punctuation
- Style standard: AP default (periods and commas always inside; question marks and exclamation points inside only when part of the quote; dashes, semicolons and colons outside unless part of the quote; single quotes for a quote within a quote).
- AP status: confirmed from public sources, Dec 2026
- Status: active
- New: New ID (Dec 2, 2026), split from GRM-048.

#### GRM-060 · Improper punctuation
- ID: GRM-060
- Name: Improper punctuation
- Type: skill
- Category: Grammar and Punctuation
- Section: Punctuation
- Module: Improper punctuation
- Part: none
- Prerequisites: none
- Draws on (not prerequisites): GRM-009, GRM-010, GRM-011, GRM-036, GRM-037, GRM-038, GRM-039, GRM-040, GRM-041, GRM-043, GRM-044, GRM-045, GRM-046, GRM-059, GRM-047, GRM-048, GRM-057 (added by Claude Code (revision))
- Easily confused partners: none
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Punctuation
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- New: New ID (Dec 2, 2026).
- Note: Spotting a mark that does not belong or is wrong, across all marks: commas, semicolons, colons, apostrophes, quotation marks, dashes, hyphens and parentheses. Questions cover only marks the learner has been taught. Cross-cutting, so it has no hard prerequisites. Practice should be steered toward the learner's weak marks, which needs per-question logging of which mark was involved (see Planned later builds).

Apostrophes in punctuation link back to Section 2 (GRM-009, GRM-010, GRM-011). No new skill.

### Section 7. Style

#### GRM-050 · Concision
- ID: GRM-050
- Name: Concision
- Type: skill
- Category: Grammar and Punctuation
- Section: Style
- Module: Style
- Part: Concision
- Prerequisites: none
- Easily confused partners: none
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): GB: Concision
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-051 · Clarity: vague or unclear words
- ID: GRM-051
- Name: Clarity: vague or unclear words
- Type: skill
- Category: Grammar and Punctuation
- Section: Style
- Module: Style
- Part: Clarity
- Prerequisites: none
- Easily confused partners: GRM-058 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- Changed: Narrowed from "Clarity" (decided Dec 2, 2026). Confusing sentence structure is now GRM-058.
- Note: Only parts with one stored right answer are testable. Subjective clarity, such as overall flow, stays out of the exercises.

#### GRM-058 · Clarity: confusing sentence structure
- ID: GRM-058
- Name: Clarity: confusing sentence structure
- Type: skill
- Category: Grammar and Punctuation
- Section: Style
- Module: Style
- Part: Clarity
- Prerequisites: GRM-017 (added by Claude Code (revision))
- Easily confused partners: GRM-051 (added by Claude Code (revision))
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active
- New: New ID (Dec 2, 2026), split from GRM-051.
- Note: Only parts with one stored right answer are testable. Subjective clarity, such as overall flow, stays out of the exercises.
- Open question: Boundary with concision (GRM-050) and sentence variety (GRM-053). To check against a textbook.

#### GRM-052 · Formal register
- ID: GRM-052
- Name: Formal register
- Type: skill
- Category: Grammar and Punctuation
- Section: Style
- Module: Style
- Part: Formal register
- Prerequisites: none
- Easily confused partners: none
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): GB: Formal Register
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-053 · Sentence variety
- ID: GRM-053
- Name: Sentence variety
- Type: skill
- Category: Grammar and Punctuation
- Section: Style
- Module: Style
- Part: Sentence variety
- Prerequisites: GRM-017
- Easily confused partners: none
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): Placement: Sentence Variety
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-054 · Subjunctive mood
- ID: GRM-054
- Name: Subjunctive mood
- Type: skill
- Category: Grammar and Punctuation
- Section: Style
- Module: Style
- Part: Subjunctive mood
- Prerequisites: GRM-019
- Easily confused partners: none
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): GB: Subjunctive Mood
- Style standard: AP default (no known conflict)
- AP status: not AP-specific
- Status: active

#### GRM-055 · Capitalization part 2: job titles, headlines, titles of works
- ID: GRM-055
- Name: Capitalization part 2: job titles, headlines, titles of works
- Type: skill
- Category: Grammar and Punctuation
- Section: Style
- Module: Style
- Part: Capitalization part 2
- Prerequisites: GRM-015
- Easily confused partners: GRM-015 (added by Claude Code)
- Foundation: no (computed from the links reviewed Dec 3, 2026)
- Replaces placement tag(s): none (new skill)
- Style standard: Job titles follow AP (capitalize formal titles directly before a name; lowercase alone or after a name). Headlines and headings use AP sentence case (first word after a colon capitalized in headlines). Titles of works: EXCEPTION. Title case, with italics for full-length works and quotation marks for shorter works (the common technical-writing standard: Google, Chicago; Microsoft's guide uses bold instead of italics and is the outlier). AP uses quotation marks for all titles and no italics, and since 2026 AP treats video game names the same way. AP title-case rule: capitalize principal words and any word of four or more letters; lowercase articles and words of three letters or fewer unless first or last. Capitalizing "to" in infinitives in titles is unconfirmed.
- AP status: confirmed from public sources, Dec 2026
- Status: active

## Mixed practice sections (no IDs)

These replace the retired entries GRM-042 and GRM-049. They are practice sections, not skills.

- **Comma mixed section.** Draws from the comma skills: GRM-036, GRM-037, GRM-038, GRM-039, GRM-040, GRM-041.
- **Punctuation mixed section**, built around easily confused marks. Draws from commas (GRM-036 to GRM-041), run-ons (GRM-035), comma splices (GRM-056), fragments (GRM-030), semicolons (GRM-043), colons (GRM-044), dashes (GRM-045, GRM-046, GRM-059) and quotation marks (GRM-048, GRM-057).

Rules for both:
- They draw only from skills the learner has started.
- Every answer counts only toward the skill it tests.
- They have no review schedule.
- They are optional suggestions, never gates.
- Mixed performance is logged separately (which rule applied, and which rule the learner picked if she missed), shown on its own line, and never blended into one skill's score.

## Retired IDs, never reuse

- GRM-042 · Commas: mixed practice (retired Dec 2, 2026; now a mixed practice section with no ID)
- GRM-049 · Punctuation: mixed practice (retired Dec 2, 2026; now a mixed practice section with no ID)

## Easily confused pairs

- Fragments and run-ons: GRM-030, GRM-035 and GRM-056
- Joining commas, comma splices and semicolons: GRM-038, GRM-056 and GRM-043 (run-ons, GRM-035, are linked to all three)
- Its and it's: inside GRM-011; also linked to GRM-009 and GRM-010
- That and which: inside GRM-027; also linked to GRM-018 and GRM-039
- Restrictive and nonrestrictive commas: GRM-018 and GRM-039
- Hyphen, en dash and em dash: GRM-045, GRM-046 and GRM-059, each a partner of the other two
- Who and whom: inside GRM-024; also linked to GRM-023
- Other pairs added by Claude Code are marked on each entry.

## Old tags and crosswalk

Tag count: 29 tag entries (11 placement plus 18 lesson bank), 27 distinct names, because Subject-Verb Agreement and Parallel Structure appear in both lists. ("GB" below means the lesson bank, GRAMMAR_BANK in js/data.js.)

Placement pool, Grammar category: 11 tags (99 questions). Subject-Verb Agreement (11); Pronoun Agreement & Reference (9); Verb Tense Consistency (10); Parallel Structure (11); Modifier Placement (10); Run-ons & Comma Splices (9); Sentence Fragments (7); Punctuation (9); Sentence Variety (7); Commas in Lists (8); Commas After Introductory Parts (8).

Lesson bank: 18 tag names (75 questions). Pronoun Case (7); Dangling Modifiers (5); Subject-Verb Agreement (3); Subjunctive Mood (5); That vs. Which (4); Parallel Structure (6); Word Usage (22: 3 Grammar, 19 Word Choice); Faulty Predication (2); Clarity & Structure (4); Sequence of Tense (2); Faulty Comparison (2); Comma Usage (4); Semicolons & Colons (4); Apostrophes (1); Comparative Forms (1); Ambiguous Pronouns (1); Concision (1); Formal Register (1).

This revision re-derived the crosswalk by reading each question under the tags that cover more than one skill.

### Old tag to new IDs

- Placement: Subject-Verb Agreement → GRM-021
- Placement: Pronoun Agreement & Reference → GRM-023, GRM-024, GRM-025, GRM-026, GRM-027 (was GRM-023, GRM-024, GRM-025, GRM-026)
  - By question: ge8, ge10, gx4 agreement (GRM-025); ge7 reference (GRM-026); ge9 I or me (GRM-023); ge12, gx27 who or whom (GRM-024; gx6 is retired); ge11 which (GRM-027).
- Placement: Verb Tense Consistency → GRM-019, GRM-020
- Placement: Parallel Structure → GRM-033
- Placement: Modifier Placement → GRM-031, GRM-032
- Placement: Run-ons & Comma Splices → GRM-035, GRM-056, GRM-038, GRM-043 (was GRM-035, GRM-038, GRM-043)
  - By question: ge33 run-on (GRM-035, with GRM-038 as its fix); ge31, ge32, ge35, ge46, gx5, gx16, gx17 comma splices (GRM-056); ge31, ge32, ge34, gx16 semicolon fixes (GRM-043).
- Placement: Sentence Fragments → GRM-030
- Placement: Punctuation → GRM-009, GRM-011, GRM-056, GRM-039, GRM-043, GRM-044, GRM-057, GRM-060 (was GRM-009, GRM-011, GRM-036, GRM-037, GRM-039, GRM-043, GRM-044, GRM-048, GRM-049)
  - By question: ge41 its/possessive (GRM-011, GRM-009); gx30 joint possession (GRM-009); ge42 restrictive clause with no commas (GRM-039); ge43, gx20 colon that does not belong (GRM-044, GRM-060); gx35 correct colon (GRM-044; it replaced gx21, now retired); ge44 comma splice fixed by a semicolon (GRM-056, GRM-043); ge45, gx22 where marks go with quotation marks (GRM-057).
- Placement: Sentence Variety → GRM-053
- Placement: Commas in Lists → GRM-036
- Placement: Commas After Introductory Parts → GRM-037
- GB: Pronoun Case → GRM-023, GRM-024
- GB: Dangling Modifiers → GRM-032
- GB: Subject-Verb Agreement → GRM-021
- GB: Subjunctive Mood → GRM-054
- GB: That vs. Which → GRM-027
- GB: Parallel Structure → GRM-033
- GB: Word Usage → NO HOME (flagged)
  - Moves to the later Word Choice map, including its 3 Grammar questions (g1-7, g2-9, g2-11). It does not get a grammar skill and gets no crosswalk mapping (decided Dec 3, 2026). Nothing is re-tagged.
- GB: Faulty Predication → GRM-022
- GB: Clarity & Structure → GRM-029, GRM-031 (was GRM-051)
  - Reviewed question by question on Dec 24, 2026 and confirmed; see docs/skill-tags.md. By question: g2-7, g3-24, g4-21 misplaced modifiers (GRM-031); g3-16 ambiguous comparison (GRM-029). Retired: g1-9 (GRM-031), g4-9 (GRM-031, replaced by g4-21) and g3-1 (GRM-029, replaced by g3-16). None tests vague words (GRM-051) or confusing structure in general (GRM-058).
- GB: Sequence of Tense → GRM-020
- GB: Faulty Comparison → GRM-029
- GB: Comma Usage → GRM-039 (was GRM-036, GRM-037, GRM-038, GRM-039, GRM-042)
  - By question: g2-17, g4-6, g4-14, g5-10 are all extra-information commas (GRM-039). g2-17 replaced g2-8, now retired.
- GB: Semicolons & Colons → GRM-056, GRM-043, GRM-044 (was GRM-043, GRM-044)
  - By question: g3-17 colon (GRM-044); g3-19, g5-20 semicolons in lists (GRM-043); g5-16 comma splice with "consequently" (GRM-056, GRM-043). They replaced g3-3, g3-11, g5-11 and g5-1, now retired.
- GB: Apostrophes → GRM-009 (was GRM-009, GRM-010, GRM-011)
  - By question: g3-6 "months' notice" (GRM-009).
- GB: Comparative Forms → GRM-028
- GB: Ambiguous Pronouns → GRM-026
- GB: Concision → GRM-050
- GB: Formal Register → GRM-052

### New skills with no old tag (flagged)

- GRM-001 · Nouns: common and proper
- GRM-002 · Pronouns: what a pronoun is
- GRM-003 · Verbs: action, linking and helping
- GRM-004 · Adjectives
- GRM-005 · Adverbs
- GRM-006 · Prepositions
- GRM-007 · Conjunctions
- GRM-008 · Plurals, including irregular plurals
- GRM-010 · Contractions
- GRM-012 · What makes a complete sentence (simple version)
- GRM-013 · Subject
- GRM-014 · Predicate
- GRM-015 · Capitalization part 1: first words, proper versus common nouns
- GRM-016 · Phrases versus clauses
- GRM-017 · Independent versus dependent clauses
- GRM-018 · Restrictive versus nonrestrictive clauses
- GRM-034 · End marks
- GRM-040 · Commas in direct address
- GRM-041 · Commas between back-to-back adjectives
- GRM-045 · Hyphens, including hyphenated compounds like "well-known"
- GRM-046 · Dashes: en dash (ranges)
- GRM-059 · Dashes: em dash (breaks in thought and asides)
- GRM-047 · Parentheses and brackets
- GRM-048 · Quotation marks: exact words, including a quote within a quote
- GRM-051 · Clarity: vague or unclear words
- GRM-058 · Clarity: confusing sentence structure
- GRM-055 · Capitalization part 2: job titles, headlines, titles of works

## Planned later builds (notes only; nothing built)

1. Add one new field to each grammar question holding the ID of the single skill it tests. Leave the old tags unchanged, so placement rotation, scoring and saved records are untouched. A skill's lesson starting level is seeded through the crosswalk from its old tag's placement reading.
2. Per-answer logging for mixed practice and for Improper punctuation (GRM-060): which mark was involved, which rule applied and which rule the learner picked.
3. Migrating saved lesson records that key on the old tag names is a separate, later run.

## Open placement questions (parked, not decided)

- Sentence types
- Verbals (GRM-032 dangling modifiers depends on these)
- Active versus passive voice
- Transitions
- AP numbers and abbreviations
- Numbers (Dec 3, 2026): AP leads. Spell out one through nine, use figures for 10 and above, ages always in figures, and the % sign with a numeral (Chicago spells out up to one hundred). No skill exists yet.
- Everyday formatting such as italics, bold and underlining (near GRM-055 Capitalization part 2). No skill exists yet.
- Verbals are needed by GRM-032 Dangling modifiers.
- The 2026 AP spelling and usage changes (healthcare as one word, all right, compose versus comprise) belong to the later Word Choice map, not this one.
- Style conformity sweep (Dec 3, 2026): 12 existing questions write numbers of 10 or more as words, where AP uses figures: ge26, wb44, wx26 and sx25 on the placement test, and g1-3 (also "sixty percent"), g1-4, g2-10, g2-12, g3-14, g4-2 and g5-11 (both now retired) and g5-15 in the lesson bank. Many explanations also use spaced dashes, while the lead standard has no spaces. Do this in the later skill-ID run, together with the numbers decision.

## Needs Dee's decision

1. Foundation versus quick checks (conflict): foundation skills are "taught in full, never a quick check", but parts of speech were decided as quick checks. Proposed resolution, for Dee to confirm: the quick check is the skip-ahead gate, and full teaching sits behind it. **Resolved Dec 3, 2026:** see "Foundation test-out rule". A foundation skill is never skipped on a short check.
2. AP versus common standard where they differ, apart from dashes (the only decided exception): the Oxford comma (GRM-036), headline capitalization (GRM-055) and numbers. **Resolved Dec 3, 2026:** see the "Style standard" field on each skill and "AP baseline"; numbers are parked (see Open placement questions).
3. Prerequisite and partner links are all still drafts. Links added or changed in this revision are marked "added by Claude Code (revision)"; first-draft partner links are marked "added by Claude Code". **Resolved Dec 3, 2026:** links reviewed and merged in PR #54.
4. Foundation test (a) is computed from the prerequisite links, so the yes/no values move when the links change. See the foundation counts for how many qualify. **Dec 3, 2026:** recomputed after 8 link changes.
5. Foundation test (b) is provisional until checked against a real writing textbook. The seeds GRM-037, GRM-056 and GRM-009 come from an error study cited earlier (a secondary source). No other candidates were added. **Still open (Dec 3, 2026):** the handbook comparison has not been done. Low risk, because adding a skill later uses a new ID.
6. Clarity boundary (GRM-051, GRM-058): where clarity stops and concision (GRM-050) and sentence variety (GRM-053) begin. To check against a textbook. **Still open (Dec 3, 2026):** the handbook comparison has not been done. Low risk, because adding a skill later uses a new ID.
7. Renames: GRM-025 becomes "Pronoun agreement" and GRM-026 becomes "Pronoun reference, including ambiguous pronouns", to remove the overlap. Confirm the wording. **Resolved Dec 2, 2026:** the renames are in the file.
8. Word Usage: its 3 Grammar questions (g1-7, g2-9, g2-11) are pending skill assignment. **Resolved Dec 3, 2026:** Word Usage, including these 3 questions, moves to the later Word Choice map.
9. Crosswalk by question content: GRAMMAR_BANK "Clarity & Structure" questions test misplaced modifiers and a faulty comparison, so the old tag maps to GRM-031 and GRM-029, not to clarity. As a result GRM-051 and GRM-058 have no old tag. Confirm. **Resolved Dec 3, 2026:** the mapping is marked PROVISIONAL, to be reviewed question by question in the later skill-ID run. **Done Dec 24, 2026:** the review confirmed it.
10. Placement "Pronoun Agreement & Reference" includes ge11 (which), so it now also maps to GRM-027. Confirm. **Resolved Dec 3, 2026:** keep ge11 mapped to GRM-027.
11. Starting levels: plan I.1 seeds a skill's starting level through the crosswalk from its old tag's placement reading. The skills with no old tag (listed in the crosswalk) have nothing to seed from. How should they start? **Resolved Dec 3, 2026:** see "Starting levels".

## Decisions behind this draft (Dec 2, 2026)

If anything here disagrees with the Decisions Log, the Decisions Log wins.

- IDs: no existing ID is renumbered or reused. New IDs GRM-056 to GRM-060 were assigned in a fixed order. GRM-042 and GRM-049 are retired.
- Splits: all 11 first-draft splits are kept. Parts of speech stay six skills. Nothing is merged.
- Run-ons (GRM-035) and comma splices (GRM-056) are separate skills.
- Quotation marks: exact words (GRM-048) and where other punctuation goes (GRM-057) are separate skills.
- Clarity: vague or unclear words (GRM-051) and confusing sentence structure (GRM-058) are separate skills; only answers with one stored right answer are tested.
- Dashes: the en dash (GRM-046) and em dash (GRM-059) are separate skills. The hyphen, en dash and em dash are confusable partners of each other.
- Improper punctuation (GRM-060) is one cross-cutting skill with no hard prerequisites.
- Dashes standard: teach the common standard first, then the AP exceptions (a deliberate exception to "teach one standard, AP", because dashes are common in everyday writing and emails).
- Mixed practice sections have no IDs and follow the rules in that section.
- Foundation: yes if another skill lists it as a prerequisite (test a) or it is on the most-common-errors list or in a standard core grammar sequence (test b). Foundation skills are always taught in full, and the coverage tracker flags any left out.
- Labels: one category, Grammar and Punctuation, with the seven groups as Sections (Category > Section > Module > Part). Word Choice, Vocabulary and Spelling get a separate, lighter map later.
- Predicate (GRM-014) is taught as the verb plus everything that goes with it, from the start.
- Pronoun agreement (GRM-025) and pronoun reference (GRM-026) stay separate, worded so they do not overlap.
- Capitalization part 1 (GRM-015) and part 2 (GRM-055) stay separate IDs.
- The old tag Word Usage stays out of this map.

## Spelling question rule (for the later Word Choice, Vocabulary and Spelling map)

- Rule: a spelling question needs a context sentence only when two or more of its options are real, correctly spelled words (sound-alikes such as "discreet" and "discrete"). In that case the sentence must point to exactly one of them. A word with no sound-alike needs no context sentence.
- Kept pairs (six questions in three pairs): sp11 and sx7 (stationery, stationary), sp13 and sx8 (compliment, complement), sp18 and sx9 (discrete, discreet). They stay because each question in a pair tests a different meaning and each has a clue.
- sp17 (capitol and capital) was fixed in this run: the sentence now says "under the dome of the state ______" so it points to the building.
- sx10 (complaisant and complacent) is borderline and passes.
- Idea for a later lesson: sound-alike words.
