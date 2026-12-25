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
      ["AI Basic Act · Art. 32 (한국어)", "https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031810739"],
      ["AI Basic Act · Art. 33 (한국어)", "https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1034285075"],
      ["Decree · Art. 24 (한국어)", "https://www.law.go.kr/lsLinkCommonInfo.do?lspttninfSeq=198077"],
      ["Decree · Art. 23 (한국어)", "https://www.law.go.kr/lsLinkCommonInfo.do?lspttninfSeq=198075"],
    ],
    co: [
      ["SB26-189 · §§ 6-1-1701–1705", "https://www.leg.colorado.gov/bill_files/116489/download"],
      ["4 CCR 904-6 · 1.3, 4.2, 6.2–6.3", "https://coag.gov/app/uploads/2026/12/AdoptedRules02026-00360.pdf"],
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
      "SB26-189 duties start 2027-01-01. The adopted rules take effect 2027-01-14. Check the rebuttable presumption of material influence under rules 6.2–6.3 and supply chain records under rule 4.2 separately. This check covers selected duties.",
      "Pflichten nach SB26-189 ab 2027-01-01. Die beschlossenen Regeln gelten ab 2027-01-14. Widerlegbare Vermutung eines wesentlichen Einflusses nach Regeln 6.2–6.3 und Lieferkettendokumentation nach Regel 4.2 gesondert prüfen. Erfasst sind ausgewählte Pflichten.",
      "Deveres da SB26-189 a partir de 2027-01-01. As regras adotadas entram em vigor em 2027-01-14. Verifique separadamente a presunção relativa de influência relevante das regras 6.2–6.3 e os registros da cadeia de fornecedores da regra 4.2. A análise cobre deveres selecionados.",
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
      "Check a possible prohibited practice before use. Review the image sources, consequences of scoring or purpose of emotion inference with a qualified reviewer under Article 5. Confirm each condition and any narrow exception.",
      "Vor dem Einsatz ein mögliches Verbot prüfen. Klären Sie Bildquellen, Folgen der Bewertung oder Zweck der Emotionserkennung nach Artikel 5. Lassen Sie Voraussetzungen und enge Ausnahmen rechtlich prüfen.",
      "Confira uma possível proibição antes do uso. Revise fontes de imagens, consequências da pontuação ou finalidade da inferência de emoções com um especialista. Confira cada condição e exceção restrita do artigo 5.º.",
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
    documentation: [
      "Before relying on Article 6(3), document why this Annex III use qualifies for an exception under Article 6(4) before market placement or use. Check profiling and significant risk again.",
      "Bevor Sie Artikel 6 Absatz 3 anwenden, prüfen Sie Profiling und erhebliches Risiko erneut. Dokumentieren Sie die Ausnahme für diesen Einsatz aus Anhang III vor Inverkehrbringen oder Inbetriebnahme nach Artikel 6 Absatz 4.",
      "Antes de usar a exceção do artigo 6.º, n.º 3, confira perfilamento e risco significativo. Documente a avaliação deste uso do anexo III antes de colocar no mercado ou em serviço, conforme o n.º 4.",
    ],
    faces: [
      "Check Article 5(1)(e) before collecting more images. Verify the sources, whether collection is untargeted and how images enter the recognition database. Seek legal review before continuing this use.",
      "Vor weiteren Sammlungen Artikel 5 Absatz 1 Buchstabe e prüfen. Klären Sie Quellen, ungezielte Sammlung und Aufnahme in die Gesichtserkennungsdatenbank. Lassen Sie diesen Einsatz vor Fortsetzung rechtlich prüfen.",
      "Confira o artigo 5.º, n.º 1, alínea e antes de coletar mais imagens. Verifique as fontes, se a coleta é indiscriminada e como as imagens entram na base de reconhecimento. Peça análise jurídica antes de continuar o uso.",
    ],
    product: [
      "Check the product legislation and mandatory third-party assessment with the conformity lead. Article 6(1) can cover the product itself or its safety component. Check Section B limits separately.",
      "Prüfen Sie Produktrecht und vorgeschriebene Drittprüfung mit der Konformitätsstelle. Artikel 6 Absatz 1 kann das Produkt selbst oder sein Sicherheitsbauteil erfassen. Grenzen von Abschnitt B gesondert prüfen.",
      "Confira a legislação do produto e a avaliação obrigatória por terceiros. O artigo 6.º, n.º 1 pode abranger o próprio produto ou seu componente de segurança. Verifique os limites da seção B.",
    ],
    output: [
      "Trace one fictional output to its audience. Check provider marking and deployer disclosure separately under Article 50(2)–(4). Verify the exceptions for that specific use.",
      "Verfolgen Sie eine Testausgabe bis zum Publikum. Kennzeichnung durch Anbieter und Offenlegung durch Betreiber nach Artikel 50 Absätze 2–4 sowie Ausnahmen getrennt prüfen.",
      "Acompanhe uma saída fictícia até seu público. Verifique em separado marcação pelo fornecedor, divulgação por quem usa o sistema e exceções do artigo 50.º, n.º 2–4.",
    ],
    safety: [
      "Check training compute, frontier technology and widespread risk together with engineering under Decree Article 24. Review Article 32 safety and filing duties even before a service is offered.",
      "Prüfen Sie Trainingsaufwand, Spitzentechnologie und weitreichendes Risiko zusammen nach Artikel 24 der Verordnung. Sicherheits- und Vorlagepflichten nach Artikel 32 auch vor einem Angebot prüfen.",
      "Confira em conjunto computação de treino, tecnologia de ponta e risco amplo pelo artigo 24 do Decreto. Analise segurança e envio de documentos do artigo 32 mesmo antes de oferecer um serviço.",
    ],
    consumer: [
      "Check the person’s connection to Colorado, including employment and job applications, under § 6-1-1701(4). Confirm which decision and person the assessment concerns.",
      "Prüfen Sie den Bezug der Person zu Colorado einschließlich Beschäftigung und Bewerbungen nach § 6-1-1701(4). Klären Sie Person und Entscheidung.",
      "Confira o vínculo da pessoa com o Colorado, incluindo emprego e candidatura, pelo § 6-1-1701(4). Confirme a pessoa e a decisão analisadas.",
    ],
    records: [
      "Ask the supplier for its documentation and a record of what reaches downstream users. Rule 4.2 matters when covered technology is integrated and offered onward.",
      "Fordern Sie Unterlagen des Lieferanten und Weitergabenachweise an. Regel 4.2 betrifft die Integration und Weitergabe erfasster Technik.",
      "Peça ao fornecedor a documentação e o registro do que chega aos próximos usuários. A regra 4.2 importa ao integrar e oferecer tecnologia abrangida.",
    ],
  };

  // Optional checks are editable from the report. Missing answers stay absent.
  // Their IDs, independent of translation and group order, are the model facts.
  const TOPICS = {
    eu: [
      ["Art. 5(1)(e)", ["Facial image collection", "Sammlung von Gesichtsbildern", "Coleta de imagens faciais"],
        ["Check how images enter the database. One-to-one login alone is different.",
         "Prüfen Sie die Bildquellen. Eine reine Identitätsprüfung beim Login ist ein anderer Vorgang.",
         "Confira como as imagens entram na base. Apenas verificar a identidade no login é outro processo."], {
          eu_facial_database: [
            "Does the system create or expand a facial recognition database?",
            "Erstellt oder erweitert das System eine Datenbank zur Gesichtserkennung?",
            "O sistema cria ou amplia uma base de reconhecimento facial?"],
          eu_untargeted_scraping: [
            "Does it do so by indiscriminately scraping facial images from the internet or CCTV footage?",
            "Sammelt es dazu ungezielt Gesichtsbilder aus dem Internet oder aus Videoüberwachung?",
            "Para isso, coleta indiscriminadamente imagens faciais da internet ou de câmeras de vigilância?"],
        }],
      ["Art. 5(1)(c)", ["Social evaluation over time", "Soziale Bewertung im Zeitverlauf", "Avaliação social ao longo do tempo"],
        ["Also answer the main question on social evaluation over time. Trace the score to its consequences.",
         "Beantworten Sie auch die Hauptfrage zur sozialen Bewertung über einen Zeitraum. Prüfen Sie die Folgen der Bewertung.",
         "Responda também à pergunta principal sobre avaliação social ao longo do tempo. Confira as consequências da nota."], {
          eu_social_detriment_unrelated_or_unjustified: [
            "Does the score lead to worse treatment in an unrelated context, or treatment unjustified or disproportionate to the behaviour or its gravity?",
            "Führt der Wert in einem sachfremden Zusammenhang zu Nachteilen oder sind diese angesichts des Verhaltens oder seiner Schwere ungerechtfertigt oder unverhältnismäßig?",
            "A nota causa tratamento desfavorável em contexto sem relação com a coleta ou tratamento injustificado ou desproporcional à conduta ou à sua gravidade?"],
        }],
      ["Art. 5(1)(f)", ["Emotion inference in employment or education", "Emotionserkennung bei Arbeit oder Bildung", "Inferência de emoções no trabalho ou na educação"],
        ["Check the intended purpose and actual use. A productivity target alone does not establish the exception.",
         "Prüfen Sie Zweck und Einsatz. Ein Produktivitätsziel allein begründet keine Ausnahme.",
         "Confira a finalidade e o uso real. Uma meta de produtividade por si só não justifica a exceção."], {
          eu_emotion_medical_or_safety_reason: [
            "Is this emotion inference intended for medical or safety reasons?",
            "Ist diese Emotionserkennung für medizinische oder Sicherheitszwecke bestimmt?",
            "A inferência de emoções se destina a fins médicos ou de segurança?"],
        }],
      ["Art. 6(1)", ["Regulated products", "Regulierte Produkte", "Produtos regulados"],
        ["Check the product law in Annex I and the required conformity procedure. Section B has limited application under Article 2(2).",
         "Prüfen Sie Produktrecht in Anhang I und vorgeschriebenes Konformitätsverfahren. Für Abschnitt B gilt Artikel 2 Absatz 2.",
         "Confira a legislação do anexo I e o procedimento obrigatório de conformidade. A seção B tem aplicação limitada pelo artigo 2.º, n.º 2."], {
          eu_annex_i_section_a_product: [
            "Does Annex I section A legislation cover the product, for example as a medical device?",
            "Fällt das Produkt etwa als Medizinprodukt unter eine Vorschrift in Anhang I Abschnitt A?",
            "Uma norma do anexo I, seção A, abrange o produto, por exemplo como dispositivo médico?"],
          eu_annex_i_section_b_product: [
            "Does Annex I section B legislation cover the product, for example as a motor vehicle?",
            "Fällt das Produkt etwa als Kraftfahrzeug unter eine Vorschrift in Anhang I Abschnitt B?",
            "Uma norma do anexo I, seção B, abrange o produto, por exemplo como veículo automotor?"],
          eu_itself_product: [
            "Is the AI system itself the regulated product?",
            "Ist das KI-System selbst das regulierte Produkt?",
            "O próprio sistema de IA é o produto regulado?"],
          eu_safety_component: [
            "Is this a safety component, including where AI failure would endanger health and safety?",
            "Ist die KI ein Sicherheitsbauteil, auch weil ein Ausfall Gesundheit und Sicherheit gefährden würde?",
            "A IA é um componente de segurança, inclusive se uma falha colocar saúde e segurança em risco?"],
          eu_third_party_assessment_required: [
            "Does the law require third-party conformity assessment before sale or use, beyond checks solely unrelated to health and safety?",
            "Ist vor Inverkehrbringen oder Inbetriebnahme eine Konformitätsbewertung durch Dritte nötig, die auch Gesundheit oder Sicherheit betrifft?",
            "Antes da colocação no mercado ou em serviço, a lei exige avaliação de conformidade por terceiros que também trate de saúde ou segurança?"],
        }],
      ["Art. 50(1)", ["Chatbots and direct interaction", "Chatbots und direkte Interaktion", "Chatbots e interação direta"],
        ["For providers. Check the first interaction in context. A public crime reporting tool can still require notice.",
         "Für Anbieter. Prüfen Sie den ersten Kontakt im Kontext. Bei öffentlichen Meldewegen für Straftaten kann die Hinweispflicht bestehen bleiben.",
         "Para fornecedores. Confira o primeiro contato em contexto. Canais públicos de denúncia de crimes ainda podem exigir aviso."], {
          eu_direct_interaction: [
            "Is the AI system designed to interact directly with people?",
            "Soll das KI-System direkt mit Menschen interagieren?",
            "O sistema de IA foi concebido para interagir diretamente com pessoas?"],
          eu_interaction_obvious: [
            "Would a reasonably informed, observant and careful person clearly recognise they are interacting with AI here?",
            "Wäre es hier für eine angemessen informierte, aufmerksame und verständige Person offensichtlich, dass sie mit KI interagiert?",
            "Seria óbvio para uma pessoa razoavelmente informada, atenta e prudente que está interagindo com IA nesse contexto?"],
          eu_50_1_criminal_law_exception: [
            "Does the law authorise this system to detect, prevent, investigate or prosecute crimes with appropriate safeguards for others?",
            "Ist das System mit angemessenem Schutz Dritter gesetzlich zur Erkennung, Verhütung, Aufklärung oder Verfolgung von Straftaten zugelassen?",
            "A lei autoriza o sistema a detectar, prevenir, investigar ou processar crimes com garantias adequadas para terceiros?"],
          eu_50_1_public_crime_reporting: [
            "Is the system available to the public to report crimes?",
            "Kann die Öffentlichkeit damit Straftaten melden?",
            "O público pode usar o sistema para denunciar crimes?"],
        }],
      ["Art. 50(2)", ["Synthetic content marking", "Kennzeichnung synthetischer Inhalte", "Marcação de conteúdo sintético"],
        ["For providers. Check each feature separately. Either editing exception may apply to the relevant output.",
         "Für Anbieter. Prüfen Sie jede Funktion einzeln. Jede der beiden Ausnahmen zur Bearbeitung kann eigenständig greifen.",
         "Para fornecedores. Avalie cada função em separado. Cada exceção de edição pode se aplicar por si só."], {
          eu_generates_synthetic_content: [
            "Does it generate synthetic audio, images, video or text?",
            "Erzeugt es synthetische Audio-, Bild-, Video- oder Textinhalte?",
            "O sistema gera áudio, imagem, vídeo ou texto sintético?"],
          eu_standard_editing_assistance_only: [
            "Is its function here limited to assistance with standard editing?",
            "Unterstützt diese Funktion nur die übliche Bearbeitung?",
            "A função se limita a ajudar na edição comum?"],
          eu_no_substantial_change: [
            "Does the feature leave both the input data and their meaning substantially unchanged?",
            "Bleiben die Eingabedaten und ihre Bedeutung im Wesentlichen unverändert?",
            "Os dados de entrada e seu significado permanecem essencialmente inalterados?"],
          eu_50_2_criminal_law_exception: [
            "Is this generation legally authorised to detect, prevent, investigate or prosecute crimes?",
            "Ist die Erzeugung gesetzlich zur Erkennung, Verhütung, Aufklärung oder Verfolgung von Straftaten zugelassen?",
            "A lei autoriza essa geração para detectar, prevenir, investigar ou processar crimes?"],
        }],
      ["Art. 50(3)", ["Emotion and biometric notices", "Hinweise zu Emotionen und Biometrie", "Avisos de emoções e biometria"],
        ["For deployers. Also check Article 5 prohibitions and the applicable data protection rules.",
         "Für Betreiber. Prüfen Sie auch Verbote nach Artikel 5 und geltenden Datenschutz.",
         "Para quem usa o sistema. Confira também as proibições do artigo 5.º e as normas de proteção de dados."], {
          eu_emotion_recognition: [
            "Does it infer emotions or intentions from biometric data?",
            "Leitet das System Emotionen oder Absichten aus biometrischen Daten ab?",
            "O sistema infere emoções ou intenções com base em dados biométricos?"],
          eu_biometric_categorisation: [
            "Does it assign people to categories based on biometric data as defined in Article 3(40)?",
            "Ordnet es Personen anhand biometrischer Daten nach Artikel 3 Nummer 40 Kategorien zu?",
            "Classifica pessoas a partir de dados biométricos conforme o artigo 3.º, ponto 40?"],
          eu_50_3_persons_exposed: [
            "Are people exposed to this recognition or categorisation?",
            "Sind Menschen dieser Erkennung oder Kategorisierung ausgesetzt?",
            "Há pessoas expostas a esse reconhecimento ou classificação?"],
          eu_50_3_criminal_law_exception: [
            "Does EU-compliant law permit this use to detect, prevent or investigate crimes with safeguards for third parties?",
            "Erlaubt das Recht im Einklang mit EU-Recht diesen Einsatz zur Erkennung, Verhütung oder Ermittlung von Straftaten mit Schutz Dritter?",
            "A lei, em conformidade com a UE, permite esse uso para detectar, prevenir ou investigar crimes com garantias para terceiros?"],
        }],
      ["Art. 50(4)", ["Deepfakes and published text", "Deepfakes und veröffentlichte Texte", "Deepfakes e textos publicados"],
        ["For deployers. Editorial review concerns text. Artistic works can have different disclosure methods.",
         "Für Betreiber. Die redaktionelle Prüfung betrifft Text. Für Kunstwerke kann die Art des Hinweises abweichen.",
         "Para quem usa o sistema. Revisão editorial se refere a textos. A forma de divulgação pode variar em obras artísticas."], {
          eu_deepfake_content: [
            "Does it create or alter images, audio or video of real people, places, objects, organisations or events that could falsely appear authentic?",
            "Erzeugt oder verändert es Bild, Ton oder Video mit Bezug zu echten Personen, Orten, Objekten, Einrichtungen oder Ereignissen, die fälschlich echt wirken?",
            "Cria ou altera imagem, áudio ou vídeo de pessoas, lugares, objetos, entidades ou eventos reais com aparência enganosa de autenticidade?"],
          eu_public_interest_text: [
            "Is AI-generated or altered text published to inform the public on matters of public interest?",
            "Wird KI-generierter oder veränderter Text zur Information über Themen von öffentlichem Interesse veröffentlicht?",
            "O texto gerado ou alterado por IA é publicado para informar o público sobre assuntos de interesse público?"],
          eu_human_review_or_editorial_control: [
            "Has the text undergone human review or editorial control AND does a person or organisation hold editorial responsibility for publication?",
            "Gab es eine menschliche Prüfung oder redaktionelle Kontrolle UND trägt eine Person oder Organisation die redaktionelle Verantwortung für die Veröffentlichung?",
            "O texto passou por revisão humana ou controle editorial E uma pessoa ou organização assume a responsabilidade editorial pela publicação?"],
          eu_50_4_criminal_law_exception: [
            "Does the law authorise this use to detect, prevent, investigate or prosecute crimes?",
            "Ist dieser Einsatz gesetzlich zur Erkennung, Verhütung, Aufklärung oder Verfolgung von Straftaten zugelassen?",
            "A lei autoriza esse uso para detectar, prevenir, investigar ou processar crimes?"],
        }],
    ],
    kr: [
      ["Art. 31", ["Notice and labelling exceptions", "Ausnahmen von Hinweis und Kennzeichnung", "Exceções de aviso e marcação"],
        ["Check Decree Article 23(4) separately for each duty. Obvious AI use, operator-only internal use or a specified case may qualify in whole or part. Answer yes only for a confirmed full exception to this duty. If partial or unclear, choose unsure.",
         "Prüfen Sie Artikel 23 Absatz 4 der Verordnung je Pflicht. Offensichtliche KI, rein interner Einsatz oder festgelegte Fälle können ganz oder teilweise befreit sein. Ja nur bei bestätigter voller Ausnahme für diese Pflicht. Bei Teilbefreiung oder Zweifeln unsicher wählen.",
         "Confira o artigo 23, § 4º do Decreto por dever. Uso evidente de IA, uso interno exclusivo do operador ou caso especificado podem gerar exceção total ou parcial. Marque sim só para exceção total confirmada desse dever. Se parcial ou incerta, indique dúvida."], {
          kr_notice_exception: [
            "Is the advance notice duty fully excepted for this use under Article 31(1)?",
            "Entfällt der Vorabhinweis nach Artikel 31 Absatz 1 für diesen Einsatz vollständig?",
            "Há exceção total ao aviso prévio do artigo 31, § 1º para esse uso?"],
          kr_marking_exception: [
            "Is the generative output labelling duty fully excepted under Article 31(2)?",
            "Entfällt die Kennzeichnung generativer Ausgaben nach Artikel 31 Absatz 2 vollständig?",
            "Há exceção total à marcação de resultados de IA generativa do artigo 31, § 2º?"],
          kr_media_exception: [
            "Is the clear disclosure duty for realistic synthetic media fully excepted under Article 31(3)?",
            "Entfällt der deutliche Hinweis bei realistischen synthetischen Medien nach Artikel 31 Absatz 3 vollständig?",
            "Há exceção total ao aviso claro sobre mídia sintética realista do artigo 31, § 3º?"],
        }],
    ],
    co: [],
  };

  function specificQuestions(j, locale) {
    const idx = /^de/i.test(locale) ? 1 : /^pt/i.test(locale) ? 2 : 0;
    return TOPICS[j].flatMap(([article, title, help, items]) =>
      Object.entries(items).map(([id, text]) => ({
        id, article, title: title[idx], help: help[idx], text: text[idx],
      })));
  }

  // Scope can shorten the trace. Use the model's main-question conditions
  // for review only. An answer about an exception cannot establish the use.
  function mainReports(j, answers) {
    if (j !== "eu") return () => false;
    const specific = new Set(TOPICS.eu.flatMap(topic => Object.keys(topic[3])));
    const reported = new Set(Object.keys(answers)
      .filter(id => answers[id] === "yes" && !specific.has(id))
      .flatMap(id => root.RegulaDecisionAdapters.factIdsForQuestion(j, id)));
    return ruleId => root.RegulaDecisionModel.jurisdictions.eu.rules.some(rule =>
      rule.id === ruleId && rule.all.some(c => c.is === "yes" && reported.has(c.fact)));
  }

  function plan(result, answers, reported = mainReports(result.jurisdiction, answers)) {
    const j = result.jurisdiction;
    const yes = id => answers[id] === "yes";
    const open = id => !["yes", "no", "both"].includes(answers[id]);
    const scope = { eu: "deployment_eu", kr: "kr_scope", co: "co_scope" }[j];
    const gate = { eu: "is_ai_system", kr: "kr_is_ai_system", co: "co_consumer" }[j];
    const emotion = reported("eu_prohibited_5_1_f");
    const practice = j === "eu" && (
      (emotion && !yes("eu_emotion_medical_or_safety_reason")) ||
      (reported("eu_prohibited_5_1_c") && answers.eu_social_detriment_unrelated_or_unjustified !== "no") ||
      (yes("eu_facial_database") && answers.eu_untargeted_scraping !== "no"));
    const signals = {
      eu: ["role_provider", "role_deployer", "public_facing",
        "eu_emotion_recognition", "eu_biometric_categorisation", "eu_direct_interaction",
        "eu_generates_synthetic_content"],
      kr: ["kr_generative", "kr_virtual_media", "kr_high_impact_domain"],
      co: [],
    };
    const conflict = result.evidence_completeness.contradictory_fact_count > 0 ||
      (answers[gate] === "no" && (emotion || practice || signals[j].some(yes))) ||
      ((emotion || yes("eu_emotion_recognition") || yes("eu_biometric_categorisation")) &&
        answers.biometric_data === "no") || (emotion && answers.eu_emotion_recognition === "no");
    const tasks = [];
    if (conflict) tasks.push("conflict");
    if (practice ||
        (result.indications || []).some(i => i.classification === "prohibited_practice_candidate")) {
      tasks.push(yes("eu_facial_database") && answers.eu_untargeted_scraping !== "no" ? "faces" : "practice");
    }
    if (!yes(scope) || (j === "co" && !yes("co_doing_business"))) tasks.push("scope");
    if (!yes(gate) && !conflict) tasks.push(j === "co" ? "consumer" : "definition");
    if (j === "kr" && !yes("kr_operator")) tasks.push("operator");
    if (!conflict && yes(scope) && yes(gate) &&
        (j !== "kr" || yes("kr_operator")) && (j !== "co" || yes("co_doing_business"))) {
      if (j === "eu") {
        const exempt = yes("affected_domain") && yes("role_provider") &&
          result.decision_trace.some(r => r.predicate_id === "eu_high_risk_annex_iii" && r.state === "false");
        if (yes("eu_annex_i_section_a_product") || yes("eu_annex_i_section_b_product")) tasks.push("product");
        if (exempt) tasks.push("documentation");
        else if (yes("affected_domain") || yes("autonomous_decisions")) tasks.push("domain");
        if (["eu_generates_synthetic_content", "eu_emotion_recognition", "eu_biometric_categorisation",
          "eu_deepfake_content", "eu_public_interest_text"].some(yes)) tasks.push("output");
        if (open("role_provider") || open("role_deployer") ||
            (!yes("role_provider") && !yes("role_deployer"))) tasks.push("role");
        if (yes("public_facing") || yes("eu_direct_interaction")) tasks.push("interaction", "data");
        if (open("affected_domain") || !tasks.length) tasks.push("purpose");
      } else if (j === "kr") {
        if (yes("kr_training_compute") && answers.kr_frontier_technology !== "no" &&
            answers.kr_widespread_impact !== "no") tasks.push("safety");
        if (yes("kr_virtual_media") || (yes("kr_provides") && (yes("kr_generative") ||
            (yes("kr_high_impact_domain") && yes("kr_significant_impact"))))) tasks.push("notice");
        if (answers.kr_provides !== "no") tasks.push("kr");
        if (!tasks.length) tasks.push("operator");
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
    const specific = specificQuestions(result.jurisdiction, lang).map(q => ({
      ...q, question: q.text, answer: raw[q.id] || null, facts: [q.id],
    }));
    // Only suggest a specialist topic the person has raised. The kernel
    // further restricts candidates to live dependencies of open rules.
    const reported = mainReports(result.jurisdiction, raw);
    const started = new Set(specific.filter(q => q.answer).map(q => q.article));
    const follow = specific.filter(q => started.has(q.article) ||
      (q.id === "kr_media_exception" && raw.kr_virtual_media === "yes") ||
      (q.article === "Art. 31" && raw.kr_provides === "yes" &&
        (raw.kr_generative === "yes" ||
          (raw.kr_high_impact_domain === "yes" && raw.kr_significant_impact === "yes"))) ||
      (q.article === "Art. 5(1)(c)" && reported("eu_prohibited_5_1_c")) ||
      (q.article === "Art. 5(1)(f)" && reported("eu_prohibited_5_1_f")) ||
      (q.id === "eu_direct_interaction" && raw.public_facing === "yes"));
    const tasks = plan(result, raw, reported);
    const a = options.copy && options.copy.answers;
    if (a) {
      for (const row of [...answers, ...specific]) {
        if (row.id === "co_role" && ["yes", "no"].includes(row.answer)) {
          row.label = row.answer === "yes" ? options.copy.developer : options.copy.deployer;
        } else if (row.answer === "both") row.label = options.copy.both;
        else row.label = row.answer === "not_applicable" ? a.notApplicable : a[row.answer] || null;
      }
    }
    return {
      jurisdiction: result.jurisdiction, locale: options.locale, legacy: Boolean(options.legacy),
      answers, specific, counts, evidence: evidence(result, answers), conflict: tasks[0] === "conflict",
      actions: tasks.map(k => ACTIONS[k][idx]),
      next_question: tasks[0] === "conflict" ? null : nextQuestion(result, [...answers, ...follow], raw),
      interaction_reported: raw.public_facing === "yes" && result.decision_trace.some(r =>
        r.predicate_id === "eu_transparency_direct_interaction" && r.state === "unresolved"),
      model_retrieved: root.RegulaDecisionModel.retrieved_on,
      selected_sources_checked: "2026-12-25", sources: SOURCES[result.jurisdiction],
      limitations: NOTES[result.jurisdiction][idx],
    };
  }

  root.RegulaReview = { review, plan, specificQuestions };
})(typeof globalThis !== "undefined" ? globalThis : this);
