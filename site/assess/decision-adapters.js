// regula-ignore: * -- questionnaire mapping data names regulated practices but does not implement them
// Shared questionnaire-to-fact adapter. Presentation strings remain in locale pages.
(function (root, factory) {
  const api = factory(root.RegulaDecisionModel, root.RegulaDecisionKernel);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.RegulaDecisionAdapters = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (model, kernel) {
  "use strict";

  const SIMPLE_MAPPINGS = {
    eu: {
      deployment_eu: "jurisdiction_in_scope",
      is_ai_system: "is_ai_system",
      role_provider: "role_provider",
      role_deployer: "role_deployer",
      affected_domain: "eu_annex_iii_use",
      significant_harm: "eu_significant_risk",
      profiling: "eu_profiling",
      narrow_procedural: "eu_narrow_procedural_task",
      improves_human_activity: "eu_improves_completed_human_activity",
      pattern_detection: "eu_pattern_detection_without_replacement",
      preparatory_task: "eu_preparatory_task",
      social_scoring: "eu_social_evaluation",
      emotion_recognition: "eu_emotion_inference_work_or_school",
    },
    kr: {
      kr_scope: "jurisdiction_in_scope",
      kr_is_ai_system: "is_ai_system",
      kr_operator: "kr_ai_business_operator",
      kr_provides: "kr_provides_ai_product_or_service",
      kr_high_impact_domain: "kr_high_impact_area",
      kr_significant_impact: "kr_significant_impact_or_risk",
      kr_training_compute: "kr_training_compute_threshold_met",
      kr_frontier_technology: "kr_frontier_technology_configuration",
      kr_widespread_impact: "kr_widespread_significant_impact_risk",
      kr_generative: "kr_generative_ai",
      kr_virtual_media: "kr_virtual_realistic_media",
      kr_foreign_operator: "kr_foreign_operator",
      kr_total_revenue: "kr_total_revenue_at_least_1trn_krw",
      kr_ai_services_revenue: "kr_ai_services_revenue_at_least_10bn_krw",
      kr_domestic_users: "kr_average_daily_domestic_users_at_least_1m",
      kr_admin_fine: "kr_article_43_1_3_administrative_fine",
    },
    co: {
      co_scope: "jurisdiction_in_scope",
      co_consumer: "co_consumer",
      co_doing_business: "co_doing_business",
      co_personal_data: "co_processes_personal_data",
      co_decisions: "co_computational_output",
      co_material: "co_substantial_factor",
      co_domain: "co_consequential_domain",
      co_excluded: "co_excluded_technology",
      co_other_law_exemption: "co_other_law_exemption",
      co_adverse_outcome: "co_adverse_outcome",
    },
  };
  // V5 binds the supplementary facts to the link, even when unanswered.
  // Keep this wire order independent of translated labels and display order.
  const SPECIFIC = {
    eu: [
      "eu_facial_database", "eu_untargeted_scraping",
      "eu_social_detriment_unrelated_or_unjustified", "eu_emotion_medical_or_safety_reason",
      "eu_annex_i_section_a_product", "eu_annex_i_section_b_product", "eu_itself_product",
      "eu_safety_component", "eu_third_party_assessment_required",
      "eu_direct_interaction", "eu_interaction_obvious", "eu_50_1_criminal_law_exception",
      "eu_50_1_public_crime_reporting", "eu_generates_synthetic_content",
      "eu_standard_editing_assistance_only", "eu_no_substantial_change", "eu_50_2_criminal_law_exception",
      "eu_emotion_recognition", "eu_biometric_categorisation", "eu_50_3_persons_exposed",
      "eu_50_3_criminal_law_exception", "eu_deepfake_content", "eu_public_interest_text",
      "eu_human_review_or_editorial_control", "eu_50_4_criminal_law_exception",
    ],
    kr: ["kr_notice_exception", "kr_marking_exception", "kr_media_exception"],
    co: [],
  };
  for (const [region, ids] of Object.entries(SPECIFIC)) {
    for (const id of ids) SIMPLE_MAPPINGS[region][id] = id;
  }

  const LEGACY_QUESTION_ORDER = {
    eu: ["deployment_eu", "affected_domain", "autonomous_decisions",
      "significant_harm", "biometric_data", "social_scoring",
      "emotion_recognition", "public_facing", "narrow_procedural",
      "improves_human_activity", "risk_documentation", "logging_active",
      "profiling", "pattern_detection", "preparatory_task"],
    kr: ["kr_scope", "kr_high_impact_domain", "kr_high_performance",
      "kr_transparency", "kr_generative", "kr_explanation",
      "kr_risk_management", "kr_human_oversight", "kr_representative"],
    co: ["co_scope", "co_decisions", "co_domain", "co_material", "co_role",
      "co_pre_notice", "co_adverse", "co_consumer_rights"],
  };

  function normaliseAnswer(answer) {
    if (answer === "unsure" || answer === "not_applicable") return "unknown";
    if (["yes", "no"].includes(answer)) return answer;
    throw new kernel.DecisionInputError(`invalid questionnaire answer: ${answer}`);
  }

  function addFact(facts, factId, answer, jurisdiction, answerId, now) {
    facts[factId] = kernel.makeFact(
      normaliseAnswer(answer),
      `browser-questionnaire:${answerId}`,
      jurisdiction,
      now,
      "user_attestation",
    );
  }

  function mapRoleAnswers(facts, jurisdiction, answers, now) {
    if (jurisdiction !== "co" || answers.co_role === undefined) return;
    const answer = answers.co_role;
    if (answer === "both") {
      addFact(facts, "role_provider", "yes", jurisdiction, "co_role", now);
      addFact(facts, "role_deployer", "yes", jurisdiction, "co_role", now);
    } else if (answer === "yes") {
      addFact(facts, "role_provider", "yes", jurisdiction, "co_role", now);
      addFact(facts, "role_deployer", "no", jurisdiction, "co_role", now);
    } else if (answer === "no") {
      addFact(facts, "role_provider", "no", jurisdiction, "co_role", now);
      addFact(facts, "role_deployer", "yes", jurisdiction, "co_role", now);
    } else {
      addFact(facts, "role_provider", answer, jurisdiction, "co_role", now);
      addFact(facts, "role_deployer", answer, jurisdiction, "co_role", now);
    }
  }

  function buildQuestionnaireRequest(jurisdiction, answers, timestamp) {
    if (!model || !kernel) throw new Error("decision model and kernel must load first");
    if (!Object.prototype.hasOwnProperty.call(SIMPLE_MAPPINGS, jurisdiction)) {
      throw new kernel.DecisionInputError("unsupported questionnaire jurisdiction");
    }
    const now = timestamp || new Date().toISOString();
    const facts = {};
    for (const [answerId, factId] of Object.entries(SIMPLE_MAPPINGS[jurisdiction])) {
      if (answers[answerId] !== undefined) {
        addFact(facts, factId, answers[answerId], jurisdiction, answerId, now);
      }
    }
    mapRoleAnswers(facts, jurisdiction, answers, now);
    return {
      model_version: model.model_version,
      jurisdiction,
      facts,
    };
  }

  function evaluateQuestionnaireDecision(jurisdiction, answers, timestamp) {
    return kernel.evaluateDecision(
      model,
      buildQuestionnaireRequest(jurisdiction, answers, timestamp),
    );
  }

  function factIdsForQuestion(jurisdiction, questionId) {
    if (jurisdiction === "co" && questionId === "co_role") {
      return ["role_provider", "role_deployer"];
    }
    const factId = SIMPLE_MAPPINGS[jurisdiction] &&
      SIMPLE_MAPPINGS[jurisdiction][questionId];
    return factId ? [factId] : [];
  }

  const STATES = { y: "yes", n: "no", u: "unsure", a: "not_applicable", b: "both" };

  function fingerprint(jurisdiction, ids, payload) {
    return globalThis.RegulaLinks.check([jurisdiction, ...ids, payload].join("/"));
  }

  function encodeAnswers(jurisdiction, answers, questions) {
    const ids = [...questions.map(q => q.id), ...SPECIFIC[jurisdiction]];
    const payload = ids.map(id => {
      if (answers[id] === undefined) return "-";
      const code = Object.keys(STATES).find(key => STATES[key] === answers[id]);
      if (!code || (code === "b" && id !== "co_role")) throw new Error("invalid answer");
      return code;
    }).join("");
    return "5" + payload + "." + fingerprint(jurisdiction, ids, "5" + payload);
  }

  function decodeAnswers(jurisdiction, code, questions) {
    if (!Object.hasOwn(LEGACY_QUESTION_ORDER, jurisdiction) || !code) return null;
    let ids = questions.map(q => q.id);
    let raw = code;
    let invert = false;
    const current = code.startsWith("5");
    if (current) ids.push(...SPECIFIC[jurisdiction]);
    else if (jurisdiction === "co") {
      ids = ids.map(id => id === "co_consumer" ? "co_is_ai_system" : id);
    }
    if (current || code.startsWith("4")) {
      const match = /^[45]([ynuab-]+)\.([a-z0-9]+)$/.exec(code);
      if (!match || fingerprint(jurisdiction, ids, (current ? "5" : "") + match[1]) !== match[2]) return null;
      raw = match[1];
    } else {
      if (code.startsWith("3")) {
        raw = code.slice(1);
      } else {
        ids = LEGACY_QUESTION_ORDER[jurisdiction];
        if (jurisdiction === "eu" && code.startsWith("2")) raw = code.slice(1);
        else invert = jurisdiction === "eu";
      }
      if (!/^[ynua]+$/.test(raw)) return null;
    }
    // Never pad a truncated vector. Older forms did not ask all current
    // questions. Leave the extra keys absent, including in JSON exports.
    if (raw.length !== ids.length) return null;
    const decoded = {};
    for (const [index, id] of ids.entries()) {
      let key = raw[index];
      if (key === "-") continue;
      if (key === "b" && id !== "co_role") return null;
      if (invert && id === "public_facing") key = key === "y" ? "n" : key === "n" ? "y" : key;
      decoded[id] = STATES[key];
    }
    // A previous answer to a different legal test cannot attest the new fact.
    // Retain unaffected answers, flag legacy reports and ask again where needed.
    if (!current) {
      if (jurisdiction === "co") {
        delete decoded.co_is_ai_system;
        delete decoded.co_domain;
        delete decoded.co_other_law_exemption;
        if (decoded.co_decisions === "no") delete decoded.co_decisions;
      }
      if (jurisdiction === "eu") {
        if (decoded.social_scoring === "yes") delete decoded.social_scoring;
        if (decoded.pattern_detection === "yes") delete decoded.pattern_detection;
        if (decoded.preparatory_task === "yes") delete decoded.preparatory_task;
        if (decoded.profiling === "no") delete decoded.profiling;
        if (decoded.significant_harm === "no") delete decoded.significant_harm;
      }
    }
    return Object.keys(decoded).length ? decoded : null;
  }

  return {
    buildQuestionnaireRequest,
    decodeAnswers,
    encodeAnswers,
    evaluateQuestionnaireDecision,
    factIdsForQuestion,
  };
});
