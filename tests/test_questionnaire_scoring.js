#!/usr/bin/env node
// Browser questionnaire contract tests. No decision logic is reproduced here.
"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const model = require(path.join(root, "site", "assess", "decision-model.js"));
globalThis.RegulaDecisionModel = model;
globalThis.RegulaDecisionKernel = require(
  path.join(root, "site", "assess", "decision-kernel.js"));
require(path.join(root, "site", "assets", "answer-link.js"));
require(path.join(root, "site", "assess", "review-context.js"));
const adapters = require(path.join(root, "site", "assess", "decision-adapters.js"));

const NOW = "2026-08-12T12:00:00+00:00";
let passed = 0;
const failures = [];

function check(condition, message) {
  if (condition) passed += 1;
  else failures.push(message);
}

function equal(actual, expected, message) {
  check(actual === expected, `${message}: expected ${expected}, got ${actual}`);
}

for (const generatedDataFile of ["decision-model.js", "decision-adapters.js"]) {
  const source = fs.readFileSync(path.join(root, "site", "assess", generatedDataFile), "utf8");
  check(source.startsWith("// regula-ignore: * -- "),
    `${generatedDataFile} carries a reasoned self-scan suppression`);
}
const decisionUiSource = fs.readFileSync(
  path.join(root, "site", "assess", "decision-ui.js"), "utf8");
check(decisionUiSource.includes("indication.applicability_note"),
  "browser result cards visibly preserve rule applicability notes");
check(decisionUiSource.includes("obligation.applicability_note"),
  "browser obligation cards visibly preserve transition and applicability notes");

function obligationIds(result) {
  return new Set((result.obligations || []).map(item => item.obligation_id));
}

const ALL_QUESTION_IDS = {
  eu: ["deployment_eu", "is_ai_system", "role_provider", "role_deployer",
    "affected_domain", "significant_harm", "profiling", "narrow_procedural",
    "improves_human_activity", "pattern_detection", "preparatory_task",
    "social_scoring", "emotion_recognition", "public_facing", "biometric_data",
    "risk_documentation", "logging_active", "autonomous_decisions"],
  kr: ["kr_scope", "kr_is_ai_system", "kr_operator", "kr_provides",
    "kr_high_impact_domain", "kr_significant_impact", "kr_training_compute",
    "kr_frontier_technology", "kr_widespread_impact",
    "kr_transparency", "kr_generative", "kr_virtual_media", "kr_explanation",
    "kr_risk_management", "kr_human_oversight", "kr_foreign_operator",
    "kr_total_revenue", "kr_ai_services_revenue", "kr_domestic_users",
    "kr_admin_fine", "kr_representative"],
  co: ["co_scope", "co_consumer", "co_doing_business", "co_personal_data",
    "co_decisions", "co_domain", "co_material", "co_excluded",
    "co_other_law_exemption", "co_role", "co_pre_notice", "co_adverse",
    "co_adverse_outcome", "co_consumer_rights"],
};

const ui = require(path.join(root, "site", "assess", "decision-ui.js"));

// The view translates machine states without changing the exported decision.
for (const [locale, labels] of Object.entries({
  en: ["No answer provided", "Not sure", "Conflicting answers"],
  de: ["Keine Angabe", "Unsicher", "Widersprüchliche Angaben"],
  "pt-br": ["Sem resposta", "Não sei", "Respostas conflitantes"],
})) {
  const result = adapters.evaluateQuestionnaireDecision("eu", {}, NOW);
  const reasons = ["absent", "explicit_unknown", "contradictory"];
  result.unresolved_predicates = reasons.map(reason => ({
    ...result.unresolved_predicates[0], reason,
  }));
  const original = JSON.stringify(result);
  const detailsElement = {};
  ui.renderQuestionnaireResult(result, {
    locale, detailsElement, nextElement: {}, tierElement: { querySelector: () => null },
  });
  for (const label of labels) {
    check(detailsElement.innerHTML.includes(label), locale + " shows " + label);
  }
  check(!detailsElement.innerHTML.includes("explicit_unknown"), locale + " hides status codes");
  equal(JSON.stringify(result), original, locale + " leaves the decision unchanged");
}

