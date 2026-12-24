# Reading Comprehension: removed questions

Date: Dec 24, 2026.

## What was removed

- 50 Reading Comprehension questions, `rc1` to `rc50`, and their 10 passages, `RP1` to `RP10`, were deleted from `js/data.js`.
- They were not in use. The placement test and lessons draw only from Grammar, Word Choice, Vocabulary and Spelling.
- The app code and CSS that show passages are still in place.

## Never reuse these IDs

`rc1` to `rc50` and `RP1` to `RP10` must never be given to another question or passage. `tools/check-questions.js` fails if one comes back.

## Where to find them

The last commit on main that has them is `a84cfaedf821cccb1eba521fa05b3c8462089c14`. This prints all 50, with their passages:

```
git show a84cfaedf821cccb1eba521fa05b3c8462089c14:js/data.js | sed -n '/Reading comprehension (50/,/Spelling (85)/p' | sed '$d'
```

## How to restore them

1. **Fix the answer giveaway first.** In 43 of the 50, the right choice is the longest one, so a learner could guess without reading. In 22, only the right choice has a comma, an apostrophe or a hyphen. The list is in docs/question-additions.md, under "For a later run."
2. Give every question and passage a new ID.
3. Paste them into `PLACEMENT_POOL` in `js/data.js`, just above the Spelling section. Only the first question of each passage holds its text, so keep each set together.
4. Pasting them in does not put them in the test. That also needs a Reading name in `CATEGORY_NAMES` in `js/data.js` and a number of questions in `PLACEMENT_DRAW_COUNTS` in `js/app.js`. Adding Reading would also change the length of the test and the results page, so plan it as its own change.
5. Run `node tools/check-questions.js`.
