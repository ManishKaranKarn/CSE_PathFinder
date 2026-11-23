// CSE PathFinder — Prototype v0.1 Wireframe Controller
// Note: Intentionally excludes localStorage persistence, sub-field deep-dive simulator,
// salary/market intelligence, and dashboard to demonstrate authentic v0.1 -> v0.2 -> v1.0 iteration.

const state = {
  view: "home", // home | discover | results | fields | roadmap
  currentQuestionIndex: 0,
  answers: {},
  selectedFieldId: "ai-ml",
  assessmentResult: null
};

function navigate(view, fieldId = null) {
  state.view = view;
  if (fieldId) {
    state.selectedFieldId = fieldId;
  }
  updateNavHighlight();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateNavHighlight() {
  const views = ["home", "discover", "fields", "roadmap"];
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
}

function renderHome() {
  return `
    <section class="wire-card p-6 sm:p-10 mb-8">
      <div class="inline-block border border-neutral-900 px-2.5 py-1 text-xs font-mono uppercase mb-4 bg-neutral-100">
        [Wireframe Block: Hero Section]
      </div>
      <h1 class="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
        Find your CSE direction. Plan your 4-year journey.
      </h1>
      <p class="text-neutral-700 max-w-2xl mb-6 leading-relaxed">
        Most 1st and 2nd-year B.Tech CSE students hear buzzwords like AI/ML, Cybersecurity, and DevOps without knowing what those fields involve or what to learn semester by semester. CSE PathFinder provides a structured self-assessment and 8-semester roadmap starting from zero.
      </p>
      <div class="flex flex-wrap gap-3">
        <button onclick="startAssessment()" class="wire-btn-primary px-5 py-2.5 text-sm font-mono font-bold">
          Start Basic Assessment (12 Qs) &rarr;
        </button>
        <button onclick="navigate('fields')" class="wire-btn-secondary px-5 py-2.5 text-sm font-mono font-bold">
          Browse 6 CSE Fields
        </button>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
      <div class="wire-card p-5">
        <div class="text-xs font-mono text-neutral-500 mb-2">STEP 01</div>
        <h2 class="font-bold text-lg mb-2">3-Layer Starter Check</h2>
        <p class="text-sm text-neutral-600">
          Answers zero-jargon interest questions and checks your current coding baseline without penalizing beginners.
        </p>
      </div>
      <div class="wire-card p-5">
        <div class="text-xs font-mono text-neutral-500 mb-2">STEP 02</div>
        <h2 class="font-bold text-lg mb-2">Explore 6 Broad Fields</h2>
        <p class="text-sm text-neutral-600">
          Compare core CSE domains, sub-field specializations, and essential technical skill stacks.
        </p>
      </div>
      <div class="wire-card p-5">
        <div class="text-xs font-mono text-neutral-500 mb-2">STEP 03</div>
        <h2 class="font-bold text-lg mb-2">8-Semester List View</h2>
        <p class="text-sm text-neutral-600">
          View a clear semester-by-semester progression from Year 1 foundations to Year 4 internships.
        </p>
      </div>
    </section>

    <section class="wire-box-dashed p-6">
      <h3 class="font-mono font-bold text-sm uppercase mb-2">Prototype v0.1 Scope Boundary (CP4 / Early CP5 Wireframe)</h3>
      <ul class="text-sm text-neutral-700 list-disc pl-5 space-y-1">
        <li><strong>Included now:</strong> Basic monochrome layout, 12-question 3-layer starter quiz, transparent rule-based scoring, 6 field summaries, and raw 8-semester roadmap text lists.</li>
        <li><strong>Deferred to Prototype v0.2 &amp; Final v1.0:</strong> Interactive checkbox progress saving (localStorage), Try-Before-You-Choose technical scenarios, 9-to-5 career reality, Indian salary/company tiers, complementary skill backups, and GATE/M.Tech/Startup planner.</li>
      </ul>
    </section>
  `;
}

function startAssessment() {
  state.currentQuestionIndex = 0;
  state.answers = {};
  state.assessmentResult = null;
  navigate("discover");
}

function renderDiscover() {
  const q = ASSESSMENT_QUESTIONS[state.currentQuestionIndex];
  const total = ASSESSMENT_QUESTIONS.length;
  const progressPct = Math.round(((state.currentQuestionIndex + 1) / total) * 100);
  const selectedIdx = state.answers[q.id];

  return `
    <div class="max-w-3xl mx-auto">
      <div class="flex items-center justify-between text-xs font-mono mb-2">
        <span class="uppercase font-bold">${q.layerName}</span>
        <span>Question ${state.currentQuestionIndex + 1} / ${total} (${progressPct}%)</span>
      </div>

      <!-- Monochrome Progress Bar -->
      <div class="w-full h-3 border-2 border-neutral-900 bg-white mb-6">
        <div class="h-full bg-neutral-900 transition-all" style="width: ${progressPct}%"></div>
      </div>

      <div class="wire-card p-6 sm:p-8">
        <h2 class="text-xl font-bold mb-6">${q.question}</h2>

        <div class="space-y-3">
          ${q.options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            return `
              <button
                onclick="selectAnswer(${q.id}, ${idx})"
                class="w-full text-left p-4 border-2 font-sans text-sm transition-colors flex items-start gap-3 ${
                  isSelected
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-400 bg-white hover:border-neutral-900 text-neutral-900"
                }"
              >
                <span class="font-mono text-xs px-1.5 py-0.5 border ${
                  isSelected ? "border-white" : "border-neutral-900"
                }">
                  ${String.fromCharCode(65 + idx)}
                </span>
                <span>${opt.label}</span>
              </button>
            `;
          }).join("")}
        </div>

        <div class="mt-8 pt-4 border-t border-neutral-300 flex items-center justify-between">
          <button
            onclick="prevQuestion()"
            ${state.currentQuestionIndex === 0 ? "disabled" : ""}
            class="wire-btn-secondary px-4 py-2 text-xs font-mono font-bold disabled:opacity-40"
          >
            &larr; Previous
          </button>

          ${
            state.currentQuestionIndex < total - 1
              ? `<button
                  onclick="nextQuestion()"
                  ${selectedIdx === undefined ? "disabled" : ""}
                  class="wire-btn-primary px-5 py-2 text-xs font-mono font-bold disabled:opacity-40"
                >
                  Next Question &rarr;
                </button>`
              : `<button
                  onclick="calculateResults()"
                  ${selectedIdx === undefined ? "disabled" : ""}
                  class="wire-btn-primary px-5 py-2 text-xs font-mono font-bold disabled:opacity-40"
                >
                  Generate Wireframe Match &rarr;
                </button>`
          }
        </div>
      </div>

      <p class="text-xs font-mono text-neutral-500 mt-4">
        Note: Academic readiness answers (Layer 2) never lower your interest matches—they only determine your starting level.
      </p>
    </div>
  `;
}