for (const jurisdiction of ["eu", "kr", "co"]) {
  const missing = adapters.evaluateQuestionnaireDecision(jurisdiction, {}, NOW);
  equal(missing.result_type, "insufficient_information",
    `${jurisdiction} missing answers remain unresolved`);
  check(missing.unresolved_predicates.every(item => item.reason === "absent"),
    `${jurisdiction} missing answers are absent, not defaulted`);
  check(!Object.prototype.hasOwnProperty.call(missing, "obligations"),
    `${jurisdiction} missing answers emit no obligations`);

  const unsureAnswers = Object.fromEntries(
    ALL_QUESTION_IDS[jurisdiction].map(questionId => [questionId, "unsure"]));
  const unsure = adapters.evaluateQuestionnaireDecision(
    jurisdiction, unsureAnswers, NOW);
  equal(unsure.result_type, "insufficient_information",
    `${jurisdiction} all unsure cannot create a tier`);
  check(unsure.unresolved_predicates.every(
    item => ["explicit_unknown", "absent"].includes(item.reason)),
    `${jurisdiction} unsure remains explicit unknown where mapped`);
  check(!Object.prototype.hasOwnProperty.call(unsure, "confidence_score"),
    `${jurisdiction} has no numeric correctness probability`);
}

for (const jurisdiction of ["eu", "kr", "co"]) {
  const questions = ALL_QUESTION_IDS[jurisdiction].map(id => ({ id }));
  const answers = Object.fromEntries(questions.map((question, index) => [
    question.id,
    ["yes", "no", "unsure", "not_applicable"][index % 4],
  ]));
  const encoded = adapters.encodeAnswers(jurisdiction, answers, questions);
  check(encoded.startsWith("5"), `${jurisdiction} writes versioned links with missing state`);
  const old = "3" + questions.map((q, i) => "ynua"[i % 4]).join("");
  const eligible = { ...answers };
  if (jurisdiction === "co") {
    delete eligible.co_consumer;
    delete eligible.co_domain;
    delete eligible.co_other_law_exemption;
  }
  if (jurisdiction === "eu") delete eligible.significant_harm;
  check(JSON.stringify(adapters.decodeAnswers(jurisdiction, old, questions)) ===
    JSON.stringify(eligible), `${jurisdiction} restores unchanged version 3 facts`);
  for (const bad of ["", "3", "3y", old.slice(0, -1), old + "n", encoded + ".",
    encoded.slice(0, -1), encoded.replace("y", "n"), "1??", "5nnn", "yn"]) {
    equal(adapters.decodeAnswers(jurisdiction, bad, questions), null, "reject invalid or short vectors");
  }
  const first = { [questions[0].id]: "unsure" };
  const partial = adapters.encodeAnswers(jurisdiction, first, questions);
  equal(JSON.stringify(adapters.decodeAnswers(jurisdiction, partial, questions)),
    JSON.stringify(first), "explicit uncertainty survives without padding skipped questions");
  equal(adapters.decodeAnswers(jurisdiction, partial, questions.slice().reverse()), null,
    "changed position mapping rejected");
  check(JSON.stringify(adapters.decodeAnswers(jurisdiction, encoded, questions)) ===
    JSON.stringify(answers), `${jurisdiction} version 5 share link round-trips all states`);
}

check(adapters.decodeAnswers("eu", "2yn" + "n".repeat(13), ALL_QUESTION_IDS.eu.map(id => ({ id }))).deployment_eu === "yes",
  "legacy EU version 2 link decodes with legacy order");
check(adapters.decodeAnswers("kr", "yn" + "n".repeat(7), ALL_QUESTION_IDS.kr.map(id => ({ id }))).kr_high_impact_domain === "no",
  "legacy Korea link decodes with legacy order");
