/* =========================================================
   Bloom — Writing & Grammar companion
   App logic (vanilla JS, no build step, localStorage only)
   ========================================================= */
(function(){
  "use strict";

  /* ---------------- storage ---------------- */
  const PREFIX = "bloom_v1_";
  // Progress the phone refused to store, by key: the text that should be in
  // storage, or null where the key should be gone. Newest value only. Every
  // read of saved progress looks here first, so nothing works from the older
  // stored copy. The device ID is not progress and is never kept here.
  const unsaved = new Map();
  // The same for the sync notes, which sit outside PREFIX (see below).
  const unsavedSync = new Map();
  let storageCheckTimer = null;
  let updateWaiting = false;   // an app update wants a reload once everything has saved
  let warningStatus = null;    // text of the last export's result, shown in the warning
  function tryWrite(fullKey, text){
    try{
      if(text === null) localStorage.removeItem(fullKey);
      else localStorage.setItem(fullKey, text);
      return true;
    }catch(e){ return false; }
  }
  // The first saved lesson history that turned out not to be a list, kept as
  // its raw text the way the answer log keeps a damaged one.
  const HISTORY_DAMAGED_KEY = "historyDamaged";
  // Every write of progress goes through here, retries included. History is
  // the one value that is checked first: a damaged one is never written over
  // until its copy is really in storage. false means the write must wait.
  function writeProgress(key, text){
    if(key === "history" && text !== null && !setAsideDamagedHistory()) return false;
    return tryWrite(PREFIX + key, text);
  }
  function setAsideDamagedHistory(){
    const store = storageOrNull();
    const raw = store ? store.getItem(PREFIX + "history") : null;
    if(raw === null) return true;
    try{
      const parsed = JSON.parse(raw);
      if(parsed === null || Array.isArray(parsed)) return true;
    }catch(e){ /* unreadable: set aside below */ }
    // Only one copy is kept. The first is never overwritten by a later one.
    if(store.getItem(PREFIX + HISTORY_DAMAGED_KEY) !== null) return true;
    const text = JSON.stringify(raw);
    if(tryWrite(PREFIX + HISTORY_DAMAGED_KEY, text)){
      unsaved.delete(HISTORY_DAMAGED_KEY);
      return true;
    }
    unsaved.set(HISTORY_DAMAGED_KEY, text);   // so an export still carries it
    return false;
  }
  // The browser's storage, or null where it is blocked and so holds nothing.
  function storageOrNull(){
    try{ return window.localStorage || null; }catch(e){ return null; }
  }
  function readRaw(key){
    if(unsaved.has(key)) return unsaved.get(key);
    const store = storageOrNull();
    return store ? store.getItem(PREFIX + key) : null;
  }
  function load(key, fallback){
    try{
      const raw = readRaw(key);
      if(raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    }catch(e){ return fallback; }
  }
  function save(key, val){
    let text;
    try{ text = val === null || val === undefined ? null : JSON.stringify(val); }
    catch(e){ return; }
    const written = writeProgress(key, text);
    if(key === "deviceId") return;
    if(written){
      unsaved.delete(key);
      retryUnsaved();
    }else{
      unsaved.set(key, text);
      warningStatus = null;   // an earlier export does not hold this change
      checkStorageSoon();
    }
    markChanged();
  }
  // One pass over what is waiting. It writes directly, never through save(),
  // so a retry can't set off another retry.
  function retryUnsaved(){
    if(!unsaved.size && !unsavedSync.size) return;
    Array.from(unsaved).forEach(function(e){ if(writeProgress(e[0], e[1])) unsaved.delete(e[0]); });
    Array.from(unsavedSync).forEach(function(e){ if(tryWrite(e[0], e[1])) unsavedSync.delete(e[0]); });
    checkStorageSoon();
  }
  // The warning and a waiting update are dealt with after the current action
  // has finished, never in the middle of it.
  function checkStorageSoon(){
    if(storageCheckTimer) return;
    storageCheckTimer = setTimeout(function(){
      storageCheckTimer = null;
      updateSaveWarning();
      reloadForUpdate();
    }, 0);
  }
  function reloadForUpdate(){
    // The restored summary reloads on its own when it is closed.
    if(!updateWaiting || unsaved.size || unsavedSync.size || restoredSummary) return;
    updateWaiting = false;
    window.location.reload();
  }
  // Everything under PREFIX as it should be stored, for Export and the upload:
  // a walk over storage rather than a hand-written list, so progress added
  // later is carried without touching this code. The device ID is left out: it
  // identifies this phone, so neither a backup nor an upload may carry it.
  function progressData(){
    const data = {};
    const add = function(key, raw){
      try{ data[key] = JSON.parse(raw); }
      catch(e){ data[key] = raw; }  // keep anything unparseable verbatim
    };
    const store = storageOrNull();
    for(let i = 0; store && i < store.length; i++){
      const fullKey = store.key(i);
      if(!fullKey || fullKey.indexOf(PREFIX) !== 0) continue;
      const key = fullKey.slice(PREFIX.length);
      if(key !== "deviceId" && !unsaved.has(key)) add(key, store.getItem(fullKey));
    }
    unsaved.forEach(function(raw, key){ if(raw !== null) add(key, raw); });
    return data;
  }

  /* ---------------- sync bookkeeping ---------------- */
  // Declared straight after save() because save() runs while the app is still
  // starting up. These keys sit outside PREFIX, like the device ID, so Export,
  // Import and Reset never see them.
  const SYNC_VERSION_KEY = "bloom-sync-version";   // last server version this phone saw
  const SYNC_CHANGED_KEY = "bloom-sync-changed";   // "true" while changes await upload
  const SYNC_FINGERPRINT_KEY = "bloom-sync-fingerprint"; // fingerprints of copies sent without hearing back
  const SYNC_IMPORT_KEY = "bloom-sync-import";     // "true" until an import has replaced the saved copy
  const SYNC_MAX_UNCONFIRMED = 5;
  const SYNC_DELAY_MS = 3000;                      // upload this long after the last change
  let syncChangeSeq = 0;   // bumps on every change, so an upload can tell if more arrived meanwhile
  let syncTimer = null;
  // A sync note that can't be stored is kept in memory instead, so a full
  // phone never makes this phone look out of step with the server.
  function readSync(key){
    if(unsavedSync.has(key)) return unsavedSync.get(key);
    try{ return localStorage.getItem(key); }catch(e){ return null; }
  }
  function writeSync(key, text){
    if(tryWrite(key, text)) unsavedSync.delete(key);
    else unsavedSync.set(key, text);
    if(updateWaiting) checkStorageSoon();
  }
  function markChanged(){
    syncChangeSeq++;
    writeSync(SYNC_CHANGED_KEY, "true");
    scheduleUpload();
  }
  function scheduleUpload(){
    if(syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function(){ syncTimer = null; uploadNow(); }, SYNC_DELAY_MS);
  }

  /* ---------------- device id ---------------- */
  // Identifies this phone's Bloom install. The keys deliberately sit outside
  // PREFIX: export, import and "Reset all progress" only touch prefixed keys,
  // so the id stays with the phone rather than travelling with, or being
  // wiped by, the progress. Nothing reads it yet.
  const DEVICE_ID_KEY = "bloom-device-id";
  const DEVICE_CREATED_KEY = "bloom-device-id-created";
  const DEVICE_CREATED_AT_KEY = "bloom-device-id-created-at";
  function newDeviceId(){
    try{
      if(window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
      if(window.crypto && window.crypto.getRandomValues){
        const bytes = window.crypto.getRandomValues(new Uint8Array(16));
        return Array.prototype.map.call(bytes, function(b){ return (b < 16 ? "0" : "") + b.toString(16); }).join("");
      }
    }catch(e){ /* fall through */ }
    return Date.now().toString(16) + Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2);
  }
  function ensureDeviceId(){
    let id = null;
    try{ id = localStorage.getItem(DEVICE_ID_KEY); }catch(e){ /* storage unavailable */ }
    // An existing id is always reused, never replaced.
    if(!id) id = newDeviceId();
    try{
      if(localStorage.getItem(DEVICE_ID_KEY) !== id) localStorage.setItem(DEVICE_ID_KEY, id);
      // Written after the id, so an interrupted first run still reuses the
      // same id next time and just fills these in.
      if(localStorage.getItem(DEVICE_CREATED_KEY) !== "true") localStorage.setItem(DEVICE_CREATED_KEY, "true");
      if(!localStorage.getItem(DEVICE_CREATED_AT_KEY)) localStorage.setItem(DEVICE_CREATED_AT_KEY, new Date().toISOString());
    }catch(e){ /* storage unavailable — the id lasts for this session only */ }
    return id;
  }
  const deviceId = ensureDeviceId();

  // Marks the saved progress as belonging to this phone. It is its own
  // progress record rather than a field inside another one: history is a
  // list, and skillState/categoryState are looped over assuming every entry
  // is a skill record, so an extra field inside them would break that.
  // Set once; a progress that already has one keeps it. Uses the id stored
  // under DEVICE_ID_KEY and never makes one, so with none stored it does
  // nothing. save() and load() are used as they are.
  function attachDeviceIdToProgress(){
    let id = null;
    try{ id = localStorage.getItem(DEVICE_ID_KEY); }catch(e){ /* storage unavailable */ }
    if(!id) return;
    if(load("deviceId", null)) return;
    save("deviceId", id);
  }
  attachDeviceIdToProgress();

  /* ---------------- helpers ---------------- */
  function esc(str){
    return String(str == null ? "" : str).replace(/[&<>"']/g, function(c){
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c];
    });
  }
  // The sentence-combining questions open with this instruction in their
  // text; it is shown on its own line above the underlined sentences. Display
  // only: the stored question text is unchanged.
  const COMBINE_INSTRUCTION = "Which choice most effectively combines the sentences?";
  function renderPrompt(text){
    let body = String(text);
    let lead = "";
    if(body.indexOf(COMBINE_INSTRUCTION) === 0){
      lead = '<span class="prompt-instruction">' + esc(COMBINE_INSTRUCTION) + "</span>";
      body = body.slice(COMBINE_INSTRUCTION.length).replace(/^\s+/, "");
    }
    const parts = body.split(/⟦|⟧/);
    return lead + parts.map(function(p, i){ return i % 2 === 1 ? "<mark>" + esc(p) + "</mark>" : esc(p); }).join("");
  }
  function uid(){ return "id_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2,8); }
  function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }
  function shuffle(arr){
    const a = arr.slice();
    for(let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function formatDate(ts){
    return new Date(ts).toLocaleDateString(undefined, { month:"short", day:"numeric", year:"numeric" });
  }
  function formatTime(ts){
    return new Date(ts).toLocaleTimeString(undefined, { hour:"numeric", minute:"2-digit" });
  }
  function letterFor(i){ return String.fromCharCode(65 + i); }
  function pctColorClass(pct){ return pct >= 75 ? "" : pct >= 50 ? "mid" : "low"; }
  function isStandalone(){
    return (window.navigator.standalone === true) ||
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
  }

  /* ---------------- placement pool lookup ---------------- */
  const PASSAGES = {};
  const PLACEMENT_BY_ID = {};
  PLACEMENT_POOL.forEach(function(q){
    PLACEMENT_BY_ID[q.id] = q;
    if(q.passage) PASSAGES[q.passageId] = q.passage;
  });
  // A saved lesson entry with its question's text, or null if the text can't
  // be found (see js/records.js). Without that file, only entries that hold
  // their own text can be read.
  const RECORDS = window.BloomRecords || null;
  function readEntry(q){
    if(RECORDS){
      try{ return RECORDS.read(q); }catch(e){ return null; }
    }
    return q && typeof q.prompt === "string" && Array.isArray(q.options) ? q : null;
  }
  function getPassageFor(q){ return q.passage || (q.passageId ? PASSAGES[q.passageId] : null); }

  /* ---------------- unified lesson pool ---------------- */
  // Lessons draw from the placement pool's active categories plus the
  // curated grammar bank. Grammar-bank items carry a 1-5 level and no
  // category of their own, so they're normalized onto the same 1-10
  // difficulty scale and their type becomes their category. Their
  // sub-skill names are deliberately left alone rather than forced into
  // the placement taxonomy — they're more specific, and seeding falls
  // back to the category ceiling for the ones placement doesn't cover.
  const LESSON_POOL = PLACEMENT_POOL
    .filter(function(q){ return CATEGORY_NAMES[q.category] && isPlacementActive(q); })
    .concat(GRAMMAR_BANK.filter(isPlacementActive).map(function(q){
      return {
        id: q.id, category: q.type, type: q.type, sub: q.sub,
        difficulty: clamp(q.level * 2, 1, 10),
        prompt: q.prompt, options: q.options,
        correctIndex: q.correctIndex, explanation: q.explanation
      };
    }));

  /* ---------------- state ---------------- */
  let placementResult = load("placementResult", null);
  let placementProgress = load("placementProgress", null);
  let moduleLevel = load("moduleLevel", null);
  let activeLesson = load("activeLesson", null);
  let history = load("history", []);
  // Anything that is not a list is treated as empty. The stored value stays as
  // it is until a finished lesson is saved (see writeProgress).
  if(!Array.isArray(history)) history = [];
  let lastLessonResult = load("lastLessonResult", null);
  let dismissedStandaloneNotice = load("dismissedStandaloneNotice", false);
  let profile = load("profile", null);
  let skillState = load("skillState", {});
  let categoryState = load("categoryState", {});
  let profileError = "";
  let profileFormAge = profile ? String(profile.age) : "";
  let profileFormEducation = profile ? profile.education : "";

  if(placementProgress && (
    !placementProgress.sequence || !placementProgress.categoryDifficulty || !placementProgress.categoryDisplayDifficulty || !placementProgress.displaySnapshot ||
    placementProgress.order.some(function(id){ return id && !PLACEMENT_BY_ID[id]; })
  )){
    placementProgress = null;
    save("placementProgress", null);
  }

  // A half-done lesson that can't be shown is left out, so it can't stop the
  // app opening. The saved copy is not touched here; a new lesson replaces it.
  function canResume(lesson){
    return !!lesson && Array.isArray(lesson.questions) && Array.isArray(lesson.answers) &&
      Number.isInteger(lesson.index) && lesson.index >= 0 && lesson.index < lesson.questions.length &&
      lesson.questions.every(function(q){ return q && typeof q.prompt === "string" && Array.isArray(q.options); });
  }
  if(!canResume(activeLesson)) activeLesson = null;

  let view = "home";
  let viewParams = {};
  let selectedDuration = 10;
  let selectedFocus = "";   // "" = mixed lesson; otherwise a focus key (see parseFocus)
  let showSettings = false;

  function navigate(v, params){
    view = v;
    viewParams = params || {};
    showSettings = false;
    render();
    const main = document.getElementById("app-main");
    if(main) main.scrollTop = 0;
    window.scrollTo(0, 0);
    document.getElementById("app").scrollTop = 0;   // the page scrolls in here while the save warning shows
  }
  function goHome(){ navigate("home"); }

  /* ---------------- profile (collected once before each placement attempt) ---------------- */
  const EDUCATION_LEVELS = ["High school diploma or GED","Some college","Associate degree","Bachelor's degree","Master's degree","Doctoral degree"];
  function submitProfile(){
    const ageEl = document.getElementById("profile-age");
    const eduEl = document.getElementById("profile-education");
    const ageRaw = ageEl ? ageEl.value.trim() : "";
    const ageNum = parseInt(ageRaw, 10);
    const eduVal = eduEl ? eduEl.value : "";
    // Preserve whatever was entered across a validation-error re-render.
    profileFormAge = ageRaw;
    profileFormEducation = eduVal;
    if(!ageRaw || isNaN(ageNum) || ageNum < 5 || ageNum > 120){
      profileError = "Please enter a valid age between 5 and 120.";
      render();
      return;
    }
    if(!EDUCATION_LEVELS.includes(eduVal)){
      profileError = "Please select your highest level of education.";
      render();
      return;
    }
    profileError = "";
    profile = { age: ageNum, education: eduVal };
    save("profile", profile);
    startPlacement();
  }

  /* ---------------- placement test ---------------- */
  // Adaptive: each category tracks its own difficulty independently (1-10,
  // starting at 5), split into two parallel values:
  //   - categoryDifficulty: the REAL target used to pick the next question's
  //     content. Moves by PLACEMENT_ACTUAL_STEP per answer, so the actual
  //     challenge ramps up/down faster than the visible indicator suggests.
  //   - categoryDisplayDifficulty: a running per-category counter that moves
  //     by exactly 1 per answer — a simple, readable progress cue, not a
  //     precise reflection of the real target.
  // Both are clamped to 1-10. The on-screen "Difficulty N/10" pill does NOT
  // read categoryDisplayDifficulty live — it reads a frozen snapshot of that
  // value captured in displaySnapshot[slotIndex] at the moment each question
  // is first picked, so revisiting an earlier question via Back always shows
  // the same value it showed originally, no matter how much the running
  // counter has moved since. This is measurement-only — no correct/incorrect
  // feedback is ever shown during the test, so all adjustments happen
  // silently in the background.
  const PLACEMENT_DRAW_COUNTS = { error:14, blank:10, vocab:8, spelling:10 }; // 42 total
  const PLACEMENT_START_DIFFICULTY = 5;
  const PLACEMENT_ACTUAL_STEP = 2;
  const PLACEMENT_DISPLAY_STEP = 1;

  // A question marked active:false stays in the pool (lessons and saved
  // records still know it) but the placement test never draws it. Every
  // question without the flag is active.
  function isPlacementActive(q){ return q.active !== false; }
  function buildPlacementSequence(){
    const seq = [];
    Object.keys(PLACEMENT_DRAW_COUNTS).forEach(function(cat){
      // Defensive: skip a category with no pool items yet rather than crash
      // (also self-heals if a category's pool is ever fully exhausted).
      const available = PLACEMENT_POOL.some(function(q){ return q.category === cat && isPlacementActive(q); });
      if(!available) return;
      for(let i = 0; i < PLACEMENT_DRAW_COUNTS[cat]; i++) seq.push(cat);
    });
    return shuffle(seq);
  }
  function questionDifficulty(q){
    // Falls back to the starting difficulty (degrading to a plain random
    // pick within the tier) for any pool item that isn't rated yet.
    return typeof q.difficulty === "number" ? q.difficulty : PLACEMENT_START_DIFFICULTY;
  }
  // Rotates through the category's sub-skills so each one gets about the same
  // number of questions in a test: the sub-skill with the fewest questions
  // drawn so far in this category goes next (ties broken at random). Counts
  // come from the questions already drawn (usedIds), so nothing extra is
  // stored and a resumed test carries on the same way. A sub-skill with no
  // unused question left is simply not a candidate, so the turn falls to the
  // next one and the test never runs dry. Within the chosen sub-skill the pick
  // is by difficulty exactly as before: nearest the target, random among ties.
  function pickAdaptiveQuestion(cat, targetDifficulty, usedIds){
    const candidates = PLACEMENT_POOL.filter(function(q){ return q.category === cat && isPlacementActive(q) && !usedIds[q.id]; });
    if(!candidates.length) return null;
    const drawn = {};
    Object.keys(usedIds).forEach(function(id){
      const u = PLACEMENT_BY_ID[id];
      if(u && u.category === cat) drawn[u.sub] = (drawn[u.sub] || 0) + 1;
    });
    const subs = [];
    candidates.forEach(function(q){ if(subs.indexOf(q.sub) === -1) subs.push(q.sub); });
    let fewest = Infinity;
    subs.forEach(function(s){ fewest = Math.min(fewest, drawn[s] || 0); });
    const turn = subs.filter(function(s){ return (drawn[s] || 0) === fewest; });
    const chosen = turn[Math.floor(Math.random() * turn.length)];
    const inSkill = candidates.filter(function(q){ return q.sub === chosen; });
    let bestDist = Infinity;
    inSkill.forEach(function(q){
      const dist = Math.abs(questionDifficulty(q) - targetDifficulty);
      if(dist < bestDist) bestDist = dist;
    });
    const tier = inSkill.filter(function(q){ return Math.abs(questionDifficulty(q) - targetDifficulty) === bestDist; });
    return tier[Math.floor(Math.random() * tier.length)];
  }
  function startPlacement(){
    const sequence = buildPlacementSequence();
    const categoryDifficulty = {};
    const categoryDisplayDifficulty = {};
    Object.keys(PLACEMENT_DRAW_COUNTS).forEach(function(cat){
      categoryDifficulty[cat] = PLACEMENT_START_DIFFICULTY;
      categoryDisplayDifficulty[cat] = PLACEMENT_START_DIFFICULTY;
    });
    const order = new Array(sequence.length).fill(null);
    const displaySnapshot = new Array(sequence.length).fill(null);
    const first = pickAdaptiveQuestion(sequence[0], categoryDifficulty[sequence[0]], {});
    order[0] = first.id;
    displaySnapshot[0] = categoryDisplayDifficulty[sequence[0]];
    placementProgress = {
      sequence: sequence,
      order: order,
      displaySnapshot: displaySnapshot,
      categoryDifficulty: categoryDifficulty,
      categoryDisplayDifficulty: categoryDisplayDifficulty,
      answers: new Array(sequence.length).fill(null),
      currentIndex: 0,
      startedAt: Date.now()
    };
    save("placementProgress", placementProgress);
    navigate("placement");
  }
  function openProfileScreen(){
    profileError = "";
    profileFormAge = profile ? String(profile.age) : "";
    profileFormEducation = profile ? profile.education : "";
    navigate("profile");
  }
  function openPlacement(){
    if(placementResult){ navigate("placement-result"); }
    else if(placementProgress){ navigate("placement"); }
    else { openProfileScreen(); }
  }
  function selectPlacementAnswer(idx){
    placementProgress.answers[placementProgress.currentIndex] = idx;
    save("placementProgress", placementProgress);
    render();
  }
  function nextPlacementQuestion(){
    const idx = placementProgress.currentIndex;
    if(placementProgress.answers[idx] === null) return;
    if(idx < placementProgress.sequence.length - 1){
      const nextIdx = idx + 1;
      if(!placementProgress.order[nextIdx]){
        // Only adjust difficulty and pick the next question the first time
        // we advance past this slot — revisiting via Back/Next afterward
        // must not double-apply the adjustment.
        const answeredQ = PLACEMENT_BY_ID[placementProgress.order[idx]];
        const wasCorrect = placementProgress.answers[idx] === answeredQ.correctIndex;
        const cat = answeredQ.category;
        const dir = wasCorrect ? 1 : -1;
        placementProgress.categoryDifficulty[cat] = clamp(placementProgress.categoryDifficulty[cat] + dir * PLACEMENT_ACTUAL_STEP, 1, 10);
        placementProgress.categoryDisplayDifficulty[cat] = clamp(placementProgress.categoryDisplayDifficulty[cat] + dir * PLACEMENT_DISPLAY_STEP, 1, 10);

        const usedIds = {};
        placementProgress.order.forEach(function(id){ if(id) usedIds[id] = true; });
        const nextCat = placementProgress.sequence[nextIdx];
        const picked = pickAdaptiveQuestion(nextCat, placementProgress.categoryDifficulty[nextCat], usedIds);
        placementProgress.order[nextIdx] = picked.id;
        placementProgress.displaySnapshot[nextIdx] = placementProgress.categoryDisplayDifficulty[nextCat];
      }
      placementProgress.currentIndex = nextIdx;
      save("placementProgress", placementProgress);
      navigate("placement");
    } else {
      finishPlacement();
    }
  }
  function prevPlacementQuestion(){
    if(placementProgress.currentIndex > 0){
      placementProgress.currentIndex--;
      save("placementProgress", placementProgress);
      navigate("placement");
    }
  }
  function levelFromPercent(pct){
    if(pct < 40) return 1;
    if(pct < 55) return 2;
    if(pct < 70) return 3;
    if(pct < 85) return 4;
    return 5;
  }
  // A category's "ceiling" is the highest difficulty (1-10) the learner was
  // consistently answering correctly by the end of the test — not just the
  // single hardest question they happened to get right, which could be a
  // fluke. Only the back half of that category's questions is considered
  // (the adaptive engine is still exploring early on), and a candidate
  // ceiling only counts if the learner also got most of the easier
  // same-window questions right, i.e. it has real support rather than
  // being an isolated lucky guess.
  function categoryCeiling(items){
    if(!items.length) return PLACEMENT_START_DIFFICULTY;
    const lateCount = Math.max(3, Math.ceil(items.length / 2));
    const lateItems = items.slice(-lateCount);
    const difficulties = Array.from(new Set(lateItems.map(function(i){ return i.difficulty; })))
      .sort(function(a, b){ return b - a; });
    for(let k = 0; k < difficulties.length; k++){
      const d = difficulties[k];
      const atOrBelow = lateItems.filter(function(i){ return i.difficulty <= d; });
      const correctAtOrBelow = atOrBelow.filter(function(i){ return i.correct; }).length;
      const wasCorrectAtD = lateItems.some(function(i){ return i.difficulty === d && i.correct; });
      if(wasCorrectAtD && (correctAtOrBelow / atOrBelow.length) >= 0.6) return clamp(d, 1, 10);
    }
    // Nothing cleared the consistency bar: fall back to the hardest correct
    // answer in the late window, or the easiest item attempted if none.
    const correctDifficulties = lateItems.filter(function(i){ return i.correct; }).map(function(i){ return i.difficulty; });
    const fallback = correctDifficulties.length
      ? Math.max.apply(null, correctDifficulties)
      : Math.min.apply(null, lateItems.map(function(i){ return i.difficulty; }));
    return clamp(fallback, 1, 10);
  }
  // Category score for tests that have a per-question record (every test
  // finished from this version on). Every answer in the category counts: each
  // question contributes its rated level, plus 1 if answered right or minus 1
  // if missed (half the picker's step of 2), and later questions weigh more
  // (the 1st counts 1, the 2nd 2, and so on), because the picker has homed in
  // by then. In simulated tests this landed closer to the true level than
  // categoryCeiling, which looks only at the later half and returns a single
  // question's level. categoryCeiling stays for scoring without a record.
  // staircaseRaw is the same score before rounding (clamped to 1-10), used
  // where close scores need comparing; staircaseScore is what gets saved.
  function staircaseRaw(items){
    if(!items.length) return PLACEMENT_START_DIFFICULTY;
    let sum = 0, weights = 0;
    items.forEach(function(i, k){
      const w = k + 1;
      sum += w * (i.difficulty + (i.correct ? 1 : -1));
      weights += w;
    });
    return clamp(sum / weights, 1, 10);
  }
  function staircaseScore(items){
    if(!items.length) return PLACEMENT_START_DIFFICULTY;
    return Math.round(staircaseRaw(items));
  }
  // A record's answers for one category, in the order shown, with each
  // question's rating looked up by ID (the record stores IDs, not ratings).
  // Entries whose question is no longer in the pool are left out.
  function recordItems(record, cat){
    if(!record || !Array.isArray(record.entries)) return [];
    return record.entries.filter(function(e){
      return e && e.category === cat && PLACEMENT_BY_ID[e.id];
    }).map(function(e){
      return { difficulty: questionDifficulty(PLACEMENT_BY_ID[e.id]), correct: e.correct === true };
    });
  }
  // The record saved with a result, matched by the finish time both carry.
  function recordForResult(result){
    if(!result || typeof result.completedAt !== "number") return null;
    let iso;
    try{ iso = new Date(result.completedAt).toISOString(); }catch(e){ return null; }
    const list = load(PLACEMENT_RECORD_KEY, []);
    if(!Array.isArray(list)) return null;
    for(let i = list.length - 1; i >= 0; i--){ if(list[i] && list[i].date === iso) return list[i]; }
    return null;
  }
  function subSkillBreakdown(items){
    const bySkill = {};
    items.forEach(function(i){
      if(!bySkill[i.sub]) bySkill[i.sub] = { correct:0, total:0, difficultySum:0 };
      const b = bySkill[i.sub];
      b.total++;
      b.difficultySum += i.difficulty;
      if(i.correct) b.correct++;
    });
    const out = {};
    Object.keys(bySkill).forEach(function(s){
      const b = bySkill[s];
      out[s] = {
        correct: b.correct,
        total: b.total,
        pct: Math.round((b.correct / b.total) * 100),
        avgDifficulty: Math.round((b.difficultySum / b.total) * 10) / 10
      };
    });
    return out;
  }
  /* ---- per-question record of each finished placement test ----
     One record per finished test, appended to the list saved as
     "placementRecords"; a retake adds a record and never replaces an earlier
     one. There is no skip in the placement test (Next stays disabled until an
     option is picked), so every entry has a pick. Questions and options are
     copied as they were shown, so a later edit to the pool can't change what a
     record says. recordVersion changes only if this shape changes. */
  const PLACEMENT_RECORD_KEY = "placementRecords";
  const PLACEMENT_RECORD_VERSION = 1;
  function buildPlacementRecord(completedAt){
    const entries = placementProgress.order.map(function(id, i){
      const q = PLACEMENT_BY_ID[id];
      const picked = placementProgress.answers[i];
      return {
        id: q.id,
        category: q.category,
        sub: q.sub,
        prompt: q.prompt,
        options: q.options.slice(),
        picked: picked,
        correctIndex: q.correctIndex,
        correct: picked === q.correctIndex
      };
    });
    return { recordVersion: PLACEMENT_RECORD_VERSION, date: new Date(completedAt).toISOString(), entries: entries };
  }
  function appendPlacementRecord(record){
    const existing = load(PLACEMENT_RECORD_KEY, []);
    // Anything that is not a list (a damaged value) is kept out of the way by
    // starting a new list rather than throwing in the middle of finishing.
    const list = Array.isArray(existing) ? existing.slice() : [];
    list.push(record);
    save(PLACEMENT_RECORD_KEY, list);
  }
  function finishPlacement(){
    const byCat = {};
    const itemsByCat = {};
    Object.keys(CATEGORY_NAMES).forEach(function(c){ byCat[c] = { correct:0, total:0 }; itemsByCat[c] = []; });
    let correct = 0;
    placementProgress.order.forEach(function(id, i){
      const q = PLACEMENT_BY_ID[id];
      const given = placementProgress.answers[i];
      const wasCorrect = given === q.correctIndex;
      byCat[q.category].total++;
      if(wasCorrect){ correct++; byCat[q.category].correct++; }
      // Chronological per-category log (order/answers are already in the
      // sequence the questions were actually presented), the raw material
      // both the ceiling and sub-skill calculations below are built from.
      itemsByCat[q.category].push({ difficulty: questionDifficulty(q), correct: wasCorrect, sub: q.sub });
    });
    const scorePercent = Math.round((correct / placementProgress.order.length) * 100);
    const level = levelFromPercent(scorePercent);
    const breakdown = Object.keys(byCat).map(function(c){
      const b = byCat[c];
      return { category:c, name:CATEGORY_NAMES[c], correct:b.correct, total:b.total, pct: b.total ? Math.round((b.correct / b.total) * 100) : 0 };
    }).sort(function(a,b){ return b.pct - a.pct; });

    // The per-question record is built first so the category scores below are
    // computed from it; it is saved with the result further down.
    const completedAt = Date.now();
    const record = buildPlacementRecord(completedAt);

    // Deeper, structured scoring for later use (detailed results display,
    // personalized curriculum) — additive to the summary fields above,
    // which the current results screen already relies on unchanged.
    const categoryScores = {};
    Object.keys(itemsByCat).forEach(function(c){
      const items = itemsByCat[c];
      if(!items.length) return;
      const fromRecord = recordItems(record, c);
      categoryScores[c] = {
        name: CATEGORY_NAMES[c],
        ceiling: fromRecord.length ? staircaseScore(fromRecord) : categoryCeiling(items),
        correct: byCat[c].correct,
        total: byCat[c].total,
        pct: byCat[c].total ? Math.round((byCat[c].correct / byCat[c].total) * 100) : 0,
        subSkills: subSkillBreakdown(items)
      };
    });

    placementResult = {
      level: level,
      levelName: LEVEL_NAMES[level],
      scorePercent: scorePercent,
      correct: correct,
      total: placementProgress.order.length,
      breakdown: breakdown,
      categoryScores: categoryScores,
      completedAt: completedAt
    };
    // Saved at the same moment as the totals, and only here, so a test that is
    // quit halfway leaves nothing behind. The category scores above come from
    // it, and the results screen reads it back for each category's breakdown;
    // it travels with Export, Import and the server copy like any other record
    // under the storage prefix.
    appendPlacementRecord(record);
    save("placementResult", placementResult);
    placementProgress = null;
    save("placementProgress", null);
    moduleLevel = level;
    save("moduleLevel", moduleLevel);
    navigate("placement-result");
  }
  function restartPlacement(){
    placementProgress = null; save("placementProgress", null);
    openProfileScreen();
  }

  /* ---------------- lesson ---------------- */
  const DURATION_OPTIONS = [2, 5, 10, 15, 20, 30, 45, 60];
  function computeQuestionCount(minutes){
    return clamp(Math.round((minutes * 60) / 42), 3, 90);
  }
  /* ---- per-sub-skill adaptivity (independent of the placement engine) ----
     Every (category, sub-skill) pair carries its own difficulty estimate on
     the same 1-10 scale the pool is rated on. After each answer the estimate
     moves by a step that settles where the learner is getting roughly
     SKILL_TARGET_ACCURACY right: a hit nudges up by (1 - target), a miss
     drops by target, so at equilibrium the ups and downs cancel at an 85%
     success rate rather than the 50% a symmetric step would converge on.

     That up:down ratio is not a free choice — it IS the target. Equilibrium
     sits at down / (up + down), so evening the two out would retune the
     system to 50%. At 85% accuracy misses simply arrive ~5.7x less often
     than hits, so each has to carry ~5.7x the weight or the level would
     climb forever.

     What is free is the overall magnitude, and it shrinks as evidence
     accumulates rather than staying fixed. A brand new estimate takes the
     full step, so a level still finds its mark quickly from its placement
     seed; an estimate built over many lessons moves in small increments, so
     a short run of misses no longer gives away several points of a 10-point
     range. Scaling both steps by the same factor leaves the ratio, and
     therefore the 85% target, exact at every size. */
  const SKILL_TARGET_ACCURACY = 0.85;
  const SKILL_UP_STEP = 1 - SKILL_TARGET_ACCURACY;
  const SKILL_DOWN_STEP = SKILL_TARGET_ACCURACY;
  const SKILL_STEP_KNEE = 12;  // observations at which the step is halved
  const SKILL_STEP_FLOOR = 0.25;
  function stepScale(seen){
    return Math.max(SKILL_STEP_FLOOR, SKILL_STEP_KNEE / (SKILL_STEP_KNEE + seen));
  }
  const SKILL_CONFIDENCE_HALFLIFE_DAYS = 30;
  // Spaced repetition, indexed by consecutive correct answers on that
  // sub-skill. A miss resets to 0, i.e. due immediately, so missed
  // sub-skills come back in the very next lesson and then stretch out.
  const SKILL_DUE_HOURS = [0, 20, 72, 168, 384, 840];
  const HOUR_MS = 3600 * 1000;
  const DAY_MS = 24 * HOUR_MS;

  // A single sub-skill is only sampled a few times across a run of lessons —
  // far too thin for its own estimate to steer difficulty on its own. So each
  // category also carries an estimate, updated on every answer in that
  // category and therefore calibrating an order of magnitude faster, and a
  // sub-skill's served difficulty is blended between the two in proportion to
  // how much evidence that sub-skill actually has. SKILL_EVIDENCE_HALF is the
  // number of observations at which a sub-skill trusts itself as much as its
  // category. A sub-skill seeded from the placement test starts with priorN
  // set to the number of placement questions it actually had, so its own
  // estimate counts for exactly that much evidence.
  const SKILL_EVIDENCE_HALF = 5;

  function skillKey(cat, sub){ return cat + "::" + sub; }
  function categorySeedLevel(cat){
    const cs = placementResult && placementResult.categoryScores && placementResult.categoryScores[cat];
    // Results saved before the scoring engine have no per-category data.
    return cs ? clamp(cs.ceiling, 1, 10) : clamp((moduleLevel || 3) * 2, 1, 10);
  }
  function getCategory(cat){
    if(!categoryState[cat]){
      categoryState[cat] = { level: categorySeedLevel(cat), seen:0, correct:0 };
    }
    return categoryState[cat];
  }
  // Starting difficulty comes from the placement test: the category level,
  // nudged by the sub-skill's own answers where they are real evidence. A
  // right answer at or above the category level counts +1, a miss at or
  // below it counts -1, and anything else (a miss above the level, a right
  // answer below it) counts nothing. The total is capped at +/-2.
  function placementReading(cat, sub){
    const cs = placementResult && placementResult.categoryScores && placementResult.categoryScores[cat];
    return (cs && cs.subSkills && cs.subSkills[sub]) || null;
  }
  // The saved record's entries for the current result, read from storage once
  // and reused until placementResult changes (a new finish time).
  let seedEntriesAt = null;
  let seedEntries = [];
  function placementSeedEntries(){
    const at = placementResult && typeof placementResult.completedAt === "number" ? placementResult.completedAt : null;
    if(at === null) return [];
    if(at !== seedEntriesAt){
      const record = recordForResult(placementResult);
      seedEntries = record && Array.isArray(record.entries)
        ? record.entries.filter(function(e){ return e && PLACEMENT_BY_ID[e.id]; })
        : [];
      seedEntriesAt = at;
    }
    return seedEntries;
  }
  function seedSkillLevel(cat, sub){
    const catLevel = categorySeedLevel(cat);
    let net = 0;
    placementSeedEntries().forEach(function(e){
      if(e.category !== cat || e.sub !== sub) return;
      const level = questionDifficulty(PLACEMENT_BY_ID[e.id]);
      if(e.correct === true){ if(level >= catLevel) net++; }
      else if(level <= catLevel) net--;
    });
    return clamp(catLevel + clamp(net, -2, 2), 1, 10);
  }
  function getSkill(cat, sub){
    const key = skillKey(cat, sub);
    if(!skillState[key]){
      const measured = placementReading(cat, sub);
      skillState[key] = {
        level: seedSkillLevel(cat, sub),
        priorN: measured && typeof measured.total === "number" ? measured.total : 0,
        seen:0, correct:0, reps:0, missStreak:0, lastSeenAt:0, dueAt:0
      };
    }
    return skillState[key];
  }
  // Every sub-skill the pool can draw from — the menu for a focused lesson.
  function lessonSkills(){
    const byKey = {};
    LESSON_POOL.forEach(function(q){
      const key = skillKey(q.category, q.sub);
      if(!byKey[key]) byKey[key] = { key:key, cat:q.category, sub:q.sub };
    });
    const order = Object.keys(CATEGORY_NAMES);
    return Object.keys(byKey).map(function(k){ return byKey[k]; }).sort(function(a, b){
      return a.cat === b.cat ? a.sub.localeCompare(b.sub) : order.indexOf(a.cat) - order.indexOf(b.cat);
    });
  }
  // The Grammar groups with the skills the pool really has. Any Grammar skill
  // that is in no group, and not left out on purpose, lands in "Other".
  function grammarGroups(){
    const inPool = lessonSkills().filter(function(s){ return s.cat === "error"; }).map(function(s){ return s.sub; });
    const placed = GRAMMAR_SKILLS_NOT_LISTED.slice();
    const groups = GRAMMAR_GROUPS.map(function(g){
      const subs = g.skills.filter(function(n){ return inPool.indexOf(n) >= 0; });
      placed.push.apply(placed, subs);
      return { id:g.id, name:g.name, subs:subs };
    });
    groups.push({ id:"other", name:"Other", subs: inPool.filter(function(n){ return placed.indexOf(n) < 0; }) });
    return groups.filter(function(g){ return g.subs.length; });
  }
  // What a lesson covers, as saved on its record:
  //   ""                      mixed (parses to null)
  //   "category::sub-skill"   one sub-skill
  //   "category::*"           a whole category
  //   "error::group:<id>"     one Grammar group
  const FOCUS_ALL = "*";
  const FOCUS_GROUP = "group:";
  function categoryFocusKey(cat){ return skillKey(cat, FOCUS_ALL); }
  function groupFocusKey(id){ return skillKey("error", FOCUS_GROUP + id); }
  function parseFocus(key){
    if(!key) return null;
    const i = key.indexOf("::");
    if(i < 0) return null;
    const cat = key.slice(0, i), sub = key.slice(i + 2);
    // A focus stored on an old lesson record may name a sub-skill the pool
    // no longer has; fall back to a mixed lesson rather than drawing nothing.
    if(LESSON_POOL.some(function(q){ return q.category === cat && q.sub === sub; })){
      return { kind:"skill", key:key, cat:cat, sub:sub, label:sub };
    }
    if(!CATEGORY_NAMES[cat]) return null;
    if(cat === "error" && sub.indexOf(FOCUS_GROUP) === 0){
      const group = grammarGroups().find(function(g){ return groupFocusKey(g.id) === key; });
      if(group) return { kind:"group", key:key, cat:cat, subs:group.subs, label:"All of " + group.name };
      // A group that no longer exists becomes all of Grammar, not mixed.
    } else if(sub !== FOCUS_ALL) return null;
    return { kind:"category", key:categoryFocusKey(cat), cat:cat, label:"All of " + CATEGORY_NAMES[cat] };
  }
  function inFocus(focus, cat, sub){
    if(!focus) return true;
    if(cat !== focus.cat) return false;
    return focus.kind === "category" ||
      (focus.kind === "group" ? focus.subs.indexOf(sub) >= 0 : sub === focus.sub);
  }
  function focusQuestionCount(focus){
    return LESSON_POOL.filter(function(q){ return inFocus(focus, q.category, q.sub); }).length;
  }
  // What difficulty to actually serve: the sub-skill's own estimate and its
  // category's, weighted by the sub-skill's accumulated evidence.
  function servedLevel(cat, sub){
    const s = getSkill(cat, sub);
    const evidence = s.seen + (s.priorN || 0);
    const w = evidence / (evidence + SKILL_EVIDENCE_HALF);
    return clamp(w * s.level + (1 - w) * getCategory(cat).level, 1, 10);
  }
  // Mastery decays with time since the sub-skill was last tested, so a stale
  // estimate loses confidence and earns a recheck.
  function skillConfidence(s){
    if(!s.seen || !s.lastSeenAt) return 0;
    return Math.pow(0.5, ((Date.now() - s.lastSeenAt) / DAY_MS) / SKILL_CONFIDENCE_HALFLIFE_DAYS);
  }
  function skillPriority(s){
    const coverage = 1 / (1 + s.seen);                                        // barely practised yet
    const overdue = s.dueAt ? clamp((Date.now() - s.dueAt) / DAY_MS, 0, 3) : 1; // spaced repetition
    const decay = 1 - skillConfidence(s);                                     // mastery decay
    const missed = s.missStreak > 0 ? 1 : 0;                                  // recently missed
    return coverage * 1.4 + overdue * 1.2 + decay + missed * 0.8 + Math.random() * 0.6;
  }
  // When each question was last ANSWERED in a lesson, as id -> time, from the
  // answer log and the lesson history. Placement answers never count, and a
  // question that was shown but not answered is not here. It only reads: a
  // missing or damaged list, or entry, is skipped so a lesson always starts.
  function lastAnsweredTimes(){
    const times = new Map();
    const logged = new Set();   // lesson and question pairs the log has the exact time of
    function note(id, at){
      const t = typeof at === "number" && isFinite(at) ? at : 0;
      if(!times.has(id) || t > times.get(id)) times.set(id, t);
    }
    try{
      const log = load(ANSWER_LOG_KEY, null);
      if(Array.isArray(log)) log.forEach(function(e){
        if(!e || typeof e.questionId !== "string") return;
        note(e.questionId, e.at);
        logged.add(e.lessonId + "|" + e.questionId);
      });
    }catch(e){ /* skipped */ }
    // History entries from before question ids were saved are matched by the
    // exact prompt plus the same options in any order.
    let byText = null;
    function textKey(q){ return JSON.stringify([q.prompt, q.options.slice().sort()]); }
    function idsByText(q){
      if(!byText){
        byText = new Map();
        LESSON_POOL.forEach(function(p){
          const k = textKey(p);
          if(byText.has(k)) byText.get(k).push(p.id); else byText.set(k, [p.id]);
        });
      }
      return byText.get(textKey(q)) || [];
    }
    if(Array.isArray(history)) history.forEach(function(record){
      if(!record || !Array.isArray(record.questions)) return;
      record.questions.forEach(function(q){
        try{
          if(!q || typeof q.userIndex !== "number") return;
          if(typeof q.sourceId === "string"){
            // The record holds only the time the lesson was finished.
            if(!logged.has(record.id + "|" + q.sourceId)) note(q.sourceId, record.date);
          } else idsByText(q).forEach(function(id){ note(id, record.date); });
        }catch(e){ /* skipped */ }
      });
    });
    return times;
  }
  // A question is near when it is within this many levels of its skill's
  // aimed level, on the 1-10 difficulty scale.
  const NEAR_LEVELS = 2;
  function drawQuestions(count, focus){
    // The skills in scope, in the order they take turns.
    let ranked;
    if(focus && focus.kind === "skill") ranked = [{ cat:focus.cat, sub:focus.sub }];
    else {
      const listed = {};
      const skills = [];
      LESSON_POOL.forEach(function(q){
        const key = skillKey(q.category, q.sub);
        if(listed[key]) return;
        listed[key] = true;
        if(inFocus(focus, q.category, q.sub)) skills.push({ cat:q.category, sub:q.sub });
      });
      ranked = skills.map(function(s){
        return { cat:s.cat, sub:s.sub, score: skillPriority(getSkill(s.cat, s.sub)) };
      }).sort(function(a, b){ return b.score - a.score; });
    }

    const answered = lastAnsweredTimes();
    const picked = [];
    // Each skill's questions with their distance from its aimed level, worked
    // out the first time the skill is reached.
    function itemsOf(s){
      if(!s.items){
        const aim = servedLevel(s.cat, s.sub);
        s.items = LESSON_POOL.filter(function(q){ return q.category === s.cat && q.sub === s.sub; }).map(function(q){
          const seen = answered.has(q.id);
          return { q:q, aim:aim, dist:Math.abs(q.difficulty - aim), seen:seen, at: seen ? answered.get(q.id) : 0, used:false };
        });
      }
      return s.items;
    }
    function take(item){ item.used = true; picked.push(item); }

    // 1. Unseen near questions, one per skill per turn, closest first, until
    //    no skill in scope has one left.
    let found = true;
    while(picked.length < count && found){
      found = false;
      for(let i = 0; i < ranked.length && picked.length < count; i++){
        const fresh = itemsOf(ranked[i]).filter(function(it){ return !it.used && !it.seen && it.dist <= NEAR_LEVELS; });
        if(!fresh.length) continue;
        const best = Math.min.apply(null, fresh.map(function(it){ return it.dist; }));
        const tier = fresh.filter(function(it){ return it.dist === best; });
        take(tier[Math.floor(Math.random() * tier.length)]);
        found = true;
      }
    }
    if(picked.length < count){
      // Shuffled first, so questions that tie come out in random order.
      let left = [];
      ranked.forEach(function(s){ left = left.concat(itemsOf(s).filter(function(it){ return !it.used; })); });
      left = shuffle(left);
      // 2. Near questions already seen, the one seen longest ago first.
      const near = left.filter(function(it){ return it.dist <= NEAR_LEVELS; })
        .sort(function(a, b){ return a.at - b.at; });
      // 3. Farther ones: closest level, then unseen, then seen longest ago.
      const far = left.filter(function(it){ return it.dist > NEAR_LEVELS; })
        .sort(function(a, b){ return a.dist - b.dist || (a.seen ? 1 : 0) - (b.seen ? 1 : 0) || a.at - b.at; });
      near.concat(far).slice(0, count - picked.length).forEach(take);
    }
    save("skillState", skillState);
    save("categoryState", categoryState);

    const questions = picked.map(function(pick){
      const orig = pick.q;
      const pairs = orig.options.map(function(text, i){ return { text:text, correct: i === orig.correctIndex, from:i }; });
      // Choices shuffle for variety. An "error" item whose first choice is "NO CHANGE"
      // keeps it first and shuffles only the rest.
      const fixed = orig.type === "error" && pairs[0].text === "NO CHANGE" ? 1 : 0;
      const shuffled = pairs.slice(0, fixed).concat(shuffle(pairs.slice(fixed)));
      const correctIndex = shuffled.findIndex(function(p){ return p.correct; });
      return {
        sourceId: orig.id, category: orig.category, difficulty: orig.difficulty,
        type: orig.type, sub: orig.sub,
        prompt: orig.prompt, options: shuffled.map(function(p){ return p.text; }),
        correctIndex: correctIndex, explanation: orig.explanation,
        // order: the original option positions, in the order shown.
        // aim: the served level the picker was aiming for.
        order: shuffled.map(function(p){ return p.from; }), aim: pick.aim
      };
    });
    return { questions:questions, hasRepeats: picked.some(function(it){ return it.seen; }) };
  }

  /* One entry per answered lesson question, appended to the list saved as
     "answerLog" at the moment of the tap, so a lesson that is quit partway
     still leaves its answers behind. The picker reads it to put fresh
     questions first (see lastAnsweredTimes). picked is the original option
     position, not the position on screen. Anything the lesson does not hold
     (one started before this log existed) is null, never worked out
     afterwards. recordVersion changes only if this shape changes. */
  const ANSWER_LOG_KEY = "answerLog";
  const ANSWER_LOG_DAMAGED_KEY = "answerLogDamaged";
  const ANSWER_LOG_VERSION = 1;
  function orNull(v){ return v === undefined ? null : v; }
  // The saved list, or null if a damaged one could not be set aside. load()
  // would hide a value that can't be read, so the raw text is checked here.
  function readAnswerLog(){
    const raw = readRaw(ANSWER_LOG_KEY);
    if(raw === null) return [];
    try{
      const parsed = JSON.parse(raw);
      if(parsed === null) return [];
      if(Array.isArray(parsed)) return parsed;
    }catch(e){ /* unreadable: treated as damaged below */ }
    // Only one copy is kept. The first is never overwritten by a later one.
    if(readRaw(ANSWER_LOG_DAMAGED_KEY) === null) save(ANSWER_LOG_DAMAGED_KEY, raw);
    return readRaw(ANSWER_LOG_DAMAGED_KEY) === null ? null : [];
  }
  function logAnswer(lesson, q, idx, isCorrect){
    try{
      const log = readAnswerLog();
      if(!log) return;
      const lessonId = orNull(lesson.id), questionId = orNull(q.sourceId);
      if(questionId !== null && log.some(function(e){ return e && e.lessonId === lessonId && e.questionId === questionId; })) return;
      const order = Array.isArray(q.order) ? q.order : null;
      log.push({
        recordVersion: ANSWER_LOG_VERSION, lessonId: lessonId, at: Date.now(),
        questionId: questionId, difficulty: orNull(q.difficulty), aim: orNull(q.aim),
        order: order, picked: order ? orNull(order[idx]) : null, correct: isCorrect
      });
      save(ANSWER_LOG_KEY, log);
    }catch(e){ /* the log must never get in the way of a lesson */ }
  }
  function recordSkillAnswer(q, isCorrect){
    if(!q.category) return; // lesson started before per-sub-skill tracking existed
    const s = getSkill(q.category, q.sub);
    const c = getCategory(q.category);
    const now = Date.now();
    const step = isCorrect ? SKILL_UP_STEP : -SKILL_DOWN_STEP;
    // Sized against the evidence each estimate had before this answer. The
    // category has seen every answer in its four sub-skill groups, so it is
    // the better established of the two and moves in smaller increments.
    const skillStep = step * stepScale(s.seen);
    const categoryStep = step * stepScale(c.seen);
    s.seen++;
    c.seen++;
    if(isCorrect){
      s.correct++;
      c.correct++;
      s.reps = Math.min(s.reps + 1, SKILL_DUE_HOURS.length - 1);
      s.missStreak = 0;
    } else {
      s.reps = 0;
      s.missStreak++;
    }
    s.level = clamp(s.level + skillStep, 1, 10);
    c.level = clamp(c.level + categoryStep, 1, 10);
    s.lastSeenAt = now;
    s.dueAt = now + SKILL_DUE_HOURS[s.reps] * HOUR_MS;
    save("skillState", skillState);
    save("categoryState", categoryState);
  }
  // Lesson setup is two pages: "lesson-area" picks an area, "lesson-setup"
  // sets that choice up. Every way in starts at the first.
  function goLessonSetup(){ navigate("lesson-area"); }
  function chooseLessonArea(focusKey){
    selectedFocus = focusKey;
    navigate("lesson-setup");
  }
  function openLessons(){
    if(!placementResult) return;
    goLessonSetup();
  }
  function beginLesson(minutes, focusKey){
    const focus = parseFocus(focusKey);
    const drawn = drawQuestions(computeQuestionCount(minutes), focus);
    const questions = drawn.questions;
    activeLesson = {
      id: uid(), level: moduleLevel, durationMinutes: minutes,
      focus: focus ? focus.key : "",
      questions: questions, index: 0, hasRepeats: drawn.hasRepeats,
      answers: new Array(questions.length).fill(null),
      startedAt: Date.now()
    };
    save("activeLesson", activeLesson);
    navigate("lesson");
  }
  function selectLessonAnswer(idx){
    if(activeLesson.answers[activeLesson.index]) return;
    const q = activeLesson.questions[activeLesson.index];
    const isCorrect = idx === q.correctIndex;
    activeLesson.answers[activeLesson.index] = { selectedIndex: idx, isCorrect: isCorrect };
    save("activeLesson", activeLesson);
    logAnswer(activeLesson, q, idx, isCorrect);
    recordSkillAnswer(q, isCorrect);
    render();
  }
  function nextLessonQuestion(){
    if(activeLesson.index < activeLesson.questions.length - 1){
      activeLesson.index++;
      save("activeLesson", activeLesson);
      navigate("lesson");
    } else {
      finishLesson();
    }
  }
  function finishLesson(){
    const qs = activeLesson.questions;
    let correct = 0;
    const bySub = {};
    const reviewQuestions = qs.map(function(q, i){
      const a = activeLesson.answers[i];
      if(a && a.isCorrect) correct++;
      if(!bySub[q.sub]) bySub[q.sub] = { correct:0, total:0 };
      bySub[q.sub].total++;
      if(a && a.isCorrect) bySub[q.sub].correct++;
      return {
        type:q.type, sub:q.sub, prompt:q.prompt, options:q.options,
        correctIndex:q.correctIndex, explanation:q.explanation,
        userIndex: a ? a.selectedIndex : null, isCorrect: a ? a.isCorrect : false,
        sourceId: orNull(q.sourceId), order: orNull(q.order)
      };
    });
    const scorePercent = Math.round((correct / qs.length) * 100);
    const breakdown = Object.keys(bySub).map(function(s){
      const b = bySub[s];
      return { sub:s, correct:b.correct, total:b.total, pct: Math.round((b.correct / b.total) * 100) };
    }).sort(function(a,b){ return a.pct - b.pct; });

    const record = {
      id: activeLesson.id, date: Date.now(), level: activeLesson.level,
      durationMinutes: activeLesson.durationMinutes,
      focus: activeLesson.focus || "",
      correct: correct, total: qs.length, scorePercent: scorePercent,
      breakdown: breakdown, questions: reviewQuestions
    };
    history.unshift(record);
    save("history", history);
    lastLessonResult = record;
    save("lastLessonResult", record);
    activeLesson = null;
    save("activeLesson", null);
    navigate("lesson-result");
    uploadNow();
  }
  function repeatLesson(){
    if(!lastLessonResult) return goLessonSetup();
    beginLesson(lastLessonResult.durationMinutes, lastLessonResult.focus || "");
  }
  function adjustModuleLevel(delta){
    moduleLevel = clamp(moduleLevel + delta, 1, 5);
    save("moduleLevel", moduleLevel);
    // Questions are chosen per sub-skill now, so this manual dial shifts
    // every tracked estimate rather than picking a fixed bank level.
    Object.keys(skillState).forEach(function(k){
      skillState[k].level = clamp(skillState[k].level + delta * 2, 1, 10);
    });
    Object.keys(categoryState).forEach(function(k){
      categoryState[k].level = clamp(categoryState[k].level + delta * 2, 1, 10);
    });
    save("skillState", skillState);
    save("categoryState", categoryState);
    render();
  }
  function resumeActiveLesson(){ navigate("lesson"); }

  /* ---------------- history ---------------- */
  // The saved lessons that can be listed. A missing or damaged one is skipped
  // here and stays in storage as it is.
  function savedLessons(){
    return history.filter(function(h){ return h && typeof h === "object" && !Array.isArray(h); });
  }
  function openHistory(){ navigate("history"); }
  function openHistoryDetail(id){
    const record = savedLessons().find(function(h){ return h.id === id; });
    if(!record) return navigate("history");
    navigate("history-detail", { record: record });
  }

  /* ---------------- export ---------------- */
  // Bumped only if the shape of the backup file itself changes, so a future
  // version can tell how to read a file this one wrote.
  const BACKUP_VERSION = 1;
  // Version 2 is for files that may hold short lesson entries. This build
  // reads them but does not write them yet.
  const BACKUP_VERSION_SHORT = 2;
  let backupStatus = null;   // { ok: bool, text: string } shown inside the settings sheet

  function setBackupStatus(ok, text){
    backupStatus = text ? { ok:ok, text:text } : null;
    render();
  }
  // An export can start from the settings sheet or from the save warning. Only
  // an open sheet needs redrawing; the warning updates by itself.
  function setExportStatus(ok, text){
    backupStatus = text ? { ok:ok, text:text } : null;
    warningStatus = text || null;
    updateSaveWarning();
    if(showSettings) render();
  }
  function buildBackupFile(){
    const data = progressData();
    const now = new Date();
    const pad = function(n){ return (n < 10 ? "0" : "") + n; };
    const stamp = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
    const name = "bloom-backup-" + stamp + ".json";
    const payload = {
      app: "Bloom",
      backupVersion: BACKUP_VERSION,
      storagePrefix: PREFIX,
      exportedAt: now.toISOString(),
      data: data
    };
    return { name: name, file: new File([JSON.stringify(payload, null, 2)], name, { type: "application/json" }) };
  }
  function downloadBackup(built){
    // Fallback for anywhere the share sheet isn't offered (desktop browsers,
    // older iOS): save straight to the browser's downloads instead.
    const url = URL.createObjectURL(built.file);
    const a = document.createElement("a");
    a.href = url;
    a.download = built.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
    setExportStatus(true, "Backup saved as " + built.name + ".");
  }
  function exportProgress(){
    let built;
    try{
      built = buildBackupFile();
    }catch(e){
      setExportStatus(false, "Export failed — your progress is untouched. Please try again.");
      return;
    }
    try{
      // Must be called straight from the tap for iOS to open the share sheet,
      // so the file is built synchronously above rather than awaited.
      if(navigator.share && navigator.canShare && navigator.canShare({ files: [built.file] })){
        navigator.share({ files: [built.file] }).then(function(){
          setExportStatus(true, "Backup saved.");
        }).catch(function(err){
          // Dismissing the share sheet is a choice, not a failure.
          if(err && (err.name === "AbortError" || err.name === "NotAllowedError")){
            setExportStatus(null, "");
            return;
          }
          try{ downloadBackup(built); }
          catch(e2){ setExportStatus(false, "Export failed — your progress is untouched. Please try again."); }
        });
        return;
      }
      downloadBackup(built);
    }catch(e){
      setExportStatus(false, "Export failed — your progress is untouched. Please try again.");
    }
  }

  /* ---------------- import ---------------- */
  let pendingImport = null;   // a validated backup waiting on confirmation
  let restoredSummary = null; // set once a restore has succeeded, until the app reloads

  function readBackupFile(file){
    // Validation only — storage is not touched until the restore is confirmed.
    return file.text().then(function(text){
      let parsed;
      try{ parsed = JSON.parse(text); }
      catch(e){ throw new Error("invalid"); }
      const isObject = function(v){ return !!v && typeof v === "object" && !Array.isArray(v); };
      if(!isObject(parsed) || parsed.app !== "Bloom" || !isObject(parsed.data)) throw new Error("invalid");
      if(typeof parsed.backupVersion !== "number" || !isFinite(parsed.backupVersion)) throw new Error("invalid");
      // A file from a later Bloom may hold a shape this build doesn't
      // understand, so refuse it rather than restore it wrongly.
      if(parsed.backupVersion > BACKUP_VERSION && parsed.backupVersion !== BACKUP_VERSION_SHORT) throw new Error("newer");
      return parsed;
    }, function(){ throw new Error("invalid"); });
  }
  function restoreBackup(payload){
    // Serialize everything first: if any value can't be prepared, nothing has
    // been touched yet and the restore stops with storage exactly as it was.
    // Values are re-encoded the same way save() writes them, since that is
    // what produced the file.
    let incoming;
    try{
      // Any deviceId in the file belongs to whichever phone made it, so it is
      // dropped, and this phone's own ID (if it has one) takes its place. It
      // goes in with the rest, so it is rolled back along with them if the
      // restore fails.
      incoming = Object.keys(payload.data).filter(function(k){ return k !== "deviceId"; }).map(function(k){
        return [PREFIX + k, JSON.stringify(payload.data[k])];
      });
      let ownId = null;
      try{ ownId = localStorage.getItem(DEVICE_ID_KEY); }catch(e){ /* storage unavailable */ }
      if(ownId) incoming.push([PREFIX + "deviceId", JSON.stringify(ownId)]);
    }catch(e){ return false; }

    const snapshot = [];
    for(let i = 0; i < localStorage.length; i++){
      const key = localStorage.key(i);
      if(key && key.indexOf(PREFIX) === 0) snapshot.push([key, localStorage.getItem(key)]);
    }
    const clearOurKeys = function(){
      for(let i = localStorage.length - 1; i >= 0; i--){   // downward: removing shifts indices
        const key = localStorage.key(i);
        if(key && key.indexOf(PREFIX) === 0) localStorage.removeItem(key);
      }
    };
    try{
      clearOurKeys();
      incoming.forEach(function(pair){ localStorage.setItem(pair[0], pair[1]); });
      // An import replaces the saved copy on the server, so it must not go
      // through the normal version check. Written inside this step so a failed
      // restore rolls back without leaving it set.
      localStorage.setItem(SYNC_IMPORT_KEY, "true");
      // Whatever was waiting to be saved belongs to the progress just replaced.
      unsaved.clear();
      unsavedSync.delete(SYNC_IMPORT_KEY);
      checkStorageSoon();
      markChanged();
      return true;
    }catch(e){
      // Put back exactly what was there — a half-written restore is worse
      // than none at all. Anything storage refuses to take back is kept in
      // memory like any other failed save, unless a newer value already waits.
      try{ clearOurKeys(); }catch(e2){ /* each key is put right below */ }
      const before = new Map(snapshot);
      incoming.forEach(function(pair){ if(!before.has(pair[0])) before.set(pair[0], null); });
      before.forEach(function(text, fullKey){
        const key = fullKey.slice(PREFIX.length);
        if(!tryWrite(fullKey, text) && key !== "deviceId" && !unsaved.has(key)) unsaved.set(key, text);
      });
      checkStorageSoon();
      return false;
    }
  }
  function openImportPicker(){
    backupStatus = null;
    try{
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".json,application/json";
      input.style.position = "fixed";
      input.style.left = "-9999px";
      input.onchange = function(){
        const file = input.files && input.files[0];
        if(input.parentNode) input.parentNode.removeChild(input);
        if(!file) return;
        readBackupFile(file).then(function(payload){
          pendingImport = payload;
          render();
        }, function(err){
          pendingImport = null;
          setBackupStatus(false, err && err.message === "newer"
            ? "This backup was made by a newer version of Bloom."
            : "This isn't a valid Bloom backup.");
        });
      };
      document.body.appendChild(input);
      input.click();   // straight from the tap, so iOS opens the file picker
    }catch(e){
      setBackupStatus(false, "Couldn't open the file picker. Please try again.");
    }
  }
  function cancelImport(){
    pendingImport = null;
    render();
  }
  function confirmImport(){
    const payload = pendingImport;
    pendingImport = null;
    if(!payload){ render(); return; }
    if(restoreBackup(payload)){
      showSettings = false;
      try{ restoredSummary = summarizeStoredProgress(payload); }
      // The restore itself has already succeeded, so a summary that can't be
      // built must never be reported as a failed import.
      catch(e){ restoredSummary = { lines: [] }; }
      render();
    }else{
      setBackupStatus(false, "Import failed — your progress is unchanged.");
    }
  }
  // Reload so the restored progress is what's on screen; the in-memory state
  // belongs to the progress that was just replaced, so every way out of the
  // summary comes through here.
  function finishImport(){ window.location.reload(); }

  // Built from what is in storage right now, after the restore, not from the
  // file — so it shows what Bloom actually holds. Each line is [label, value].
  function summarizeStoredProgress(payload){
    const asObject = function(v){ return v && typeof v === "object" && !Array.isArray(v) ? v : null; };
    const validDate = function(ts){ return typeof ts === "number" && isFinite(ts) && !isNaN(new Date(ts).getTime()); };
    const result = asObject(load("placementResult", null));
    const progress = asObject(load("placementProgress", null));
    const history = load("history", null);
    const skills = asObject(load("skillState", null));

    const exported = payload && typeof payload.exportedAt === "string" ? Date.parse(payload.exportedAt) : NaN;

    let placement = "none";
    if(result){
      // Only results without category scores (saved before the scoring
      // engine) still describe themselves by the overall level.
      const parts = [!result.categoryScores && typeof result.level === "number" ? "Level " + result.level : "Result restored"];
      if(validDate(result.completedAt)) parts.push("completed " + formatDate(result.completedAt));
      placement = parts.join(", ");
    }

    // Once a test finishes, only its tallies are kept (placementResult), not
    // the individual answers; those exist only while a test is in progress.
    let answers = "none";
    const answered = progress && Array.isArray(progress.answers)
      ? progress.answers.filter(function(a){ return a !== null && a !== undefined; }).length : 0;
    if(answered > 0) answers = answered + " (test in progress)";
    else if(result && typeof result.total === "number" && result.total > 0) answers = result.total + " (tallied in your result)";

    const lessons = Array.isArray(history) && history.length ? String(history.length) : "none";
    const skillCount = skills ? Object.keys(skills).length : 0;

    return { lines: [
      ["Backup date", isNaN(exported) ? "unknown" : formatDate(exported)],
      ["Placement test", placement],
      ["Placement answers", answers],
      ["Lessons", lessons],
      ["Sub-skill records", skillCount ? String(skillCount) : "none"]
    ] };
  }

  /* ---------------- background upload ---------------- */
  // Upload only. Nothing here reads progress from the server, and no server
  // reply ever changes what is stored on the phone except the two sync keys.
  const SYNC_MAX_BYTES = 4 * 1024 * 1024;
  const SYNC_TIMEOUT_MS = 30000;
  let syncBusy = false;
  let syncAgain = false;          // a newer copy is waiting for the upload in flight to finish
  let syncPausedUntilOpen = null; // reason; set by a conflict or a refusal, cleared only by reopening
  let syncLastError = null;       // reason the last try failed; the next chance retries
  let syncLastAt = null;          // time of the last successful upload this session

  function readSyncVersion(){
    const n = parseInt(readSync(SYNC_VERSION_KEY), 10);
    return Number.isInteger(n) && n >= 1 ? n : null;
  }
  function syncChanged(){
    return readSync(SYNC_CHANGED_KEY) === "true";
  }
  function readDeviceId(){
    try{ return localStorage.getItem(DEVICE_ID_KEY) || null; }catch(e){ return null; }
  }
  function hasProgress(bundle){
    return !!bundle.placementResult || (Array.isArray(bundle.history) && bundle.history.length > 0);
  }
  // The status line lives in the settings sheet; re-render only while it is
  // open, so no other screen is ever redrawn by a sync.
  function refreshSyncStatus(){ if(showSettings) render(); }

  // The same canonical JSON and fingerprint the server computes (api/progress.js),
  // so the two can be compared. null where SHA-256 isn't available (it needs a
  // secure page), in which case a conflict is simply treated as a real one.
  function canonicalJson(v){
    if(v === null || typeof v !== "object") return JSON.stringify(v);
    if(Array.isArray(v)) return "[" + v.map(canonicalJson).join(",") + "]";
    return "{" + Object.keys(v).sort().map(function(k){ return JSON.stringify(k) + ":" + canonicalJson(v[k]); }).join(",") + "}";
  }
  function fingerprintOf(obj){
    try{
      if(!(window.crypto && window.crypto.subtle && typeof window.crypto.subtle.digest === "function")) return Promise.resolve(null);
      return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(canonicalJson(obj))).then(function(buf){
        return Array.prototype.map.call(new Uint8Array(buf), function(b){ return (b < 16 ? "0" : "") + b.toString(16); }).join("").slice(0, 32);
      }, function(){ return null; });
    }catch(e){ return Promise.resolve(null); }
  }
  // Fingerprints of copies this phone has sent without hearing the outcome.
  // A list rather than one value, because after a lost reply the next upload
  // usually carries newer changes: the copy the server holds is then the
  // earlier one, not the last one sent.
  function readUnconfirmed(){
    const raw = readSync(SYNC_FINGERPRINT_KEY);
    return raw ? raw.split(",").filter(Boolean) : [];
  }
  function writeUnconfirmed(list){
    writeSync(SYNC_FINGERPRINT_KEY, list.length ? list.slice(-SYNC_MAX_UNCONFIRMED).join(",") : null);
  }
  function syncFetch(url, options){
    const abort = typeof AbortController === "function" ? new AbortController() : null;
    const timer = abort ? setTimeout(function(){ abort.abort(); }, SYNC_TIMEOUT_MS) : null;
    options.signal = abort ? abort.signal : undefined;
    const done = function(){ if(timer) clearTimeout(timer); };
    return fetch(url, options).then(function(res){
      return res.json().catch(function(){ return null; }).then(function(data){ done(); return { status: res.status, data: data }; });
    }, function(err){ done(); throw err; });
  }

  // The server refused an upload. Either another copy really changed it, or an
  // earlier upload from this phone did save and its reply never arrived. Ask
  // the server for its version and fingerprint (never the progress) and see
  // whether it holds a copy this phone sent. Never rejects.
  function resolveConflict(id){
    return syncFetch("/api/progress?check=1", { method: "GET", headers: { "X-Bloom-Device-Id": id } }).then(function(r){
      const d = r.data;
      if(r.status === 200 && d && d.status === "ok" && Number.isInteger(d.version) && typeof d.fingerprint === "string" &&
         readUnconfirmed().indexOf(d.fingerprint) !== -1){
        // The server holds a copy this phone sent: take its version and carry on.
        writeSync(SYNC_VERSION_KEY, String(d.version));
        writeUnconfirmed([]);
        syncLastAt = Date.now();
        const seqNow = syncChangeSeq;
        return fingerprintOf(progressData()).then(function(current){
          if(current && current === d.fingerprint){
            // Nothing newer than what the server holds.
            if(syncChangeSeq === seqNow) writeSync(SYNC_CHANGED_KEY, null);
          }else{
            syncAgain = true;   // newer changes: upload them against the corrected version
          }
        });
      }
      // The server's copy is not one this phone sent: a real conflict.
      writeUnconfirmed([]);
      syncPausedUntilOpen = "the saved copy was changed somewhere else";
    }, function(){
      syncLastError = "no connection";
    });
  }

  function syncImportPending(){
    return readSync(SYNC_IMPORT_KEY) === "true";
  }

  // Replaces the saved copy with this phone's (just-imported) progress. Rather
  // than upload against the last version this phone saw, which may be long out
  // of date, it asks the server for its current version first and uploads
  // against that, or as a first save when the server has nothing. If the
  // version moves in between it asks again, once. It never reports a conflict.
  function importUpload(id, bundle, seq){
    const attempt = function(retried){
      return syncFetch("/api/progress?check=1", { method: "GET", headers: { "X-Bloom-Device-Id": id } }).then(function(c){
        const d = c.data;
        let lastSeen;
        if(c.status === 200 && d && d.status === "none") lastSeen = "none";
        else if(c.status === 200 && d && d.status === "ok" && Number.isInteger(d.version)) lastSeen = d.version;
        else{ syncLastError = "the server is unavailable"; return; }
        return fingerprintOf(bundle).then(function(fp){
          if(fp){
            const list = readUnconfirmed().filter(function(x){ return x !== fp; });
            list.push(fp);
            writeUnconfirmed(list);
          }
          return syncFetch("/api/progress", {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Bloom-Device-Id": id },
            body: JSON.stringify({ lastSeenVersion: lastSeen, progress: bundle })
          });
        }).then(function(r){
          if(r.status === 200 && r.data && r.data.status === "saved" && Number.isInteger(r.data.version)){
            writeSync(SYNC_VERSION_KEY, String(r.data.version));
            writeSync(SYNC_IMPORT_KEY, null);   // the saved copy is now the imported one
            // Changes made during the upload are not in it: the flag stays for a normal upload.
            if(syncChangeSeq === seq) writeSync(SYNC_CHANGED_KEY, null);
            writeUnconfirmed([]);
            syncLastAt = Date.now();
          }else if(r.status === 409){
            if(!retried) return attempt(true);
            syncLastError = "the saved copy kept changing";   // not a conflict pause: tries again at the next chance
          }else if(r.status === 413){
            writeUnconfirmed([]);
            syncPausedUntilOpen = "progress is too large to upload (over 4 MB)";
          }else if(r.status === 400){
            writeUnconfirmed([]);
            syncPausedUntilOpen = "the server refused the upload";
          }else{
            syncLastError = "the server is unavailable";
          }
        });
      });
    };
    return attempt(false).then(null, function(){ syncLastError = "no connection"; });
  }

  function uploadNow(){
    if(syncTimer){ clearTimeout(syncTimer); syncTimer = null; }
    const importing = syncImportPending();
    if(syncPausedUntilOpen && !importing) return;
    if(syncBusy){ syncAgain = true; return; }
    const id = readDeviceId();
    if(!id) return;
    const version = readSyncVersion();
    // Upload when something changed, or when this phone has never uploaded.
    if(!syncChanged() && version !== null && !importing) return;
    let bundle;
    try{ bundle = progressData(); }catch(e){ return; }
    if(!hasProgress(bundle)){
      // An import that has since been reset away leaves nothing to replace the saved copy with.
      if(importing) writeSync(SYNC_IMPORT_KEY, null);
      return;   // never upload an empty bundle
    }
    // An import replaces the saved copy, so a conflict noted earlier no longer applies.
    if(importing) syncPausedUntilOpen = null;
    const body = JSON.stringify({ lastSeenVersion: version === null ? "none" : version, progress: bundle });
    if(new TextEncoder().encode(body).length > SYNC_MAX_BYTES){
      syncPausedUntilOpen = "progress is too large to upload (over 4 MB)";
      refreshSyncStatus();
      return;
    }

    const seq = syncChangeSeq;
    syncBusy = true;
    syncLastError = null;
    refreshSyncStatus();
    const finish = function(){
      syncBusy = false;
      const again = syncAgain && !syncLastError && (!syncPausedUntilOpen || syncImportPending());
      syncAgain = false;
      refreshSyncStatus();
      if(again) uploadNow();
    };
    if(importing){ importUpload(id, bundle, seq).then(finish); return; }
    fingerprintOf(bundle).then(function(fp){
      // Recorded before the request goes out, so a reply that never arrives
      // still leaves a note of what was sent.
      if(fp){
        const list = readUnconfirmed().filter(function(x){ return x !== fp; });
        list.push(fp);
        writeUnconfirmed(list);
      }
      return syncFetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Bloom-Device-Id": id },
        body: body
      });
    }).then(function(r){
      if(r.status === 200 && r.data && r.data.status === "saved" && Number.isInteger(r.data.version)){
        writeSync(SYNC_VERSION_KEY, String(r.data.version));
        // Changes made while this upload was in flight are not in it, so
        // the flag stays set for the next one.
        if(syncChangeSeq === seq) writeSync(SYNC_CHANGED_KEY, null);
        writeUnconfirmed([]);
        syncLastAt = Date.now();
      }else if(r.status === 409){
        // Refused: find out whether that is a real conflict or only a lost reply.
        return resolveConflict(id);
      }else if(r.status === 413){
        writeUnconfirmed([]);
        syncPausedUntilOpen = "progress is too large to upload (over 4 MB)";
      }else if(r.status === 400){
        writeUnconfirmed([]);
        syncPausedUntilOpen = "the server refused the upload";
      }else{
        syncLastError = "the server is unavailable";   // outcome unknown: keep the note
      }
    }, function(){
      syncLastError = "no connection";                 // outcome unknown: keep the note
    }).then(finish);
  }
  function syncStatusText(){
    if(!readDeviceId()) return "Sync paused — this phone has no device ID.";
    if(syncPausedUntilOpen) return "Sync paused — " + syncPausedUntilOpen + ". Will try again next time Bloom opens.";
    if(syncBusy) return "Syncing…";
    if(syncLastError) return "Sync paused — " + syncLastError + ". Will retry.";
    const v = readSyncVersion();
    if(v === null) return "Not synced yet";
    if(syncChanged()) return (hasProgress(progressData()) ? "Changes waiting to sync" : "Nothing to sync yet") + " · last synced version " + v;
    return "Synced, version " + v + (syncLastAt ? ", at " + formatTime(syncLastAt) : "");
  }

  /* ---------------- settings / reset ---------------- */
  function toggleSettings(open){ showSettings = open; backupStatus = null; render(); }
  function confirmRetakePlacement(){
    if(!window.confirm("Retake the placement test? This will recalculate your Grammar & Punctuation level. Your lesson history stays saved.")) return;
    placementResult = null; save("placementResult", null);
    placementProgress = null; save("placementProgress", null);
    showSettings = false;
    openProfileScreen();
  }
  function confirmResetAll(){
    if(!window.confirm("Reset all progress? This clears your placement result, level, and full lesson history. This can't be undone.")) return;
    const keys = ["placementResult","placementProgress","moduleLevel","activeLesson","history","lastLessonResult","skillState","categoryState",ANSWER_LOG_KEY,ANSWER_LOG_DAMAGED_KEY,HISTORY_DAMAGED_KEY];
    keys.forEach(function(k){ unsaved.delete(k); });   // first, so no retry can write one back
    keys.forEach(function(k){ save(k, null); });
    skillState = {};
    categoryState = {};
    placementResult = null; placementProgress = null; moduleLevel = null;
    activeLesson = null; history = []; lastLessonResult = null;
    showSettings = false;
    navigate("home");
  }
  function dismissStandaloneNotice(){
    dismissedStandaloneNotice = true;
    save("dismissedStandaloneNotice", true);
    render();
  }

  /* ---------------- derived stats ---------------- */
  function computeStreak(){
    const lessons = savedLessons();
    if(!lessons.length) return 0;
    const days = new Set(lessons.map(function(h){ return new Date(h.date).toDateString(); }));
    let cursor = new Date();
    if(!days.has(cursor.toDateString())) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    while(days.has(cursor.toDateString())){
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }
  // null when no saved lesson has a score to average.
  function computeAvgScore(){
    const scores = savedLessons().map(function(h){ return h.scorePercent; }).filter(Number.isFinite);
    if(!scores.length) return null;
    return Math.round(scores.reduce(function(s, n){ return s + n; }, 0) / scores.length);
  }

  /* ================= RENDER: shared bits ================= */
  function svgIcon(name){
    const icons = {
      gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 0 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 0 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 0 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.55 1H21a2 2 0 0 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/></svg>',
      home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v9a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-9"/><path d="M9.5 20v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6"/></svg>',
      close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
      chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
      check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
      x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
      bloom: '<svg viewBox="0 0 24 24" fill="none"><g fill="#fff"><circle cx="12" cy="6.2" r="3.4"/><circle cx="17.4" cy="9.6" r="3.4"/><circle cx="15.4" cy="16" r="3.4"/><circle cx="8.6" cy="16" r="3.4"/><circle cx="6.6" cy="9.6" r="3.4"/></g><circle cx="12" cy="12" r="2.3" fill="#8FCB72"/></svg>',
      flame: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3-3 4-3 7.5A3 3 0 0 0 12 13a2 2 0 0 0 2-2c1.5 1 2 2.7 2 4.2A5.2 5.2 0 0 1 10.8 22 6 6 0 0 1 5 15.5C5 10.8 8.5 8.5 8.5 5.8c0-1.2-.5-2.3-.5-2.3S10 1 12 2z"/></svg>'
    };
    return icons[name] || "";
  }
  function headerBar(opts){
    opts = opts || {};
    const homeButton = '<button class="icon-btn" data-action="go-home" aria-label="Home">' + svgIcon("home") + "</button>";
    let left;
    if(opts.isHome){
      left = '<div class="brand"><div class="brand-mark">' + svgIcon("bloom") + '</div><span class="brand-name">Bloom</span></div>';
    } else if(opts.backAction){
      left = '<button class="btn btn-outline btn-sm" data-action="' + opts.backAction + '">Back</button>';
    } else {
      left = homeButton;
    }
    let right = opts.homeRight ? homeButton : opts.right || "";
    if(opts.gear){
      right = '<button class="icon-btn" data-action="open-settings" aria-label="Settings">' + svgIcon("gear") + "</button>";
    }
    return '<header class="app-header">' + left + "<span></span>" + right + "</header>";
  }
  function atmosphere(){
    return '<div class="bg-atmosphere" aria-hidden="true"><span class="b1"></span><span class="b2"></span><span class="b3"></span></div>';
  }
  function progressBar(current, total){
    const pct = Math.round((current / total) * 100);
    return '' +
      '<div class="stack-sm">' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="progress-meta"><span>Question ' + current + ' of ' + total + "</span><span>" + pct + "% there</span></div>" +
      "</div>";
  }
  function choiceListHTML(opts){
    // opts: {options, correctIndex, selectedIndex, locked, action}
    return '<div class="choice-list">' + opts.options.map(function(text, i){
      let cls = "choice selectable";
      if(opts.locked){
        if(i === opts.correctIndex) cls = "choice is-correct";
        else if(i === opts.selectedIndex) cls = "choice is-wrong";
        else cls = "choice is-muted";
      } else if(i === opts.selectedIndex){
        cls += " is-selected";
      }
      const disabled = opts.locked ? "disabled" : "";
      return '<button type="button" class="' + cls + '" data-action="' + opts.action + '" data-index="' + i + '" ' + disabled + '>' +
        '<span class="choice-letter">' + letterFor(i) + '</span><span>' + esc(text) + "</span>" +
      "</button>";
    }).join("") + "</div>";
  }
  function passageHTML(q){
    const p = getPassageFor(q);
    if(!p) return "";
    return '<div class="passage-box">' + esc(p) + "</div>";
  }
  function navCard(opts){
    // opts: {title, subtitle, buttonLabel, action, primary, locked, extra}
    const wrapStyle = opts.locked ? ' style="opacity:.65;"' : "";
    const btn = opts.locked
      ? '<button type="button" class="btn btn-outline" disabled>' + esc(opts.buttonLabel) + "</button>"
      : '<button type="button" class="btn ' + (opts.primary ? "btn-primary" : "btn-secondary") + '" data-action="' + opts.action + '">' + esc(opts.buttonLabel) + "</button>";
    return '<div class="card stack-sm"' + wrapStyle + '>' +
      '<h3 class="title-md">' + esc(opts.title) + "</h3>" +
      '<p class="sub">' + opts.subtitle + "</p>" +
      btn +
      (opts.extra || "") +
    "</div>";
  }
  function renderStandaloneNotice(){
    return '<div class="card-soft row-between" style="border-color:var(--beige-deep);">' +
      '<p class="sub" style="flex:1; padding-right:8px;">You\'re using Bloom in Safari — for one consistent place to pick up where you left off, add it to your home screen instead.</p>' +
      '<button class="icon-btn" data-action="dismiss-standalone-notice" aria-label="Dismiss">' + svgIcon("close") + "</button>" +
    "</div>";
  }

  /* ================= RENDER: screens ================= */
  function renderHome(){
    const avg = computeAvgScore();
    const lessonCount = savedLessons().length;

    let greetTitle, greetBody;
    if(placementResult){
      greetTitle = "Ready for today's practice?";
      // The overall level is not shown: each category has its own level on the
      // results screen. It is still kept in the code as the fallback for old
      // results that have no category scores.
      greetBody = "Your placement results are in.";
    } else if(placementProgress){
      greetTitle = "Pick up where you left off";
      greetBody = "Your placement test is waiting for you.";
    } else {
      greetTitle = "Let's find your starting point";
      greetBody = "Everything here starts with a quick placement test.";
    }

    const notice = (!isStandalone() && !dismissedStandaloneNotice) ? renderStandaloneNotice() : "";
    const lessonBanner = activeLesson ? (
      '<div class="card-soft row-between" style="border-color:var(--amethyst-deep);">' +
        '<div><p style="font-weight:800;">Lesson in progress</p><p class="sub">Question ' + (activeLesson.index + 1) + " of " + activeLesson.questions.length + "</p></div>" +
        '<button class="btn btn-primary btn-sm" data-action="resume-lesson">Resume</button>' +
      "</div>"
    ) : "";

    let placementSub, placementBtnLabel, placementExtra = "";
    if(placementResult){
      placementSub = "Completed " + formatDate(placementResult.completedAt);
      placementBtnLabel = "Review results";
      placementExtra = '<button type="button" class="btn-ghost btn-sm" data-action="retake-placement" style="margin:0 auto;">Retake test</button>';
    } else if(placementProgress){
      const answered = placementProgress.answers.filter(function(a){ return a !== null; }).length;
      placementSub = answered + " of " + placementProgress.order.length + " questions complete";
      placementBtnLabel = "Resume placement test";
      placementExtra = '<button type="button" class="btn-ghost btn-sm" data-action="restart-placement" style="margin:0 auto;">Start over instead</button>';
    } else {
      placementSub = "42 questions · about 25–35 minutes, pause anytime.";
      placementBtnLabel = "Begin placement test";
    }
    const placementCard = navCard({
      title: "1 · Placement test", subtitle: placementSub, buttonLabel: placementBtnLabel,
      action: "open-placement", primary: !placementResult, extra: placementExtra
    });

    const lessonsLocked = !placementResult;
    const lessonsCard = navCard({
      title: "2 · My lessons",
      subtitle: lessonsLocked
        ? "Complete your placement test to unlock this module."
        : "Adaptive practice",
      buttonLabel: lessonsLocked ? "Locked for now" : "Start a lesson",
      action: "open-lessons", primary: true, locked: lessonsLocked
    });

    const historyCard = navCard({
      title: "3 · Lesson history",
      subtitle: lessonCount
        ? (lessonCount + " lesson" + (lessonCount === 1 ? "" : "s") + " completed" + (avg === null ? "" : " · " + avg + "% average score"))
        : "No lessons yet — your history will show up here.",
      buttonLabel: "View history", action: "open-history"
    });

    return atmosphere() + headerBar({ isHome:true, gear:true }) +
      '<main id="app-main" class="app-main screen">' +
        notice +
        lessonBanner +
        '<div class="hero-card">' +
          '<div class="eyebrow">Bloom</div>' +
          '<h1 class="title-lg" style="margin-top:6px;">' + esc(greetTitle) + "</h1>" +
          '<p class="sub" style="color:rgba(255,255,255,.92); margin-top:8px;">' + greetBody + "</p>" +
        "</div>" +
        '<div class="stack">' + placementCard + lessonsCard + historyCard + "</div>" +
        (placementResult ? (
          '<div class="stat-grid" style="grid-template-columns:repeat(2, 1fr);">' +
            '<div class="stat-tile"><div class="num">' + lessonCount + '</div><div class="lbl">LESSONS DONE</div></div>' +
            '<div class="stat-tile"><div class="num">' + (avg === null ? "—" : avg + "%") + '</div><div class="lbl">AVG SCORE</div></div>' +
          "</div>"
        ) : "") +
      "</main>" +
      (showSettings ? renderSettingsSheet() : "") +
      (pendingImport ? renderImportConfirm() : "") +
      (restoredSummary ? renderRestoredSummary() : "");
  }

  function renderProfile(){
    const savedAge = profileFormAge;
    const savedEdu = profileFormEducation;
    return atmosphere() + headerBar({}) +
      '<main id="app-main" class="app-main screen">' +
        '<div class="stack-sm">' +
          '<span class="eyebrow">Before you begin</span>' +
          '<h1 class="title-lg">Quick profile</h1>' +
          '<p class="sub">Just two questions — this helps put your results in context.</p>' +
        "</div>" +
        '<div class="card stack">' +
          (profileError ? '<div class="card-soft" style="border-color:var(--danger-bg); color:var(--danger);">' + esc(profileError) + "</div>" : "") +
          '<div class="field">' +
            '<label for="profile-age">Your age</label>' +
            '<input type="number" id="profile-age" class="text-input" inputmode="numeric" min="5" max="120" placeholder="e.g. 34" value="' + esc(savedAge) + '" />' +
          "</div>" +
          '<div class="field">' +
            '<label for="profile-education">Highest level of education completed</label>' +
            '<select id="profile-education" class="select">' +
              '<option value="" ' + (savedEdu ? "" : "selected") + " disabled>Select one</option>" +
              EDUCATION_LEVELS.map(function(level){
                return '<option value="' + esc(level) + '" ' + (level === savedEdu ? "selected" : "") + ">" + esc(level) + "</option>";
              }).join("") +
            "</select>" +
          "</div>" +
          '<button class="btn btn-primary" data-action="submit-profile">Continue to placement test</button>' +
        "</div>" +
      "</main>";
  }

  function renderPlacement(){
    const idx = placementProgress.currentIndex;
    const q = PLACEMENT_BY_ID[placementProgress.order[idx]];
    const selected = placementProgress.answers[idx];
    const isLast = idx === placementProgress.order.length - 1;
    return atmosphere() +
      headerBar({}) +
      '<main id="app-main" class="app-main screen">' +
        progressBar(idx + 1, placementProgress.order.length) +
        '<div class="card stack">' +
          '<div class="row-between" style="flex-wrap:wrap; row-gap:8px;">' +
            '<span class="pill pill-amethyst" style="white-space:nowrap;">' + esc(CATEGORY_NAMES[q.category]) + "</span>" +
          "</div>" +
          passageHTML(q) +
          '<div class="prompt-box">' + renderPrompt(q.prompt) + "</div>" +
          choiceListHTML({ options:q.options, selectedIndex:selected, locked:false, action:"select-placement" }) +
        "</div>" +
        '<div class="btn-row">' +
          (idx > 0 ? '<button class="btn btn-outline" data-action="prev-placement">Back</button>' : "") +
          '<button class="btn btn-primary" data-action="next-placement" ' + (selected === null ? "disabled" : "") + ">" + (isLast ? "Finish test" : "Next question") + "</button>" +
        "</div>" +
      "</main>";
  }

  function ceilingBand(n){
    for(let i = 0; i < CEILING_BANDS.length; i++){ if(n <= CEILING_BANDS[i].max) return i; }
    return CEILING_BANDS.length - 1;
  }
  function levelMeterHTML(ceiling){
    let out = '<div class="level-meter" role="img" aria-label="Level ' + ceiling + ' of 10">';
    for(let i = 1; i <= 10; i++) out += "<span" + (i <= ceiling ? ' class="on"' : "") + "></span>";
    return out + "</div>";
  }
  function subSkillChipsHTML(subSkills){
    const names = Object.keys(subSkills).sort(function(a, b){
      const byPct = subSkills[b].pct - subSkills[a].pct;
      return byPct !== 0 ? byPct : subSkills[b].total - subSkills[a].total;
    });
    return '<div class="chip-row">' + names.map(function(n){
      const s = subSkills[n];
      // A skill with only one question behind it gets a plain outline, no color.
      const cls = s.total === 1 ? "chip-single" : s.pct >= 67 ? "chip-good" : s.pct >= 34 ? "chip-mid" : "chip-low";
      return '<span class="chip ' + cls + '">' + esc(n) + " <b>" + s.correct + "/" + s.total + "</b></span>";
    }).join("") + "</div>";
  }
  // Easy / middle / hard groups for the per-category breakdown, by rated level.
  const ANSWER_BANDS = [
    { label: "Easy", lo: 1, hi: 3 },
    { label: "Middle", lo: 4, hi: 7 },
    { label: "Hard", lo: 8, hi: 10 }
  ];
  // What the record shows for one category: how many questions, the hardest
  // level answered right, the lowest level missed, and right/wrong counts per
  // band. Shown so the score reads as the rough measure it is.
  function categoryBreakdownHTML(items){
    const right = items.filter(function(i){ return i.correct; }).map(function(i){ return i.difficulty; });
    const wrong = items.filter(function(i){ return !i.correct; }).map(function(i){ return i.difficulty; });
    const hardest = right.length ? "level " + Math.max.apply(null, right) : "none answered right";
    const missFrom = wrong.length ? "level " + Math.min.apply(null, wrong) : "no misses";
    const bands = ANSWER_BANDS.map(function(b){
      const inBand = items.filter(function(i){ return i.difficulty >= b.lo && i.difficulty <= b.hi; });
      const ok = inBand.filter(function(i){ return i.correct; }).length;
      return '<div class="answer-band"><span class="answer-band-label">' + b.label + " " + b.lo + "–" + b.hi + "</span>" +
        "<span>" + ok + " right · " + (inBand.length - ok) + " wrong</span></div>";
    }).join("");
    return '<div class="answer-breakdown">' +
        '<div class="answer-facts"><span>Hardest level answered right: <b>' + esc(hardest) + "</b></span>" +
        "<span>Misses began at: <b>" + esc(missFrom) + "</b></span></div>" +
        '<div class="answer-bands">' + bands + "</div>" +
        '<p class="sub" style="font-size:.8rem;">Based on ' + items.length + " question" + (items.length === 1 ? "" : "s") + " — a rough reading, not an exact score.</p>" +
      "</div>";
  }
  // One factual line per card from the saved sub-skill counts: the skill
  // with the most misses (2 or more), ties broken by the lower right-rate,
  // and every skill still tied named together.
  function missedMostHTML(subSkills){
    const names = Object.keys(subSkills || {}).filter(function(n){
      const s = subSkills[n];
      return s && s.total - s.correct >= 2;
    });
    if(!names.length) return '<p class="sub">No single skill stood out on this test.</p>';
    function misses(n){ return subSkills[n].total - subSkills[n].correct; }
    function rate(n){ return subSkills[n].correct / subSkills[n].total; }
    const most = Math.max.apply(null, names.map(misses));
    let top = names.filter(function(n){ return misses(n) === most; });
    const lowRate = Math.min.apply(null, top.map(rate));
    top = top.filter(function(n){ return rate(n) === lowRate; });
    return '<p class="sub">Missed most on this test: ' + esc(joinWithAnd(top.map(function(n){
      return n + " (" + subSkills[n].correct + " of " + subSkills[n].total + " right)";
    }))) + "</p>";
  }
  function categoryCardHTML(key, c, items){
    const band = ceilingBand(c.ceiling);
    const insights = CATEGORY_INSIGHTS[key];
    const insight = insights ? insights[band] : "";
    return '<div class="card stack-sm">' +
        '<div class="row-between" style="flex-wrap:wrap; row-gap:6px;">' +
          '<span style="font-weight:800;">' + esc(c.name) + "</span>" +
          '<span class="pill pill-amethyst" style="white-space:nowrap;">Level ' + c.ceiling + " · " + esc(CEILING_BANDS[band].name) + "</span>" +
        "</div>" +
        levelMeterHTML(c.ceiling) +
        (items && items.length ? categoryBreakdownHTML(items) : "") +
        (insight ? '<p class="sub">' + esc(insight) + "</p>" : "") +
        missedMostHTML(c.subSkills) +
        subSkillChipsHTML(c.subSkills) +
      "</div>";
  }
  // Areas whose unrounded scores sit within this many levels of the top (or
  // bottom) score are named together, so a near-tie never singles one out.
  const SNAPSHOT_CLOSE_GAP = 1.0;
  const SNAPSHOT_TOLERANCE = 0.0001;
  function joinWithAnd(list){
    if(list.length <= 1) return list.join("");
    if(list.length === 2) return list[0] + " and " + list[1];
    return list.slice(0, -1).join(", ") + ", and " + list[list.length - 1];
  }
  function snapshotLineHTML(keys, raw, scores){
    if(!keys.length) return "";
    const values = keys.map(function(k){ return raw[k]; });
    const max = Math.max.apply(null, values);
    const min = Math.min.apply(null, values);
    if(max - min <= SNAPSHOT_CLOSE_GAP + SNAPSHOT_TOLERANCE){
      return '<p class="sub">Your areas are about even.</p>';
    }
    const strongest = keys.filter(function(k){ return max - raw[k] <= SNAPSHOT_CLOSE_GAP + SNAPSHOT_TOLERANCE; });
    const focus = keys.filter(function(k){
      return raw[k] - min <= SNAPSHOT_CLOSE_GAP + SNAPSHOT_TOLERANCE && strongest.indexOf(k) < 0;
    });
    function group(list){
      return joinWithAnd(list.map(function(k){
        return '<strong style="color:var(--ink)">' + esc(scores[k].name) + "</strong> (level " + scores[k].ceiling + ")";
      })) + (list.length > 1 ? " — these are close" : "");
    }
    return '<p class="sub">Strongest: ' + group(strongest) +
      (focus.length ? " · Focus next on " + group(focus) : "") + "</p>";
  }
  function detailedResultHTML(r){
    const record = recordForResult(r);
    // Each category's unrounded score where the record covers it, otherwise
    // its saved level; cards are ordered by it, highest first.
    const raw = {};
    Object.keys(r.categoryScores).forEach(function(k){
      const items = record ? recordItems(record, k) : [];
      raw[k] = items.length ? staircaseRaw(items) : r.categoryScores[k].ceiling;
    });
    const keys = Object.keys(r.categoryScores).sort(function(a, b){
      return r.categoryScores[b].ceiling - r.categoryScores[a].ceiling;
    }).sort(function(a, b){
      const d = raw[b] - raw[a];
      return Math.abs(d) <= SNAPSHOT_TOLERANCE ? 0 : d;
    });
    const hasSingle = keys.some(function(k){
      const subs = r.categoryScores[k].subSkills || {};
      return Object.keys(subs).some(function(n){ return subs[n] && subs[n].total === 1; });
    });
    return '<div class="card stack-sm">' +
        '<h3 class="title-md">Your snapshot</h3>' +
        (record
          ? '<p class="sub">Each category is scored 1–10 from every answer you gave in it: the level of each question, nudged up for a right answer and down for a miss, with later questions counting more.</p>'
          : '<p class="sub">Each category is scored 1–10 by the hardest level you were still answering correctly at the end of the test — your ceiling, not your percentage.</p>') +
        snapshotLineHTML(keys, raw, r.categoryScores) +
      "</div>" +
      keys.map(function(k){ return categoryCardHTML(k, r.categoryScores[k], record ? recordItems(record, k) : null); }).join("") +
      '<p class="sub" style="font-size:.8rem;">Sub-skill counts come from a light sample across 42 questions — a 1/1 or 0/1 is a hint, not a verdict.' +
        (hasSingle ? " A chip with a plain outline has only one question behind it, so it gets no color." : "") + "</p>";
  }
  // Results saved before the scoring engine existed have no categoryScores,
  // so they keep the original percentage breakdown until the test is retaken.
  function legacyResultHTML(r){
    return '<div class="card stack">' +
        '<h3 class="title-md">Strengths &amp; growth areas</h3>' +
        "<div>" + r.breakdown.map(function(b){
          return '<div class="bar-row"><div class="bar-row-top"><span>' + esc(b.name) + "</span><span>" + b.pct + "%</span></div>" +
            '<div class="bar-track"><div class="bar-fill ' + pctColorClass(b.pct) + '" style="width:' + b.pct + '%"></div></div></div>';
        }).join("") + "</div>" +
        '<p class="sub">Retake the test to see your level-by-level breakdown.</p>' +
      "</div>";
  }
  // The overall 1-5 level is shown only for results saved before category
  // scores existed, where it is all there is; otherwise each category's own
  // score stands on its own.
  function renderPlacementResult(){
    const r = placementResult;
    if(r.categoryScores){
      return atmosphere() + headerBar({}) +
        '<main id="app-main" class="app-main screen">' +
          '<div class="hero-card center">' +
            '<div class="eyebrow">Placement complete</div>' +
            '<h1 class="title-lg">Your results by category</h1>' +
            '<p style="margin-top:14px; font-weight:800; color:#fff;">' + r.correct + " / " + r.total + " correct (" + r.scorePercent + "%)</p>" +
          "</div>" +
          detailedResultHTML(r) +
          '<div class="btn-row">' +
            '<button class="btn btn-outline" data-action="retake-placement">Retake test</button>' +
            '<button class="btn btn-primary" data-action="go-home">Back to home</button>' +
          "</div>" +
        "</main>";
    }
    const pct = Math.round((r.level / 5) * 100);
    return atmosphere() + headerBar({}) +
      '<main id="app-main" class="app-main screen">' +
        '<div class="hero-card center">' +
          '<div class="eyebrow">Placement complete</div>' +
          '<div class="level-ring" style="--pct:' + pct + '; margin:14px auto; background: conic-gradient(#fff calc(' + pct + '*1%), rgba(255,255,255,.35) 0);">' +
            '<div class="level-ring-inner" style="background:rgba(255,255,255,.98);"><span class="n" style="color:var(--amethyst-deep)">L' + r.level + '</span><span class="l" style="color:var(--ink-soft)">LEVEL</span></div>' +
          "</div>" +
          '<h1 class="title-lg">' + esc(r.levelName) + "</h1>" +
          '<p class="sub" style="color:rgba(255,255,255,.92); margin-top:6px;">' + esc(LEVEL_BLURB[r.level]) + "</p>" +
          '<p style="margin-top:14px; font-weight:800; color:#fff;">' + r.correct + " / " + r.total + " correct (" + r.scorePercent + "%)</p>" +
        "</div>" +
        legacyResultHTML(r) +
        '<div class="btn-row">' +
          '<button class="btn btn-outline" data-action="retake-placement">Retake test</button>' +
          '<button class="btn btn-primary" data-action="go-home">Back to home</button>' +
        "</div>" +
      "</main>";
  }

  function renderImportConfirm(){
    return '<div class="overlay" data-action="cancel-import">' +
      '<div class="sheet stack" data-action="noop">' +
        '<h3 class="title-md">Replace your progress?</h3>' +
        '<p class="sub">This will replace the progress currently in Bloom with the progress in this backup. Continue?</p>' +
        '<div class="btn-row">' +
          '<button class="btn btn-outline" data-action="cancel-import">Cancel</button>' +
          '<button class="btn btn-primary" data-action="confirm-import">Replace</button>' +
        "</div>" +
      "</div>" +
    "</div>";
  }
  function renderRestoredSummary(){
    return '<div class="overlay" data-action="finish-import">' +
      '<div class="sheet stack" data-action="noop">' +
        '<h3 class="title-md">Progress restored</h3>' +
        (restoredSummary.lines.length
          ? '<div class="card-soft stack-sm">' + restoredSummary.lines.map(function(l){
              return '<div class="sub"><strong style="color:var(--ink)">' + esc(l[0]) + ":</strong> " + esc(l[1]) + "</div>";
            }).join("") + "</div>"
          : "") +
        '<button class="btn btn-primary" data-action="finish-import">Done</button>' +
      "</div>" +
    "</div>";
  }
  function renderSettingsSheet(){
    return '<div class="overlay" data-action="close-settings">' +
      '<div class="sheet stack" data-action="noop">' +
        '<div class="row-between"><h3 class="title-md">Settings</h3><button class="icon-btn" data-action="close-settings">' + svgIcon("close") + "</button></div>" +
        '<button class="btn btn-outline" data-action="retake-placement">Retake placement test</button>' +
        '<button class="btn btn-outline" data-action="export-progress">Export my progress</button>' +
        '<button class="btn btn-outline" data-action="import-progress">Import my progress</button>' +
        '<button class="btn btn-outline" style="color:var(--danger); border-color:var(--danger-bg);" data-action="reset-all">Reset all progress</button>' +
        '<p class="sub center" style="font-size:.82rem;" data-sync-status>' + esc(syncStatusText()) + "</p>" +
        (backupStatus
          ? '<div class="card-soft" style="' + (backupStatus.ok
              ? "border-color:var(--success-bg); color:var(--success);"
              : "border-color:var(--danger-bg); color:var(--danger);") + '">' + esc(backupStatus.text) + "</div>"
          : "") +
      "</div>" +
    "</div>";
  }

  const MIXED_LABEL = "Mixed, all areas";
  function renderLessonArea(){
    function areaButton(key, text){
      return '<button class="btn btn-primary btn-area" data-action="choose-area" data-focus="' + esc(key) + '">' + esc(text) + "</button>";
    }
    return atmosphere() + headerBar({ backAction:"go-home" }) +
      '<main id="app-main" class="app-main screen">' +
        '<div class="stack-sm"><span class="eyebrow">Adaptive practice</span><h1 class="title-lg">What do you want to work on?</h1></div>' +
        '<div class="stack">' +
          areaButton("", MIXED_LABEL) +
          Object.keys(CATEGORY_NAMES).map(function(cat){ return areaButton(categoryFocusKey(cat), CATEGORY_NAMES[cat]); }).join("") +
        "</div>" +
      "</main>";
  }
  function renderLessonSetup(){
    const focus = parseFocus(selectedFocus);
    const requested = computeQuestionCount(selectedDuration);
    const available = focus ? focusQuestionCount(focus) : requested;
    const count = Math.min(requested, available);

    // Every option's value is a complete focus key, and each "All of" option
    // carries the key of the choice above it, so picking anything in a higher
    // dropdown resets the ones below.
    function option(key, text, selected){
      return '<option value="' + esc(key) + '" ' + (selected ? "selected" : "") + ">" + esc(text) + "</option>";
    }
    function selectField(id, label, options){
      return '<div class="field">' +
          '<label for="' + id + '">' + esc(label) + "</label>" +
          '<select id="' + id + '" class="select" data-focus-select>' + options + "</select>" +
        "</div>";
    }
    function skillOptions(cat, subs){
      return subs.map(function(n){ return option(skillKey(cat, n), n, !!focus && focus.sub === n); }).join("");
    }
    let focusFields = "";
    if(focus){
      const allOfCategory = option(categoryFocusKey(focus.cat), "All of " + (focus.cat === "error" ? "Grammar" : CATEGORY_NAMES[focus.cat]), focus.kind === "category");
      if(focus.cat === "error"){
        const groups = grammarGroups();
        const group = groups.find(function(g){
          return focus.kind === "group" ? groupFocusKey(g.id) === focus.key : g.subs.indexOf(focus.sub) >= 0;
        });
        focusFields += selectField("narrow-select", "Choose your focus", allOfCategory +
          groups.map(function(g){ return option(groupFocusKey(g.id), g.name, g === group); }).join(""));
        if(group){
          focusFields += selectField("skill-select", "Choose one skill",
            option(groupFocusKey(group.id), "All of " + group.name, focus.kind === "group") +
            skillOptions("error", group.subs));
        }
      } else {
        focusFields += selectField("narrow-select", "Choose your focus", allOfCategory +
          skillOptions(focus.cat, lessonSkills().filter(function(s){ return s.cat === focus.cat; }).map(function(s){ return s.sub; })));
      }
    }

    return atmosphere() + headerBar({ backAction:"lesson-area", homeRight:true }) +
      '<main id="app-main" class="app-main screen">' +
        '<div class="stack-sm"><span class="eyebrow">Adaptive practice</span><h1 class="title-lg">' + esc(focus ? CATEGORY_NAMES[focus.cat] : MIXED_LABEL) + "</h1></div>" +
        '<div class="card stack">' +
          focusFields +
          '<div class="field">' +
            '<label for="duration-select">How long do you want to practice?</label>' +
            '<select id="duration-select" class="select" data-action="change-duration">' +
              DURATION_OPTIONS.map(function(m){ return '<option value="' + m + '" ' + (m === selectedDuration ? "selected" : "") + ">" + m + " minutes</option>"; }).join("") +
            "</select>" +
          "</div>" +
          '<div class="card-soft stack-sm">' +
            '<div class="row-between">' +
              '<span class="sub">Estimated length</span><span style="font-weight:800;">~' + count + (count === 1 ? " question" : " questions") + "</span>" +
            "</div>" +
            (focus && available < requested
              ? '<span class="sub" style="font-size:.82rem;">That\'s every question in ' + esc(focus.label) + ".</span>"
              : "") +
          "</div>" +
          '<button class="btn btn-primary" data-action="begin-lesson">Begin lesson</button>' +
        "</div>" +
      "</main>";
  }

  const REPEATS_NOTE = "Some questions in this lesson are repeats until more are added.";
  function renderLesson(){
    const idx = activeLesson.index;
    const q = activeLesson.questions[idx];
    const answer = activeLesson.answers[idx];
    const locked = !!answer;
    const isLast = idx === activeLesson.questions.length - 1;
    let feedback = "";
    if(locked){
      feedback = '<div class="feedback ' + (answer.isCorrect ? "correct" : "incorrect") + '">' +
        '<div class="feedback-icon">' + svgIcon(answer.isCorrect ? "check" : "x") + "</div>" +
        '<div><div class="feedback-title">' + (answer.isCorrect ? "Nice — that’s correct!" : "Not quite") + "</div>" +
        '<div class="feedback-body">' + esc(q.explanation) + "</div></div>" +
      "</div>";
    }
    return atmosphere() +
      headerBar({}) +
      '<main id="app-main" class="app-main screen">' +
        progressBar(idx + 1, activeLesson.questions.length) +
        (idx === 0 && activeLesson.hasRepeats ? '<p class="sub" style="font-size:.82rem;">' + esc(REPEATS_NOTE) + "</p>" : "") +
        '<div class="card stack">' +
          '<div class="row-between" style="flex-wrap:wrap; row-gap:8px;">' +
            '<span class="pill pill-rose">' + esc(q.sub) + "</span>" +
          "</div>" +
          '<div class="prompt-box">' + renderPrompt(q.prompt) + "</div>" +
          choiceListHTML({ options:q.options, correctIndex:q.correctIndex, selectedIndex: answer ? answer.selectedIndex : null, locked:locked, action:"select-lesson" }) +
          feedback +
        "</div>" +
        (locked ? '<button class="btn btn-primary" data-action="next-lesson">' + (isLast ? "See my results" : "Next question") + "</button>" : "") +
      "</main>";
  }

  function renderLessonResult(){
    const r = lastLessonResult;
    const worst = r.breakdown[0];
    const best = r.breakdown[r.breakdown.length - 1];
    let suggestion = "";
    if(r.scorePercent >= 90 && moduleLevel < 5){
      suggestion = '<div class="card-soft stack-sm" style="border-color:var(--lime-deep);">' +
        '<p style="font-weight:800;">You’re crushing these lessons!</p>' +
        '<p class="sub">Ready for harder questions?</p>' +
        '<button class="btn btn-secondary btn-sm" data-action="level-up">Make lessons harder</button>' +
      "</div>";
    } else if(r.scorePercent < 45 && moduleLevel > 1){
      suggestion = '<div class="card-soft stack-sm" style="border-color:var(--rose-deep);">' +
        '<p style="font-weight:800;">This level is stretching you right now.</p>' +
        '<p class="sub">Want to drop back to easier questions for a bit to build confidence?</p>' +
        '<button class="btn btn-secondary btn-sm" data-action="level-down">Make lessons easier</button>' +
      "</div>";
    }
    return atmosphere() + headerBar({}) +
      '<main id="app-main" class="app-main screen">' +
        '<div class="hero-card center">' +
          '<div class="eyebrow">Lesson complete</div>' +
          '<h1 class="title-lg" style="margin-top:6px;">' + r.scorePercent + "% score</h1>" +
          '<p class="sub" style="color:rgba(255,255,255,.92); margin-top:6px;">' + r.correct + " of " + r.total + " correct · " + r.durationMinutes + " min lesson</p>" +
        "</div>" +
        '<div class="card stack">' +
          '<h3 class="title-md">How you did</h3>' +
          '<div>' + r.breakdown.map(function(b){
            return '<div class="bar-row"><div class="bar-row-top"><span>' + esc(b.sub) + "</span><span>" + b.correct + "/" + b.total + "</span></div>" +
              '<div class="bar-track"><div class="bar-fill ' + pctColorClass(b.pct) + '" style="width:' + b.pct + '%"></div></div></div>';
          }).join("") + "</div>" +
          '<p class="sub">Strongest: <strong style="color:var(--ink)">' + esc(best.sub) + "</strong> · Keep practicing <strong style=\"color:var(--ink)\">" + esc(worst.sub) + "</strong></p>" +
        "</div>" +
        suggestion +
        '<div class="btn-row">' +
          '<button class="btn btn-outline" data-action="go-home">Home</button>' +
          '<button class="btn btn-primary" data-action="repeat-lesson">Repeat lesson</button>' +
        "</div>" +
      "</main>";
  }

  function renderHistory(){
    const lessons = savedLessons();
    if(!lessons.length){
      return atmosphere() + headerBar({}) +
        '<main id="app-main" class="app-main screen">' +
          '<div class="empty-state"><div class="emoji">📔</div><h3 class="title-md">No lessons yet</h3><p class="sub">Finish your first lesson and it’ll show up here.</p></div>' +
        "</main>";
    }
    return atmosphere() + headerBar({}) +
      '<main id="app-main" class="app-main screen">' +
        '<h1 class="title-lg">Lesson history</h1>' +
        '<div class="list">' + lessons.map(function(h){
          return '<button type="button" class="list-item" data-action="open-history-detail" data-id="' + h.id + '">' +
            '<div class="avatar">' + h.scorePercent + "%</div>" +
            '<div class="meta"><div class="top">' + h.durationMinutes + " min lesson</div>" +
            '<div class="bottom">' + formatDate(h.date) + " at " + formatTime(h.date) + " · " + h.correct + "/" + h.total + " correct</div></div>" +
            '<span class="chev">' + svgIcon("chev") + "</span>" +
          "</button>";
        }).join("") + "</div>" +
      "</main>";
  }

  // One question on the history detail screen. An entry whose text can't be
  // found keeps its number, and its skill and result where they were saved.
  function reviewItemHTML(entry, i){
    const q = readEntry(entry);
    if(!q){
      const kept = entry && typeof entry === "object" ? entry : {};
      const skill = typeof kept.sub === "string" && kept.sub ? " · " + esc(kept.sub) : "";
      return '<div class="review-item stack-sm">' +
        '<div class="row-between"><span class="q-num">Question ' + (i + 1) + skill + "</span>" +
        (typeof kept.isCorrect === "boolean" ? '<span class="pill ' + (kept.isCorrect ? "pill-lime" : "pill-rose") + '">' + (kept.isCorrect ? "Correct" : "Missed") + "</span>" : "") + "</div>" +
        '<p class="sub">This question\'s text is no longer available.</p>' +
      "</div>";
    }
    return '<div class="review-item stack-sm">' +
      '<div class="row-between"><span class="q-num">Question ' + (i + 1) + " · " + esc(q.sub || "") + '</span><span class="pill ' + (q.isCorrect ? "pill-lime" : "pill-rose") + '">' + (q.isCorrect ? "Correct" : "Missed") + "</span></div>" +
      (getPassageFor(q) ? passageHTML(q) : "") +
      '<div class="prompt-box">' + renderPrompt(q.prompt) + "</div>" +
      choiceListHTML({ options:q.options, correctIndex:q.correctIndex, selectedIndex:q.userIndex, locked:true, action:"noop" }) +
      '<div class="feedback ' + (q.isCorrect ? "correct" : "incorrect") + '"><div class="feedback-icon">' + svgIcon(q.isCorrect ? "check" : "x") + '</div><div class="feedback-body" style="margin-top:0;">' + esc(q.explanation) + "</div></div>" +
    "</div>";
  }

  function renderHistoryDetail(){
    const r = viewParams.record;
    return atmosphere() + headerBar({}) +
      '<main id="app-main" class="app-main screen">' +
        '<div class="stack-sm">' +
          '<span class="eyebrow">' + formatDate(r.date) + "</span>" +
          '<h1 class="title-lg">' + r.scorePercent + "% · " + r.correct + "/" + r.total + " correct</h1>" +
        "</div>" +
        (Array.isArray(r.questions)
          ? '<div>' + r.questions.map(reviewItemHTML).join("") + "</div>"
          : '<p class="sub">This lesson\'s questions are no longer available.</p>') +
      "</main>";
  }

  /* ================= save warning ================= */
  // It lives outside #app, so showing it, hiding it or updating it never
  // redraws a screen. While it shows, #app takes the space above it and
  // scrolls by itself, so the warning is always in view and covers nothing.
  const SAVE_WARNING_TEXT = "Bloom couldn't save your latest progress. Storage may be full. Don't close Bloom yet. Tap Export backup and keep the file.";
  let saveWarning = null;
  function addSaveWarning(){
    // The two live regions exist, empty, from the start: screen readers
    // announce text put into a region they already know about.
    saveWarning = document.createElement("div");
    saveWarning.id = "save-warning";
    saveWarning.innerHTML = '<div class="save-warning-inner">' +
      '<p role="alert"></p>' +
      '<button type="button" class="btn btn-primary btn-sm" data-action="export-progress" hidden>Export backup</button>' +
      '<p class="save-warning-status" role="status"></p>' +
    "</div>";
    document.body.appendChild(saveWarning);
    if(typeof ResizeObserver === "function") new ResizeObserver(sizeSaveWarning).observe(saveWarning);
    else window.addEventListener("resize", sizeSaveWarning);
  }
  function sizeSaveWarning(){
    document.body.style.setProperty("--save-warning-height", saveWarning.offsetHeight + "px");
  }
  function updateSaveWarning(){
    if(!saveWarning) return;
    const show = unsaved.size > 0;
    const setText = function(el, text){ if(el.textContent !== text) el.textContent = text; };
    setText(saveWarning.querySelector('[role="alert"]'), show ? SAVE_WARNING_TEXT : "");
    setText(saveWarning.querySelector('[role="status"]'), show && warningStatus ? warningStatus : "");
    saveWarning.querySelector("button").hidden = !show;
    const app = document.getElementById("app");
    if(show !== document.body.classList.contains("has-save-warning")){
      // Keep the same content in view as the scrolling moves in or out of #app.
      const y = show ? window.scrollY : app.scrollTop;
      document.body.classList.toggle("has-save-warning", show);
      sizeSaveWarning();
      if(show) app.scrollTop = y; else window.scrollTo(0, y);
    }else if(show) sizeSaveWarning();
  }

  /* ================= main render dispatch ================= */
  function render(){
    const root = document.getElementById("app");
    let html;
    switch(view){
      case "home": html = renderHome(); break;
      case "profile": html = renderProfile(); break;
      case "placement": html = renderPlacement(); break;
      case "placement-result": html = renderPlacementResult(); break;
      case "lesson-area": html = renderLessonArea(); break;
      case "lesson-setup": html = renderLessonSetup(); break;
      case "lesson": html = renderLesson(); break;
      case "lesson-result": html = renderLessonResult(); break;
      case "history": html = renderHistory(); break;
      case "history-detail": html = renderHistoryDetail(); break;
      default: html = renderHome();
    }
    root.innerHTML = '<div class="app-shell">' + html + "</div>";
  }

  /* ================= event delegation ================= */
  document.addEventListener("click", function(e){
    const el = e.target.closest("[data-action]");
    if(!el) return;
    const action = el.getAttribute("data-action");
    const index = el.getAttribute("data-index");
    switch(action){
      case "go-home": goHome(); break;
      case "open-placement": openPlacement(); break;
      case "submit-profile": submitProfile(); break;
      case "restart-placement":
        if(window.confirm("Start the placement test over from question 1?")) restartPlacement();
        break;
      case "select-placement": selectPlacementAnswer(parseInt(index, 10)); break;
      case "next-placement": nextPlacementQuestion(); break;
      case "prev-placement": prevPlacementQuestion(); break;
      case "open-settings": toggleSettings(true); break;
      case "close-settings": toggleSettings(false); break;
      case "retake-placement": confirmRetakePlacement(); break;
      case "export-progress": exportProgress(); break;
      case "import-progress": openImportPicker(); break;
      case "cancel-import": cancelImport(); break;
      case "confirm-import": confirmImport(); break;
      case "finish-import": finishImport(); break;
      case "reset-all": confirmResetAll(); break;
      case "dismiss-standalone-notice": dismissStandaloneNotice(); break;
      case "open-lessons": openLessons(); break;
      case "lesson-area": goLessonSetup(); break;
      case "choose-area": chooseLessonArea(el.getAttribute("data-focus")); break;
      case "begin-lesson": beginLesson(selectedDuration, selectedFocus); break;
      case "select-lesson": selectLessonAnswer(parseInt(index, 10)); break;
      case "next-lesson": nextLessonQuestion(); break;
      case "resume-lesson": resumeActiveLesson(); break;
      case "repeat-lesson": repeatLesson(); break;
      case "level-up": adjustModuleLevel(1); break;
      case "level-down": adjustModuleLevel(-1); break;
      case "open-history": openHistory(); break;
      case "open-history-detail": openHistoryDetail(el.getAttribute("data-id")); break;
      case "noop": break;
    }
  });
  document.addEventListener("change", function(e){
    if(e.target && e.target.id === "duration-select"){
      selectedDuration = parseInt(e.target.value, 10);
      render();
    }
    if(e.target && e.target.hasAttribute && e.target.hasAttribute("data-focus-select")){
      selectedFocus = e.target.value;
      render();
    }
  });

  /* ================= boot ================= */
  function boot(){
    // Home is always the landing screen, regardless of saved progress or
    // how the app was launched (Safari tab vs. home-screen icon), so the
    // app opens the same way every time.
    addSaveWarning();
    navigate("home");
    // Background upload when the app opens, comes back to the front, or gets
    // its connection back. Nothing is sent when the app closes.
    document.addEventListener("visibilitychange", function(){ if(document.visibilityState === "visible"){ retryUnsaved(); uploadNow(); } });
    window.addEventListener("online", function(){ uploadNow(); });
    uploadNow();
    if("serviceWorker" in navigator){
      const sw = navigator.serviceWorker;
      // Only a *change* of controller (not the first-ever install claiming
      // an uncontrolled page) means a newer deployed version just took
      // over — reload once so the page picks it up instead of continuing
      // to run stale in-memory code.
      const hadController = !!sw.controller;
      let reloadedForUpdate = false;
      sw.addEventListener("controllerchange", function(){
        if(!hadController || reloadedForUpdate) return;
        reloadedForUpdate = true;
        // Held back while anything is unsaved, since a reload would lose it.
        updateWaiting = true;
        reloadForUpdate();
      });
      window.addEventListener("load", function(){
        sw.register("sw.js").then(function(reg){
          // Re-check for a newer version whenever the app is opened or
          // resumed — covers reopening the iOS home-screen icon, which
          // resumes from a frozen state rather than a fresh navigation
          // and can otherwise miss the browser's normal update check.
          document.addEventListener("visibilitychange", function(){
            if(document.visibilityState === "visible") reg.update().catch(function(){});
          });
        }).catch(function(){ /* offline caching is optional */ });
      });
    }
  }
  boot();
})();