function selectAnswer(questionId, optionIdx) {
  state.answers[questionId] = optionIdx;
  render();
}

function prevQuestion() {
  if (state.currentQuestionIndex > 0) {
    state.currentQuestionIndex--;
    render();
  }
}

function nextQuestion() {
  if (state.currentQuestionIndex < ASSESSMENT_QUESTIONS.length - 1) {
    state.currentQuestionIndex++;
    render();
  }
}

function calculateResults() {
  const domainScores = {};
  BROAD_FIELDS.forEach((f) => (domainScores[f.id] = 0));

  let readinessTotal = 0;
  let paceLabel = "Balanced Pace";

  ASSESSMENT_QUESTIONS.forEach((q) => {
    const idx = state.answers[q.id];
    if (idx === undefined) return;
    const chosen = q.options[idx];
    if (chosen.scores) {
      Object.entries(chosen.scores).forEach(([domainId, pts]) => {
        domainScores[domainId] = (domainScores[domainId] || 0) + pts;
      });
    }
    if (typeof chosen.readiness === "number") {
      readinessTotal += chosen.readiness;
    }
    if (chosen.pace) {
      paceLabel = chosen.pace;
    }
  });

  const ranked = BROAD_FIELDS
    .map((f) => ({ field: f, score: domainScores[f.id] || 0 }))
    .sort((a, b) => b.score - a.score);

  let startingLevel = "Zero / Absolute Beginner";
  let readinessNote = "Start from Semester 1 foundations (Python/C++, Git, basic logic) before specializing.";
  if (readinessTotal >= 7) {
    startingLevel = "Intermediate";
    readinessNote = "You already have a working base—you can accelerate Sem 1-2 basics and jump into core projects.";
  } else if (readinessTotal >= 3) {
    startingLevel = "Developing Beginner";
    readinessNote = "Strengthen your DSA and tool fundamentals while exploring your top recommended domain.";
  }

  state.assessmentResult = {
    topMatches: ranked.slice(0, 3),
    startingLevel,
    readinessNote,
    paceLabel
  };

  state.selectedFieldId = ranked[0].field.id;
  navigate("results");
}