check(adapters.decodeAnswers("co", "yn" + "n".repeat(6), ALL_QUESTION_IDS.co.map(id => ({ id }))).co_decisions === undefined,
  "old Colorado materiality answer cannot resolve computation");

const oldEU = adapters.decodeAnswers("eu", "y".repeat(15), ALL_QUESTION_IDS.eu.map(id => ({ id })));
equal(oldEU.public_facing, "no", "original EU disclosure polarity is preserved");
equal(oldEU.role_provider, undefined, "old EU links supply no legal role");
const both = adapters.buildQuestionnaireRequest("co", { co_role: "both" }, NOW);
for (const key of ["role_provider", "role_deployer"]) {
  equal(both.facts[key].values[0].state, "yes", "Colorado preserves both roles");
}
const context = { deployment_eu: "yes", is_ai_system: "yes", role_provider: "yes",
  role_deployer: "yes", public_facing: "yes", affected_domain: "no" };
for (const [changes, expected] of [
  [{}, "interaction"], [{ affected_domain: "yes" }, "domain"],
  [{ role_provider: "unsure" }, "role"], [{ is_ai_system: "no" }, "conflict"],
  [{ deployment_eu: "not_applicable" }, "scope"], [{ social_scoring: "yes" }, "practice"],
]) {
  const answers = { ...context, ...changes };
  const result = adapters.evaluateQuestionnaireDecision("eu", answers, NOW);
  const tasks = globalThis.RegulaReview.plan(result, answers);
  equal(tasks[0], expected, "contextual action " + expected);
  check(tasks.length <= 3, "limited next actions");
  if (expected === "scope") equal(result.result_type, "insufficient_information", "N/A is not clearance");
}
// A report is still worth checking when a scope exit leaves no matching
// indication. Preserve the separate conflict action and do not infer a yes.
function euActions(answers) {
  return globalThis.RegulaReview.plan(adapters.evaluateQuestionnaireDecision("eu", answers, NOW), answers);
}
for (const id of ["social_scoring", "emotion_recognition"]) {
  equal(euActions({ deployment_eu: "no", [id]: "yes" })[0], "practice",
    id + " remains visible after a scope exit");
  const conflict = euActions({ is_ai_system: "no", [id]: "yes" });
  equal(conflict[0], "conflict", id + " conflicts with a denial of AI use");
  equal(conflict[1], "practice", id + " retains the practice check after a conflict");
  for (const answer of ["no", "unsure", "not_applicable"]) {
    check(!euActions({ ...context, [id]: answer }).includes("practice"),
      id + " needs an affirmative report or a rule indication");
  }
}
equal(euActions({ ...context, emotion_recognition: "yes", biometric_data: "no" })[0],
  "conflict", "workplace emotion inference still requires clarification of biometric input");
for (const suffix of ["?r=", "?r=aaa&r=bbb", "#r=abc", "#r=abc&j=co&j=kr",
  "?j=kr#r=test&j=co", "?r=y#r=n", "#r=test&j=unsupported", "#qual=v1"]) {
  let cleaned = null;
  const link = globalThis.RegulaLinks.take(new URL("https://example.org/assess/" + suffix),
    { replaceState: (_, unused, value) => { cleaned = value; } }, "r");
  check(!link.code && cleaned === "/assess/", "reject and clean ambiguous location");
}

const scanned = { innerHTML: "" };
ui.renderQuestionnaireResult(adapters.evaluateQuestionnaireDecision("eu", {}, NOW),
  { locale: "en", questions: [], tierElement: scanned });
check(scanned.innerHTML.includes("No deployment facts"), "scanner distinguishes code from declared facts");

