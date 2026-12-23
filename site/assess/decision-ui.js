// Shared tagged-result presentation. All presentation strings are locale data.
(function (root, factory) {
  const api = factory(root.RegulaDecisionAdapters);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.RegulaDecisionUI = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (adapters) {
  "use strict";

  // How many unresolved-fact cards are shown before the rest are collapsed.
  // The full list stays in the DOM inside a <details>, so nothing is hidden
  // from export, print or assistive technology; it is only folded away.
  const UNRESOLVED_VISIBLE = 5;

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
      descriptions: {
        indication: "Check the conditions listed below with a qualified reviewer.",
        insufficient_information: "Skipped questions and “Not sure” answers stay open. They do not count as “No”.",
        outside_scope_candidate: "This is not a legal exemption. Check your answers before relying on this result.",
      },
      evidence: "Evidence resolution",
      resolved: "resolved",
      absent: "No answer provided",
      unknown: "Not sure",
      contradictory: "Conflicting answers",
      evidencePlain: function (c) {
        const parts = [
          c.resolved_fact_count + " settled by your answers",
          c.absent_fact_count + " not supplied",
          c.explicit_unknown_fact_count + " marked not sure",
        ];
        if (c.contradictory_fact_count) {
          parts.push(c.contradictory_fact_count + " contradictory");
        }
        return "Facts considered: " + parts.join(", ") + ".";
      },
      indications: "Indications",
      obligations: "Duties to review",
      unresolved: "Questions still open",
      unresolvedIntro: "Each question links to a rule that depends on the answer.",
      showMore: function (n) {
        return "Show " + n + " more open " + (n === 1 ? "fact" : "facts");
      },
      applies: "Applicable from",
      provision: "Provision",
      condition: "Important condition",
      reason: "Current state",
      resolves: "Relevant provision",
      noObligations: "No duties are listed here. Other duties may still apply.",
      nextTitle: "What to do next",
      steps: {
        resolve: "Check the open questions against your settings or ask your supplier. Then update your answers.",
        settled: "Your answers settled every fact this model considered. Run this again if your system, its purpose or where it is used changes.",
        scan: "If you have source code, you can scan it for patterns to review. A scan cannot confirm how the system runs.",
        review: "Save or print this result and have a qualified reviewer confirm the legal interpretation. Regula indicates possible relevance; it does not determine compliance.",
      },
      scanCta: "Scan source code",
      exportDisclaimer: "Tagged decision result based on self-reported facts. Not legal advice.",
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
      descriptions: {
        indication: "Prüfen Sie die folgenden Bedingungen mit einer Fachperson.",
        insufficient_information: "Übersprungene Fragen und unsichere Antworten bleiben offen. Sie zählen nicht als „Nein“.",
        outside_scope_candidate: "Das ist keine rechtliche Befreiung. Überprüfen Sie Ihre Angaben.",
      },
      evidence: "Nachweisstand", resolved: "geklärt", absent: "Keine Angabe", unknown: "Unsicher", contradictory: "Widersprüchliche Angaben",
      evidencePlain: function (c) {
        const parts = [
          c.resolved_fact_count + " durch Ihre Antworten geklärt",
          c.absent_fact_count + " nicht angegeben",
          c.explicit_unknown_fact_count + " als unsicher markiert",
        ];
        if (c.contradictory_fact_count) {
          parts.push(c.contradictory_fact_count + " widersprüchlich");
        }
        return "Berücksichtigte Tatsachen: " + parts.join(", ") + ".";
      },
      indications: "Hinweise", obligations: "Zu prüfende Pflichten", unresolved: "Offene Fragen",
      unresolvedIntro: "Zu jeder Frage sehen Sie die relevante Vorschrift.",
      showMore: function (n) {
        return n + " weitere offene " + (n === 1 ? "Tatsache" : "Tatsachen") + " anzeigen";
      },
      applies: "Anwendbar ab", provision: "Vorschrift", condition: "Wichtige Bedingung", reason: "Aktueller Stand", resolves: "Relevante Vorschrift", noObligations: "Hier sind keine Pflichten aufgeführt. Es können dennoch Pflichten gelten.", nextTitle: "Nächste Schritte",
      steps: {
        resolve: "Prüfen Sie die offenen Fragen anhand Ihrer Einstellungen oder fragen Sie Ihren Anbieter. Aktualisieren Sie dann Ihre Antworten.",
        settled: "Ihre Antworten haben jede von diesem Modell berücksichtigte Tatsache geklärt. Führen Sie die Bewertung erneut durch, wenn sich Ihr System, sein Zweck oder sein Einsatzort ändert.",
        scan: "Wenn Sie den Quellcode haben, können Sie ihn auf mögliche Hinweise prüfen. Ein Scan belegt nicht, wie das System im Betrieb funktioniert.",
        review: "Speichern oder drucken Sie dieses Ergebnis und lassen Sie die Rechtsauslegung qualifiziert prüfen. Regula weist auf mögliche Relevanz hin; es stellt keine Konformität fest.",
      },
      scanCta: "Quellcode prüfen",
      exportDisclaimer: "Markiertes Entscheidungsergebnis auf Grundlage selbst angegebener Tatsachen. Keine Rechtsberatung.",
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
      descriptions: {
        indication: "Confira as condições abaixo com um profissional qualificado.",
        insufficient_information: "Perguntas sem resposta e respostas “Não sei” ficam em aberto. Elas não contam como “Não”.",
        outside_scope_candidate: "Este resultado não concede uma isenção legal. Confira suas respostas.",
      },
      evidence: "Resolução da evidência", resolved: "resolvidos", absent: "Sem resposta", unknown: "Não sei", contradictory: "Respostas conflitantes",
      evidencePlain: function (c) {
        const parts = [
          c.resolved_fact_count + " resolvidos pelas suas respostas",
          c.absent_fact_count + " não informados",
          c.explicit_unknown_fact_count + " marcados como não sei",
        ];
        if (c.contradictory_fact_count) {
          parts.push(c.contradictory_fact_count + " contraditórios");
        }
        return "Fatos considerados: " + parts.join(", ") + ".";
      },
      indications: "Indicações", obligations: "Obrigações a verificar", unresolved: "Perguntas em aberto",
      unresolvedIntro: "Cada pergunta indica a regra que depende da resposta.",
      showMore: function (n) {
        return "Mostrar mais " + n + " " + (n === 1 ? "fato em aberto" : "fatos em aberto");
      },
      applies: "Aplicável a partir de", provision: "Dispositivo", condition: "Condição importante", reason: "Estado atual", resolves: "Dispositivo relacionado", noObligations: "Nenhuma obrigação foi listada aqui. Ainda pode haver obrigações aplicáveis.", nextTitle: "Próximos passos",
      steps: {
        resolve: "Confira as questões em aberto nas configurações ou consulte seu fornecedor. Depois, atualize suas respostas.",
        settled: "Suas respostas resolveram todos os fatos considerados por este modelo. Execute novamente se o seu sistema, sua finalidade ou onde ele é usado mudar.",
        scan: "Se tiver acesso ao código-fonte, você pode buscar padrões para revisar. A análise não confirma como o sistema funciona em uso.",
        review: "Salve ou imprima este resultado e obtenha revisão qualificada da interpretação jurídica. O Regula indica possível relevância; ele não determina conformidade.",
      },
      scanCta: "Analisar código-fonte",
      exportDisclaimer: "Resultado de decisão marcado com base em fatos autodeclarados. Não é aconselhamento jurídico.",
      classifications: { high_risk_candidate: "Candidato a alto risco", prohibited_practice_candidate: "Candidato a prática proibida", transparency_duty_candidate: "Candidato a dever de transparência", high_impact_candidate: "Candidato a alto impacto", advance_review_duty_candidate: "Candidato a revisão prévia", article_32_safety_duty_candidate: "Candidato a dever de segurança do Artigo 32", domestic_agent_duty_candidate: "Candidato a dever de representante doméstico", covered_admt_candidate: "Candidato a TATD abrangida" },
    },
  };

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

  function unresolvedCard(unresolved, labels, copy) {
    const reason = {
      absent: copy.absent,
      explicit_unknown: copy.unknown,
      contradictory: copy.contradictory,
    }[unresolved.reason] || copy.unknown;
    const question = labels[unresolved.fact_id] || unresolved.question;
    const provisions = unresolved.would_resolve.map(item => item.provision).join("; ");
    return `<div class="obl-card"><div class="obl-title">${escapeHtml(question)}</div>` +
      `<div class="obl-desc"><strong>${escapeHtml(copy.reason)}:</strong> ${escapeHtml(reason)}` +
      `<br><strong>${escapeHtml(copy.resolves)}:</strong> ${escapeHtml(provisions)}</div></div>`;
  }

  function renderQuestionnaireResult(result, options) {
    const copy = copyFor(options.locale);
    const completeness = result.evidence_completeness;
    const labels = factLabels(result.jurisdiction, options.questions);
    const styleClass = result.result_type === "indication" ? "tier-high" :
      result.result_type === "outside_scope_candidate" ? "tier-minimal" : "tier-limited";
    // The eyebrow is a generic section label. Repeating the specific result
    // name in both slots read as a rendering fault, so the name appears once.
    options.tierElement.innerHTML = `
      <div class="result-tier ${styleClass}" role="status" aria-live="polite">
        <div class="tier-label">${escapeHtml(copy.eyebrow)}</div>
        <div class="tier-name">${escapeHtml(copy.labels[result.result_type])}</div>
        <div class="tier-desc">${escapeHtml(copy.plain[result.result_type])}</div>
        <div class="tier-desc" style="margin-top:10px;font-size:0.85rem;opacity:0.75;">${escapeHtml(copy.descriptions[result.result_type])}</div>
        <div style="margin-top:12px;font-size:0.8rem;opacity:0.75;">
          ${escapeHtml(copy.evidencePlain(completeness))}
        </div>
      </div>`;
    // The question card previously held focus when it was hidden, leaving
    // keyboard and screen-reader users at <body> after completion. Move focus
    // to the newly rendered status without adding it to the normal tab order.
    const resultTier = options.tierElement.querySelector(".result-tier");
    if (resultTier) {
      resultTier.tabIndex = -1;
      resultTier.focus();
    }

    let detail = "";
    if (result.indications && result.indications.length) {
      detail += `<h2>${escapeHtml(copy.indications)}</h2><div class="obligations">`;
      for (const indication of result.indications) {
        const condition = indication.applicability_note
          ? `<div class="obl-desc" style="margin-top:8px;"><strong>${escapeHtml(copy.condition)}:</strong> ${escapeHtml(indication.applicability_note)}</div>`
          : "";
        detail += `<div class="obl-card"><div class="obl-title">${escapeHtml(copy.classifications[indication.classification] || indication.classification)}</div><div class="obl-desc"><strong>${escapeHtml(copy.provision)}:</strong> ${escapeHtml(indication.provision)}</div>${condition}${indication.applicable_from ? `<div class="obl-deadline">${escapeHtml(copy.applies)}: ${escapeHtml(indication.applicable_from)}</div>` : ""}</div>`;
      }
      detail += "</div>";
    }
    if (result.obligations && result.obligations.length) {
      detail += `<h2 style="margin-top:20px;">${escapeHtml(copy.obligations)}</h2><div class="obligations">`;
      for (const obligation of result.obligations) {
        const dates = Object.values(obligation.applicability_by_rule || {});
        const date = obligation.applicable_from || (dates.length ? [...new Set(dates)].join(", ") : null);
        const condition = obligation.applicability_note
          ? `<div class="obl-desc" style="margin-top:8px;"><strong>${escapeHtml(copy.condition)}:</strong> ${escapeHtml(obligation.applicability_note)}</div>`
          : "";
        detail += `<div class="obl-card"><div class="obl-title">${escapeHtml(obligation.name)}</div><div class="obl-desc"><strong>${escapeHtml(copy.provision)}:</strong> ${escapeHtml(obligation.provision)}</div>${condition}${date ? `<div class="obl-deadline">${escapeHtml(copy.applies)}: ${escapeHtml(date)}</div>` : ""}</div>`;
      }
      detail += "</div>";
    } else if (result.result_type !== "insufficient_information") {
      detail += `<p>${escapeHtml(copy.noObligations)}</p>`;
    }
    const unresolvedList = result.unresolved_predicates || [];
    if (unresolvedList.length) {
      // A long unresolved list buried the obligations above it. The first few
      // stay visible; the remainder are folded but still present in the DOM.
      const visible = unresolvedList.slice(0, UNRESOLVED_VISIBLE);
      const hidden = unresolvedList.slice(UNRESOLVED_VISIBLE);
      detail += `<h2 style="margin-top:20px;">${escapeHtml(copy.unresolved)}</h2>`;
      detail += `<p style="font-size:0.85rem;color:var(--text-dim);margin:0 0 12px 0;">${escapeHtml(copy.unresolvedIntro)}</p>`;
      detail += `<div class="obligations">`;
      for (const unresolved of visible) {
        detail += unresolvedCard(unresolved, labels, copy);
      }
      detail += "</div>";
      if (hidden.length) {
        detail += `<details style="margin-top:4px;"><summary style="cursor:pointer;padding:10px 4px;min-height:44px;box-sizing:border-box;color:var(--accent);font-size:0.9rem;">${escapeHtml(copy.showMore(hidden.length))}</summary><div class="obligations">`;
        for (const unresolved of hidden) {
          detail += unresolvedCard(unresolved, labels, copy);
        }
        detail += "</div></details>";
      }
    }
    options.detailsElement.innerHTML = detail;

    // Next steps are adaptive: telling someone to resolve open facts when
    // none are open is a dead end, so that step is swapped for a re-run cue.
    const steps = [
      unresolvedList.length ? copy.steps.resolve : copy.steps.settled,
      copy.steps.scan,
      copy.steps.review,
    ];
    let next = `<h2>${escapeHtml(copy.nextTitle)}</h2>`;
    steps.forEach((text, index) => {
      next += `<div class="step-item"><div class="step-num">${index + 1}</div>` +
        `<div class="step-text"><span>${escapeHtml(text)}</span></div></div>`;
    });
    next += `<div style="margin-top:16px;"><button type="button" class="btn btn-secondary" style="min-height:44px;" onclick="if(window.startScanner)window.startScanner()">${escapeHtml(copy.scanCta)}</button></div>`;
    options.nextElement.innerHTML = next;
  }

  function exportResult(result, options) {
    const copy = copyFor(options.locale);
    const data = {
      tool: "Regula Web Assessment",
      model_version: result.model_version,
      date: new Date().toISOString(),
      disclaimer: copy.exportDisclaimer,
      answers: options.answers,
      decision: result,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(blob);
    anchor.download = `regula-assessment-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(anchor.href);
  }

  return { exportResult, renderQuestionnaireResult };
});
