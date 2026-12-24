# Storage report

Date: Dec 24, 2026. Based on main at `ae68fbc`. Read only: no saved data or format was changed for this report.

## Summary

- Each answer adds about 820 characters. About 80% of that is lesson history, mostly question text Bloom already has.
- Chromium refused a save after 6,384 answers (measured). An iPhone probably refuses at about 3,200 (estimated, not tested).
- Leaving question text out of the history could make the same space hold about 2.7 times as many answers (estimated).

## How it was measured

- Real app code, made-up data, Chromium 159 set to iPhone size. Not a real iPhone and not Safari.
- One 42-question placement test, then 40 mixed lessons of 14 questions (the 10-minute length), 560 answers.
- Sizes are in characters and include each item's name. Longer lessons cost slightly less per answer, shorter ones slightly more.

## Space used by each item

| Item | Size | Grows with |
| --- | --- | --- |
| `history` | 650 per answer, 9,104 per lesson | every finished lesson |
| `answerLog` | 167 per answer, 2,336 per lesson | every answer |
| `placementRecords` | 13,951 per test | every finished test |
| `activeLesson` | about 9,200 | only while a lesson is open |
| `lastLessonResult` | about 8,900 | replaced each lesson |
| `skillState` | 5,868 | stops at one entry per skill |
| `placementResult` | 2,557 | replaced each test |
| `categoryState`, `profile`, `moduleLevel` | about 300 together | fixed |

Together, `history` and `answerLog` add 817 characters per answer and 11,440 per lesson. The project scan measured about 917 per answer with a different mix of lessons.

### Inside one history answer

| Part | Characters |
| --- | --- |
| Explanation | 251 |
| Prompt | 113 |
| Choices | 95 |
| Skill name, type, right-answer position | 62 |
| Question ID, order shown, your pick, right or wrong | 68 |
| Share of the lesson's own details | 60 |

## What is stored twice

- **`lastLessonResult`** is an exact copy of the newest lesson in `history`.
- **Prompt, choices, explanation, skill name and type** in `history` repeat what is in js/data.js, once for every time a question is answered.
- **Order shown, pick and right or wrong** are in both `history` and `answerLog` for finished lessons. Only the log has them for a lesson that was quit, and only the log has the exact time, the difficulty and the aimed level.
- **Prompt and choices** in `placementRecords` (about 8,500 of the 13,951) repeat js/data.js. This is on purpose: it keeps a record true if a question is edited later.

## How many answers fit

| Limit | Answers | Basis |
| --- | --- | --- |
| Chromium, 5,242,870 characters | 6,384 | Measured |
| iPhone Safari, about 2,620,000 characters | about 3,200 (about 225 lessons of 14) | Estimated |
| Server backup, 4 MB | about 5,100 | Estimated |

- **Chromium:** the 40 real lessons were copied nine times under new lesson IDs, then real lessons ran until the browser itself refused a save. The warning appeared and Export held the lesson that storage had refused.
- **iPhone:** a WebKit engineer wrote in 2022 that Safari allows 5 MB and uses 2 bytes per character, so about 2.5 million characters ([bug 245479](https://bugs.webkit.org/show_bug.cgi?id=245479)). The estimate is that limit divided by 817. Newer versions may differ.
- **On an iPhone, storage would probably fill before the server limit is reached.**
- **Also in that bug:** early iOS 16 could clear everything a site had stored after a full-storage error. It is marked fixed. Bloom keeps only refused saves in memory, so it could not recover items the browser cleared by itself.

## How to trim

In order of value. Sizes after trimming are estimates.

### 1. Leave question text out of new history entries

Keep the question ID, order shown, pick and right or wrong. Look up the prompt, choices, explanation, skill name, type and right answer in js/data.js. That removes about 520 of the 817 characters, leaving about 300 per answer.

- **History:** look up by ID, then apply the saved order. Retired questions must stay in js/data.js, as they do now.
- **Cost:** an old lesson would show the current explanation, not the one seen that day. Under the ID rule, prompts and choices do not change under the same ID, except number and dash style.
- **Repeat tracking:** not affected. It uses the question ID and the time.

### 2. Convert old history entries the same way

- Convert an entry only if it has a question ID and an order, and its saved prompt and choices match js/data.js exactly.
- Leave every other entry as it is. Lessons saved before question IDs existed are matched by their text, so removing it would break repeat tracking for them.
- Write the shorter list in one save that replaces the old one, then read it back. If the save is refused, the old list is still there.

### 3. Stop saving `lastLessonResult`

Use the newest lesson in `history`. This saves about 8,900 characters once, not per answer. Keep reading the old item if a backup has it.

### What not to trim

- **`answerLog`:** it is the only record of quit lessons, and it drives repeat tracking.
- **`placementRecords`:** small unless the test is retaken often, and the copied text is there on purpose.
- **Old lessons:** deleting them would lose history.

## Keeping older backups working

- **Accept both shapes for good.** For each question, use the saved text if it is there. Look it up only if it is not.
- **Do not convert during Import.** Restore the file as it is, then convert as a separate step.
- **Backups made while storage was full** have the same format as any other. They can hold a half-done lesson, and answers in the log with no finished lesson. Trimming must never drop a log entry because its lesson is missing.
- **Such a backup may be too big to save again** on the same phone. Import then fails and puts the old progress back. Trimming the file's data in memory before saving would solve this, but only after a refused Import.
- **Raise the backup version** when the shorter shape ships. An older Bloom then says the file is from a newer version instead of showing blank questions.

## Not checked

- The real limit on an iPhone, in Safari or from the home screen.
- Whether iOS removes stored data by itself when the phone is low on space.
- The trimmed sizes. Nothing was trimmed.
