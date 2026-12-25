// Shared tagged-result presentation. All presentation strings are locale data.
(function (root, factory) {
  const api = factory(root.RegulaDecisionAdapters);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.RegulaDecisionUI = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (adapters) {
  "use strict";

  const LABELS = {
    en: {
      specific: "Check a specific use",
      specificCount: "Specific answers",
      intro: "Choose only the topics that fit this use. Update one answer at a time. Skipped checks remain open when they matter.",
      noMatch: "No matching rule in this check",
      noMatchDetail: "None of the rules tested here matched these answers. Other requirements can still apply.",
      revised: "Reconfirm changed answers. They were cleared to prevent an old answer deciding a different question.",
      answers: "Your answers", skipped: "Skipped", chosen: "Answered", optional: "Context only",
      conflict: "Check inconsistent answers", primary: "Check first", other: "Also check",
      detail: "Evidence and open questions", limits: "Sources and limits", model: "Model snapshot",
      checked: "Selected sources checked", related: "Questions on this form",
      verify: "Interaction conditions to verify", unasked: "Further conditions to check", exception: "Conditional exceptions",
      about: "Your answers and the rules use different counts. One answer can inform several rules. Some conditions depend on a specific use or exception. A qualified reviewer must interpret the rules and verify actual use.",
      scanner: "Code patterns only. No deployment facts were supplied. Use the regional questions separately to check scope.",
      interaction: "You reported that people may interact without recognising the AI. Whether notice is required remains open.",
      otherFacts: "Missing information that does not currently block a rule",
      summary: "The form leaves some legal conditions open. Use the next check to decide what evidence to collect.",
      old: "Earlier links used different questions and may combine skipped and uncertain answers. Recheck the answers and region. Old query links already reached the host.",
    },
    de: {
      specific: "Konkreten Einsatz prüfen",
      specificCount: "Zusatzangaben",
      intro: "Wählen Sie nur passende Themen. Ändern Sie jeweils eine Antwort. Relevante übersprungene Fragen bleiben offen.",
      noMatch: "Keine passende Regel in dieser Prüfung",
      noMatchDetail: "Keine der hier geprüften Regeln traf auf diese Angaben zu. Weitere Pflichten können gelten.",
      revised: "Geänderte Fragen bitte erneut beantworten. Alte Angaben dazu wurden verworfen.",
      answers: "Ihre Antworten", skipped: "Übersprungen", chosen: "Beantwortet", optional: "Nur Kontext",
      conflict: "Widersprüche prüfen", primary: "Zuerst prüfen", other: "Auch prüfen",
      detail: "Belege und offene Fragen", limits: "Quellen und Grenzen", model: "Modellstand",
      checked: "Ausgewählte Quellen geprüft", related: "Fragen im Formular",
      verify: "Voraussetzungen der Interaktion prüfen", unasked: "Weitere Voraussetzungen prüfen", exception: "Bedingte Ausnahmen",
      about: "Diese Modellangaben sind keine Liste von Versäumnissen. Manche betreffen nur bestimmte Anwendungen oder Ausnahmen. Lassen Sie die Relevanz rechtlich prüfen. Das Modell bestätigt weder tatsächliches Verhalten noch Konformität. Technische Details auf Englisch.",
      scanner: "Nur Codemuster. Angaben zum Einsatz fehlen. Prüfen Sie den Geltungsbereich separat im regionalen Fragebogen.",
      interaction: "Nach Ihrer Angabe könnten Menschen die KI bei der Interaktion übersehen. Ob ein Hinweis nötig ist, bleibt offen.",
      otherFacts: "Fehlende Angaben, die derzeit keine Regel blockieren",
      summary: "Einige rechtliche Voraussetzungen bleiben offen. Der nächste Schritt hilft bei der Auswahl der Belege.",
      old: "Ältere Fragen waren anders formuliert. Alte Links können fehlende und unsichere Antworten zusammenfassen. Region und Angaben prüfen. Alte Links mit Suchparametern erreichten bereits den Server.",
    },
    "pt-br": {
      specific: "Verificar um uso específico",
      specificCount: "Respostas específicas",
      intro: "Escolha só os temas que se aplicam. Atualize uma resposta por vez. Questões relevantes puladas continuam em aberto.",
      noMatch: "Nenhuma regra correspondeu nesta análise",
      noMatchDetail: "Nenhuma das regras avaliadas correspondeu a essas respostas. Outras obrigações ainda podem se aplicar.",
      revised: "Confirme novamente as questões alteradas. As respostas antigas a elas foram removidas.",
      answers: "Suas respostas", skipped: "Ignoradas", chosen: "Respondidas", optional: "Só contexto",
      conflict: "Confira respostas conflitantes", primary: "Confira primeiro", other: "Confira também",
      detail: "Evidências e questões em aberto", limits: "Fontes e limites", model: "Versão do modelo",
      checked: "Fontes selecionadas consultadas", related: "Perguntas do formulário",
      verify: "Condições da interação a verificar", unasked: "Outras condições a verificar", exception: "Exceções condicionais",
      about: "São dados do modelo, não uma lista de omissões. Alguns só importam para usos ou exceções específicos. Peça revisão especializada. O modelo não verifica o comportamento real nem a conformidade legal. Detalhes técnicos em inglês.",
      scanner: "Somente padrões de código. Nenhum dado de uso fornecido. Confira o escopo à parte nas perguntas regionais.",
      interaction: "Você indicou que pessoas podem interagir sem perceber a IA. A necessidade de aviso segue em aberto.",
      otherFacts: "Informações ausentes que não bloqueiam uma regra no momento",
      summary: "Algumas condições legais continuam em aberto. A próxima verificação ajuda a escolher as evidências.",
      old: "As perguntas antigas eram diferentes. Links antigos podem agrupar respostas ignoradas e incertas. Confira a região e as respostas. Links antigos com parâmetros de consulta já chegaram ao servidor.",
    },
  };

  const COPY = {
    en: {
      eyebrow: "Assessment result",
      labels: {
        indication: "Rules to review",
        insufficient_information: "More information needed",
        outside_scope_candidate: "Possibly outside scope",
      },
      plain: {
        indication: "Your answers point to one or more rules that may apply.",
        insufficient_information: "We need more information to tell which rules may apply.",
        outside_scope_candidate: "Your answers suggest the rules checked here may not apply to your situation.",
      },
      evidence: "Evidence resolution",
      resolved: "resolved",
      absent: "No answer provided",
      unknown: "Not sure",
      contradictory: "Conflicting answers",
      indications: "Indications",
      obligations: "Duties to review",
      unresolved: "Questions still open",
      applies: "Applicable from",
      provision: "Provision",
      condition: "Important condition",
      reason: "Current state",
      resolves: "Relevant provision",
      noObligations: "No duties are listed here. Other duties may still apply.",
      nextTitle: "What to do next",
      exportDisclaimer: "Based on your answers. Regula cannot verify actual use or compliance. This is not legal advice.",
      classifications: {
        high_risk_candidate: "High-risk candidate",
        prohibited_practice_candidate: "Prohibited-practice candidate",
        transparency_duty_candidate: "Transparency-duty candidate",
        high_impact_candidate: "High-impact candidate",
        advance_review_duty_candidate: "Advance-review duty candidate",
        article_32_safety_duty_candidate: "Article 32 safety-duty candidate",
        domestic_agent_duty_candidate: "Domestic-agent duty candidate",
        covered_admt_candidate: "Covered-ADMT candidate",
      },
    },
    de: {
      eyebrow: "Bewertungsergebnis",
      labels: { indication: "Zu prüfende Vorschriften", insufficient_information: "Weitere Angaben nötig", outside_scope_candidate: "Möglicherweise außerhalb des Geltungsbereichs" },
      plain: {
        indication: "Nach Ihren Angaben könnten eine oder mehrere Vorschriften gelten.",
        insufficient_information: "Wir brauchen weitere Angaben, um die möglichen Vorschriften einzugrenzen.",
        outside_scope_candidate: "Nach Ihren Angaben könnten die geprüften Regeln für Ihren Fall nicht gelten.",
      },
      evidence: "Nachweisstand", resolved: "geklärt", absent: "Keine Angabe", unknown: "Unsicher", contradictory: "Widersprüchliche Angaben",
      indications: "Hinweise", obligations: "Zu prüfende Pflichten", unresolved: "Offene Fragen",
      applies: "Anwendbar ab", provision: "Vorschrift", condition: "Wichtige Bedingung", reason: "Aktueller Stand", resolves: "Relevante Vorschrift", noObligations: "Hier sind keine Pflichten aufgeführt. Es können dennoch Pflichten gelten.", nextTitle: "Nächste Schritte",
      exportDisclaimer: "Auf Basis Ihrer Angaben. Regula bestätigt weder den tatsächlichen Einsatz noch die Konformität. Keine Rechtsberatung.",
      classifications: { high_risk_candidate: "Hochrisiko-Kandidat", prohibited_practice_candidate: "Kandidat für eine verbotene Praktik", transparency_duty_candidate: "Kandidat für eine Transparenzpflicht", high_impact_candidate: "Kandidat für KI mit hoher Auswirkung", advance_review_duty_candidate: "Kandidat für die Vorabprüfung", article_32_safety_duty_candidate: "Kandidat für die Sicherheitspflicht nach Artikel 32", domestic_agent_duty_candidate: "Kandidat für die Pflicht zu einem inländischen Vertreter", covered_admt_candidate: "Kandidat für abgedeckte ADMT" },
    },
    "pt-br": {
      eyebrow: "Resultado da avaliação",
      labels: { indication: "Regras a verificar", insufficient_information: "Precisamos de mais informações", outside_scope_candidate: "Possivelmente fora do escopo" },
      plain: {
        indication: "Suas respostas indicam que uma ou mais regras podem se aplicar.",
        insufficient_information: "Ainda não é possível identificar quais regras podem se aplicar.",
        outside_scope_candidate: "Pelas suas respostas, as regras verificadas aqui talvez não se apliquem ao seu caso.",
      },
      evidence: "Resolução da evidência", resolved: "resolvidos", absent: "Sem resposta", unknown: "Não sei", contradictory: "Respostas conflitantes",
      indications: "Indicações", obligations: "Obrigações a verificar", unresolved: "Perguntas em aberto",
      applies: "Aplicável a partir de", provision: "Dispositivo", condition: "Condição importante", reason: "Estado atual", resolves: "Dispositivo relacionado", noObligations: "Nenhuma obrigação foi listada aqui. Ainda pode haver obrigações aplicáveis.", nextTitle: "Próximos passos",
      exportDisclaimer: "Com base nas suas respostas. O Regula não confirma o uso real ou a conformidade. Não é aconselhamento jurídico.",
      classifications: { high_risk_candidate: "Candidato a alto risco", prohibited_practice_candidate: "Candidato a prática proibida", transparency_duty_candidate: "Candidato a dever de transparência", high_impact_candidate: "Candidato a alto impacto", advance_review_duty_candidate: "Candidato a revisão prévia", article_32_safety_duty_candidate: "Candidato a dever de segurança do Artigo 32", domestic_agent_duty_candidate: "Candidato a dever de representante doméstico", covered_admt_candidate: "Candidato a TATD abrangida" },
    },
  };

  const USE_BY_RULE = {
    eu_prohibited_5_1_c: "Art. 5(1)(c)",
    eu_prohibited_5_1_e: "Art. 5(1)(e)",
    eu_prohibited_5_1_f: "Art. 5(1)(f)",
    eu_high_risk_annex_i_section_a: "Art. 6(1)",
    eu_high_risk_annex_i_section_b_limited: "Art. 6(1)",
    eu_transparency_direct_interaction: "Art. 50(1)",
    eu_transparency_synthetic_content: "Art. 50(2)",
    eu_transparency_emotion_or_biometric: "Art. 50(3)",
    eu_transparency_deepfake: "Art. 50(4)",
    eu_transparency_public_interest_text: "Art. 50(4)",
  };

  // The exported identifiers and cited provisions remain language independent.
  const DUTIES = {
    eu_requirement_9: ["Anbieter müssen das Risikomanagement sicherstellen", "O fornecedor deve garantir a gestão de riscos"],
    eu_requirement_10: ["Anbieter müssen Datenqualität und Datenverwaltung sicherstellen", "O fornecedor deve garantir os requisitos de dados e governança"],
    eu_requirement_11: ["Anbieter müssen die technische Dokumentation sicherstellen", "O fornecedor deve garantir a documentação técnica"],
    eu_requirement_12: ["Anbieter müssen die Protokollierung sicherstellen", "O fornecedor deve garantir os registros automáticos"],
    eu_requirement_13: ["Anbieter müssen Transparenz und Information der Betreiber sicherstellen", "O fornecedor deve garantir transparência e informar quem usa o sistema"],
    eu_requirement_14: ["Anbieter müssen menschliche Aufsicht ermöglichen", "O fornecedor deve garantir supervisão humana"],
    eu_requirement_15: ["Anbieter müssen Genauigkeit, Robustheit und Cybersicherheit sicherstellen", "O fornecedor deve garantir exatidão, robustez e cibersegurança"],
    eu_provider_qms_17: ["Qualitätsmanagementsystem des Anbieters", "Sistema de gestão da qualidade do fornecedor"],
    eu_deployer_use_and_oversight_26: ["Anweisungen befolgen und qualifizierte menschliche Aufsicht zuweisen", "Seguir as instruções e designar supervisão humana qualificada"],
    eu_deployer_monitor_26: ["Betrieb überwachen und Anbieter oder Behörden über relevante Risiken oder schwere Vorfälle informieren", "Monitorar o uso e informar o fornecedor ou as autoridades sobre riscos relevantes ou incidentes graves"],
    eu_deployer_cooperate_26: ["Bei Hochrisiko-KI mit zuständigen Behörden zusammenarbeiten", "Cooperar com as autoridades competentes em relação ao sistema de alto risco"],
    eu_notice_50_1: ["Menschen über die direkte Interaktion mit KI informieren", "Informar as pessoas sobre a interação direta com IA"],
    eu_marking_50_2: ["Synthetische Ausgaben maschinenlesbar kennzeichnen", "Marcar resultados sintéticos em formato legível por máquina"],
    eu_notice_50_3: ["Betroffene über Emotionserkennung oder biometrische Kategorisierung informieren", "Informar as pessoas expostas ao reconhecimento de emoções ou à classificação biométrica"],
    eu_disclosure_50_4_deepfake: ["Künstliche Erzeugung oder Veränderung von Deepfakes offenlegen", "Informar a geração ou alteração artificial de deepfakes"],
    eu_disclosure_50_4_text: ["KI-Erzeugung oder Änderung von Texten von öffentlichem Interesse offenlegen", "Informar a geração ou alteração artificial de textos de interesse público"],
    kr_review_33: ["Vorab auf hohe Auswirkungen prüfen", "Avaliar previamente se há alto impacto"],
    kr_risk_management_34: ["Risikomanagementplan erstellen und umsetzen", "Elaborar e executar um plano de gestão de riscos"],
    kr_explanation_34: ["Erklärungsplan erstellen und umsetzen", "Criar e implementar um plano de explicação"],
    kr_user_protection_34: ["Nutzerschutzplan erstellen und umsetzen", "Criar e executar um plano de proteção dos usuários"],
    kr_human_oversight_34: ["Menschliche Leitung und Aufsicht zuweisen", "Designar gestão e supervisão humanas"],
    kr_records_34: ["Nachweise zu Sicherheit und Vertrauenswürdigkeit erstellen und aufbewahren", "Preparar e guardar registros de medidas de segurança e confiabilidade"],
    kr_notice_31_1: ["Nutzer vorab auf KI im Produkt oder Dienst hinweisen", "Avisar previamente os usuários de que o produto ou serviço usa IA"],
    kr_label_31_2: ["Ausgaben generativer KI kennzeichnen", "Marcar os resultados da IA generativa"],
    kr_label_31_3: ["Realistische künstliche Töne, Bilder und Videos deutlich kennzeichnen oder darauf hinweisen", "Sinalizar claramente áudio, imagem ou vídeo artificial realista"],
    kr_safety_32_1: ["Über den Lebenszyklus Risiken erkennen, bewerten, mindern und ein Risikomanagement für Sicherheitsvorfälle einrichten", "Identificar, avaliar e reduzir riscos ao longo do ciclo de vida e criar gestão de riscos de incidentes de segurança"],
    kr_submit_32_2: ["Ergebnisse zur Umsetzung von Artikel 32 beim Minister einreichen", "Enviar ao ministro os resultados da implementação do artigo 32"],
    kr_agent_36: ["Inländischen Vertreter schriftlich benennen und melden", "Designar e comunicar por escrito um representante no país"],
    co_developer_docs_1702: ["Betreibern Unterlagen zur erfassten Technik und Hinweise zu wesentlichen Änderungen geben", "Fornecer documentação da tecnologia abrangida e avisos de mudanças relevantes a quem a utiliza"],
    co_developer_records_1702_4: ["Entwicklernachweise mindestens drei Jahre aufbewahren", "Reter registros do desenvolvedor por pelo menos três anos"],
    co_deployer_records_1703: ["Betreibernachweise mindestens drei Jahre aufbewahren", "Reter registros de quem utiliza a tecnologia por pelo menos três anos"],
    co_notice_1704: ["Vor Nutzung klar und deutlich mit Anweisungen informieren. Option eines gut sichtbaren öffentlichen Hinweises prüfen.", "Dar aviso claro e visível com instruções antes do uso. Conferir a opção de aviso público em destaque."],
    co_adverse_disclosure_1704: ["Nachteil, Rolle der Technik, Anfrageweg und Rechte binnen 30 Tagen nach der Entscheidung offenlegen", "Informar resultado adverso, papel da tecnologia, procedimento de solicitação e direitos em até 30 dias após a decisão"],
    co_consumer_rights_1705: ["Auf Anfrage Wege zu Datenzugang und Korrektur erklären und im wirtschaftlich zumutbaren Umfang wirksame menschliche Prüfung und erneute Entscheidung anbieten", "A pedido, orientar sobre acesso e correção de dados e oferecer revisão humana significativa e reconsideração na medida comercialmente razoável"],
  };

  function nameFor(obligation, locale) {
    const names = DUTIES[obligation.obligation_id];
    return names && /^de|^pt/i.test(locale) ? names[/^de/i.test(locale) ? 0 : 1] : obligation.name;
  }

  function noteFor(note, locale) {
    if (!/^de|^pt/i.test(locale)) return note;
    const index = /^de/i.test(locale) ? 0 : 1;
    if (note.includes("111(4)")) return [
      "Für vor dem 2026-08-02 in Verkehr gebrachte Systeme gilt Artikel 50 Absatz 2 ab 2026-12-02 nach geändertem Artikel 111 Absatz 4.",
      "Pelo artigo 111, n.º 4 alterado, os sistemas no mercado antes de 2026-08-02 devem cumprir o artigo 50, n.º 2 a partir de 2026-12-02."][index];
    if (note.includes("24(1)")) return [
      "Betreiber und alle drei Kriterien aus Artikel 24 Absatz 1 der Verordnung unabhängig von der Prüfung nach Artikel 33 klären.",
      "Confira a operadora e os três critérios do artigo 24, § 1º do Decreto em separado da análise do artigo 33."][index];
    if (note.includes("29(1)")) return [
      "Bei Betreibern ohne Anschrift oder Geschäftsstelle in Korea genügt eines der vier Kriterien aus Artikel 29 Absatz 1 der Verordnung.",
      "Para operadora sem endereço ou escritório na Coreia, basta um dos quatro critérios do artigo 29, § 1º do Decreto."][index];
    if (note.includes("4 CCR 904-6")) return [
      "Ab 2027-01-14 widerlegbare Vermutung und Nachweise nach 4 CCR 904-6, Regeln 6.2–6.3 prüfen. Gesetz und Regeln gelten ab unterschiedlichen Zeitpunkten.",
      "A partir de 2027-01-14 confira a presunção relativa e as provas em 4 CCR 904-6, regras 6.2–6.3. A lei e as regras têm datas de vigência distintas."][index];
    return note;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
    })[character]);
  }

  function copyFor(locale) {
    const key = String(locale || "en").toLowerCase();
    return COPY[key] || COPY[key.split("-")[0]] || COPY.en;
  }

  function factLabels(jurisdiction, questions) {
    const labels = {};
    for (const question of questions || []) {
      for (const factId of adapters.factIdsForQuestion(jurisdiction, question.id)) {
        labels[factId] = question.text;
      }
    }
    return labels;
  }

  function unresolvedCard(unresolved, labels, copy, answers) {
    const response = answers.find(q => q.facts.includes(unresolved.fact_id));
    const reason = {
      absent: copy.absent,
      explicit_unknown: (response && response.label) || copy.unknown,
      contradictory: copy.contradictory,
    }[unresolved.reason] || copy.unknown;
    const question = labels[unresolved.fact_id] || unresolved.question;
    const lang = labels[unresolved.fact_id] ? "" : ' lang="en"';
    const provisions = [...new Set(unresolved.would_resolve.map(item => item.provision))].join(" · ");
    return `<div class="obl-card"><div class="obl-title"${lang}>${escapeHtml(question)}</div>` +
      `<div class="obl-desc"><strong>${escapeHtml(copy.reason)}:</strong> ${escapeHtml(reason)}` +
      `<br><strong>${escapeHtml(copy.resolves)}:</strong> <span lang="en">${escapeHtml(provisions)}</span></div></div>`;
  }

  function renderQuestionnaireResult(result, options) {
    const copy = copyFor(options.locale);
    const t = LABELS[String(options.locale).toLowerCase()] || LABELS.en;
    if (options.questions && !options.questions.length && !options.answers) {
      // A source scan has no deployment facts. Its separate machine trace
      // remains available in the scanner export.
      options.tierElement.innerHTML = `<p>${escapeHtml(t.scanner)}</p>`;
      return;
    }
    const review = globalThis.RegulaReview.review(result, options);
    const labels = factLabels(result.jurisdiction, [...(options.questions || []), ...review.specific]);
    const form = options.copy || { answers: {} };
    const counts = review.counts;
    const styleClass = review.conflict ? "tier-conflict" : "tier-review";
    const noMatch = result.outside_scope_basis?.predicate_id === "no_traced_rule_matched";
    const title = review.conflict ? t.conflict : noMatch ? t.noMatch : copy.labels[result.result_type];
    const primary = review.actions[0];
    const secondary = review.actions.slice(1).map(text => `<li>${escapeHtml(text)}</li>`).join("");
    const progress = mapped => {
      const rows = review.answers.filter(row => Boolean(row.facts.length) === mapped);
      return rows.filter(row => row.answer).length + " / " + rows.length;
    };
    const specificCount = review.specific.filter(q => q.answer).length;
    const stats = [[form.core, progress(true)], [form.additional, progress(false)], [t.specificCount, specificCount],
      [copy.unknown, counts.unsure], [form.answers.notApplicable, counts.not_applicable]]
      .filter(([label, n]) => label && n)
      .map(([label, n]) => `<span>${escapeHtml(label)} ${n}</span>`).join(" ");
    // Multiple provisions can raise the same concern. List it once in
    // the overview and keep every provision in the evidence below.
    const indications = [...new Set((result.indications || []).map(item =>
      copy.classifications[item.classification] || item.classification))];
    let summary = indications.join(" · ") || copy.plain[result.result_type];
    // The article and the reported use distinguish otherwise identical badges.
    const matchedUses = new Set();
    for (const hit of result.indications || []) {
      const row = review.specific.find(q => q.article === USE_BY_RULE[hit.predicate_id]);
      if (row) matchedUses.add(row.title + " · " + row.article);
    }
    if (matchedUses.size) summary += " — " + [...matchedUses].join(", ");
    if (result.result_type === "insufficient_information") {
      summary = review.interaction_reported ? t.interaction : t.summary;
    }
    if (noMatch) summary = t.noMatchDetail;
    if (review.conflict) {
      summary = [...review.answers, ...review.specific].filter(row => row.answer === "no" &&
        ["is_ai_system", "kr_is_ai_system", "biometric_data", "eu_emotion_recognition"].includes(row.id))
        .map(row => row.question + " " + (row.label || row.answer)).join(" ") || copy.contradictory;
    }
    const renderAnswer = row => {
      const label = row.answer ? form.change : form.refine;
      const control = !label ? "" : `<button type="button" class="row-edit"
        aria-describedby="answer-${escapeHtml(row.id)}" data-review-answer="${escapeHtml(row.id)}">${escapeHtml(label)}</button>`;
      return `<li><div class="answer-row"><span id="answer-${escapeHtml(row.id)}">${escapeHtml(row.question)} <strong>${escapeHtml(row.label || t.skipped)}</strong>` +
        (row.facts.length ? "" : " · " + escapeHtml(t.optional)) + "</span>" + control + "</div></li>";
    };
    const topics = new Map();
    for (const row of review.specific) {
      if (!topics.has(row.article)) topics.set(row.article, []);
      topics.get(row.article).push(row);
    }
    const topicRows = [...topics.values()].map(rows => {
      const { title, article } = rows[0];
      const done = rows.filter(q => q.answer).length;
      return `<details${done && done < rows.length ? " open" : ""}>
        <summary>${escapeHtml(title)} · ${escapeHtml(article)} (${done}/${rows.length})</summary>
        <ol>${rows.map(renderAnswer).join("")}</ol></details>`;
    });
    const specific = !topics.size ? "" : `
      <details class="specific-checks"${review.specific.some(q => q.answer) ? " open" : ""}>
        <summary>${escapeHtml(t.specific)}</summary>
        <p>${escapeHtml(t.intro)}</p>${topicRows.join("")}
      </details>`;
    const next = review.next_question;
    const suggestion = next && form.suggestion ? `
      <section class="review-next">
        <h2>${escapeHtml(form.suggestion)}</h2>
        <p id="suggestedQuestion">${escapeHtml(next.question)}</p>
        <button type="button" class="btn btn-primary" data-review-answer="${escapeHtml(next.id)}"
                aria-describedby="suggestedQuestion">${escapeHtml(form.refine)} <span aria-hidden="true">→</span></button>
        <details><summary>${escapeHtml(form.method)}</summary><p>${escapeHtml(form.relatedCount)} · ${next.affected_checks}</p><p>${escapeHtml(form.explain)}</p></details>
      </section>` : "";
    options.tierElement.innerHTML = `
      <div class="result-tier ${styleClass}" role="region"
           aria-labelledby="resultLabel resultTitle" aria-describedby="resultSummary">
        <div class="tier-label" id="resultLabel">${escapeHtml(copy.eyebrow)} · ${result.jurisdiction.toUpperCase()}</div>
        <h1 class="tier-name" id="resultTitle">${escapeHtml(title)}</h1>
        <div id="resultSummary">
          ${review.legacy ? `<p>${escapeHtml(t.revised + " " + t.old)}</p>` : ""}
          <p>${escapeHtml(summary)}</p>
        </div>
        <p class="answer-stats">${stats}</p>
      </div>
      <section class="review-task">
        <h2>${escapeHtml(t.primary)}</h2><p>${escapeHtml(primary)}</p>
        ${secondary ? `<details><summary>${escapeHtml(t.other)}</summary><ul>${secondary}</ul></details>` : ""}
        <small>${escapeHtml(copy.exportDisclaimer)}</small>
      </section>${suggestion}${specific}`;
    // Focus announces the named result once. A live region here would also
    // read out the whole card, including the answer counts, a second time.
    const resultTier = options.tierElement.querySelector(".result-tier");
    if (resultTier) {
      resultTier.tabIndex = -1;
      if (options.focusNewView) options.focusNewView(resultTier);
      else resultTier.focus();
    }

    let detail = "";
    if (result.indications && result.indications.length) {
      detail += `<h2>${escapeHtml(copy.indications)}</h2><div class="obligations">`;
      for (const indication of result.indications) {
        const condition = indication.applicability_note
          ? `<div class="obl-desc" style="margin-top:8px;"><strong>${escapeHtml(copy.condition)}:</strong> ${escapeHtml(noteFor(indication.applicability_note, options.locale))}</div>`
          : "";
        detail += `<div class="obl-card"><div class="obl-title">${escapeHtml(copy.classifications[indication.classification] || indication.classification)}</div><div class="obl-desc"><strong>${escapeHtml(copy.provision)}:</strong> <span lang="en">${escapeHtml(indication.provision)}</span></div>${condition}${indication.applicable_from ? `<div class="obl-deadline">${escapeHtml(copy.applies)}: ${escapeHtml(indication.applicable_from)}</div>` : ""}</div>`;
      }
      detail += "</div>";
    }
    if (result.obligations && result.obligations.length) {
      detail += `<h2 style="margin-top:20px;">${escapeHtml(copy.obligations)}</h2><div class="obligations">`;
      for (const obligation of result.obligations) {
        const dates = Object.values(obligation.applicability_by_rule || {});
        const date = obligation.applicable_from || (dates.length ? [...new Set(dates)].join(", ") : null);
        const condition = obligation.applicability_note
          ? `<div class="obl-desc" style="margin-top:8px;"><strong>${escapeHtml(copy.condition)}:</strong> ${escapeHtml(noteFor(obligation.applicability_note, options.locale))}</div>`
          : "";
        detail += `<div class="obl-card"><div class="obl-title">${escapeHtml(nameFor(obligation, options.locale))}</div><div class="obl-desc"><strong>${escapeHtml(copy.provision)}:</strong> <span lang="en">${escapeHtml(obligation.provision)}</span></div>${condition}${date ? `<div class="obl-deadline">${escapeHtml(copy.applies)}: ${escapeHtml(date)}</div>` : ""}</div>`;
      }
      detail += "</div>";
    } else if (result.result_type !== "insufficient_information") {
      detail += `<p>${escapeHtml(copy.noObligations)}</p>`;
    }
    // A predicate can be absent from the active unresolved list (short
    // circuit) even when it occurs in the trace. Keep both views distinct.
    const groups = review.evidence.open;
    const remaining = Object.values(review.evidence.other_absent);
    const otherFacts = remaining.length ? `<details><summary>${escapeHtml(t.otherFacts)} (${remaining.length})</summary>` +
      `<ul lang="en">${remaining.map(text => `<li>${escapeHtml(text)}</li>`).join("")}</ul></details>` : "";
    const answerRows = review.answers.map(renderAnswer);
    const answers = `<details><summary>${escapeHtml(t.answers)}</summary><ol>${answerRows.join("")}</ol></details>`;
    const details = Object.entries(groups).map(([key, ids]) => {
      const rows = (result.unresolved_predicates || []).filter(row => ids.includes(row.fact_id));
      if (!rows.length) return "";
      return `<details><summary>${escapeHtml(t[key])} (${rows.length})</summary>` +
        rows.map(row => unresolvedCard(row, labels, copy, [...review.answers, ...review.specific])).join("") + "</details>";
    }).join("");
    const sources = review.sources.map(([label, href]) =>
      `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("");
    // Keep the first action, answers and legal limitations ahead of long
    // lists. Never truncate obligations or the ranked underlying evidence.
    options.detailsElement.innerHTML =
      `<h2>${escapeHtml(t.detail)}</h2><p>${escapeHtml(t.about)}</p>` +
      answers + details + otherFacts +
      `<section class="legal-sources"><h3>${escapeHtml(t.limits)}</h3>
        <p>${escapeHtml(t.model)} ${escapeHtml(result.model_version)} · ${escapeHtml(t.checked)} ${review.selected_sources_checked}</p>
        <p>${escapeHtml(review.limitations)}</p><ul>${sources}</ul></section>` + detail;

  }

  function exportResult(result, options) {
    const copy = copyFor(options.locale);
    const data = {
      tool: "Regula Web Assessment",
      model_version: result.model_version,
      date: new Date().toISOString(),
      disclaimer: copy.exportDisclaimer,
      answers: options.answers,
      review: globalThis.RegulaReview.review(result, options),
      decision: result,
    };
    downloadJSON(data, "regula-assessment-");
  }

  function downloadJSON(data, prefix) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const anchor = document.createElement("a");
    const url = URL.createObjectURL(blob);
    anchor.href = url;
    anchor.download = prefix + new Date().toISOString().slice(0, 10) + ".json";
    try {
      anchor.click();
    } finally {
      // Give the browser time to start the download, then release the local data.
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }

  return { downloadJSON, exportResult, renderQuestionnaireResult };
});
