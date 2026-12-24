// Presentation only. Never add facts, change an indication or filter the trace.
// Column order is English, German, Brazilian Portuguese.
(function (root) {
  "use strict";

  const SOURCES = {
    eu: [
      ["2024/1689 · Art. 2, 3, 5, 6, 50", "https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng"],
      ["2026/1744 · Art. 1", "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng"],
    ],
    kr: [
      ["AI Basic Act · Art. 31 (한국어)", "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031810723"],
      ["Decree · Art. 24 (한국어)", "https://www.law.go.kr/lsLinkCommonInfo.do?lspttninfSeq=198077"],
      ["Decree · Art. 23 (한국어)", "https://www.law.go.kr/lsLinkCommonInfo.do?lspttninfSeq=198075"],
    ],
    co: [
      ["SB26-189 · §§ 6-1-1701–1705", "https://www.leg.colorado.gov/bill_files/116489/download"],
      ["4 CCR 904-6 · 1.3, 4.2", "https://coag.gov/app/uploads/2026/12/AdoptedRules02026-00360.pdf"],
      ["Colorado · 2026-00360", "https://www.sos.state.co.us/CCR/eDocketDetails.do?trackingNum=2026-00360"],
      ["Colorado AG", "https://coag.gov/ai/"],
    ],
  };

  const NOTES = {
    eu: [
      "Check the amended Act and transitions. Most Article 5 prohibitions apply from 2025-02-02, the additions in (1)(ba), (bb), (1a) and (1b) from 2026-12-02. Article 50 generally applies from 2026-08-02. Certain existing systems had until 2026-12-02 for Article 50(2). Under 2026/1744, Chapter III sections 1–3 generally apply from 2027-12-02 for Annex III and 2028-08-02 for Annex I.",
      "Geänderte Verordnung und Übergänge prüfen. Die meisten Verbote in Artikel 5 gelten seit 2025-02-02, die Ergänzungen in (1)(ba), (bb), (1a) und (1b) seit 2026-12-02. Artikel 50 gilt grundsätzlich seit 2026-08-02, für bestimmte Bestandssysteme galt bei Absatz 2 eine Frist bis 2026-12-02. Gemäß 2026/1744 gelten Kapitel III Abschnitte 1–3 grundsätzlich ab 2027-12-02 für Anhang III und ab 2028-08-02 für Anhang I.",
      "Confira a alteração e as transições. A maioria das proibições do artigo 5.º vale desde 2025-02-02 e os acréscimos (1)(ba), (bb), (1a) e (1b) desde 2026-12-02. O artigo 50.º vale em geral desde 2026-08-02, com prazo até 2026-12-02 para certos sistemas existentes no n.º 2. Pelo Regulamento 2026/1744, as seções 1–3 do capítulo III aplicam-se em geral a partir de 2027-12-02 para o anexo III e 2028-08-02 para o anexo I.",
    ],
    kr: [
      "Check the Korean text, including Act 21311 (2026-07-21) and Decree 36580 (2026-08-20). These are version dates. Article 31 notice and output labelling have distinct conditions. Check Article 23 methods and exceptions with a Korean adviser.",
      "Koreanischen Wortlaut prüfen, insbesondere Gesetz 21311 (2026-07-21) und Verordnung 36580 (2026-08-20). Das sind Fassungsdaten. Hinweise und Kennzeichnung nach Artikel 31 haben eigene Voraussetzungen. Verfahren und Ausnahmen in Artikel 23 vor Ort prüfen lassen.",
      "Confira o texto coreano da Lei 21311 (2026-07-21) e do Decreto 36580 (2026-08-20). São datas das versões. Aviso e marcação no artigo 31 têm condições distintas. Confira métodos e exceções do artigo 23 com especialista local.",
    ],
    co: [
      "SB26-189 duties start 2027-01-01. The model predates the final rules filed 2026-12-09. The state docket lists 2027-01-14 as the rule effective date (rule 1.3). Check multi-party documentation and downstream access under rule 4.2 separately.",
      "Pflichten nach SB26-189 ab 2027-01-01. Das Modell ist älter als die am 2026-12-09 eingereichten endgültigen Regeln. Das amtliche Register nennt 2027-01-14 als Geltungsbeginn der Regeln (Regel 1.3). Dokumentation und Weitergabe in Lieferketten gemäß Regel 4.2 gesondert prüfen.",
      "Deveres da SB26-189 a partir de 2027-01-01. O modelo antecede as regras finais protocoladas em 2026-12-09. O registro oficial indica vigência das regras em 2027-01-14 (regra 1.3). Verifique documentação e acesso na cadeia de fornecedores pela regra 4.2.",
    ],
  };

  const ACTIONS = {
    conflict: [
      "Resolve conflicting answers first. Ask engineering and the product owner to trace one fictional case and check the scope and feature descriptions together. Do not rely on the scope result yet.",
      "Widersprüche zuerst klären. Prüfen Sie mit Entwicklung und Produktleitung an einem Testfall, ob Geltungsbereich und Funktionsbeschreibung zusammenpassen. Verlassen Sie sich noch nicht auf das Ergebnis.",
      "Resolva primeiro as respostas conflitantes. Confira com engenharia e produto o escopo e as funções em um caso fictício. Ainda não se baseie no resultado de escopo.",
    ],
    scope: [
      "Verify where the system and its output are used. Ask the product owner for a deployment map and have local counsel check scope and exclusions before relying on any result.",
      "Wo werden System und Ergebnisse genutzt? Prüfen Sie die Einsatzorte mit der Produktleitung und lassen Sie Geltungsbereich und Ausnahmen vor Ort rechtlich klären.",
      "Onde o sistema e os resultados são usados? Peça à equipe de produto um mapa de uso e confirme o escopo e as exclusões com assessoria local.",
    ],
    definition: [
      "Verify the legal definition against a fictional input and output with engineering. Separate tools used during development from what the delivered service actually does. Have a qualified reviewer check the definition.",
      "Prüfen Sie mit der Entwicklung eine fiktive Ein- und Ausgabe. Trennen Sie Entwicklungswerkzeuge von der ausgelieferten Funktion. Lassen Sie die gesetzliche Definition fachlich prüfen.",
      "Confira uma entrada e saída fictícias com a engenharia. Separe ferramentas de desenvolvimento das funções entregues e peça revisão especializada da definição legal.",
    ],
    practice: [
      "Check a possible prohibited practice before use. Ask a qualified reviewer to compare the scoring or emotion feature, affected people and consequences with Article 5 and its narrow exceptions. Bring a fictional example.",
      "Vor dem Einsatz ein mögliches Verbot prüfen. Lassen Sie Bewertung oder Emotionserkennung, Betroffene und Folgen anhand eines Testfalls rechtlich mit Artikel 5 und seinen engen Ausnahmen abgleichen.",
      "Confira uma possível proibição antes do uso. Leve um caso fictício de pontuação ou reconhecimento de emoções a um especialista para comparar pessoas afetadas e consequências com o artigo 5.º e suas exceções.",
    ],
    domain: [
      "Map the exact decision to Annex III. Ask the decision owner to trace a fictional case, such as ranking job applicants. A sector alone is insufficient. Have counsel check profiling, significant risk and Article 6(3) before relying on any exception.",
      "Konkrete Entscheidung mit Anhang III abgleichen. Spielen Sie etwa eine Bewerberauswahl mit der verantwortlichen Person durch. Die Branche allein genügt nicht. Profiling, erhebliches Risiko und Artikel 6 Absatz 3 vor einer Ausnahme rechtlich prüfen.",
      "Compare a decisão com o anexo III. Simule com o responsável um caso como a classificação de candidatos. O setor por si só não basta. Confira perfilamento, risco significativo e artigo 6.º, n.º 3, antes de invocar exceções.",
    ],
    role: [
      "Check whose name is on the system and who controls its use. Compare the supplier agreement and product screen with the product lead. An external model can sit inside your own system. Provider and deployer roles can overlap (Article 3).",
      "Prüfen Sie mit der Produktleitung Marke, Liefervertrag und Verantwortung für den Einsatz. Ein externes Modell kann Teil Ihres eigenen Systems sein. Anbieter- und Betreiberrolle können zusammenfallen (Artikel 3).",
      "Confira a marca, o contrato e quem controla o uso com a equipe de produto. Um modelo externo pode integrar seu próprio sistema. As funções de fornecedor e de implantação podem coexistir (artigo 3.º).",
    ],
    interaction: [
      "Check what a visitor sees before the first exchange. Ask the product owner for a test screenshot. Direct interaction and whether AI is obvious matter for Article 50(1). Confirm the provider and any exception with a reviewer.",
      "Was sehen Besucher vor dem ersten Austausch? Bitten Sie die Produktleitung um ein Testbild. Direkte Interaktion und Erkennbarkeit der KI zählen für Artikel 50 Absatz 1. Anbieter und Ausnahmen fachlich prüfen.",
      "O que a pessoa vê antes da primeira interação? Peça à equipe de produto uma captura de teste. A interação direta e a identificação evidente da IA importam para o artigo 50.º, n.º 1. Confira fornecedor e exceções com um especialista.",
    ],
    data: [
      "If a chat handles orders, trace one fictional order with engineering. Check access, logs and retention separately. These answers cannot establish what data the chat receives.",
      "Bei Bestellungen im Chat mit der Entwicklung eine fiktive Bestellung verfolgen. Zugriff, Protokolle und Aufbewahrung separat prüfen. Die Antworten belegen keine tatsächlichen Datenflüsse.",
      "Se o chat tratar pedidos, siga um pedido fictício com a engenharia. Confira acesso, registros e retenção à parte. As respostas não comprovam quais dados chegam ao chat.",
    ],
    purpose: [
      "Confirm the intended use with the product owner. Compare one test workflow and its users to the specific uses in Annex III. Ask a legal reviewer about Article 5 and whether separate Article 50 duties could apply.",
      "Klären Sie den Zweck mit der Produktleitung. Vergleichen Sie einen Testablauf und seine Nutzer mit Anhang III. Lassen Sie Artikel 5 und mögliche separate Pflichten aus Artikel 50 prüfen.",
      "Confirme o uso pretendido com a equipe de produto. Compare um fluxo de teste e seus usuários com o anexo III. Peça revisão jurídica do artigo 5.º e de possíveis deveres do artigo 50.º.",
    ],
    operator: [
      "Check who develops or provides the AI product or service. Confirm the operator’s role and the scope of the review with a local specialist.",
      "Klären Sie, wer das KI-Produkt oder den Dienst entwickelt oder anbietet. Prüfen Sie die Rolle des Unternehmens und den Geltungsbereich mit einer Fachperson vor Ort.",
      "Confira quem desenvolve ou oferece o produto ou serviço de IA. Confirme o papel da empresa e o escopo da análise com um especialista local.",
    ],
    kr: [
      "Check the intended use and likely impact with the service owner. Bring a fictional workflow to a Korean reviewer for the high-impact assessment under Articles 33–34.",
      "Zweck und mögliche Folgen mit der Serviceleitung prüfen. Lassen Sie einen Testablauf in Korea nach Artikel 33–34 auf hohe Auswirkungen prüfen.",
      "Confira finalidade e impacto com o responsável. Leve um fluxo fictício a um especialista coreano para avaliar alto impacto pelos artigos 33–34.",
    ],
    notice: [
      "Check advance notice and generated output labels separately. Ask the service owner for the first screen and a fictional output. Review Article 31 and Decree Article 23 exceptions with local counsel.",
      "Vorabhinweis und Kennzeichnung getrennt prüfen. Fordern Sie Startansicht und Testausgabe bei der Serviceleitung an. Artikel 31 und Ausnahmen nach Artikel 23 der Verordnung vor Ort prüfen.",
      "Confira aviso prévio e marcação de saídas separadamente. Peça ao responsável a primeira tela e uma saída fictícia. Confira o artigo 31 e as exceções do artigo 23 do Decreto com assessoria local.",
    ],
    co: [
      "Trace a fictional decision with the decision owner. Did personal data feed a non-trivial output that actually affected a covered outcome? Check exclusions, roles and notices against §§ 6-1-1701–1705 and the final rules with Colorado counsel.",
      "Verfolgen Sie einen Testfall mit der verantwortlichen Person. Hat ein erhebliches Ergebnis aus personenbezogenen Daten die erfasste Entscheidung beeinflusst? Ausnahmen, Rollen und Hinweise nach §§ 6-1-1701–1705 und den endgültigen Regeln vor Ort prüfen.",
      "Simule uma decisão com o responsável. O resultado baseado em dados pessoais teve efeito relevante na decisão abrangida? Confira exclusões, funções e avisos pelos §§ 6-1-1701–1705 e regras finais com assessoria do Colorado.",
    ],
    records: [
      "Ask the supplier for its documentation and a record of what reaches downstream users. Rule 4.2 matters when covered technology is integrated and offered onward.",
      "Fordern Sie Unterlagen des Lieferanten und Weitergabenachweise an. Regel 4.2 betrifft die Integration und Weitergabe erfasster Technik.",
      "Peça ao fornecedor a documentação e o registro do que chega aos próximos usuários. A regra 4.2 importa ao integrar e oferecer tecnologia abrangida.",
    ],
  };

  function plan(result, answers) {
    const j = result.jurisdiction;
    const yes = id => answers[id] === "yes";
    const open = id => !["yes", "no", "both"].includes(answers[id]);
    const scope = { eu: "deployment_eu", kr: "kr_scope", co: "co_scope" }[j];
    const ai = j === "eu" ? "is_ai_system" : j + "_is_ai_system";
    // Scope can shorten the trace. Match reports to the model's Article 5
    // conditions for review only. The kernel still evaluates the entire rule.
    const reported = new Set(j === "eu" ? Object.keys(answers).filter(yes)
      .flatMap(id => root.RegulaDecisionAdapters.factIdsForQuestion(j, id)) : []);
    const mentionsPractice = ruleId => reported.size > 0 &&
      root.RegulaDecisionModel.jurisdictions.eu.rules.some(rule =>
        rule.id === ruleId && rule.all.some(c => c.is === "yes" && reported.has(c.fact)));
    const emotion = mentionsPractice("eu_prohibited_5_1_f");
    const practice = emotion || mentionsPractice("eu_prohibited_5_1_c");
    const signals = {
      eu: ["role_provider", "role_deployer", "public_facing"],
      kr: ["kr_generative", "kr_virtual_media", "kr_high_impact_domain"],
      co: ["co_adverse_outcome"],
    };
    const conflict = result.evidence_completeness.contradictory_fact_count > 0 ||
      (answers[ai] === "no" && (practice || signals[j].some(yes))) ||
      (emotion && answers.biometric_data === "no") ||
      (yes("co_adverse_outcome") && (answers.co_decisions === "no" || answers.co_material === "no"));
    const tasks = [];
    if (conflict) tasks.push("conflict");
    if (practice ||
        (result.indications || []).some(i => i.classification === "prohibited_practice_candidate")) {
      tasks.push("practice");
    }
    if (!yes(scope) || (j === "co" && !yes("co_doing_business"))) tasks.push("scope");
    if (!yes(ai) && !conflict) tasks.push("definition");
    if (j === "kr" && !yes("kr_operator")) tasks.push("operator");
    if (!conflict && yes(scope) && yes(ai) &&
        (j !== "kr" || yes("kr_operator")) && (j !== "co" || yes("co_doing_business"))) {
      if (j === "eu") {
        if (yes("affected_domain") || yes("autonomous_decisions")) tasks.push("domain");
        if (open("role_provider") || open("role_deployer") ||
            (!yes("role_provider") && !yes("role_deployer"))) tasks.push("role");
        if (yes("public_facing")) tasks.push("interaction", "data");
        if (open("affected_domain") || !tasks.length) tasks.push("purpose");
      } else if (j === "kr") {
        if (yes("kr_generative") || yes("kr_virtual_media")) tasks.push("notice");
        tasks.push("kr");
      } else {
        tasks.push("co");
        if (yes("co_role") || answers.co_role === "both") tasks.push("records");
      }
    }
    return tasks.slice(0, 3);
  }

  // Trace presence is broader than an open rule. For example a practice
  // answered "no" can leave its exception unasked but no longer blocking.
  function evidence(result, rows) {
    const mapped = new Set(rows.flatMap(row => row.facts));
    const active = new Set((result.unresolved_predicates || []).map(row => row.fact_id));
    const other = new Map();
    function visit(node) {
      if (!node || typeof node !== "object") return;
      if (node.fact && node.fact_status === "absent" && !active.has(node.fact)) {
        other.set(node.fact, root.RegulaDecisionModel.fact_definitions[node.fact].question);
      }
      for (const child of Object.values(node)) visit(child);
    }
    visit(result.decision_trace);
    // A report of possible unrecognised interaction is a reason to check
    // these two conditions, never an attestation that either is true.
    const interaction = rows.some(q => q.id === "public_facing" && q.answer === "yes");
    const relevant = new Set(interaction ? ["eu_direct_interaction", "eu_interaction_obvious"] : []);
    const groups = { related: [], verify: [], unasked: [], exception: [] };
    for (const row of result.unresolved_predicates || []) {
      const key = mapped.has(row.fact_id) ? "related" :
        relevant.has(row.fact_id) ? "verify" :
        /exception|defence|editorial_control|editing_assistance|public_crime_reporting/.test(row.fact_id)
          ? "exception" : "unasked";
      groups[key].push(row.fact_id);
    }
    return { open: groups, other_absent: Object.fromEntries(other) };
  }

  // Rank unanswered questions by one-step minimax reduction in open checks.
  // Try each definite answer in isolation, using the same three-valued kernel
  // as the report. A check only counts if its own trace becomes true or false.
  // New checks opened by resolving scope are not part of the original set.
  // This is a navigation aid, never a probability or a new decision.
  function nextQuestion(result, rows, answers) {
    const open = new Set(result.decision_trace.filter(t => t.state === "unresolved")
      .map(t => t.predicate_id));
    if (!open.size) return null;
    const dependencies = new Map((result.unresolved_predicates || []).map(f =>
      [f.fact_id, f.would_resolve.map(p => p.predicate_id)]));
    const candidates = [];
    for (const row of rows) {
      if (row.answer) continue; // Also respect explicit uncertainty and N/A.
      const related = new Set(row.facts.flatMap(id => dependencies.get(id) || []));
      if (!related.size) continue;
      const choices = row.id === "co_role" ? ["yes", "no", "both"] : ["yes", "no"];
      const gains = choices.map(value => {
        const trial = root.RegulaDecisionAdapters.evaluateQuestionnaireDecision(
          result.jurisdiction, { ...answers, [row.id]: value });
        return trial.decision_trace.filter(t => open.has(t.predicate_id) &&
          (t.state === "true" || t.state === "false")).length;
      });
      candidates.push({ id: row.id, question: row.question, affected_checks: related.size,
        min_resolved: Math.min(...gains), max_resolved: Math.max(...gains) });
    }
    // Break ties by possible gain, then distinct dependencies, then form order.
    candidates.sort((a, b) => b.min_resolved - a.min_resolved ||
      b.max_resolved - a.max_resolved || b.affected_checks - a.affected_checks);
    return candidates[0] || null;
  }

  function review(result, options) {
    const lang = String(options.locale).toLowerCase();
    const idx = lang.startsWith("de") ? 1 : lang.startsWith("pt") ? 2 : 0;
    const raw = options.answers || {};
    const answers = (options.questions || []).map(q => ({
      id: q.id, question: q.text, answer: raw[q.id] || null,
      facts: root.RegulaDecisionAdapters.factIdsForQuestion(result.jurisdiction, q.id),
    }));
    const counts = { answered: 0, unsure: 0, not_applicable: 0, skipped: 0 };
    for (const row of answers) {
      if (!row.answer) counts.skipped++;
      else {
        counts.answered++;
        if (row.answer === "unsure" || row.answer === "not_applicable") counts[row.answer]++;
      }
    }
    const tasks = plan(result, raw);
    const a = options.copy && options.copy.answers;
    if (a) {
      for (const row of answers) {
        if (row.id === "co_role" && ["yes", "no"].includes(row.answer)) {
          row.label = row.answer === "yes" ? options.copy.developer : options.copy.deployer;
        } else if (row.answer === "both") row.label = options.copy.both;
        else row.label = row.answer === "not_applicable" ? a.notApplicable : a[row.answer] || null;
      }
    }
    return {
      jurisdiction: result.jurisdiction, locale: options.locale, legacy: Boolean(options.legacy),
      answers, counts, evidence: evidence(result, answers), conflict: tasks[0] === "conflict",
      actions: tasks.map(k => ACTIONS[k][idx]),
      next_question: tasks[0] === "conflict" ? null : nextQuestion(result, answers, raw),
      interaction_reported: raw.public_facing === "yes",
      model_retrieved: root.RegulaDecisionModel.retrieved_on,
      selected_sources_checked: "2026-12-23", sources: SOURCES[result.jurisdiction],
      limitations: NOTES[result.jurisdiction][idx],
    };
  }

  root.RegulaReview = { review, plan };
})(typeof globalThis !== "undefined" ? globalThis : this);