const fullChat = Object.fromEntries(ALL_QUESTION_IDS.eu.map(id => [id, context[id] || "no"]));
const chatDecision = adapters.evaluateQuestionnaireDecision("eu", fullChat, NOW);
const questionRows = ALL_QUESTION_IDS.eu.map(id => ({ id, text: id }));
const review = globalThis.RegulaReview.review(chatDecision, {
  locale: "en", questions: questionRows, answers: fullChat,
});
equal(review.counts.answered, 18, "context answers count separately from the 13 mapped facts");
equal(review.counts.unsure, 0, "unasked facts never count as unsure");
equal(review.evidence.open.verify.length, 2, "verify both interaction conditions without assuming them");
const openIds = Object.values(review.evidence.open).flat();
equal(new Set(openIds).size, chatDecision.unresolved_predicates.length, "every open condition accessible");
equal(openIds.length + Object.keys(review.evidence.other_absent).length,
  chatDecision.evidence_completeness.absent_fact_count, "trace-only absences remain available");
check(review.actions[0].includes("50(1)") && !review.actions.join(" ").includes("criminal"),
  "a reported recognition gap leads with the actual transparency check");
check(review.evidence.open.exception.includes("eu_50_4_criminal_law_exception"),
  "specialist exceptions still available to a reviewer");

const eu = adapters.evaluateQuestionnaireDecision("eu", {
  deployment_eu: "yes",
  is_ai_system: "yes",
  role_provider: "yes",
  role_deployer: "no",
  affected_domain: "yes",
  significant_harm: "yes",
  profiling: "no",
  narrow_procedural: "no",
  improves_human_activity: "no",
  pattern_detection: "no",
  preparatory_task: "no",
  social_scoring: "no",
  emotion_recognition: "no",
}, NOW);
equal(eu.result_type, "indication", "resolved EU Article 6 facts indicate");
check(eu.indications.some(item => item.predicate_id === "eu_high_risk_annex_iii"),
  "EU result cites the satisfied Article 6 path");
check(obligationIds(eu).has("eu_requirement_9"),
  "EU result attaches Article 9 through a satisfied edge");

const kr = adapters.evaluateQuestionnaireDecision("kr", {
  kr_scope: "yes",
  kr_is_ai_system: "yes",
  kr_operator: "yes",
  kr_provides: "yes",
  kr_high_impact_domain: "yes",
  kr_significant_impact: "yes",
  kr_training_compute: "no",
  kr_frontier_technology: "no",
  kr_widespread_impact: "no",
  kr_generative: "no",
  kr_virtual_media: "no",
  kr_foreign_operator: "no",
  kr_total_revenue: "no",
  kr_ai_services_revenue: "no",
  kr_domestic_users: "no",
  kr_admin_fine: "no",
}, NOW);
equal(kr.result_type, "indication", "resolved Korea facts indicate");
check(obligationIds(kr).has("kr_review_33"),
  "Korea result includes advance Article 33 review");
check(obligationIds(kr).has("kr_risk_management_34"),
  "Korea result includes resolved Article 34 duty");

const krSafety = adapters.evaluateQuestionnaireDecision("kr", {
  kr_scope: "yes",
  kr_is_ai_system: "yes",
  kr_operator: "yes",
  kr_provides: "yes",
  kr_training_compute: "yes",
  kr_frontier_technology: "yes",
  kr_widespread_impact: "yes",
}, NOW);
check(obligationIds(krSafety).has("kr_safety_32_1"),
  "Korea adapter requires and maps all three Decree Article 24 criteria");

const krAgent = adapters.evaluateQuestionnaireDecision("kr", {
  kr_scope: "yes",
  kr_is_ai_system: "yes",
  kr_operator: "yes",
  kr_foreign_operator: "yes",
  kr_domestic_users: "yes",
}, NOW);
check(obligationIds(krAgent).has("kr_agent_36"),
  "Korea adapter maps each Decree Article 29 alternative independently");

const co = adapters.evaluateQuestionnaireDecision("co", {
  co_scope: "yes",
  co_consumer: "yes",
  co_doing_business: "yes",
  co_personal_data: "yes",
  co_decisions: "yes",
  co_domain: "yes",
  co_material: "yes",
  co_excluded: "no",
  co_other_law_exemption: "no",
  co_role: "no",
  co_adverse_outcome: "no",
}, NOW);
equal(co.result_type, "indication", "resolved Colorado facts indicate");
check(obligationIds(co).has("co_notice_1704"),
  "Colorado deployer result includes point-of-interaction notice");
