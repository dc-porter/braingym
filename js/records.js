/* ---------------------------------------------------------------
   Bloom — lesson record reader
   A finished lesson keeps one entry per question. A full entry holds the
   question's own text. A short entry holds only the question's ID and the
   order its choices were shown in, and gets the text from js/data.js.
   Both shapes and the reading rules are in docs/storage-records.md.

   Loaded by index.html after data.js and before app.js, which works without
   this file: it then shows full entries only. In node:
     require("./js/records.js").create(questions)
   Nothing calls shorten() in the app yet. Bloom still saves full entries.
----------------------------------------------------------------*/
(function(){
  "use strict";

  const SHORT_VERSION = 2;

  function isObject(v){ return !!v && typeof v === "object" && !Array.isArray(v); }
  function isPosition(v, count){ return Number.isInteger(v) && v >= 0 && v < count; }
  function hasOwnText(entry){
    return isObject(entry) && typeof entry.prompt === "string" && Array.isArray(entry.options);
  }
  // The same fields with the same values. The order of the fields is ignored.
  function same(a, b){
    if(Array.isArray(a) && Array.isArray(b)){
      return a.length === b.length && a.every(function(v, i){ return same(v, b[i]); });
    }
    if(isObject(a) && isObject(b)){
      const keys = Object.keys(a);
      return keys.length === Object.keys(b).length && keys.every(function(k){
        return Object.prototype.hasOwnProperty.call(b, k) && same(a[k], b[k]);
      });
    }
    return a === b;
  }

  // questions: every question in js/data.js, retired ones included.
  function create(questions){
    const byId = new Map();
    questions.forEach(function(q){ byId.set(q.id, q); });

    // The entry with its question's text, or null if it can't be read. An
    // entry with its own text comes back exactly as stored.
    function read(entry){
      if(!isObject(entry)) return null;
      if(hasOwnText(entry)) return entry;
      if(entry.recordVersion !== SHORT_VERSION) return null;
      const q = byId.get(entry.sourceId);
      if(!q) return null;
      const count = q.options.length;
      const order = entry.order;
      if(!Array.isArray(order) || order.length !== count || new Set(order).size !== count) return null;
      if(!order.every(function(from){ return isPosition(from, count); })) return null;
      if(!isPosition(entry.correctIndex, count) || order[entry.correctIndex] !== q.correctIndex) return null;
      if(entry.userIndex !== null && !isPosition(entry.userIndex, count)) return null;
      return {
        type: entry.type, sub: entry.sub, prompt: q.prompt,
        options: order.map(function(from){ return q.options[from]; }),
        correctIndex: entry.correctIndex, explanation: q.explanation,
        userIndex: entry.userIndex, isCorrect: entry.isCorrect,
        sourceId: entry.sourceId, order: order.slice()
      };
    }

    // A short entry, but only if reading it back gives every field of the
    // full one unchanged. Anything else comes back as it was passed in.
    function shorten(entry){
      if(!hasOwnText(entry) || !Array.isArray(entry.order)) return entry;
      const short = {
        recordVersion: SHORT_VERSION, type: entry.type, sub: entry.sub,
        correctIndex: entry.correctIndex, userIndex: entry.userIndex, isCorrect: entry.isCorrect,
        sourceId: entry.sourceId, order: entry.order.slice()
      };
      const back = read(short);
      return back && same(back, entry) ? short : entry;
    }

    return { read: read, shorten: shorten };
  }

  if(typeof module === "object" && module && module.exports) module.exports = { create: create };
  else window.BloomRecords = create(PLACEMENT_POOL.concat(GRAMMAR_BANK));
})();
