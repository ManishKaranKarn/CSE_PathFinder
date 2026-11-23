// CSE PathFinder — Prototype v0.2 Functional Controller (LocalStorage Enabled)

const STORAGE_KEY = "cse_pathfinder_v02_state";

const defaultState = {
  view: "home",
  currentQuestionIndex: 0,
  answers: {},
  selectedFieldId: "ai-ml",
  yearFilter: "all", // all | 1 | 2 | 3 | 4
  completedItems: {}, // { [fieldId]: { ["sem-itemIdx"]: true } }
  assessmentResult: null
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      answers: parsed.answers || {},
      completedItems: parsed.completedItems || {}
    };
  } catch (e) {
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore storage quota or private mode errors
  }
}

function navigate(view, fieldId = null) {
  state.view = view;
  if (fieldId) {
    state.selectedFieldId = fieldId;
  }
  saveState();
  updateNavHighlight();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateNavHighlight() {
  const views = ["home", "discover", "fields", "roadmap", "dashboard"];
  views.forEach((v) => {
    const el = document.getElementById(`nav-${v}`);
    if (!el) return;
    const isActive = state.view === v || (state.view === "results" && v === "discover");
    el.classList.toggle("nav-active", isActive);
  });
}

function render() {
  const root = document.getElementById("app-root");
  if (!root) return;

  if (state.view === "home") root.innerHTML = renderHome();
  else if (state.view === "discover") root.innerHTML = renderDiscover();
  else if (state.view === "results") root.innerHTML = renderResults();
  else if (state.view === "fields") root.innerHTML = renderFields();
  else if (state.view === "roadmap") root.innerHTML = renderRoadmap();
  else if (state.view === "dashboard") root.innerHTML = renderDashboard();
}

function getTierLabel(score, maxScore) {
  if (maxScore <= 0) return "Worth exploring";
  const ratio = score / maxScore;
  if (ratio >= 0.65) return "Strong interest alignment";
  if (ratio >= 0.35) return "Good interest alignment";
  return "Worth exploring";
}

function renderHome() {
  const hasSaved = Boolean(state.assessmentResult);
  return `
    <section class="glass-card p-6 sm:p-10 mb-8">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-medium mb-4">
        Prototype v0.2 — Interactive Assessment &amp; Saved Roadmap
      </div>
      <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
        Find your CSE direction. Plan your 4-year journey.
      </h1>
      <p class="text-slate-300 max-w-2xl mb-6 leading-relaxed">
        Explore six core B.Tech CSE areas, complete a 3-layer self-assessment starting from zero prior knowledge, and track semester-wise learning items saved in your browser.
      </p>
      <div class="flex flex-wrap gap-3">
        <button onclick="startAssessment()" class="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition">
          ${hasSaved ? "Retake Assessment" : "Start Self-Assessment"} &rarr;
        </button>
        <button onclick="navigate('roadmap', state.selectedFieldId)" class="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-sm font-semibold transition">
          Open 8-Semester Roadmap
        </button>
        ${hasSaved ? `
          <button onclick="navigate('results')" class="px-5 py-2.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-sm font-semibold transition">
            View Last Matches
          </button>
        ` : ""}
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
      <div class="glass-card p-5">
        <div class="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1.5">01 / Self-Assessment</div>
        <h2 class="font-bold text-lg text-white mb-1.5">Zero-Assumption Readiness</h2>
        <p class="text-sm text-slate-400">
          Separates interest alignment from current coding familiarity so starting from zero never penalizes a domain match.
        </p>
      </div>
      <div class="glass-card p-5">
        <div class="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1.5">02 / Field Explorer</div>
        <h2 class="font-bold text-lg text-white mb-1.5">6 Broad CSE Fields</h2>
        <p class="text-sm text-slate-400">
          Inspect sub-fields, daily work, core tools, trade-offs, and 8-semester progression across CSE domains.
        </p>
      </div>
      <div class="glass-card p-5">
        <div class="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1.5">03 / Progress Tracking</div>
        <h2 class="font-bold text-lg text-white mb-1.5">Persistent Checklists</h2>
        <p class="text-sm text-slate-400">
          Check off roadmap items by semester and year, persisted automatically in your browser via localStorage.
        </p>
      </div>
    </section>
  `;
}

function startAssessment() {
  state.currentQuestionIndex = 0;
  state.answers = {};
  state.assessmentResult = null;
  saveState();
  navigate("discover");
}

function renderDiscover() {
  const q = ASSESSMENT_QUESTIONS[state.currentQuestionIndex];
  const total = ASSESSMENT_QUESTIONS.length;
  const pct = Math.round(((state.currentQuestionIndex + 1) / total) * 100);
  const selectedIdx = state.answers[q.id];

  return `
    <div class="max-w-3xl mx-auto">
      <div class="flex items-center justify-between text-xs text-slate-400 mb-2">
        <span class="font-semibold text-indigo-300">${q.layerName}</span>
        <span>Question ${state.currentQuestionIndex + 1} of ${total} (${pct}%)</span>
      </div>

      <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden mb-6">
        <div class="h-full bg-indigo-500 transition-all duration-200" style="width: ${pct}%"></div>
      </div>

      <div class="glass-card p-6 sm:p-8">
        <h2 class="text-xl font-bold text-white mb-6">${q.question}</h2>

        <div class="space-y-3">
          ${q.options.map((opt, idx) => {
            const active = selectedIdx === idx;
            return `
              <button
                onclick="selectAnswer(${q.id}, ${idx})"
                class="w-full text-left p-4 rounded-xl border text-sm transition flex items-start gap-3 ${
                  active
                    ? "border-indigo-500 bg-indigo-600/20 text-white"
                    : "border-slate-700 bg-slate-900/60 hover:border-slate-500 text-slate-200"
                }"
              >
                <span class="w-6 h-6 rounded-md border flex items-center justify-center text-xs font-mono shrink-0 ${
                  active ? "border-indigo-400 bg-indigo-600 text-white" : "border-slate-600 text-slate-400"
                }">
                  ${String.fromCharCode(65 + idx)}
                </span>
                <span>${opt.label}</span>
              </button>
            `;
          }).join("")}
        </div>

        <div class="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onclick="prevQuestion()"
            ${state.currentQuestionIndex === 0 ? "disabled" : ""}
            class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold disabled:opacity-40"
          >
            &larr; Previous
          </button>

          ${
            state.currentQuestionIndex < total - 1
              ? `<button
                  onclick="nextQuestion()"
                  ${selectedIdx === undefined ? "disabled" : ""}
                  class="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold disabled:opacity-40"
                >
                  Next &rarr;
                </button>`
              : `<button
                  onclick="calculateResults()"
                  ${selectedIdx === undefined ? "disabled" : ""}
                  class="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold disabled:opacity-40"
                >
                  See Recommendations &rarr;
                </button>`
          }
        </div>
      </div>
    </div>
  `;
}