check(!obligationIds(co).has("co_adverse_disclosure_1704"),
  "Colorado result does not attach adverse-outcome duty when adverse outcome is no");

const outside = adapters.evaluateQuestionnaireDecision("eu", {
  deployment_eu: "yes",
  is_ai_system: "no",
}, NOW);
equal(outside.result_type, "outside_scope_candidate",
  "not an AI system resolves outside EU scope");
check(!Object.prototype.hasOwnProperty.call(outside, "obligations"),
  "not an AI system receives no Article 9 to 17 obligations");

// The question ids below are a copy of what the pages declare. A copy drifts:
// this list was missing autonomous_decisions while all three pages shipped it,
// and nothing caught that because no runner executed this file. The sync check
// compares the copy against the pages on every run so it cannot drift silently.
const QUESTION_ID_PATTERN = /\bid:\s*"([a-z0-9_]+)"/g;
const localeQuestionIds = {};
for (const localeFile of ["index.html", "de.html", "pt-br.html"]) {
  const html = fs.readFileSync(path.join(root, "site", "assess", localeFile), "utf8");
  localeQuestionIds[localeFile] = [...html.matchAll(QUESTION_ID_PATTERN)].map(m => m[1]);
}
const declaredIds = new Set(Object.values(ALL_QUESTION_IDS).flat());
const shippedIds = new Set(localeQuestionIds["index.html"]);
for (const id of shippedIds) {
  check(declaredIds.has(id), `test list covers shipped question id ${id}`);
}
for (const id of declaredIds) {
  check(shippedIds.has(id), `test list has no stale question id ${id}`);
}
// Each example tests specific statutory predicates and paired boundaries.
// These are synthetic facts built around public workflows, not company findings.
// See docs/ASSESSMENT_CASES.md for the sources and assumptions.
const examples = require("./fixtures/assessment_cases.json");
const previous = {
  eu: ["4yyyyyynyyyyyyyyyyy.80j", ["significant_harm", "social_scoring", "pattern_detection", "preparatory_task"]],
  kr: ["4yyyyyyyyyyyyyyyyyyyyy.hj9", []],
  co: ["4yyyyyyyyyyyyyy.x7t", ["co_consumer", "co_domain", "co_other_law_exemption"]],
};
for (const [region, ids] of Object.entries(ALL_QUESTION_IDS)) {
  const questions = localeQuestionIds["index.html"].filter(id => ids.includes(id)).map(id => ({ id }));
  const [link, cleared] = previous[region];
  const restored = adapters.decodeAnswers(region, link, questions);
  for (const { id } of questions) {
    equal(restored?.[id], cleared.includes(id) ? undefined : "yes", "previous link " + id);
  }
  equal(adapters.decodeAnswers(region, link.replace("y", "n"), questions), null, "reject stale checksum");
  const extra = globalThis.RegulaReview.specificQuestions(region, "en");
  for (const locale of ["de", "pt-BR"]) {
    const rows = globalThis.RegulaReview.specificQuestions(region, locale);
    equal(rows.map(q => q.id).join(), extra.map(q => q.id).join(), locale + " specific IDs");
    rows.forEach((q, i) => {
      check(q.text && q.text !== extra[i].text && q.help && q.help !== extra[i].help,
        locale + " specific labels " + q.id);
      equal(adapters.factIdsForQuestion(region, q.id).join(), q.id, "exact mapping " + q.id);
    });
  }
  for (const row of examples.filter(t => t.region === region)) {
    const code = adapters.encodeAnswers(region, row.answers, questions);
    const saved = adapters.decodeAnswers(region, code, questions);
    const entries = values => JSON.stringify(Object.entries(values).sort());
    equal(entries(saved), entries(row.answers), row.case + " saved answers");
    check(Object.keys(row.answers).every(id => [...questions, ...extra].some(q => q.id === id)),
      row.case + " can be answered");
    const decision = adapters.evaluateQuestionnaireDecision(region, saved, NOW);
    const hits = new Set([...(decision.indications || []).map(x => x.predicate_id), ...obligationIds(decision)]);
    const open = new Set((decision.unresolved_predicates || []).map(x => x.fact_id));
    for (const id of row.include) check(hits.has(id), row.case + " requires " + id);
    for (const id of row.exclude) check(!hits.has(id), row.case + " rules out " + id);
    for (const id of row.unresolved) check(open.has(id), row.case + " leaves open " + id);
    if (row.result) equal(decision.result_type, row.result, row.case + " result");
    const report = globalThis.RegulaReview.review(decision, { locale: "en", answers: saved, questions });
    check(!report.conflict && report.actions[0], row.case + " valid review");
  }
}

