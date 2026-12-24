/* Bloom lesson record checker. Run it from anywhere with:

     node tools/check-history.js

   It tests js/records.js against every question in js/data.js, retired ones
   included, and changes nothing. The app never loads this file. It prints one
   FAIL line per kind of problem and ends with exit code 1 if there are any.
   The record shapes and rules are in docs/storage-records.md. */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const ROOT = path.join(__dirname, "..");
function stop(message){
  console.log("FAIL  " + message);
  process.exit(1);
}

let questions, records;
try{
  const source = fs.readFileSync(path.join(ROOT, "js/data.js"), "utf8");
  // Through JSON, so every value is an ordinary one, as it is in storage.
  questions = JSON.parse(vm.runInNewContext(source + "\n;JSON.stringify(PLACEMENT_POOL.concat(GRAMMAR_BANK));", {}, { filename: "js/data.js" }));
}catch(e){ stop("Could not read the questions in js/data.js: " + e.message); }
try{ records = require(path.join(ROOT, "js/records.js")).create(questions); }
catch(e){ stop("Could not load js/records.js: " + e.message); }

/* ---- reporting: the first example of each problem, and how many ---- */
const problems = new Map();
let tests = 0;
function check(ok, message, example){
  tests++;
  if(ok) return;
  const p = problems.get(message) || { count:0, example:example };
  p.count++;
  problems.set(message, p);
}
function attempt(fn){
  try{ return fn(); }catch(e){ return { crashed: e.message }; }
}
function equal(a, b){
  try{ assert.deepStrictEqual(a, b); return true; }catch(e){ return false; }
}
function copy(v){ return JSON.parse(JSON.stringify(v)); }

/* ---- a full entry, as finishLesson in js/app.js saves it ---- */
function fullEntry(q, order, userIndex){
  const correctIndex = order.indexOf(q.correctIndex);
  return {
    type: q.type, sub: q.sub, prompt: q.prompt, options: order.map(function(from){ return q.options[from]; }),
    correctIndex: correctIndex, explanation: q.explanation,
    userIndex: userIndex, isCorrect: userIndex === correctIndex,
    sourceId: q.id, order: order.slice()
  };
}
// Every order of the choices. Lessons now keep "NO CHANGE" first, but earlier
// versions could put it anywhere, and those lessons are still in histories.
function allOrders(list){
  if(list.length < 2) return [list];
  const out = [];
  list.forEach(function(x, i){
    allOrders(list.slice(0, i).concat(list.slice(i + 1))).forEach(function(rest){ out.push([x].concat(rest)); });
  });
  return out;
}

const SHORT_FIELDS = ["recordVersion", "type", "sub", "correctIndex", "userIndex", "isCorrect", "sourceId", "order"].sort();
function isShort(entry){ return !!entry && equal(Object.keys(entry).sort(), SHORT_FIELDS) && entry.recordVersion === 2; }

/* ---- 1. every question, order and answer goes there and back ---- */
let roundTrips = 0;
if(!questions.length) stop("js/data.js holds no questions.");
questions.forEach(function(q){
  allOrders(q.options.map(function(_, i){ return i; })).forEach(function(order){
    [null].concat(order.map(function(_, i){ return i; })).forEach(function(userIndex){
      const full = fullEntry(q, order, userIndex);
      const before = copy(full);
      const where = q.id + ", order " + order.join("");
      const short = attempt(function(){ return records.shorten(full); });
      check(isShort(short), "A full entry was not shortened to exactly the short fields.", where);
      check(equal(full, before), "Shortening changed the full entry it was given.", where);
      const stored = isShort(short) ? copy(short) : short;
      const back = attempt(function(){ return records.read(stored); });
      check(equal(back, before), "A shortened entry did not read back identical.", where);
      check(equal(stored, isShort(short) ? copy(short) : short), "Reading changed the short entry it was given.", where);
      check(attempt(function(){ return records.read(full); }) === full, "A full entry was not returned exactly as stored.", where);
      roundTrips++;
    });
  });
});