function selectAnswer(qid, idx) {
  state.answers[qid] = idx;
  saveState();
  render();
}

function prevQuestion() {
  if (state.currentQuestionIndex > 0) {
    state.currentQuestionIndex--;
    saveState();
    render();
  }
}

function nextQuestion() {
  if (state.currentQuestionIndex < ASSESSMENT_QUESTIONS.length - 1) {
    state.currentQuestionIndex++;
    saveState();
    render();
  }
}

function calculateResults() {
  const scores = {};
  BROAD_FIELDS.forEach((f) => (scores[f.id] = 0));

  let readinessSum = 0;
  let startingLevel = "Zero";
  let hoursLabel = "5–10 hrs/wk";
  let paceLabel = "Balanced";

  ASSESSMENT_QUESTIONS.forEach((q) => {
    const idx = state.answers[q.id];
    if (idx === undefined) return;
    const opt = q.options[idx];
    if (opt.scores) {
      Object.entries(opt.scores).forEach(([fid, pts]) => {
        scores[fid] = (scores[fid] || 0) + pts;
      });
    }
    if (typeof opt.readiness === "number") readinessSum += opt.readiness;
    if (opt.level) startingLevel = opt.level;
    if (opt.hours) hoursLabel = opt.hours;
    if (opt.pace) paceLabel = opt.pace;
  });

  const ranked = BROAD_FIELDS
    .map((f) => ({ field: f, score: scores[f.id] || 0 }))
    .sort((a, b) => b.score - a.score);

  const topScore = ranked[0] ? ranked[0].score : 1;

  state.assessmentResult = {
    topMatches: ranked.slice(0, 3).map((item) => ({
      ...item,
      tier: getTierLabel(item.score, topScore)
    })),
    readinessSum,
    startingLevel,
    hoursLabel,
    paceLabel
  };

  if (ranked[0]) {
    state.selectedFieldId = ranked[0].field.id;
  }

  saveState();
  navigate("results");
}