// Navigation uses the live kernel without mutating a report or guessing facts.
function guided(region, values) {
  const answers = Object.freeze({ ...values });
  const decision = adapters.evaluateQuestionnaireDecision(region, answers, NOW);
  const before = JSON.stringify(decision);
  const review = globalThis.RegulaReview.review(decision, {
    locale: "en", answers, questions: ALL_QUESTION_IDS[region].map(id => ({ id, text: id })),
  });
  equal(JSON.stringify(decision), before, "recommendations leave the decision unchanged");
  equal(review.counts.answered, Object.keys(values).length, "trials are never counted as answers");
  return review;
}
for (const [region, scope] of Object.entries({
  eu: ["deployment_eu", "is_ai_system"],
  kr: ["kr_scope", "kr_is_ai_system", "kr_operator"],
  co: ["co_scope", "co_consumer", "co_doing_business"],
})) {
  for (const id of scope) {
    const others = Object.fromEntries(scope.filter(k => k !== id).map(k => [k, "yes"]));
    const next = guided(region, others).next_question;
    equal(next.id, id, "finish scope before dependent questions");
    equal(next.min_resolved, 1, "either definite answer resolves the last scope check");
    for (const value of ["no", "unsure", "not_applicable"]) {
      const report = guided(region, { ...others, [id]: value });
      equal(report.next_question, null, "respect excluded and explicitly open scope");
      if (id === "kr_operator") check(report.actions[0].includes("operator"), "review operator status first");
      if (id === "co_doing_business") equal(report.actions.length, 1, "do not presume coverage");
    }
  }
}
const krScope = { kr_scope: "yes", kr_is_ai_system: "yes", kr_operator: "yes" };
const gate = guided("kr", krScope).next_question;
equal(gate.id, "kr_provides", "prefer the gate over narrower disclosures");
equal(gate.min_resolved, 1, "positive answer resolves advance review");
equal(gate.max_resolved, 5, "negative answer closes five linked predicates");
const krNoService = { ...krScope, kr_provides: "no" };
equal(guided("kr", krNoService).next_question.id, "kr_training_compute", "safety remains independent of market provision");
equal(guided("kr", { ...krNoService, kr_foreign_operator: "no", kr_training_compute: "no", kr_virtual_media: "no" }).next_question, null,
  "never ask questions on a closed branch");
const coNext = guided("co", { co_scope: "yes", co_consumer: "yes", co_doing_business: "yes",
  co_personal_data: "yes", co_decisions: "yes", co_domain: "yes", co_material: "yes",
  co_excluded: "no", co_other_law_exemption: "no" }).next_question;
equal(coNext.id, "co_role", "role question covers both Colorado facts");
equal(coNext.affected_checks, 6, "count a check only once when both roles affect it");
equal(coNext.min_resolved, 4, "include the both-roles answer when ranking");
equal(guided("eu", { ...context, is_ai_system: "no" }).next_question, null, "correct contradictions first");
const closedDomain = guided("eu", { ...context, social_scoring: "no", emotion_recognition: "no" });
equal(closedDomain.next_question.id, "eu_direct_interaction", "offer the reported direct interaction check");
check(closedDomain.evidence.open.unasked.length > 0, "other specific conditions may remain open");

