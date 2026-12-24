# How finished lessons are stored

Date: Dec 24, 2026.

Each finished lesson has a `questions` list with one entry per question. An entry can be full or short. **Bloom saves only full entries today.** It can already read short ones, so a later version can start saving them.

## Full entry

| Field | What it holds |
| --- | --- |
| `type`, `sub` | The kind of question and its skill tag |
| `prompt`, `options`, `explanation` | The text, with the choices in the order shown |
| `correctIndex` | Position on screen of the right choice |
| `userIndex` | Position on screen of the picked choice, or null |
| `isCorrect` | Whether the pick was right |
| `sourceId` | The question's ID in `js/data.js` |
| `order` | The original choice positions, in the order shown |

The oldest lessons have no `sourceId` or `order`. In some they are null.

## Short entry

It holds `recordVersion` (the number 2), `type`, `sub`, `correctIndex`, `userIndex`, `isCorrect`, `sourceId` and `order`. The prompt, choices and explanation come from `js/data.js`.

## Reading rules

`js/records.js` does the reading, for the app and for `tools/check-history.js`.

1. An entry with its own prompt and options is used exactly as stored.
2. A short entry gets its text from the question with that ID, retired questions included. The choices are put in `order`.
3. A short entry can't be read if any of these is true:
   - The ID is missing or unknown.
   - `recordVersion` is not 2.
   - `order` does not list each original position exactly once.
   - `order[correctIndex]` is not the question's answer key.
   - `userIndex` is neither null nor a position on screen.
4. For an entry that can't be read, lesson history keeps the question number, plus the skill and the result where they were saved. It says "This question's text is no longer available."

If `js/records.js` fails to load, the app still runs and shows full entries.

## Shortening rule

An entry is shortened only if reading it back gives every field unchanged. Otherwise it stays full. The app does not call this step yet.

## Never change a question under the same ID

A short entry has no text of its own. If its question changes, every saved lesson that used it changes too, or can't be read.

- **Never delete a question.** Retire it with `active:false`.
- **Never change its wording, choices, choice order or answer key.** Add a new ID instead.
- **A changed explanation** shows up in old lessons that hold short entries. `tools/check-questions.js` does not check for that.

`tools/check-questions.js` checks the first two rules, and `tools/check-history.js` checks the reading and shortening rules. Both run on every pull request.

## When the saved history is damaged

The list of finished lessons is saved under `history`. If that value is missing or null, there are no lessons. If it is not a list, or can't be read at all, the app treats it as empty and leaves it alone.

When the next lesson is finished, the damaged value is first saved as text under `historyDamaged`, and only then written over.

- Only the first damaged value is kept. A later one is not.
- If the copy can't be stored, the damaged value is not written over. The new lesson is held in memory, and Bloom shows its warning to export a backup. The file holds both.
- Export, Import and the upload carry `historyDamaged`. Reset all progress removes it.
- The app never reads it back. It is there so the lessons can be recovered by hand.

## Backup files

Export writes `backupVersion` 1. Import accepts 1 and 2 and refuses anything higher. Version 2 is reserved for files that may hold short entries. Import, Export and the upload to the server copy lesson entries without looking inside them.