function renderResults() {
  if (!state.assessmentResult) {
    return `
      <div class="glass-card p-8 text-center">
        <p class="text-slate-300 mb-4">Complete the self-assessment to view your recommended CSE fields.</p>
        <button onclick="startAssessment()" class="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold">
          Start Self-Assessment
        </button>
      </div>
    `;
  }

  const { topMatches, startingLevel, hoursLabel, paceLabel } = state.assessmentResult;
  const headings = ["Primary Match", "Secondary Match", "Worth Exploring"];

  return `
    <div class="space-y-6">
      <div class="glass-card p-6 sm:p-8">
        <h1 class="text-2xl sm:text-3xl font-bold text-white mb-2">Your Self-Assessment Summary</h1>
        <p class="text-xs text-slate-400 mb-6">
          Interest-based self-assessment for exploration. Readiness reflects your current starting baseline and does not penalize any field.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div class="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
            <div class="text-xs text-slate-400">Coding Baseline</div>
            <div class="text-base font-bold text-white mt-1">${startingLevel}</div>
          </div>
          <div class="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
            <div class="text-xs text-slate-400">Available Time</div>
            <div class="text-base font-bold text-white mt-1">${hoursLabel}</div>
          </div>
          <div class="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
            <div class="text-xs text-slate-400">Suggested Pace</div>
            <div class="text-base font-bold text-indigo-300 mt-1">${paceLabel}</div>
          </div>
        </div>

        <div class="space-y-4">
          ${topMatches.map((m, i) => `
            <div class="p-5 rounded-xl bg-slate-900/80 border ${i === 0 ? "border-indigo-500/70" : "border-slate-800"}">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full border ${m.field.accent}">
                  ${headings[i]} &bull; ${m.tier}
                </span>
                <span class="text-xs text-slate-400">Interest points: ${m.score}</span>
              </div>
              <h2 class="text-xl font-bold text-white mb-1">${m.field.name}</h2>
              <p class="text-sm text-slate-300 mb-3">${m.field.summary}</p>
              <div class="text-xs text-slate-400 mb-4">
                <strong class="text-slate-200">Sub-fields:</strong> ${m.field.subfields.map((s) => s.name).join(" • ")}
              </div>
              <div class="flex flex-wrap gap-2">
                <button onclick="navigate('roadmap', '${m.field.id}')" class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold">
                  Open 8-Semester Roadmap &rarr;
                </button>
                <button onclick="navigate('fields')" class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold">
                  Explore Field Details
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderFields() {
  return `
    <div class="mb-6">
      <h1 class="text-2xl sm:text-3xl font-bold text-white">6 Broad B.Tech CSE Fields</h1>
      <p class="text-sm text-slate-400 mt-1">
        Sub-fields, typical tasks, tools, and trade-offs for each broad area.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      ${BROAD_FIELDS.map((f) => `
        <div class="glass-card p-6 flex flex-col justify-between">
          <div>
            <span class="inline-block text-xs font-medium px-2.5 py-0.5 rounded-full border mb-3 ${f.accent}">
              Broad Field
            </span>
            <h2 class="text-xl font-bold text-white mb-2">${f.name}</h2>
            <p class="text-sm text-slate-300 mb-4">${f.summary}</p>

            <div class="mb-4">
              <div class="text-xs font-semibold uppercase text-slate-400 mb-1">Typical Work</div>
              <p class="text-xs text-slate-300 leading-relaxed">${f.whatYouDo}</p>
            </div>

            <div class="mb-4">
              <div class="text-xs font-semibold uppercase text-slate-400 mb-1.5">Sub-Fields</div>
              <div class="space-y-1.5">
                ${f.subfields.map((sub) => `
                  <div class="text-xs p-2 rounded-lg bg-slate-900/90 border border-slate-800">
                    <span class="font-semibold text-slate-100">${sub.name}:</span>
                    <span class="text-slate-400"> ${sub.focus}</span>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-xs">
              <div class="p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/40">
                <div class="font-semibold text-emerald-300 mb-1">Strengths / Pros</div>
                <ul class="list-disc pl-4 text-slate-300 space-y-0.5">
                  ${f.pros.map((p) => `<li>${p}</li>`).join("")}
                </ul>
              </div>
              <div class="p-3 rounded-lg bg-amber-950/30 border border-amber-800/40">
                <div class="font-semibold text-amber-300 mb-1">Watch-Outs / Cons</div>
                <ul class="list-disc pl-4 text-slate-300 space-y-0.5">
                  ${f.cons.map((c) => `<li>${c}</li>`).join("")}
                </ul>
              </div>
            </div>

            <div class="flex flex-wrap gap-1.5 mb-5">
              ${f.tools.map((t) => `<span class="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">${t}</span>`).join("")}
            </div>
          </div>

          <button onclick="navigate('roadmap', '${f.id}')" class="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition">
            View 8-Semester Roadmap &rarr;
          </button>
        </div>
      `).join("")}
    </div>
  `;
}

function isItemChecked(fieldId, key) {
  return Boolean(state.completedItems[fieldId] && state.completedItems[fieldId][key]);
}

function toggleItem(fieldId, key) {
  if (!state.completedItems[fieldId]) {
    state.completedItems[fieldId] = {};
  }
  state.completedItems[fieldId][key] = !state.completedItems[fieldId][key];
  saveState();
  render();
}

function setYearFilter(yr) {
  state.yearFilter = yr;
  saveState();
  render();
}

function renderRoadmap() {
  const field = BROAD_FIELDS.find((f) => f.id === state.selectedFieldId) || BROAD_FIELDS[0];
  const filteredSems = field.semesters.filter((s) => {
    if (state.yearFilter === "all") return true;
    const yr = Math.ceil(s.sem / 2);
    return String(yr) === String(state.yearFilter);
  });

  const totalItems = field.semesters.reduce((acc, s) => acc + s.items.length, 0);
  const doneCount = Object.values(state.completedItems[field.id] || {}).filter(Boolean).length;
  const pct = totalItems > 0 ? Math.round((doneCount / totalItems) * 100) : 0;

  return `
    <div class="glass-card p-6 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div>
        <div class="text-xs font-semibold uppercase text-indigo-400 mb-1">Interactive 8-Semester Pathway</div>
        <h1 class="text-2xl sm:text-3xl font-bold text-white">${field.name}</h1>
        <p class="text-xs text-slate-400 mt-1">
          Completed ${doneCount} of ${totalItems} roadmap items (${pct}%) &bull; Saved automatically in localStorage
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <div>
          <label class="text-[11px] text-slate-400 block mb-1">Domain</label>
          <select onchange="navigate('roadmap', this.value)" class="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white">
            ${BROAD_FIELDS.map((f) => `<option value="${f.id}" ${f.id === field.id ? "selected" : ""}>${f.name}</option>`).join("")}
          </select>
        </div>

        <div>
          <label class="text-[11px] text-slate-400 block mb-1">Year Filter</label>
          <select onchange="setYearFilter(this.value)" class="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white">
            <option value="all" ${state.yearFilter === "all" ? "selected" : ""}>All 4 Years (Sem 1–8)</option>
            <option value="1" ${state.yearFilter === "1" ? "selected" : ""}>Year 1 (Sem 1–2)</option>
            <option value="2" ${state.yearFilter === "2" ? "selected" : ""}>Year 2 (Sem 3–4)</option>
            <option value="3" ${state.yearFilter === "3" ? "selected" : ""}>Year 3 (Sem 5–6)</option>
            <option value="4" ${state.yearFilter === "4" ? "selected" : ""}>Year 4 (Sem 7–8)</option>
          </select>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      ${filteredSems.map((s) => {
        const yr = Math.ceil(s.sem / 2);
        return `
          <div class="glass-card p-5">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold uppercase px-2.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                Semester ${s.sem} &bull; Year ${yr}
              </span>
            </div>
            <h2 class="text-base font-bold text-white mb-3">${s.title}</h2>
            <div class="space-y-2">
              ${s.items.map((item, idx) => {
                const key = `s${s.sem}-i${idx}`;
                const checked = isItemChecked(field.id, key);
                return `
                  <label class="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/70 border border-slate-800/90 cursor-pointer hover:border-slate-700">
                    <input
                      type="checkbox"
                      ${checked ? "checked" : ""}
                      onchange="toggleItem('${field.id}', '${key}')"
                      class="mt-0.5 rounded accent-indigo-500"
                    />
                    <span class="text-xs ${checked ? "line-through text-slate-500" : "text-slate-200"}">${item}</span>
                  </label>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function resetAllProgress() {
  state.completedItems = {};
  state.answers = {};
  state.assessmentResult = null;
  saveState();
  render();
}

function renderDashboard() {
  const field = BROAD_FIELDS.find((f) => f.id === state.selectedFieldId) || BROAD_FIELDS[0];
  const totalItems = field.semesters.reduce((acc, s) => acc + s.items.length, 0);
  const doneCount = Object.values(state.completedItems[field.id] || {}).filter(Boolean).length;
  const pct = totalItems > 0 ? Math.round((doneCount / totalItems) * 100) : 0;

  return `
    <div class="glass-card p-6 sm:p-8 mb-6">
      <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold text-white">Learning Progress</h1>
          <p class="text-sm text-slate-400 mt-1">
            Active roadmap: <strong class="text-slate-200">${field.name}</strong>
          </p>
        </div>
        <button onclick="resetAllProgress()" class="px-4 py-2 rounded-lg bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 border border-rose-800/60 text-xs font-semibold">
          Reset Saved Data
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <div class="text-xs text-slate-400">Checklist Completion</div>
          <div class="text-2xl font-bold text-white mt-1">${pct}%</div>
          <div class="text-xs text-slate-500 mt-0.5">${doneCount} / ${totalItems} milestones checked</div>
        </div>
        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <div class="text-xs text-slate-400">Assessment Status</div>
          <div class="text-lg font-bold text-white mt-1">${state.assessmentResult ? "Completed" : "Not Completed"}</div>
          <div class="text-xs text-slate-500 mt-0.5">${state.assessmentResult ? `Baseline: ${state.assessmentResult.startingLevel}` : "Take quiz to save matches"}</div>
        </div>
        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <div class="text-xs text-slate-400">Storage Mode</div>
          <div class="text-lg font-bold text-emerald-300 mt-1">Browser localStorage</div>
          <div class="text-xs text-slate-500 mt-0.5">No account or backend required</div>
        </div>
      </div>

      <div class="w-full h-3 rounded-full bg-slate-800 overflow-hidden mb-6">
        <div class="h-full bg-emerald-500 transition-all" style="width: ${pct}%"></div>
      </div>

      <div class="flex flex-wrap gap-3">
        <button onclick="navigate('roadmap', '${field.id}')" class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold">
          Continue Roadmap &rarr;
        </button>
        <button onclick="startAssessment()" class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold">
          Retake Assessment
        </button>
      </div>
    </div>
  `;
}

updateNavHighlight();
render();