// Walk three synthetic paths, then exhaust every definite completion of
// the remaining mapped questions. Compare rule outcomes, not the raw trace:
// additional answers legitimately change evidence and the context advice.
function outcome(result) {
  return JSON.stringify([result.result_type, result.rule_resolution,
    (result.indications || []).map(row => row.predicate_id),
    (result.obligations || []).map(row => row.obligation_id),
    (result.unresolved_predicates || []).map(row => row.fact_id).sort(),
    result.outside_scope_basis?.predicate_id]);
}
for (const [region, negatives, expectedCount] of [
  ["eu", ["affected_domain", "social_scoring", "emotion_recognition"], 64],
  ["kr", ["kr_provides", "kr_foreign_operator", "kr_training_compute", "kr_virtual_media"], 512],
  ["co", ["co_personal_data"], 192],
]) {
  const inputs = {};
  const ids = ALL_QUESTION_IDS[region].filter(id => adapters.factIdsForQuestion(region, id).length);
  const evaluate = values => adapters.evaluateQuestionnaireDecision(region, values, NOW);
  for (let step = 0; step <= ids.length; step++) {
    const next = guided(region, inputs).next_question;
    if (!next) break;
    check(ids.includes(next.id) && !inputs[next.id], "only an unanswered, mapped question is offered");
    inputs[next.id] = negatives.includes(next.id) ? "no" : "yes";
  }
  const initial = outcome(evaluate(inputs));
  const remaining = ids.filter(id => !inputs[id]);
  let completions = 0;
  let changes = 0;
  function visit(index, values) {
    if (index === remaining.length) {
      completions++;
      if (outcome(evaluate(values)) !== initial) changes++;
      return;
    }
    const id = remaining[index];
    const choices = id === "co_role" ? ["yes", "no", "both"] : ["yes", "no"];
    for (const choice of choices) visit(index + 1, { ...values, [id]: choice });
  }
  visit(0, inputs);
  equal(completions, expectedCount, region + " remaining definite answers");
  equal(changes, 0, region + " outcomes stable across all completions");
}

// Locale parity: the same questions in the same order in all three pages.
for (const localeFile of ["de.html", "pt-br.html"]) {
  check(localeQuestionIds[localeFile].join(",") === localeQuestionIds["index.html"].join(","),
    `${localeFile} declares the same question ids in the same order as index.html`);
}

for (const localeFile of ["index.html", "de.html", "pt-br.html"]) {
  const html = fs.readFileSync(path.join(root, "site", "assess", localeFile), "utf8");
  // Flow control is shared. A page that re-declares it has forked again.
  for (const forked of ["function renderQuestion(", "function nextQuestion(",
    "function showResults(", "function saveProgress("]) {
    check(!html.includes(forked),
      `${localeFile} does not re-declare ${forked.slice(9, -1)} (shared in assess-flow.js)`);
  }
  for (const script of ["decision-model.js", "decision-kernel.js",
    "decision-adapters.js", "decision-ui.js", "assess-flow.js"]) {
    check(html.includes(`<script src="${script}"></script>`),
      `${localeFile} loads ${script}`);
  }
  check(!html.includes("function calculateResultsEU"),
    `${localeFile} has no copied EU engine`);
  check(!html.includes("function calculateResultsKR"),
    `${localeFile} has no copied Korea engine`);
  check(!html.includes("function calculateResultsCO"),
    `${localeFile} has no copied Colorado engine`);
  check(!html.includes("Questionnaire signal score"),
    `${localeFile} does not render a decision score`);
}

console.log(JSON.stringify({
  model_version: model.model_version,
  assertions: passed + failures.length,
  passed,
  failed: failures.length,
}, null, 2));
for (const failure of failures) console.error(failure);
process.exit(failures.length ? 1 : 0);
