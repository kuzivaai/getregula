// Shared questionnaire flow. Question text and UI strings are locale data
// supplied by each page; the control flow below is defined once so the three
// locale pages cannot drift apart the way three inline copies did.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.RegulaAssessFlow = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const STORAGE_KEY = "regula_assess";
  // Rough reading-and-answering rate used only for the entry-time estimate.
  const SECONDS_PER_QUESTION = 15;

  let config = null;
  let currentQuestion = 0;
  let answers = {};
  let assessmentStarted = false;
  let activeJurisdiction = "eu";
  let interaction = 0;
  let pointerActivation = false;
  let edit = null;
  let scannerReturn = null;

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
    })[character]);
  }

  function byId(id) { return document.getElementById(id); }

  function questionsFor(jurisdiction) {
    return config.questions[jurisdiction] || config.questions.eu;
  }

  function activeQuestions() { return questionsFor(activeJurisdiction); }

  // A question counts as decision-bearing only if the adapter maps it onto a
  // fact the kernel actually evaluates. Deriving this instead of hardcoding a
  // list means a question that later gains a mapping is promoted automatically,
  // and none can silently become dead weight.
  function isDecisionQuestion(jurisdiction, question) {
    return window.RegulaDecisionAdapters
      .factIdsForQuestion(jurisdiction, question.id).length > 0;
  }

  function partitionFor(jurisdiction) {
    const questions = questionsFor(jurisdiction);
    const decision = [];
    const readiness = [];
    questions.forEach((question, index) => {
      (isDecisionQuestion(jurisdiction, question) ? decision : readiness).push(index);
    });
    return { decision, readiness };
  }

  // Display order puts decision-bearing questions first. The underlying array
  // order is untouched because the share-link encoding is positional over it.
  function displayOrderFor(jurisdiction) {
    const parts = partitionFor(jurisdiction);
    return parts.decision.concat(parts.readiness);
  }

  function activeDisplayOrder() { return displayOrderFor(activeJurisdiction); }

  function decisionCount(jurisdiction) {
    return partitionFor(jurisdiction).decision.length;
  }

  function forgetProgress() {
    try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) { /* disabled */ }
  }

  // Store exactly one validated draft per tab. Viewing a shared result never
  // writes the sender's answers to the recipient's session.
  function saveProgress() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 5, legacyAnswers, currentQuestion, activeJurisdiction, code: encodeAnswers(),
      }));
    } catch (_) { forgetProgress(); }
  }

  function loadProgress(requested) {
    try {
      const data = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
      if (!data) return;
      const region = data.activeJurisdiction;
      if (![4, 5].includes(data.version) || !Object.hasOwn(config.questions, region) ||
          !Number.isInteger(data.currentQuestion) || data.currentQuestion < 0 ||
          data.currentQuestion >= questionsFor(region).length ||
          typeof data.code !== "string" || !data.code.startsWith(String(data.version))) return forgetProgress();
      const saved = window.RegulaDecisionAdapters.decodeAnswers(region, data.code, questionsFor(region));
      if (!saved) return forgetProgress();
      if (requested && requested !== region) return;
      selectJurisdiction(region);
      currentQuestion = data.currentQuestion;
      legacyAnswers = data.version < 5 || data.legacyAnswers === true;
      answers = saved;
      startAssessment();
      return true;
    } catch (_) { forgetProgress(); }
  }

  function selectJurisdiction(jurisdiction) {
    if (!Object.hasOwn(config.questions, jurisdiction)) return;
    if (jurisdiction !== activeJurisdiction) {
      currentQuestion = 0;
      answers = {};
    }
    activeJurisdiction = jurisdiction;
    document.querySelectorAll(".jurisdiction-btn").forEach(button => {
      button.classList.remove("selected");
      button.setAttribute("aria-pressed", "false");
    });
    const button = byId("jur-" + jurisdiction);
    if (button) {
      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");
    }
    renderJurisdictionMeta();
  }

  // Previously this line was written only when a jurisdiction button was
  // clicked, so a visitor arriving on the default selection was never told
  // how long the questionnaire is before committing to it.
  function renderJurisdictionMeta() {
    const target = byId("jurisdictionInfo");
    if (!target) return;
    const info = config.jurisdictionInfo[activeJurisdiction];
    if (!info) return;
    const decisions = decisionCount(activeJurisdiction);
    const minutes = Math.max(1, Math.round(decisions * SECONDS_PER_QUESTION / 60));
    const extra = partitionFor(activeJurisdiction).readiness.length;
    target.textContent = config.copy.jurisdictionMeta(info, decisions, minutes, extra);
  }

  function updateAssessIntro() {
    const target = byId("assessIntro");
    if (!target) return;
    const intro = config.copy.intros[activeJurisdiction] || config.copy.intros.eu;
    target.innerHTML = "<summary>" + escapeHtml(config.copy.about) +
      "</summary><p>" + escapeHtml(intro) + "</p>";
    byId("storageNotice").textContent = config.copy.storageNotice;
  }

  // Let the old view leave the accessibility tree before moving focus.
  // Otherwise a screen reader can receive the removal and the new focus
  // together and silently discard the new announcement. Start the wait at
  // the next frame so rendering work doesn't consume the delay. With Orca
  // and Firefox, processing the removal sometimes took over 100 ms.
  // Never override a user who has already moved to another control.
  function focusNewView(target, focus = () => target.focus()) {
    // A delayed scroll can move the next tap target between pointerup and
    // click. Complete a pointer transition in the original gesture instead.
    if (pointerActivation) {
      focus();
      return;
    }
    const started = interaction;
    const from = document.activeElement;
    requestAnimationFrame(() => setTimeout(() => {
      if (interaction !== started) return;
      if (document.activeElement !== from && document.activeElement !== document.body) return;
      if (target.isConnected && target.getClientRects().length) focus();
    }, 200));
  }

  function startAssessment() {
    byId("main").classList.add("review-mode");
    clearResult();
    byId("linkStatus").textContent = "";
    if (new URLSearchParams(window.location.search).has("j")) {
      try { window.history.replaceState(null, "", window.location.pathname + "?j=" + activeJurisdiction); }
      catch (_) { /* disabled */ }
    }
    assessmentStarted = true;
    byId("heroSection").style.display = "none";
    byId("questionnaireSection").style.display = "block";
    byId("resultsSection").classList.remove("active");
    byId("assessIntro").open = false;
    updateAssessIntro();
    renderQuestion(true);
  }

  function answeredCount() { return Object.keys(answers).length; }

  // Completion measures responses in this stage, not the question position
  // or how many legal conditions have been resolved.
  function updateProgress() {
    if (!assessmentStarted) return;
    const { decision, readiness } = partitionFor(activeJurisdiction);
    const optional = currentQuestion >= decision.length;
    const indices = optional ? readiness : decision;
    const position = currentQuestion + 1 - (optional ? decision.length : 0);
    const questions = activeQuestions();
    const count = indices.filter(index => answers[questions[index].id]).length;
    const pct = edit?.specific ? (answers[edit.specific.id] ? 100 : 0)
      : Math.round(100 * count / indices.length);
    const copy = config.copy;
    const progress = edit?.specific ? edit.specific.title : (optional ? copy.optionalProgress : copy.progress)(position, indices.length);
    const done = edit?.specific ? edit.specific.article : copy.completed(count, indices.length);
    byId("progressBar").style.width = pct + "%";
    byId("progressPct").textContent = done;
    byId("progressText").textContent = progress;
    byId("progressWrap").setAttribute("aria-valuetext", progress + ", " + done);
    byId("progressWrap").setAttribute("aria-valuenow", pct);
    const map = byId("questionMap");
    map.hidden = Boolean(edit);
    if (edit) return;
    const items = [...decision, ...readiness].map((index, position) => {
      const question = questions[index];
      const value = answers[question.id];
      const label = question.id === "co_role" && ["yes", "no"].includes(value)
        ? (value === "yes" ? copy.developer : copy.deployer)
        : value === "both" ? copy.both : value === "not_applicable" ? copy.answers.notApplicable
        : copy.answers[value] || copy.blank;
      return '<li><button type="button" data-position="' + position + '"' +
        (position === currentQuestion ? ' aria-current="step"' : '') + '><span>' +
        escapeHtml(question.text) + '</span><strong>' + escapeHtml(label) + '</strong></button></li>';
    });
    map.innerHTML = "<summary>" + escapeHtml(copy.map) + "</summary><ol>" +
      items.slice(0, decision.length).join("") + "</ol>" +
      (readiness.length ? "<h2>" + escapeHtml(copy.readiness.title) + "</h2><ol>" +
        items.slice(decision.length).join("") + "</ol>" : "");
  }

  function renderQuestion(entering = false) {
    const questions = activeQuestions();
    const order = activeDisplayOrder();
    const decisions = decisionCount(activeJurisdiction);
    const question = edit?.specific || questions[order[currentQuestion]];
    const existing = answers[question.id] || null;
    const role = question.id === "co_role";
    const isReadiness = currentQuestion >= decisions;
    const container = byId("questionContainer");
    const qId = "q-" + question.id;
    const copy = config.copy;

    const position = isReadiness ? currentQuestion - decisions + 1 : currentQuestion + 1;
    const region = byId("jur-" + activeJurisdiction).textContent;

    let banner = "";
    if (!edit?.specific && isReadiness && position === 1) {
      banner = '<div class="q-banner" role="note">' +
        "<strong>" + escapeHtml(copy.readiness.title) + "</strong> " +
        escapeHtml(copy.readiness.body) + "</div>";
    }

    container.innerHTML = `
      ${banner}
      <div class="q-card" role="group" aria-labelledby="${qId}-text">
        <div class="q-number" id="${qId}-region">${escapeHtml(region)}</div>
        <h1 class="q-text" id="${qId}-text" aria-describedby="${qId}-region progressText">${question.text}</h1>
        <div class="q-help" id="${qId}-help">${question.help}</div>
        <div class="q-article">${question.article}</div>
        <div class="answers" role="group" aria-label="${escapeHtml(copy.answerGroupLabel)}" aria-describedby="${qId}-help">
          <button type="button" class="ans-btn ${existing === "yes" ? "selected" : ""}" onclick="answer('yes', this)" aria-pressed="${existing === "yes"}">${escapeHtml(role ? copy.developer : copy.answers.yes)}</button>
          <button type="button" class="ans-btn ${existing === "no" ? "selected-no" : ""}" onclick="answer('no', this)" aria-pressed="${existing === "no"}">${escapeHtml(role ? copy.deployer : copy.answers.no)}</button>
          ${role ? `<button type="button" class="ans-btn ${existing === "both" ? "selected" : ""}" onclick="answer('both', this)" aria-pressed="${existing === "both"}">${escapeHtml(copy.both)}</button>` : ""}
          <button type="button" class="ans-btn ${existing === "unsure" ? "selected-unsure" : ""}" onclick="answer('unsure', this)" aria-pressed="${existing === "unsure"}">${escapeHtml(copy.answers.unsure)}</button>
          <button type="button" class="ans-btn ${existing === "not_applicable" ? "selected-na" : ""}" onclick="answer('not_applicable', this)" aria-pressed="${existing === "not_applicable"}">${escapeHtml(copy.answers.notApplicable)}</button>
        </div>
        <p class="answer-legend">${escapeHtml(copy.answerLegend)}</p>
      </div>
    `;

    updateProgress();
    byId("prevBtn").disabled = !edit && currentQuestion === 0;
    byId("prevBtn").textContent = edit ? copy.cancel : copy.back;
    byId("nextBtn").disabled = !existing;
    byId("nextBtn").removeAttribute("title");
    byId("nextBtn").textContent = edit ? copy.update :
      currentQuestion === order.length - 1 ? copy.seeResults :
      currentQuestion === decisions - 1 ? copy.addContext : copy.next;
    byId("questionnaireSection").classList.toggle("single-edit", Boolean(edit));
    byId("storageNotice").hidden = currentQuestion !== 0 || Boolean(edit);

    renderEarlyExit();

    const questionText = byId(qId + "-text");
    if (questionText) {
      questionText.setAttribute("tabindex", "-1");
      if (entering) focusNewView(questionText);
      else questionText.focus();
    }
  }

  // A persistent way out with a valid result. Someone who has answered enough
  // to get an honest answer should never have to click through questions that
  // cannot change it in order to see one.
  function renderEarlyExit() {
    const host = byId("earlyExit");
    if (!host) return;
    const copy = config.copy;
    const order = activeDisplayOrder();
    const onLastQuestion = currentQuestion === order.length - 1;

    if (edit || !answeredCount() || (onLastQuestion && answers[activeQuestions()[order[currentQuestion]].id])) {
      host.innerHTML = "";
      host.style.display = "none";
      return;
    }
    host.style.display = "block";
    // Scope is a conjunction of several facts, not just geography. Use
    // the real scope trace, including the Korean and Colorado role gates.
    const scope = calculateResults().decision_trace[0];
    if (scope.state === "false") {
      host.innerHTML = '<div class="early-exit early-exit-final" role="note">' +
        "<p>" + escapeHtml(copy.earlyExit.finalBody) + "</p>" +
        '<button type="button" class="btn btn-primary" onclick="showResults()">' +
        escapeHtml(copy.earlyExit.seeResult) + "</button></div>";
      return;
    }
    host.innerHTML = '<div class="early-exit">' +
      '<button type="button" class="btn btn-secondary" onclick="showResults()">' +
      escapeHtml(copy.earlyExit.seeResult) + "</button>" +
      '<span class="early-exit-note">' + escapeHtml(copy.earlyExit.note) + "</span></div>";
  }

  function answer(value, button) {
    const questions = activeQuestions();
    const order = activeDisplayOrder();
    const question = edit?.specific || questions[order[currentQuestion]];
    answers[question.id] = value;

    button.parentElement.querySelectorAll(".ans-btn").forEach(other => {
      other.className = "ans-btn";
      other.setAttribute("aria-pressed", "false");
    });
    button.setAttribute("aria-pressed", "true");
    if (value === "yes" || value === "both") button.className = "ans-btn selected";
    else if (value === "no") button.className = "ans-btn selected-no";
    else if (value === "unsure") button.className = "ans-btn selected-unsure";
    else button.className = "ans-btn selected-na";

    byId("nextBtn").disabled = false;
    updateProgress();
    renderEarlyExit();
    if (!edit) saveProgress();
  }

  function nextQuestion() {
    if (byId("nextBtn").disabled) return;
    if (edit) {
      edit = null;
      saveProgress();
      showResults();
      return;
    }
    if (currentQuestion < activeDisplayOrder().length - 1) {
      currentQuestion++;
      renderQuestion();
      saveProgress();
    } else {
      showResults();
    }
  }

  function prevQuestion() {
    if (edit) {
      answers = edit.original;
      currentQuestion = edit.previous;
      edit = null;
      showResults();
      return;
    }
    if (currentQuestion > 0) {
      currentQuestion--;
      renderQuestion();
      saveProgress();
    }
  }

  function calculateResults() {
    return window.RegulaDecisionAdapters
      .evaluateQuestionnaireDecision(activeJurisdiction, answers);
  }

  function clearResult() {
    byId("shareUrl").value = "";
    byId("shareSection").style.display = "none";
    byId("shareStatus").textContent = "";
    byId("resultsSection").classList.remove("active");
    for (const id of ["tierResult", "obligationsList"]) {
      byId(id).textContent = "";
    }
  }

  // Resolve by ID, since share links use schema order while the form
  // groups optional questions last. Cancel must not overwrite a local draft.
  function editQuestion(id) {
    const questions = activeQuestions();
    const position = activeDisplayOrder().findIndex(i => questions[i].id === id);
    if (!byId("resultsSection").classList.contains("active")) return;
    const specific = window.RegulaReview.specificQuestions(activeJurisdiction, document.documentElement.lang)
      .find(q => q.id === id);
    if (position < 0 && !specific) return;
    edit = { original: { ...answers }, previous: currentQuestion, specific };
    // The ordinary form cursor is also the position stored in a draft.
    if (position >= 0) currentQuestion = position;
    startAssessment();
  }

  function editAssessment() {
    edit = null;
    currentQuestion = 0;
    startAssessment();
    saveProgress();
  }

  function reviewOptions() {
    return {
      locale: document.documentElement.lang, questions: activeQuestions(),
      answers, copy: config.copy, legacy: legacyAnswers, focusNewView,
      tierElement: byId("tierResult"), detailsElement: byId("obligationsList"),
    };
  }

  let legacyAnswers = false;
  function showResults() {
    byId("main").classList.add("review-mode");
    clearResult();
    byId("questionnaireSection").style.display = "none";
    byId("resultsSection").classList.add("active");
    window.RegulaDecisionUI.renderQuestionnaireResult(calculateResults(), reviewOptions());
    window.scrollTo(0, 0);
  }

  function encodeAnswers() {
    return window.RegulaDecisionAdapters
      .encodeAnswers(activeJurisdiction, answers, activeQuestions());
  }

  async function copyShareLink() {
    const url = window.location.origin + window.location.pathname +
      "#r=" + encodeAnswers() + "&j=" + activeJurisdiction;
    const input = byId("shareUrl");
    input.value = url;
    byId("shareSection").style.display = "block";
    try {
      await navigator.clipboard.writeText(url);
      if (input.value === url) byId("shareStatus").textContent = config.copy.copied;
    } catch (_) {
      if (input.value !== url) return;
      input.focus();
      input.select();
      byId("shareStatus").textContent = config.copy.manual;
    }
  }

  function exportJSON() {
    window.RegulaDecisionUI.exportResult(calculateResults(), reviewOptions());
  }

  function resetAssessment() {
    byId("main").classList.remove("review-mode");
    edit = null;
    scannerReturn = null;
    clearResult();
    legacyAnswers = false;
    byId("questionContainer").textContent = "";
    byId("earlyExit").textContent = "";
    byId("linkStatus").textContent = "";
    byId("scannerSection").style.display = "none";
    if (window.resetScanner) window.resetScanner();
    currentQuestion = 0;
    answers = {};
    assessmentStarted = false;
    activeJurisdiction = "eu";
    selectJurisdiction("eu");
    byId("resultsSection").classList.remove("active");
    byId("heroSection").style.display = "block";
    byId("questionnaireSection").style.display = "none";
    try { window.history.replaceState(null, "", window.location.pathname); } catch (_) { /* disabled */ }
    forgetProgress();
    focusNewView(byId("jur-eu"));
  }

  function handleKeydown(event) {
    if (!assessmentStarted || event.ctrlKey || event.metaKey || event.altKey ||
        !byId("questionContainer").contains(event.target)) return;
    const section = byId("questionnaireSection");
    if (!section || section.style.display === "none") return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    const buttons = document.querySelectorAll(".ans-btn");
    if (buttons.length === 5 && key.length === 1) return;
    const pick = index => {
      if (buttons.length > index) { buttons[index].click(); buttons[index].focus(); }
    };
    // Vertical arrows scroll long explanations on narrow screens.
    if (!edit && key === "ArrowRight") {
      event.preventDefault();
      if (!byId("nextBtn").disabled) nextQuestion();
    } else if (!edit && key === "ArrowLeft") {
      event.preventDefault();
      if (!byId("prevBtn").disabled) prevQuestion();
    } else if (key === "1" || key === config.copy.keys.yes) pick(0);
    else if (key === "2" || key === config.copy.keys.no) pick(1);
    else if (key === "3" || key === config.copy.keys.unsure) pick(2);
    else if (key === "4" || key === config.copy.keys.notApplicable) pick(3);
  }

  function scannerNav(active) {
    const nav = byId("nav");
    if (!nav?.querySelector) return;
    const assessment = byId("assessmentLink");
    const scanner = byId("scannerLink");
    if (!assessment || !scanner) return;
    for (const link of [assessment, scanner]) {
      const selected = active ? link === scanner : link === assessment;
      link.classList.toggle("active", selected);
      if (selected) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    for (const link of nav.querySelectorAll("a[lang]")) {
      link.hash = active ? "scanner" : "";
    }
    nav.querySelector(".nav-toggle")?.setAttribute("aria-expanded", "false");
  }

  function enterScanner() {
    byId("main").classList.remove("review-mode");
    if (byId("scannerSection").style.display !== "block") {
      scannerReturn = byId("resultsSection").classList.contains("active") ? "report" :
        byId("questionnaireSection").style.display === "block" ? "form" : null;
    }
    scannerNav(true);
  }

  // Keep the editor as the only copy of the source. Guard navigation only
  // while the tab has work to lose. Browsers control cross-document prompts.
  function warnOnUnload(event) {
    event.preventDefault();
    event.returnValue = true;
  }

  function updateScanGuard() {
    const input = byId("codeInput");
    const occupied = Boolean(input.value);
    const choose = byId("chooseFile");
    choose.textContent = occupied ? choose.dataset.replace : choose.dataset.choose;
    if (occupied) window.addEventListener("beforeunload", warnOnUnload);
    else window.removeEventListener("beforeunload", warnOnUnload);
  }

  function requestScanExit(next = leaveScanner) {
    const dialog = byId("scanExit");
    if (dialog.open) return;

    function finish() {
      window.resetScanner();
      if (window.location.hash === "#scanner") {
        try { history.replaceState(null, "", location.pathname + location.search); }
        catch (_) { /* History may be disabled. */ }
      }
      byId("scannerSection").style.display = "none";
      next();
    }

    if (!byId("codeInput").value) return finish();
    if (!dialog.showModal) {
      if (window.confirm(byId("scanExitDetail").textContent)) finish();
      return;
    }
    // Always start on the reversible choice. Escape and Stay close the
    // native dialog without invalidating the scan or touching the draft.
    byId("saveBeforeExit").hidden = byId("scanResults").style.display !== "block";
    byId("discardScan").onclick = () => {
      dialog.close();
      finish();
    };
    dialog.onclose = () => { if (!dialog.open) byId("discardScan").onclick = null; };
    dialog.showModal();
  }

  function leaveScanner() {
    const view = scannerReturn;
    scannerReturn = null;
    scannerNav(false);
    if (view === "report") showResults();
    else if (view === "form") startAssessment();
    else {
      // Direct links to the editor bypass draft restoration on arrival.
      // Restore it when the user actually asks for the assessment.
      if (loadProgress(new URLSearchParams(window.location.search).get("j"))) return;
      byId("heroSection").style.display = "block";
      byId("jur-" + activeJurisdiction).focus();
    }
  }

  function install(options) {
    // Keep the static alternatives available until every required module
    // is usable. A fast click during a cold load must not call an undefined
    // inline handler or start a form that cannot display its result.
    if (!window.RegulaLinks || !window.RegulaDecisionAdapters ||
        !window.RegulaDecisionKernel || !window.RegulaDecisionModel ||
        !window.RegulaDecisionUI || !window.RegulaReview) return;
    config = options;

    window.selectJurisdiction = selectJurisdiction;
    window.startAssessment = startAssessment;
    window.renderQuestion = renderQuestion;
    window.answer = answer;
    window.nextQuestion = nextQuestion;
    window.prevQuestion = prevQuestion;
    window.showResults = showResults;
    window.calculateResults = calculateResults;
    window.copyShareLink = copyShareLink;
    window.exportJSON = exportJSON;
    window.resetAssessment = resetAssessment;
    window.editAssessment = editAssessment;
    document.addEventListener("click", event => {
      const action = event.target.closest("[data-review-answer]");
      if (action && byId("resultsSection").contains(action)) editQuestion(action.dataset.reviewAnswer);
      const item = event.target.closest("#questionMap [data-position]");
      if (item && !edit) {
        currentQuestion = Number(item.dataset.position);
        byId("questionMap").open = false;
        renderQuestion();
        if (answeredCount()) saveProgress();
      }
    });
    window.updateAssessIntro = updateAssessIntro;

    // The scanner section still lives in each page and reads the active
    // jurisdiction. Expose it as a live getter rather than a copied value so
    // the two can never disagree.
    Object.defineProperty(window, "activeJurisdiction", {
      get: () => activeJurisdiction,
      configurable: true,
    });

    // Cancel pending focus as soon as a new gesture starts, even before
    // the next control receives focus. Keyboard and virtual clicks have
    // a click count of zero.
    function recordInteraction(event) {
      interaction++;
      pointerActivation = event.type === "click" && event.detail > 0;
    }
    for (const name of ["pointerdown", "keydown", "click"]) {
      document.addEventListener(name, recordInteraction, true);
    }
    document.addEventListener("keydown", handleKeydown);
    const nav = byId("nav");
    if (nav?.querySelector) {
      // #scanner is a view, not a document anchor. Native fragment scrolling
      // after load would take focus from the editor on short screens.
      byId("scannerLink").setAttribute("href", "#scanner");
      nav.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
        const link = event.target.closest("a");
        if (!link) return;
        if (link.id === "assessmentLink") {
          event.preventDefault();
          if (byId("scannerSection").style.display === "block") window.backToHero();
          else {
            scannerNav(false);
            const target = byId("resultsSection").classList.contains("active")
              ? byId("tierResult").querySelector(".result-tier")
              : byId("questionContainer").querySelector("h1") || byId("jur-" + activeJurisdiction);
            target.focus();
          }
        } else if (link.id === "scannerLink") {
          event.preventDefault();
          if (window.location.hash !== "#scanner") {
            try { history.pushState(null, "", location.pathname + location.search + "#scanner"); }
            catch (_) { /* Navigation still works with history disabled. */ }
          }
          window.startScanner();
        }
      });
    }

    const readShared = () => {
      const link = window.RegulaLinks.take(window.location, window.history, "r");
      if (!link) return false;
      if (byId("scannerSection").style.display === "block") {
        requestScanExit(() => openShared(link));
      } else openShared(link);
      return true;
    };

    function openShared(link) {
      byId("main").classList.remove("review-mode");
      edit = null;
      scannerReturn = null;
      scannerNav(false);
      const decoded = link.code && (link.legacy || /^[45]/.test(link.code)) &&
        window.RegulaDecisionAdapters.decodeAnswers(link.region, link.code, questionsFor(link.region));
      clearResult();
      legacyAnswers = false;
      byId("questionContainer").textContent = "";
      byId("earlyExit").textContent = "";
      answers = {};
      currentQuestion = 0;
      assessmentStarted = false;
      byId("scannerSection").style.display = "none";
      byId("questionnaireSection").style.display = "none";
      byId("heroSection").style.display = decoded ? "none" : "block";
      byId("linkStatus").textContent = decoded ? "" : config.copy.invalid;
      if (decoded) {
        selectJurisdiction(link.region);
        answers = decoded;
        legacyAnswers = link.legacy || !link.code.startsWith("5");
        showResults();
      } else {
        byId("linkStatus").focus();
      }
    }
    window.addEventListener("hashchange", () => {
      if (readShared()) return;
      if (window.location.hash === "#scanner") window.startScanner();
      else if (byId("scannerSection").style.display === "block") window.backToHero();
    });
    // Print every group, then restore the reader's disclosure preferences.
    let closed = [];
    window.addEventListener("beforeprint", () => {
      closed = Array.from(document.querySelectorAll("#resultsSection details:not([open])"));
      closed.forEach(node => { node.open = true; });
    });
    window.addEventListener("afterprint", () => {
      closed.forEach(node => { node.open = false; });
      closed = [];
    });
    selectJurisdiction(activeJurisdiction);
    byId("assessFallback").hidden = true;
    byId("heroSection").hidden = false;
    if (readShared()) return;
    const params = new URLSearchParams(window.location.search);
    const jurisdictionFromUrl = params.get("j");
    if (params.has("j")) {
      if (!Object.hasOwn(config.questions, jurisdictionFromUrl) || params.getAll("j").length !== 1) {
        byId("linkStatus").textContent = config.copy.invalid;
        return;
      }
      selectJurisdiction(jurisdictionFromUrl);
    }
    // A deliberate scanner entry should not open a saved questionnaire.
    if (window.location.hash === "#scanner" && typeof window.startScanner === "function") {
      window.startScanner();
      return;
    }
    loadProgress(jurisdictionFromUrl);
  }

  return {
    install, focusNewView, enterScanner, requestScanExit, updateScanGuard,
    // Exposed for contract tests: these derive from the adapter at runtime,
    // so a test can assert the split without copying any question list.
    partitionFor,
    displayOrderFor,
    decisionCount,
  };
});