function renderResults() {
  if (!state.assessmentResult) {
    return `
      <div class="wire-card p-8 text-center">
        <p class="font-mono text-sm mb-4">No assessment completed yet.</p>
        <button onclick="startAssessment()" class="wire-btn-primary px-4 py-2 text-xs font-mono font-bold">
          Take Basic Assessment
        </button>
      </div>
    `;
  }

  const { topMatches, startingLevel, readinessNote, paceLabel } = state.assessmentResult;
  const labels = ["Primary Interest Match", "Strong Secondary Match", "Also Worth Exploring"];

  return `
    <div class="space-y-6">
      <div class="wire-card p-6 sm:p-8">
        <div class="text-xs font-mono uppercase text-neutral-500 mb-2">Wireframe Output — Transparent Rule-Based Matches</div>
        <h1 class="text-2xl sm:text-3xl font-bold mb-2">Your Recommended CSE Direction</h1>
        <p class="text-sm text-neutral-600 mb-6">
          This is an interest-based self-assessment designed for exploration, not a psychometric test.
        </p>

        <!-- Separate Readiness Box -->
        <div class="wire-box-dashed p-4 mb-6">
          <div class="text-xs font-mono uppercase font-bold mb-1">Independent Readiness Profile (Layer 2)</div>
          <p class="text-sm"><strong>Starting Level:</strong> ${startingLevel} &nbsp;|&nbsp; <strong>Suggested Pace:</strong> ${paceLabel}</p>
          <p class="text-xs text-neutral-600 mt-1">${readinessNote}</p>
        </div>

        <!-- Top 3 Matches -->
        <div class="space-y-4">
          ${topMatches.map((item, idx) => `
            <div class="border-2 border-neutral-900 p-5 ${idx === 0 ? "bg-neutral-100" : "bg-white"}">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span class="text-xs font-mono uppercase px-2 py-0.5 border border-neutral-900 bg-white">
                  #${idx + 1} ${labels[idx]}
                </span>
                <span class="text-xs font-mono text-neutral-600">Rule Weight Score: ${item.score} pts</span>
              </div>
              <h2 class="text-xl font-bold mb-1">${item.field.name}</h2>
              <p class="text-sm text-neutral-700 mb-3">${item.field.summary}</p>
              <div class="text-xs font-mono text-neutral-600 mb-4">
                <strong>Sub-fields to explore:</strong> ${item.field.subfields.join(" • ")}
              </div>
              <button
                onclick="navigate('roadmap', '${item.field.id}')"
                class="wire-btn-primary px-4 py-2 text-xs font-mono font-bold"
              >
                View 8-Semester Roadmap &rarr;
              </button>
            </div>
          `).join("")}
        </div>

        <div class="mt-6 flex gap-3">
          <button onclick="startAssessment()" class="wire-btn-secondary px-4 py-2 text-xs font-mono font-bold">
            Retake Assessment
          </button>
          <button onclick="navigate('fields')" class="wire-btn-secondary px-4 py-2 text-xs font-mono font-bold">
            Compare All 6 Fields
          </button>
        </div>
      </div>

      <div class="wire-box-dashed p-5 text-xs font-mono text-neutral-600">
        [Placeholder for v0.2 / v1.0]: Adaptive Sub-field Deep-Dive Simulator, 9-to-5 Ground Reality, Indian Hiring &amp; Salary Matrix, Complementary Backup Path, and GATE/M.Tech/Startup Guide will appear here in later iterations.
      </div>
    </div>
  `;
}