/* ---- 2. every unreadable case, on every question ---- */
questions.forEach(function(q){
  const count = q.options.length;
  const order = q.options.map(function(_, i){ return (i + 1) % count; });
  const good = copy(records.shorten(fullEntry(q, order, 0)));
  if(!check2(isShort(good) && records.read(good), q.id)) return;
  function bad(what, change){
    const entry = copy(good);
    change(entry);
    check(attempt(function(){ return records.read(entry); }) === null, "An entry was read that should be unreadable: " + what + ".", q.id);
    check(attempt(function(){ return records.shorten(entry); }) === entry, "Shortening did not leave a damaged entry alone: " + what + ".", q.id);
  }
  bad("ID missing", function(e){ delete e.sourceId; });
  bad("ID null", function(e){ e.sourceId = null; });
  bad("ID unknown", function(e){ e.sourceId = "no-such-id"; });
  bad("ID that is a built-in name", function(e){ e.sourceId = "constructor"; });
  bad("recordVersion missing", function(e){ delete e.recordVersion; });
  bad("recordVersion 1", function(e){ e.recordVersion = 1; });
  bad("recordVersion 3", function(e){ e.recordVersion = 3; });
  bad("recordVersion as text", function(e){ e.recordVersion = "2"; });
  bad("order missing", function(e){ delete e.order; });
  bad("order null", function(e){ e.order = null; });
  bad("order not a list", function(e){ e.order = "1230"; });
  bad("order too short", function(e){ e.order.pop(); });
  bad("order too long", function(e){ e.order.push(0); });
  bad("order with a repeat", function(e){ const at = (e.correctIndex + 1) % count; e.order[at] = e.order[e.correctIndex]; });
  bad("order out of range", function(e){ e.order[(e.correctIndex + 1) % count] = count; });
  bad("order with text", function(e){ const at = (e.correctIndex + 1) % count; e.order[at] = String(e.order[at]); });
  bad("answer key that doesn't match the order", function(e){ e.correctIndex = (e.correctIndex + 1) % count; });
  bad("answer key missing", function(e){ delete e.correctIndex; });
  bad("answer key as text", function(e){ e.correctIndex = String(e.correctIndex); });
  bad("answer key out of range", function(e){ e.correctIndex = count; });
  bad("picked answer missing", function(e){ delete e.userIndex; });
  bad("picked answer out of range", function(e){ e.userIndex = count; });
  bad("picked answer below zero", function(e){ e.userIndex = -1; });
  bad("picked answer not whole", function(e){ e.userIndex = 0.5; });
  bad("picked answer as text", function(e){ e.userIndex = "0"; });

  /* ---- 3. a full entry the short form can't reproduce stays full ---- */
  function staysFull(what, change){
    const entry = fullEntry(q, order, 0);
    change(entry);
    const before = copy(entry);
    const out = attempt(function(){ return records.shorten(entry); });
    check(out === entry && equal(copy(entry), before), "A full entry did not stay full: " + what + ".", q.id);
  }
  staysFull("changed prompt", function(e){ e.prompt += " "; });
  staysFull("changed choice", function(e){ e.options[count - 1] += "x"; });
  staysFull("choices in another order", function(e){ e.options.reverse(); });
  staysFull("changed explanation", function(e){ e.explanation = "Old wording."; });
  staysFull("changed answer key", function(e){ e.correctIndex = (e.correctIndex + 1) % count; });
  staysFull("ID of an unknown question", function(e){ e.sourceId = "no-such-id"; });
  staysFull("no ID or order, as in the oldest lessons", function(e){ delete e.sourceId; delete e.order; });
  staysFull("ID and order null", function(e){ e.sourceId = null; e.order = null; });
  staysFull("a field the short form has no place for", function(e){ e.passage = "Text"; });
});
function check2(ok, id){ check(ok, "A good entry could not be prepared for the damage tests.", id); return ok; }

/* ---- 4. things that are not entries at all ---- */
[null, undefined, 0, "", "text", true, [], [1], {}].forEach(function(v){
  const name = JSON.stringify(v) || "undefined";
  check(attempt(function(){ return records.read(v); }) === null, "Something that is not an entry was read.", name);
  check(attempt(function(){ return records.shorten(v); }) === v, "Something that is not an entry was changed by shortening.", name);
});

problems.forEach(function(p, message){
  console.log("FAIL  " + message + " First example: " + p.example + ". Times: " + p.count + ".");
});
console.log(problems.size
  ? "\n" + problems.size + (problems.size === 1 ? " kind" : " kinds") + " of problem found."
  : "PASS  " + questions.length + " questions, " + roundTrips + " entries shortened and read back the same, " + tests + " tests in all.");
process.exitCode = problems.size ? 1 : 0;
