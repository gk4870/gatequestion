(() => {
  "use strict";

  const PAGE_SIZE = 5;
  const STORAGE_KEY = "gate_calculus_quiz_state_v1";

  const BASE_QUESTIONS = [
    ...(window.QUESTIONS_PART1 || []),
    ...(window.QUESTIONS_PART2 || []),
    ...(window.QUESTIONS_PART3 || []),
    ...(window.QUESTIONS_PART4 || []),
    ...(window.LA_PART1 || []),
    ...(window.LA_PART2 || []),
    ...(window.LA_PART3 || []),
    ...(window.LA_PART4 || []),
    ...(window.LA_PART5 || []),
    ...(window.PNC_PART1 || []),
    ...(window.PNC_PART2 || []),
    ...(window.PNC_PART3 || []),
    ...(window.PNC_PART4 || []),
    ...(window.PROB_PART1 || []),
    ...(window.PROB_PART2 || []),
    ...(window.PROB_PART3 || []),
    ...(window.PROB_PART4 || []),
    ...(window.PROB_PART5 || []),
    ...(window.QA_PART1 || []),
    ...(window.QA_PART2 || []),
    ...(window.QA_PART3 || []),
    ...(window.QA_PART4 || []),
    ...(window.QA_PART5 || []),
    ...(window.QA_PART6 || []),
    ...(window.APT_VERBAL || []),
    ...(window.APT_ANALYTICAL || []),
    ...(window.C_PART1 || []),
    ...(window.C_PART2 || []),
    ...(window.C_PART3 || []),
    ...(window.COA_NS1 || []),
    ...(window.COA_NS2 || []),
    ...(window.COA_CACHE1 || []),
    ...(window.COA_CACHE2 || []),
    ...(window.COA_ISA || []),
    ...(window.COA_PIPE1 || []),
    ...(window.COA_PIPE2 || []),
    ...(window.COA_IO || []),
    ...(window.CD_PART1 || []),
    ...(window.CD_PART2 || []),
    ...(window.CD_PART3 || []),
    ...(window.CD_PART4 || []),
    ...(window.CN_OSI || []),
    ...(window.CN_DLL_ERR || []),
    ...(window.CN_DLL_FLOW || []),
    ...(window.CN_MAC || []),
    ...(window.CN_NET1 || []),
    ...(window.CN_NET2 || []),
    ...(window.CN_TRANS || []),
    ...(window.CN_APP || []),
    ...(window.DL_KMAP1 || []),
    ...(window.DL_KMAP2 || []),
    ...(window.DL_COMB || []),
    ...(window.DL_SEQ || []),
    ...(window.OS_PROC1 || []),
    ...(window.OS_PROC2 || []),
    ...(window.OS_SYNC || []),
    ...(window.OS_MEM1 || []),
    ...(window.OS_MEM2 || []),
    ...(window.OS_FS || []),
    ...(window.DBMS_SQL_PART1 || []),
    ...(window.DBMS_SQL_PART2 || []),
    ...(window.DBMS_NORM_PART1 || []),
    ...(window.DBMS_NORM_PART2 || []),
    ...(window.DBMS_INDEXING || []),
    ...(window.DBMS_TXN || []),
    ...(window.DBMS_ER || []),
    ...(window.TOC_REGULAR_1 || []),
    ...(window.TOC_REGULAR_2 || []),
    ...(window.TOC_REGULAR_3 || []),
    ...(window.TOC_REGULAR_4 || []),
    ...(window.TOC_REGULAR_5 || []),
    ...(window.DM_SET || []),
    ...(window.DM_REL1 || []),
    ...(window.DM_REL2 || []),
    ...(window.DM_GROUP || []),
    ...(window.DM_GRAPH1 || []),
    ...(window.DM_GRAPH2 || []),
    ...(window.DM_LOGIC || []),
    ...(window.DM_TESTS || []),
    ...(window.DSA_ASYMP1 || []),
    ...(window.DSA_ASYMP2 || []),
    ...(window.DSA_SORT1 || []),
    ...(window.DSA_SORT2 || []),
    ...(window.DSA_DS1_A || []),
    ...(window.DSA_DS1_B || []),
    ...(window.DSA_DS2_A || []),
    ...(window.DSA_DS2_B || []),
    ...(window.DSA_DESIGN1 || []),
    ...(window.DSA_DESIGN2 || []),
    ...(window.DSA_TESTS || [])
  ].map((q) => {
    const subj = q.subject || "Calculus";
    if (subj === "Linear Algebra" || subj === "Calculus" || subj === "Probability") {
      return {
        ...q,
        subject: "Engineering Mathematics",
        subSubject: subj,
        shortTopic: q.topic,
        topic: `${subj} — ${q.topic}`
      };
    }
    if (subj === "Quantitative Aptitude" || subj === "Verbal Aptitude" || subj === "Analytical Aptitude") {
      const short = subj.replace(" Aptitude", "");
      return {
        ...q,
        subject: "Aptitude",
        subSubject: short,
        shortTopic: q.topic,
        topic: `${short} — ${q.topic}`
      };
    }
    return { ...q, subject: subj };
  });

  function getDisplayLabel(q) {
    return q.displayId || `Q${q.id}`;
  }

  function getDisplayNumber(q) {
    return getDisplayLabel(q).replace(/^Q/i, "");
  }

  // State
  let state = loadState();
  let view = "subjects"; // "subjects" | "quiz" | "bookmarks"
  let subjectFilter = "all";
  let subSubjectFilter = "all";
  let topicFilter = "all";
  let typeFilter = "all";
  let subjectSearch = "";
  let currentPage = 1;
  // Temporary multi-select state for unanswered MSQ questions
  const msqDraft = {};
  // Track which subject & sub-subject cards are expanded (all collapsed/hidden by default)
  const expandedSubjects = new Set();
  const expandedSubSubjects = new Set();

  function defaultState() {
    return {
      responses: {}, // { [id]: { value: "a" | ["a","c"] | "17", correct: true/false } }
      marked: {},    // { [id]: true }
      bookmarks: {}, // { [id]: true }
      customQuestions: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        responses: parsed.responses || {},
        marked: parsed.marked || {},
        bookmarks: parsed.bookmarks || {},
        customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : []
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getAllQuestions() {
    return [
      ...BASE_QUESTIONS,
      ...state.customQuestions.map((q) => ({
        ...q,
        subject: q.subject || "Custom"
      }))
    ];
  }

  function getFilteredQuestions() {
    return getAllQuestions().filter((q) => {
      if (view === "bookmarks" && !state.bookmarks[q.id]) return false;
      if (subjectFilter !== "all" && q.subject !== subjectFilter) return false;
      if (subSubjectFilter !== "all" && q.subSubject !== subSubjectFilter) return false;
      if (topicFilter !== "all" && q.topic !== topicFilter) return false;
      if (typeFilter !== "all" && q.type !== typeFilter) return false;
      return true;
    });
  }

  function normalizeNumberOrFraction(raw) {
    if (raw === null || raw === undefined) return NaN;
    const s = String(raw).trim().replace(/\s+/g, "").replace(/−/g, "-");
    if (!s) return NaN;
    if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) {
      const [num, den] = s.split("/").map(Number);
      if (den === 0) return NaN;
      return num / den;
    }
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function checkAnswer(q, userValue) {
    if (q.type === "MCQ") {
      return String(userValue).toLowerCase() === String(q.answer).toLowerCase();
    }
    if (q.type === "MSQ") {
      const expected = [...q.answer].map((x) => x.toLowerCase()).sort();
      const actual = [...(Array.isArray(userValue) ? userValue : [])]
        .map((x) => x.toLowerCase())
        .sort();
      return expected.length === actual.length && expected.every((v, i) => v === actual[i]);
    }
    if (q.type === "NAT") {
      const cleaned = String(userValue).trim().toLowerCase();
      const candidates = [String(q.answer), ...(Array.isArray(q.accept) ? q.accept : [])];
      if (candidates.some((c) => cleaned === String(c).trim().toLowerCase())) {
        return true;
      }
      const uNum = normalizeNumberOrFraction(cleaned);
      if (Number.isFinite(uNum)) {
        return candidates.some((c) => {
          const cNum = normalizeNumberOrFraction(c);
          return Number.isFinite(cNum) && Math.abs(uNum - cNum) <= 0.02;
        });
      }
      return false;
    }
    return false;
  }

  function formatCorrectAnswer(q) {
    if (q.type === "MCQ") return String(q.answer).toUpperCase();
    if (q.type === "MSQ") return q.answer.map((k) => k.toUpperCase()).join(", ");
    return String(q.answer);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderMath(root) {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  // DOM References
  const els = {
    navSubjectsBtn: document.getElementById("navSubjectsBtn"),
    navQuizBtn: document.getElementById("navQuizBtn"),
    navBookmarksBtn: document.getElementById("navBookmarksBtn"),
    navBookmarkCount: document.getElementById("navBookmarkCount"),
    sidebarBookmarkBtn: document.getElementById("sidebarBookmarkBtn"),
    sidebarBookmarkCount: document.getElementById("sidebarBookmarkCount"),
    homeLink: document.getElementById("homeLink"),
    openAddModalBtn: document.getElementById("openAddModalBtn"),
    openImportModalBtn: document.getElementById("openImportModalBtn"),
    subjectsView: document.getElementById("subjectsView"),
    subjectsGrid: document.getElementById("subjectsGrid"),
    subjectSearchInput: document.getElementById("subjectSearchInput"),
    quizShell: document.getElementById("quizShell"),
    actionBar: document.getElementById("actionBar"),
    quizTitle: document.getElementById("quizTitle"),
    quizMeta: document.getElementById("quizMeta"),
    progressFill: document.getElementById("progressFill"),
    restartBtn: document.getElementById("restartBtn"),
    subjectFilter: document.getElementById("subjectFilter"),
    topicFilter: document.getElementById("topicFilter"),
    typeFilter: document.getElementById("typeFilter"),
    quickJumpInput: document.getElementById("quickJumpInput"),
    quickJumpBtn: document.getElementById("quickJumpBtn"),
    bookmarkBanner: document.getElementById("bookmarkBanner"),
    backToAllBtn: document.getElementById("backToAllBtn"),
    questionsContainer: document.getElementById("questionsContainer"),
    emptyState: document.getElementById("emptyState"),
    emptyStateText: document.getElementById("emptyStateText"),
    resetFilterBtn: document.getElementById("resetFilterBtn"),
    paletteJumpInput: document.getElementById("paletteJumpInput"),
    paletteJumpBtn: document.getElementById("paletteJumpBtn"),
    paletteRangeLabel: document.getElementById("paletteRangeLabel"),
    palettePageGrid: document.getElementById("palettePageGrid"),
    palettePages: document.getElementById("palettePages"),
    prevPageBtn: document.getElementById("prevPageBtn"),
    nextPageBtn: document.getElementById("nextPageBtn"),
    pageIndicator: document.getElementById("pageIndicator"),
    // Add Question Modal
    addModalBackdrop: document.getElementById("addModalBackdrop"),
    closeAddModalBtn: document.getElementById("closeAddModalBtn"),
    cancelAddModalBtn: document.getElementById("cancelAddModalBtn"),
    addQuestionForm: document.getElementById("addQuestionForm"),
    newType: document.getElementById("newType"),
    newSubject: document.getElementById("newSubject"),
    newTopic: document.getElementById("newTopic"),
    newMarks: document.getElementById("newMarks"),
    newQuestion: document.getElementById("newQuestion"),
    newOptionsWrap: document.getElementById("newOptionsWrap"),
    newOptA: document.getElementById("newOptA"),
    newOptB: document.getElementById("newOptB"),
    newOptC: document.getElementById("newOptC"),
    newOptD: document.getElementById("newOptD"),
    newAnswer: document.getElementById("newAnswer"),
    newAnswerLabel: document.getElementById("newAnswerLabel"),
    newSolution: document.getElementById("newSolution"),
    // Import JSON Modal
    importModalBackdrop: document.getElementById("importModalBackdrop"),
    closeImportModalBtn: document.getElementById("closeImportModalBtn"),
    cancelImportModalBtn: document.getElementById("cancelImportModalBtn"),
    importFileInput: document.getElementById("importFileInput"),
    importJsonText: document.getElementById("importJsonText"),
    importStatus: document.getElementById("importStatus"),
    runImportBtn: document.getElementById("runImportBtn"),
    exportJsonBtn: document.getElementById("exportJsonBtn")
  };

  function populateSubjectAndTopicDropdowns() {
    const all = getAllQuestions();
    const subjectCounts = {};
    for (const q of all) {
      subjectCounts[q.subject] = (subjectCounts[q.subject] || 0) + 1;
    }
    const prevSubject = subjectFilter;
    els.subjectFilter.innerHTML = `<option value="all">All Subjects (${all.length})</option>`;
    Object.keys(subjectCounts).forEach((subj) => {
      const opt = document.createElement("option");
      opt.value = subj;
      opt.textContent = `${subj} (${subjectCounts[subj]})`;
      els.subjectFilter.appendChild(opt);
    });
    if ([...els.subjectFilter.options].some((o) => o.value === prevSubject)) {
      els.subjectFilter.value = prevSubject;
    } else {
      subjectFilter = "all";
      els.subjectFilter.value = "all";
    }

    const topicSource =
      subjectFilter === "all" ? all : all.filter((q) => q.subject === subjectFilter);
    const topicCounts = {};
    for (const q of topicSource) {
      topicCounts[q.topic] = (topicCounts[q.topic] || 0) + 1;
    }
    const prevTopic = topicFilter;
    els.topicFilter.innerHTML = `<option value="all">All Chapters (${topicSource.length})</option>`;
    Object.keys(topicCounts).forEach((topic) => {
      const opt = document.createElement("option");
      opt.value = topic;
      opt.textContent = `${topic} (${topicCounts[topic]})`;
      els.topicFilter.appendChild(opt);
    });
    if ([...els.topicFilter.options].some((o) => o.value === prevTopic)) {
      els.topicFilter.value = prevTopic;
    } else {
      topicFilter = "all";
      els.topicFilter.value = "all";
    }
  }

  function renderSubjectsDirectory() {
    const all = getAllQuestions();
    const query = subjectSearch.trim().toLowerCase();
    const grouped = {};
    for (const q of all) {
      if (!grouped[q.subject]) grouped[q.subject] = { hasSubs: false, subs: {}, chapters: {} };
      const bucket = grouped[q.subject];
      if (q.subSubject) {
        bucket.hasSubs = true;
        if (!bucket.subs[q.subSubject]) bucket.subs[q.subSubject] = {};
        if (!bucket.subs[q.subSubject][q.topic]) bucket.subs[q.subSubject][q.topic] = [];
        bucket.subs[q.subSubject][q.topic].push(q);
      } else {
        if (!bucket.chapters[q.topic]) bucket.chapters[q.topic] = [];
        bucket.chapters[q.topic].push(q);
      }
    }

    function appendChapterRow(container, subjName, chapName, displayName, qs) {
      const attempted = qs.filter((q) => state.responses[q.id]).length;
      const correct = qs.filter((q) => state.responses[q.id]?.correct).length;
      const pct = qs.length > 0 ? Math.round((attempted / qs.length) * 100) : 0;

      const row = document.createElement("button");
      row.className = "chapter-row";
      row.innerHTML = `
        <div class="chapter-row-left">
          <span class="chapter-name">${escapeHtml(displayName)}</span>
          <span class="chapter-stats">${qs.length} Qs · ${attempted} attempted${attempted > 0 ? ` · ${correct} correct` : ""}</span>
        </div>
        <div class="chapter-row-right">
          <span class="chapter-pct">${pct}%</span>
          <span class="chapter-arrow">→</span>
        </div>
      `;
      row.addEventListener("click", () => {
        view = "quiz";
        subjectFilter = subjName;
        subSubjectFilter = "all";
        topicFilter = chapName;
        typeFilter = "all";
        currentPage = 1;
        populateSubjectAndTopicDropdowns();
        els.typeFilter.value = "all";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      container.appendChild(row);
    }

    els.subjectsGrid.innerHTML = "";
    const subjectNames = Object.keys(grouped);
    let shown = 0;

    subjectNames.forEach((subjName) => {
      const bucket = grouped[subjName];

      let subjAll = [];
      let totalChapterCount = 0;
      let matchingSubEntries = [];
      let matchingChapterEntries = [];

      if (bucket.hasSubs) {
        Object.entries(bucket.subs).forEach(([subName, chapters]) => {
          const chEntries = Object.entries(chapters);
          totalChapterCount += chEntries.length;
          subjAll = subjAll.concat(chEntries.flatMap(([, qs]) => qs));
          const filteredCh = chEntries.filter(([chapName, qs]) => {
            if (!query) return true;
            const shortName = qs[0]?.shortTopic || chapName;
            return (
              subjName.toLowerCase().includes(query) ||
              subName.toLowerCase().includes(query) ||
              shortName.toLowerCase().includes(query) ||
              chapName.toLowerCase().includes(query)
            );
          });
          if (filteredCh.length > 0) {
            matchingSubEntries.push([subName, chapters, filteredCh]);
          }
        });
        if (matchingSubEntries.length === 0) return;
      } else {
        const chEntries = Object.entries(bucket.chapters);
        totalChapterCount = chEntries.length;
        subjAll = chEntries.flatMap(([, qs]) => qs);
        matchingChapterEntries = chEntries.filter(([chapName]) => {
          if (!query) return true;
          return subjName.toLowerCase().includes(query) || chapName.toLowerCase().includes(query);
        });
        if (matchingChapterEntries.length === 0) return;
      }
      shown++;

      const subjAttempted = subjAll.filter((q) => state.responses[q.id]).length;
      const subjCorrect = subjAll.filter((q) => state.responses[q.id]?.correct).length;
      const subjPct = subjAll.length > 0 ? Math.round((subjAttempted / subjAll.length) * 100) : 0;

      const metaText = bucket.hasSubs
        ? `${Object.keys(bucket.subs).length} sections · ${totalChapterCount} chapters · ${subjAll.length} questions · ${subjCorrect}/${subjAttempted} correct`
        : `${totalChapterCount} chapters · ${subjAll.length} questions · ${subjCorrect}/${subjAttempted} correct`;

      const isExpanded = Boolean(query) || expandedSubjects.has(subjName);
      const card = document.createElement("div");
      card.className = `subject-card${isExpanded ? " expanded" : " collapsed"}`;
      card.innerHTML = `
        <div class="subject-card-header" role="button" tabindex="0" aria-expanded="${isExpanded}">
          <div class="subject-card-header-left">
            <span class="subject-chevron" aria-hidden="true">${isExpanded ? "▾" : "▸"}</span>
            <div>
              <h2 class="subject-card-title">${escapeHtml(subjName)}</h2>
              <p class="subject-card-meta">${metaText}</p>
            </div>
          </div>
          <button class="btn-primary btn-sm" data-open-subject="${escapeHtml(subjName)}">Practice All →</button>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${subjPct}%;"></div>
        </div>
        <div class="${bucket.hasSubs ? "subsubject-list" : "chapter-list"}"${isExpanded ? "" : " hidden"}></div>
      `;

      const header = card.querySelector(".subject-card-header");
      const list = card.querySelector(bucket.hasSubs ? ".subsubject-list" : ".chapter-list");
      const chevron = card.querySelector(".subject-chevron");

      function toggleSubject() {
        if (expandedSubjects.has(subjName)) {
          expandedSubjects.delete(subjName);
        } else {
          expandedSubjects.add(subjName);
        }
        const nowExpanded = expandedSubjects.has(subjName);
        card.classList.toggle("expanded", nowExpanded);
        card.classList.toggle("collapsed", !nowExpanded);
        header.setAttribute("aria-expanded", String(nowExpanded));
        chevron.textContent = nowExpanded ? "▾" : "▸";
        list.hidden = !nowExpanded;
      }

      header.addEventListener("click", (e) => {
        if (e.target.closest("[data-open-subject]")) return;
        toggleSubject();
      });
      header.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("[data-open-subject]")) return;
          e.preventDefault();
          toggleSubject();
        }
      });

      card.querySelector("[data-open-subject]").addEventListener("click", (e) => {
        e.stopPropagation();
        view = "quiz";
        subjectFilter = subjName;
        subSubjectFilter = "all";
        topicFilter = "all";
        typeFilter = "all";
        currentPage = 1;
        populateSubjectAndTopicDropdowns();
        els.typeFilter.value = "all";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      if (bucket.hasSubs) {
        matchingSubEntries.forEach(([subName, allChMap, filteredCh]) => {
          const subKey = `${subjName}::${subName}`;
          const subAll = Object.values(allChMap).flat();
          const subAttempted = subAll.filter((q) => state.responses[q.id]).length;
          const subCorrect = subAll.filter((q) => state.responses[q.id]?.correct).length;
          const subPct = subAll.length > 0 ? Math.round((subAttempted / subAll.length) * 100) : 0;
          const subExpanded = Boolean(query) || expandedSubSubjects.has(subKey);

          const subCard = document.createElement("div");
          subCard.className = `subsubject-card${subExpanded ? " expanded" : " collapsed"}`;
          subCard.innerHTML = `
            <div class="subsubject-header" role="button" tabindex="0" aria-expanded="${subExpanded}">
              <div class="subject-card-header-left">
                <span class="subsubject-chevron" aria-hidden="true">${subExpanded ? "▾" : "▸"}</span>
                <div>
                  <h3 class="subsubject-title">${escapeHtml(subName)}</h3>
                  <p class="subsubject-meta">${Object.keys(allChMap).length} chapters · ${subAll.length} questions · ${subCorrect}/${subAttempted} correct</p>
                </div>
              </div>
              <div class="subsubject-header-right">
                <span class="chapter-pct">${subPct}%</span>
                <button class="btn-secondary btn-sm" data-open-sub="${escapeHtml(subName)}">Practice All →</button>
              </div>
            </div>
            <div class="chapter-list subsubject-chapters"${subExpanded ? "" : " hidden"}></div>
          `;

          const subHeader = subCard.querySelector(".subsubject-header");
          const subChevron = subCard.querySelector(".subsubject-chevron");
          const subChapters = subCard.querySelector(".subsubject-chapters");

          function toggleSub() {
            if (expandedSubSubjects.has(subKey)) {
              expandedSubSubjects.delete(subKey);
            } else {
              expandedSubSubjects.add(subKey);
            }
            const nowExpanded = expandedSubSubjects.has(subKey);
            subCard.classList.toggle("expanded", nowExpanded);
            subCard.classList.toggle("collapsed", !nowExpanded);
            subHeader.setAttribute("aria-expanded", String(nowExpanded));
            subChevron.textContent = nowExpanded ? "▾" : "▸";
            subChapters.hidden = !nowExpanded;
          }

          subHeader.addEventListener("click", (e) => {
            if (e.target.closest("[data-open-sub]")) return;
            toggleSub();
          });
          subHeader.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              if (e.target.closest("[data-open-sub]")) return;
              e.preventDefault();
              toggleSub();
            }
          });

          subCard.querySelector("[data-open-sub]").addEventListener("click", (e) => {
            e.stopPropagation();
            view = "quiz";
            subjectFilter = subjName;
            subSubjectFilter = subName;
            topicFilter = "all";
            typeFilter = "all";
            currentPage = 1;
            populateSubjectAndTopicDropdowns();
            els.typeFilter.value = "all";
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          });

          filteredCh.forEach(([chapName, qs]) => {
            appendChapterRow(subChapters, subjName, chapName, qs[0]?.shortTopic || chapName, qs);
          });

          list.appendChild(subCard);
        });
      } else {
        matchingChapterEntries.forEach(([chapName, qs]) => {
          appendChapterRow(list, subjName, chapName, chapName, qs);
        });
      }

      els.subjectsGrid.appendChild(card);
    });

    if (shown === 0) {
      els.subjectsGrid.innerHTML = `<div class="empty-state"><p>No subjects or chapters match "<strong>${escapeHtml(subjectSearch)}</strong>".</p></div>`;
    }
  }

  function updateBookmarkCounts() {
    const count = Object.keys(state.bookmarks).length;
    els.navBookmarkCount.textContent = String(count);
    els.sidebarBookmarkCount.textContent = String(count);
  }

  function render() {
    // Nav state
    els.navSubjectsBtn.classList.toggle("active", view === "subjects");
    els.navQuizBtn.classList.toggle("active", view === "quiz");
    els.navBookmarksBtn.classList.toggle("active", view === "bookmarks");
    updateBookmarkCounts();

    if (view === "subjects") {
      els.subjectsView.hidden = false;
      els.quizShell.hidden = true;
      els.actionBar.hidden = true;
      renderSubjectsDirectory();
      return;
    }

    els.subjectsView.hidden = true;
    els.quizShell.hidden = false;
    els.actionBar.hidden = false;

    const filtered = getFilteredQuestions();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const startIdx = (currentPage - 1) * PAGE_SIZE;
    const endIdx = Math.min(startIdx + PAGE_SIZE, total);
    const pageItems = filtered.slice(startIdx, endIdx);

    els.bookmarkBanner.hidden = view !== "bookmarks";

    // Dynamic quiz title
    if (view === "bookmarks") {
      els.quizTitle.textContent = "My Bookmarked Questions";
    } else if (subjectFilter !== "all" && topicFilter !== "all") {
      els.quizTitle.textContent = `${subjectFilter} — ${topicFilter}`;
    } else if (subjectFilter !== "all") {
      els.quizTitle.textContent = subjectFilter;
    } else if (topicFilter !== "all") {
      els.quizTitle.textContent = topicFilter;
    } else {
      els.quizTitle.textContent = "GATE CSE — All Practice Questions";
    }

    // Score stats across ALL questions
    const all = getAllQuestions();
    const attemptedCount = Object.keys(state.responses).length;
    const correctCount = Object.values(state.responses).filter((r) => r.correct).length;
    const totalMarks = all.reduce((sum, q) => sum + (q.marks || 1), 0);
    const earnedMarks = all.reduce(
      (sum, q) => sum + (state.responses[q.id]?.correct ? q.marks || 1 : 0),
      0
    );

    const rangeText =
      total === 0 ? "0 questions" : `Questions ${startIdx + 1}–${endIdx} of ${total}`;
    els.quizMeta.textContent = `${rangeText} · Correct: ${correctCount} / ${attemptedCount} attempted · Score: ${earnedMarks} / ${totalMarks}`;

    const progressPct = all.length > 0 ? Math.round((attemptedCount / all.length) * 100) : 0;
    els.progressFill.style.width = `${progressPct}%`;
    els.restartBtn.hidden = attemptedCount === 0;

    // Questions list
    els.questionsContainer.innerHTML = "";
    if (pageItems.length === 0) {
      els.emptyState.hidden = false;
      els.emptyStateText.textContent =
        view === "bookmarks"
          ? "You haven't bookmarked any questions yet. Click the ★ icon on any question to save it here."
          : "No questions match the selected filters.";
    } else {
      els.emptyState.hidden = true;
      pageItems.forEach((q) => {
        els.questionsContainer.appendChild(buildQuestionCard(q));
      });
    }

    // Palette
    renderPalette(filtered, startIdx, endIdx, totalPages);

    // Pagination bar
    els.prevPageBtn.disabled = currentPage <= 1;
    els.nextPageBtn.disabled = currentPage >= totalPages;
    els.pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;

    // Render KaTeX math in questions and revealed solutions
    renderMath(els.questionsContainer);
  }

  function buildQuestionCard(q) {
    const resp = state.responses[q.id];
    const isAnswered = Boolean(resp);
    const isBookmarked = Boolean(state.bookmarks[q.id]);
    const isMarked = Boolean(state.marked[q.id]);

    const card = document.createElement("article");
    card.className = "q-card";
    card.id = `q-card-${q.id}`;

    const typeClass =
      q.type === "MSQ" ? "badge-type-msq" : q.type === "NAT" ? "badge-type-nat" : "badge-type-mcq";

    const header = document.createElement("div");
    header.className = "q-header";
    header.innerHTML = `
      <div class="q-header-left">
        <span class="q-num">${getDisplayLabel(q)}</span>
        <span class="badge ${typeClass}">${q.type}</span>
        <span class="badge badge-marks">${q.marks || 1} ${q.marks === 1 ? "Mark" : "Marks"}</span>
      </div>
      <div class="q-header-right">
        <span class="pill-subject">${escapeHtml(q.subject)}</span>
        <span class="pill-topic">${escapeHtml(q.topic)}</span>
        <button class="btn-star ${isBookmarked ? "active" : ""}" data-action="bookmark" aria-label="Bookmark question" title="${isBookmarked ? "Remove bookmark" : "Bookmark this question"}">${isBookmarked ? "★" : "☆"}</button>
      </div>
    `;
    header.querySelector('[data-action="bookmark"]').addEventListener("click", () => {
      if (state.bookmarks[q.id]) delete state.bookmarks[q.id];
      else state.bookmarks[q.id] = true;
      saveState();
      render();
    });
    card.appendChild(header);

    // Question body
    const body = document.createElement("div");
    body.className = "q-body";
    body.innerHTML = q.question;
    card.appendChild(body);

    if (q.type === "MSQ" && !isAnswered) {
      const hint = document.createElement("div");
      hint.className = "q-hint-inline";
      hint.textContent = "Multiple Select Question — select all correct options, then click Check Answer.";
      card.appendChild(hint);
    } else if (q.type === "NAT" && !isAnswered) {
      const hint = document.createElement("div");
      hint.className = "q-hint-inline";
      hint.textContent = "Numerical Answer Type — enter your answer to check and reveal the solution.";
      card.appendChild(hint);
    }

    // Answer input area
    if (q.type === "MCQ") {
      const ul = document.createElement("ul");
      ul.className = "options-list";
      q.options.forEach((opt) => {
        const li = document.createElement("li");
        const isCorrectOpt = opt.key.toLowerCase() === String(q.answer).toLowerCase();
        const isSelected = isAnswered && String(resp.value).toLowerCase() === opt.key.toLowerCase();

        li.className = "option-row";
        if (isAnswered) {
          li.classList.add("locked");
          if (isCorrectOpt) li.classList.add("correct");
          else if (isSelected) li.classList.add("incorrect");
        }

        let statusText = "";
        if (isAnswered) {
          if (isSelected && isCorrectOpt) statusText = "✓ Your answer";
          else if (isSelected && !isCorrectOpt) statusText = "✕ Your answer";
          else if (!isSelected && isCorrectOpt) statusText = "✓ Correct answer";
        }

        li.innerHTML = `
          <div class="option-left">
            <span class="opt-mark">${opt.key.toUpperCase()}</span>
            <span class="opt-text">${opt.text}</span>
          </div>
          ${statusText ? `<span class="opt-status">${statusText}</span>` : ""}
        `;

        if (!isAnswered) {
          li.addEventListener("click", () => {
            const correct = checkAnswer(q, opt.key);
            state.responses[q.id] = { value: opt.key, correct };
            saveState();
            render();
          });
        }
        ul.appendChild(li);
      });
      card.appendChild(ul);
    } else if (q.type === "MSQ") {
      const draft = new Set(msqDraft[q.id] || []);
      const ul = document.createElement("ul");
      ul.className = "options-list";
      const answerSet = new Set(q.answer.map((k) => k.toLowerCase()));

      q.options.forEach((opt) => {
        const key = opt.key.toLowerCase();
        const li = document.createElement("li");
        const isCorrectOpt = answerSet.has(key);
        const isSelected = isAnswered
          ? (resp.value || []).map((k) => k.toLowerCase()).includes(key)
          : draft.has(key);

        li.className = "option-row";
        if (!isAnswered && isSelected) li.classList.add("selected");
        if (isAnswered) {
          li.classList.add("locked");
          if (isCorrectOpt) li.classList.add("correct");
          else if (isSelected) li.classList.add("incorrect");
        }

        let statusText = "";
        if (isAnswered) {
          if (isSelected && isCorrectOpt) statusText = "✓ Correct";
          else if (isSelected && !isCorrectOpt) statusText = "✕ Wrong";
          else if (!isSelected && isCorrectOpt) statusText = "✓ Missed";
        }

        li.innerHTML = `
          <div class="option-left">
            <span class="opt-mark">${opt.key.toUpperCase()}</span>
            <span class="opt-text">${opt.text}</span>
          </div>
          ${statusText ? `<span class="opt-status">${statusText}</span>` : ""}
        `;

        if (!isAnswered) {
          li.addEventListener("click", () => {
            if (draft.has(key)) draft.delete(key);
            else draft.add(key);
            msqDraft[q.id] = [...draft];
            render();
          });
        }
        ul.appendChild(li);
      });
      card.appendChild(ul);

      if (!isAnswered) {
        const actions = document.createElement("div");
        actions.className = "msq-actions";
        const btn = document.createElement("button");
        btn.className = "btn-primary btn-sm";
        btn.textContent = "Check Answer";
        btn.disabled = draft.size === 0;
        btn.addEventListener("click", () => {
          const val = [...draft];
          const correct = checkAnswer(q, val);
          state.responses[q.id] = { value: val, correct };
          delete msqDraft[q.id];
          saveState();
          render();
        });
        actions.appendChild(btn);
        card.appendChild(actions);
      }
    } else if (q.type === "NAT") {
      const row = document.createElement("div");
      row.className = "nat-row";

      const input = document.createElement("input");
      input.type = "text";
      input.className = "nat-input";
      input.placeholder = "Enter value (e.g. 0.5 or 1/2)";
      input.value = isAnswered ? resp.value : "";
      input.disabled = isAnswered;

      const btn = document.createElement("button");
      btn.className = "btn-primary btn-sm";
      btn.textContent = "Check Answer";
      btn.disabled = isAnswered || !input.value.trim();

      const submitNat = () => {
        const val = input.value.trim();
        if (!val) return;
        const correct = checkAnswer(q, val);
        state.responses[q.id] = { value: val, correct };
        saveState();
        render();
      };

      input.addEventListener("input", () => {
        btn.disabled = !input.value.trim();
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !btn.disabled) submitNat();
      });
      btn.addEventListener("click", submitNat);

      row.appendChild(input);
      row.appendChild(btn);
      card.appendChild(row);

      if (isAnswered) {
        const fb = document.createElement("div");
        fb.className = `nat-feedback ${resp.correct ? "correct" : "incorrect"}`;
        fb.textContent = resp.correct
          ? `✓ Correct! Your answer: ${resp.value}`
          : `✕ Wrong. Your answer: ${resp.value} · Correct answer: ${formatCorrectAnswer(q)}`;
        card.appendChild(fb);
      }
    }

    // STRICTLY reveal solution ONLY after the user marks/submits an answer
    if (isAnswered) {
      const sol = document.createElement("div");
      sol.className = "solution-box";
      sol.innerHTML = `
        <div class="solution-box-title">Solution</div>
        <div class="solution-text">${q.solution || "No detailed solution provided."}</div>
        <div class="solution-answer">Answer: ${escapeHtml(formatCorrectAnswer(q))}</div>
        ${q.note ? `<div class="solution-note">${q.note}</div>` : ""}
      `;
      card.appendChild(sol);
    }

    // Card Footer
    const footer = document.createElement("div");
    footer.className = "q-footer";
    footer.innerHTML = `
      <button class="btn-review ${isMarked ? "active" : ""}" data-action="review">
        ${isMarked ? "🚩 Marked for Review" : "🚩 Mark for Review"}
      </button>
      ${
        isAnswered
          ? `<span class="q-status-pill ${resp.correct ? "correct" : "incorrect"}">${
              resp.correct ? "✓ Answered Correctly" : "✕ Incorrect"
            }</span>`
          : ""
      }
    `;
    footer.querySelector('[data-action="review"]').addEventListener("click", () => {
      if (state.marked[q.id]) delete state.marked[q.id];
      else state.marked[q.id] = true;
      saveState();
      render();
    });
    card.appendChild(footer);

    return card;
  }

  function renderPalette(filtered, startIdx, endIdx, totalPages) {
    const pageItems = filtered.slice(startIdx, endIdx);
    els.paletteRangeLabel.textContent =
      pageItems.length === 0
        ? "No questions on this page."
        : `Showing ${getDisplayLabel(pageItems[0])}–${getDisplayLabel(pageItems[pageItems.length - 1])} on this page.`;

    els.palettePageGrid.innerHTML = "";
    pageItems.forEach((q) => {
      const btn = document.createElement("button");
      btn.className = "palette-tile";
      const resp = state.responses[q.id];
      if (resp) {
        btn.classList.add(resp.correct ? "correct" : "incorrect");
      } else if (state.marked[q.id]) {
        btn.classList.add("marked");
      }
      btn.textContent = getDisplayNumber(q);
      if (state.bookmarks[q.id]) {
        const star = document.createElement("span");
        star.className = "tile-star";
        star.textContent = "★";
        btn.appendChild(star);
      }
      btn.addEventListener("click", () => {
        const target = document.getElementById(`q-card-${q.id}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      els.palettePageGrid.appendChild(btn);
    });

    els.palettePages.innerHTML = "";
    for (let p = 1; p <= totalPages; p++) {
      const s = (p - 1) * PAGE_SIZE;
      const e = Math.min(s + PAGE_SIZE, filtered.length);
      const chip = document.createElement("button");
      chip.className = `page-chip ${p === currentPage ? "active" : ""}`;
      chip.textContent = filtered.length > 0 ? `${s + 1}-${e}` : "1";
      chip.addEventListener("click", () => {
        currentPage = p;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      els.palettePages.appendChild(chip);
    }
  }

  function jumpToQuestionNumber(rawVal) {
    const qNum = Number(rawVal);
    if (!Number.isInteger(qNum) || qNum < 1) return;
    const label = `Q${qNum}`;
    // Try finding inside current filtered list first (match displayId or global id)
    let filtered = getFilteredQuestions();
    let idx = filtered.findIndex((q) => getDisplayLabel(q) === label || q.id === qNum);
    if (idx === -1) {
      // Fallback: switch to All Questions so user can jump directly
      view = "quiz";
      subjectFilter = "all";
      subSubjectFilter = "all";
      topicFilter = "all";
      typeFilter = "all";
      populateSubjectAndTopicDropdowns();
      els.typeFilter.value = "all";
      filtered = getFilteredQuestions();
      idx = filtered.findIndex((q) => q.id === qNum || getDisplayLabel(q) === label);
    }
    if (idx === -1) return;
    currentPage = Math.floor(idx / PAGE_SIZE) + 1;
    render();
    const target = document.getElementById(`q-card-${filtered[idx].id}`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Event Listeners
  els.navSubjectsBtn.addEventListener("click", () => {
    view = "subjects";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.subjectSearchInput.addEventListener("input", () => {
    subjectSearch = els.subjectSearchInput.value;
    renderSubjectsDirectory();
  });

  els.navQuizBtn.addEventListener("click", () => {
    view = "quiz";
    currentPage = 1;
    render();
  });

  els.homeLink.addEventListener("click", (e) => {
    e.preventDefault();
    view = "subjects";
    subjectFilter = "all";
    subSubjectFilter = "all";
    topicFilter = "all";
    typeFilter = "all";
    populateSubjectAndTopicDropdowns();
    els.typeFilter.value = "all";
    currentPage = 1;
    render();
  });

  const openBookmarks = () => {
    view = "bookmarks";
    currentPage = 1;
    render();
  };
  els.navBookmarksBtn.addEventListener("click", openBookmarks);
  els.sidebarBookmarkBtn.addEventListener("click", openBookmarks);

  els.backToAllBtn.addEventListener("click", () => {
    view = "quiz";
    currentPage = 1;
    render();
  });

  els.subjectFilter.addEventListener("change", () => {
    subjectFilter = els.subjectFilter.value;
    subSubjectFilter = "all";
    topicFilter = "all";
    populateSubjectAndTopicDropdowns();
    currentPage = 1;
    render();
  });

  els.topicFilter.addEventListener("change", () => {
    subSubjectFilter = "all";
    topicFilter = els.topicFilter.value;
    currentPage = 1;
    render();
  });

  els.typeFilter.addEventListener("change", () => {
    typeFilter = els.typeFilter.value;
    currentPage = 1;
    render();
  });

  els.resetFilterBtn.addEventListener("click", () => {
    view = "quiz";
    subjectFilter = "all";
    subSubjectFilter = "all";
    topicFilter = "all";
    typeFilter = "all";
    populateSubjectAndTopicDropdowns();
    els.typeFilter.value = "all";
    currentPage = 1;
    render();
  });

  els.quickJumpBtn.addEventListener("click", () => jumpToQuestionNumber(els.quickJumpInput.value));
  els.quickJumpInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") jumpToQuestionNumber(els.quickJumpInput.value);
  });

  els.paletteJumpBtn.addEventListener("click", () => jumpToQuestionNumber(els.paletteJumpInput.value));
  els.paletteJumpInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") jumpToQuestionNumber(els.paletteJumpInput.value);
  });

  els.prevPageBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  els.nextPageBtn.addEventListener("click", () => {
    const totalPages = Math.max(1, Math.ceil(getFilteredQuestions().length / PAGE_SIZE));
    if (currentPage < totalPages) {
      currentPage++;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  els.restartBtn.addEventListener("click", () => {
    if (!confirm("Reset all your answers and score? Bookmarks and custom questions will be kept.")) {
      return;
    }
    state.responses = {};
    state.marked = {};
    Object.keys(msqDraft).forEach((k) => delete msqDraft[k]);
    saveState();
    render();
  });

  // Add Question Modal
  const closeModal = () => {
    els.addModalBackdrop.hidden = true;
  };
  els.openAddModalBtn.addEventListener("click", () => {
    els.addModalBackdrop.hidden = false;
  });
  els.closeAddModalBtn.addEventListener("click", closeModal);
  els.cancelAddModalBtn.addEventListener("click", closeModal);
  els.addModalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.addModalBackdrop) closeModal();
  });

  els.newType.addEventListener("change", () => {
    const t = els.newType.value;
    els.newOptionsWrap.hidden = t === "NAT";
    if (t === "MCQ") {
      els.newAnswerLabel.innerHTML = "Correct Option (<code>a</code>, <code>b</code>, <code>c</code>, or <code>d</code>)";
      els.newAnswer.placeholder = "a";
    } else if (t === "MSQ") {
      els.newAnswerLabel.innerHTML = "Correct Options separated by commas (e.g. <code>a,c</code>)";
      els.newAnswer.placeholder = "a,c";
    } else {
      els.newAnswerLabel.innerHTML = "Correct Numerical Answer (e.g. <code>0.5</code> or <code>17</code>)";
      els.newAnswer.placeholder = "0.5";
    }
  });

  els.addQuestionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = els.newType.value;
    const subject = els.newSubject.value.trim() || "Custom";
    const topic = els.newTopic.value.trim() || "General";
    const marks = Math.max(1, Number(els.newMarks.value) || 1);
    const question = els.newQuestion.value.trim();
    const rawAns = els.newAnswer.value.trim();
    const solution = els.newSolution.value.trim();

    if (!question || !rawAns) return;

    const all = getAllQuestions();
    const nextId = all.reduce((max, q) => Math.max(max, Number(q.id) || 0), 0) + 1;

    const newQ = { id: nextId, type, marks, subject, topic, question, solution };
    if (type === "MCQ" || type === "MSQ") {
      newQ.options = [
        { key: "a", text: els.newOptA.value.trim() || "Option A" },
        { key: "b", text: els.newOptB.value.trim() || "Option B" },
        { key: "c", text: els.newOptC.value.trim() || "Option C" },
        { key: "d", text: els.newOptD.value.trim() || "Option D" }
      ];
    }

    if (type === "MCQ") {
      newQ.answer = rawAns.toLowerCase()[0];
    } else if (type === "MSQ") {
      newQ.answer = rawAns
        .toLowerCase()
        .split(",")
        .map((s) => s.trim())
        .filter((s) => ["a", "b", "c", "d"].includes(s));
    } else {
      newQ.answer = rawAns;
    }

    state.customQuestions.push(newQ);
    saveState();
    els.addQuestionForm.reset();
    els.newSubject.value = subject;
    els.newTopic.value = topic;
    els.newOptionsWrap.hidden = false;
    closeModal();
    populateSubjectAndTopicDropdowns();
    jumpToQuestionNumber(nextId);
  });

  // Import / Export JSON Modal
  const closeImportModal = () => {
    els.importModalBackdrop.hidden = true;
    els.importStatus.hidden = true;
  };
  els.openImportModalBtn.addEventListener("click", () => {
    els.importModalBackdrop.hidden = false;
    els.importStatus.hidden = true;
  });
  els.closeImportModalBtn.addEventListener("click", closeImportModal);
  els.cancelImportModalBtn.addEventListener("click", closeImportModal);
  els.importModalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.importModalBackdrop) closeImportModal();
  });

  els.importFileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      els.importJsonText.value = String(reader.result || "");
    };
    reader.readAsText(file);
  });

  els.runImportBtn.addEventListener("click", () => {
    const raw = els.importJsonText.value.trim();
    const showStatus = (msg, isError) => {
      els.importStatus.hidden = false;
      els.importStatus.className = `import-status ${isError ? "error" : "ok"}`;
      els.importStatus.textContent = msg;
    };
    if (!raw) {
      showStatus("Please paste a JSON array or upload a .json file first.", true);
      return;
    }
    let arr;
    try {
      arr = JSON.parse(raw);
    } catch (err) {
      showStatus(`Invalid JSON: ${err.message}`, true);
      return;
    }
    if (!Array.isArray(arr) || arr.length === 0) {
      showStatus("JSON must be a non-empty array of question objects.", true);
      return;
    }
    let nextId = getAllQuestions().reduce((max, q) => Math.max(max, Number(q.id) || 0), 0) + 1;
    let added = 0;
    arr.forEach((item) => {
      if (!item || !item.question || item.answer === undefined || item.answer === null) return;
      const type = ["MCQ", "MSQ", "NAT"].includes(String(item.type || "MCQ").toUpperCase())
        ? String(item.type || "MCQ").toUpperCase()
        : Array.isArray(item.options) && item.options.length > 0
        ? "MCQ"
        : "NAT";
      const q = {
        id: nextId++,
        type,
        marks: Math.max(1, Number(item.marks) || 1),
        subject: String(item.subject || "Custom").trim(),
        topic: String(item.topic || item.chapter || "General").trim(),
        question: String(item.question),
        answer: item.answer,
        solution: String(item.solution || "")
      };
      if (Array.isArray(item.accept)) q.accept = item.accept;
      if (item.note) q.note = String(item.note);
      if (type !== "NAT" && Array.isArray(item.options)) {
        q.options = item.options.map((o, idx) => ({
          key: String(o.key || ["a", "b", "c", "d"][idx]).toLowerCase(),
          text: String(o.text ?? o)
        }));
      }
      state.customQuestions.push(q);
      added++;
    });
    if (added === 0) {
      showStatus("No valid questions found (each needs 'question' and 'answer').", true);
      return;
    }
    saveState();
    populateSubjectAndTopicDropdowns();
    els.importJsonText.value = "";
    els.importFileInput.value = "";
    showStatus(`Imported ${added} question(s) successfully!`, false);
    render();
  });

  els.exportJsonBtn.addEventListener("click", () => {
    const data = JSON.stringify(state.customQuestions, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "custom-questions.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  // Init
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  function syncThemeButton() {
    if (!themeToggleBtn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeToggleBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  }
  if (themeToggleBtn) {
    syncThemeButton();
    themeToggleBtn.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("gate_quiz_theme", next);
      } catch (e) {}
      syncThemeButton();
    });
  }

  populateSubjectAndTopicDropdowns();
  render();
})();