function renderFields() {
  return `
    <div class="mb-6">
      <div class="text-xs font-mono uppercase text-neutral-500 mb-1">[Wireframe Block: Raw Field Directory]</div>
      <h1 class="text-2xl sm:text-3xl font-bold">6 Broad B.Tech CSE Fields</h1>
      <p class="text-sm text-neutral-600 mt-1">
        Select any broad field below to inspect its core skills, sub-fields, and basic 8-semester roadmap list.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      ${BROAD_FIELDS.map((field) => `
        <div class="wire-card p-5 flex flex-col justify-between">
          <div>
            <h2 class="text-lg font-bold mb-2">${field.name}</h2>
            <p class="text-sm text-neutral-700 mb-4">${field.summary}</p>

            <div class="mb-3">
              <div class="text-xs font-mono uppercase font-bold text-neutral-500 mb-1">Sub-Fields:</div>
              <ul class="text-xs list-disc pl-4 space-y-0.5 text-neutral-800">
                ${field.subfields.map((s) => `<li>${s}</li>`).join("")}
              </ul>
            </div>

            <div class="mb-4">
              <div class="text-xs font-mono uppercase font-bold text-neutral-500 mb-1">Core Skills:</div>
              <div class="flex flex-wrap gap-1.5">
                ${field.coreSkills.map((sk) => `<span class="text-[11px] font-mono border border-neutral-900 px-2 py-0.5 bg-neutral-50">${sk}</span>`).join("")}
              </div>
            </div>
          </div>

          <button
            onclick="navigate('roadmap', '${field.id}')"
            class="wire-btn-primary w-full py-2 text-xs font-mono font-bold mt-2"
          >
            Open Basic Roadmap &rarr;
          </button>
        </div>
      `).join("")}
    </div>
  `;
}

function renderRoadmap() {
  const field = BROAD_FIELDS.find((f) => f.id === state.selectedFieldId) || BROAD_FIELDS[0];

  return `
    <div class="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="text-xs font-mono uppercase text-neutral-500 mb-1">[Wireframe Block: Plain 8-Semester List]</div>
        <h1 class="text-2xl sm:text-3xl font-bold">${field.name} — 4-Year List</h1>
      </div>

      <div>
        <label class="text-xs font-mono block mb-1">Switch Field:</label>
        <select
          onchange="navigate('roadmap', this.value)"
          class="border-2 border-neutral-900 bg-white px-3 py-2 text-sm font-mono"
        >
          ${BROAD_FIELDS.map((f) => `
            <option value="${f.id}" ${f.id === field.id ? "selected" : ""}>${f.name}</option>
          `).join("")}
        </select>
      </div>
    </div>

    <div class="wire-card p-6 mb-6">
      <div class="text-xs font-mono text-neutral-600 mb-4 pb-3 border-b border-neutral-300">
        <strong>Sub-Fields Covered:</strong> ${field.subfields.join(" | ")}
      </div>

      <ol class="space-y-3">
        ${field.roadmap.map((sem, idx) => `
          <li class="border border-neutral-900 p-4 bg-neutral-50 flex items-start gap-3">
            <span class="font-mono text-xs font-bold border border-neutral-900 bg-white px-2 py-1 shrink-0">
              YEAR ${Math.floor(idx / 2) + 1}
            </span>
            <span class="text-sm text-neutral-900">${sem}</span>
          </li>
        `).join("")}
      </ol>
    </div>

    <div class="wire-box-dashed p-5 text-xs font-mono text-neutral-600">
      <strong>v0.1 Limitation Note:</strong> Progress checkboxes, localStorage saving, Year/Hours personalization filters, and 30-60-90 Day Starter Plans are intentionally not yet built in this wireframe prototype. They will be implemented in Prototype v0.2 and Final v1.0.
    </div>
  `;
}

// Initial render
updateNavHighlight();
render();
