/* Bloom question checker. Run it from anywhere with:

     node tools/check-questions.js            compare with origin/main
     node tools/check-questions.js <commit>   compare with another commit

   It reads js/data.js and changes nothing. The app never loads this file.
   It prints one FAIL line per problem and ends with exit code 1 if there are
   any. The figures at the end are for information and never cause a failure. */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const DATA_FILE = "js/data.js";

// Reading Comprehension was removed (see docs/reading-removal.md). These are
// the only IDs allowed to disappear, and none of them may ever be used again.
const REMOVED_IDS = new Set();
for(let i = 1; i <= 50; i++) REMOVED_IDS.add("rc" + i);
const REMOVED_PASSAGE_IDS = new Set();
for(let i = 1; i <= 10; i++) REMOVED_PASSAGE_IDS.add("RP" + i);

const problems = [];
function fail(id, message){ problems.push(id + ": " + message); }
function stop(message){
  console.log("FAIL  " + message);
  process.exit(1);
}

function readQuestions(source, label){
  let lists;
  try{
    lists = vm.runInNewContext(source + "\n;[PLACEMENT_POOL, GRAMMAR_BANK];", {}, { filename: label });
  }catch(e){
    stop("Could not read the questions in " + label + ": " + e.message);
  }
  if(!Array.isArray(lists[0]) || !Array.isArray(lists[1])) stop("The question lists in " + label + " are not lists.");
  return Array.from(lists[0]).concat(Array.from(lists[1]));
}
function readCommit(commit){
  if(commit.charAt(0) === "-") stop('"' + commit + '" is not a commit.');
  try{
    return execFileSync("git", ["show", commit + ":" + DATA_FILE],
      { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
  }catch(e){
    stop('Could not read js/data.js at "' + commit + '", so the comparison did not run. Try "git fetch origin main" or name another commit.');
  }
}
function tidy(text){ return String(text).replace(/\s+/g, " ").trim(); }

/* ---- each question on its own ---- */
function checkQuestions(questions){
  const seen = new Set();
  questions.forEach(function(q, i){
    if(!q || typeof q.id !== "string" || !q.id.trim()){
      fail("Question number " + (i + 1), "it has no ID.");
      return;
    }
    if(seen.has(q.id)) fail(q.id, "this ID is used more than once.");
    seen.add(q.id);
    if(REMOVED_IDS.has(q.id)) fail(q.id, "this ID belonged to a removed Reading question and must not be reused.");
    if(REMOVED_PASSAGE_IDS.has(q.passageId)) fail(q.id, "its passage ID, " + q.passageId + ", belonged to a removed Reading passage and must not be reused.");

    const options = Array.isArray(q.options) ? q.options : [];
    const usable = options.filter(function(o){ return typeof o === "string" && o.trim(); });
    if(options.length !== 4 || usable.length !== 4 || new Set(usable.map(tidy)).size !== 4){
      fail(q.id, "it does not have four different choices.");
    }
    if(!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= options.length){
      fail(q.id, "its answer key (" + q.correctIndex + ") does not point to one of its choices.");
    }
    if(typeof q.explanation !== "string" || !q.explanation.trim()) fail(q.id, "its explanation is empty.");
  });
}

/* ---- compared with an earlier commit ---- */
function compare(questions, before, commit){
  const now = new Map();
  questions.forEach(function(q){ if(q && !now.has(q.id)) now.set(q.id, q); });
  before.forEach(function(old){
    const q = now.get(old.id);
    if(!q){
      if(!REMOVED_IDS.has(old.id)) fail(old.id, "it is in " + commit + " but has disappeared. Retire it with active:false instead.");
      return;
    }
    if(q.prompt !== old.prompt) fail(q.id, "its prompt is different from " + commit + ". Use a new ID.");
    const a = Array.from(old.options || []);
    const b = Array.from(q.options || []);
    if(JSON.stringify(a) !== JSON.stringify(b)){
      const sameSet = JSON.stringify(a.slice().sort()) === JSON.stringify(b.slice().sort());
      fail(q.id, sameSet
        ? "its choices are in a different order from " + commit + ". Put them back."
        : "its choices are different from " + commit + ". Use a new ID.");
    }
    if(q.correctIndex !== old.correctIndex) fail(q.id, "its answer key is different from " + commit + ". Use a new ID.");
  });
}

/* ---- figures only ---- */
// Tied choices share the credit. For "error" questions where a change is
// right, only the three changes are compared. Where "NO CHANGE" is right, it
// counts as long as the underlined words it stands for.
function printFigures(questions){
  const active = questions.filter(function(q){
    return q && q.active !== false && Array.isArray(q.options) && typeof q.options[q.correctIndex] === "string" &&
      q.options.every(function(o){ return typeof o === "string"; });
  });
  const offered = active.filter(function(q){ return q.type === "error" && q.options[0] === "NO CHANGE"; });
  const right = offered.filter(function(q){ return q.correctIndex === 0; });
  const groups = new Map();
  active.forEach(function(q){
    let name = String(q.type);
    let texts = q.options.slice();
    let key = q.correctIndex;
    if(q.type === "error"){
      if(q.options[0] !== "NO CHANGE") name = "error, NO CHANGE not offered";
      else if(key === 0){
        name = "error, NO CHANGE right";
        const underlined = /⟦([\s\S]*?)⟧/.exec(String(q.prompt));
        if(underlined) texts[0] = underlined[1];
      }else{
        name = "error, a change right";
        texts = texts.slice(1);
        key--;
      }
    }
    const lengths = texts.map(function(t){ return t.length; });
    const share = function(target){
      return lengths[key] === target ? 1 / lengths.filter(function(n){ return n === target; }).length : 0;
    };
    if(!groups.has(name)) groups.set(name, { n:0, chance:0, shortest:0, longest:0 });
    const g = groups.get(name);
    g.n++;
    g.chance += 1 / lengths.length;
    g.shortest += share(Math.min.apply(null, lengths));
    g.longest += share(Math.max.apply(null, lengths));
  });
  console.log("\nFor information only");
  console.log("Questions: " + questions.length + " in total, " + active.length + " active.");
  console.log('"NO CHANGE" is right in ' + right.length + " of the " + offered.length + " active questions that offer it.");
  console.log("\nHow often the shortest or longest choice is right (active questions):");
  const row = function(cells){ console.log(cells[0].padEnd(30) + cells.slice(1).map(function(c){ return c.padStart(10); }).join("")); };
  const pct = function(x, n){ return Math.round(100 * x / n) + "%"; };
  row(["Type", "Questions", "By chance", "Shortest", "Longest"]);
  groups.forEach(function(g, name){ row([name, String(g.n), pct(g.chance, g.n), pct(g.shortest, g.n), pct(g.longest, g.n)]); });
}

const commit = process.argv[2] || "origin/main";
let source;
try{ source = fs.readFileSync(path.join(ROOT, DATA_FILE), "utf8"); }
catch(e){ stop("Could not open js/data.js."); }
const questions = readQuestions(source, DATA_FILE);
const before = readQuestions(readCommit(commit), DATA_FILE + " at " + commit);

checkQuestions(questions);
compare(questions, before, commit);

problems.forEach(function(p){ console.log("FAIL  " + p); });
console.log(problems.length
  ? "\n" + problems.length + (problems.length === 1 ? " problem" : " problems") + " found."
  : "PASS  No problems found in " + questions.length + " questions, compared with " + commit + ".");
printFigures(questions);
process.exitCode = problems.length ? 1 : 0;
