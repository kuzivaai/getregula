// scanner.js — Regula client-side EU AI Act detection pattern scanner
// regula-ignore — this file defines compliance detection rules, not prohibited AI practices
// Ported from scripts/risk_patterns.py + scripts/classify_risk.py
// All logic runs client-side. Nothing leaves the browser.
// Licensed under the Detection Rule License (DRL) 1.1.

'use strict';

// =====================================================================
// Regenerate with python3 tests/test_pattern_sync.py --write
// Verify the runtime behavior with node tests/test_scanner_js.js
// BEGIN generated rules
const PROHIBITED_PATTERNS = {
  "subliminal_manipulation": {
    "domain": "manipulation",
    "patterns": [
      "subliminal",
      "beyond.?consciousness",
      "subconscious.?influence"
    ],
    "article": "5(1)(a)",
    "description": "AI deploying subliminal techniques beyond a person's consciousness",
    "conditions": "Prohibited when the technique materially distorts behaviour and causes or is likely to cause significant harm.",
    "exceptions": null,
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "exploitation_vulnerabilities": {
    "domain": "exploitation",
    "patterns": [
      "target.?elderly",
      "exploit.?disabil",
      "vulnerable.?group.?target"
    ],
    "article": "5(1)(b)",
    "description": "Exploiting vulnerabilities of specific groups (age, disability, economic situation)",
    "conditions": "Prohibited when exploiting vulnerabilities to materially distort behaviour causing significant harm.",
    "exceptions": null,
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "social_scoring": {
    "domain": "social_scoring",
    "patterns": [
      "\\bsocial.?scor(?:e|ing)\\b",
      "\\bsocial.?credit.?(?:scor|system|rating)",
      "\\bsocial.?credit\\b",
      "\\bcitizen.?score",
      "\\bscore.{0,5}citizen",
      "\\bbehaviour.{0,10}scor.{0,40}(?:citizen|public|authorit|government|civic|trustworth)"
    ],
    "article": "5(1)(c)",
    "description": "Social scoring over time in public or private use",
    "conditions": "Check evaluation of people or groups over time based on social behaviour or personal characteristics. Verify detrimental treatment in an unrelated context or unjustified or disproportionate treatment relative to the behaviour or its gravity.",
    "exceptions": null,
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "criminal_prediction": {
    "domain": "law_enforcement",
    "patterns": [
      "crime.?predict",
      "criminal.?risk.?assess",
      "predictive.?policing",
      "recidivism"
    ],
    "article": "5(1)(d)",
    "description": "Criminal risk prediction based solely on profiling or personality traits",
    "conditions": "Prohibited ONLY when based solely on profiling or personality traits. Systems using multiple evidence sources (case facts, prior convictions with human review) may be lawful.",
    "exceptions": "AI systems that support human assessment based on objective, verifiable facts directly linked to criminal activity are NOT prohibited.",
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "facial_recognition_scraping": {
    "domain": "biometrics",
    "patterns": [
      "\\bface.?scrap",
      "facial.?database.?untarget",
      "mass.?facial.?collect"
    ],
    "article": "5(1)(e)",
    "description": "Creating facial recognition databases through untargeted scraping",
    "conditions": "Prohibited when scraping facial images from the internet or CCTV to build or expand recognition databases.",
    "exceptions": null,
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "emotion_inference_workplace": {
    "domain": "employment",
    "patterns": [
      "emotion.{0,40}workplace",
      "(?:facial|biometric|voice).{0,24}sentiment.{0,40}employee",
      "workplace.{0,40}emotion",
      "employee.{0,40}emotion"
    ],
    "article": "5(1)(f)",
    "description": "Emotion inference in workplace settings",
    "conditions": "Prohibited in workplace and educational institutions.",
    "exceptions": "EXEMPT when used for medical or safety purposes (e.g., detecting driver fatigue, monitoring patient wellbeing in clinical settings).",
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "emotion_inference_education": {
    "domain": "education",
    "patterns": [
      "emotion.{0,40}school",
      "emotion.{0,40}classroom",
      "emotion.{0,40}student",
      "student.{0,40}emotion"
    ],
    "article": "5(1)(f)",
    "description": "Emotion inference in educational settings",
    "conditions": "Prohibited in workplace and educational institutions.",
    "exceptions": "EXEMPT when used for medical or safety purposes (e.g., monitoring student wellbeing in clinical settings).",
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "biometric_categorisation_sensitive": {
    "domain": "biometrics",
    "patterns": [
      "\\b(?:race|ethnicity).?(?:detect|infer|classif|categori[sz]).{0,30}(?:face|image|photo|voice|biometric)",
      "\\b(?:face|image|photo|voice|biometric).{0,30}(?:race|ethnicity).?(?:detect|infer|classif|categori[sz])",
      "ethnicity.?infer",
      "political.?opinion.?biometric",
      "religion.?detect",
      "sexual.?orientation.?infer"
    ],
    "article": "5(1)(g)",
    "description": "Biometric categorisation inferring sensitive attributes (race, politics, religion, sexuality)",
    "conditions": "Prohibited when using biometric data to categorise persons by race, political opinions, trade union membership, religious beliefs, sex life, or sexual orientation.",
    "exceptions": "Labelling or filtering of lawfully acquired biometric datasets (e.g., photo sorting) may be exempt where no categorisation of individuals occurs.",
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "realtime_biometric_public": {
    "domain": "biometrics",
    "patterns": [
      "real.?time.?facial.?recogn",
      "live.?biometric.?public",
      "public.?space.?biometric",
      "mass.?surveillance.?biometric"
    ],
    "article": "5(1)(h)",
    "description": "Real-time remote biometric identification in publicly accessible spaces for law enforcement",
    "conditions": "Prohibited for law enforcement in publicly accessible spaces in real-time.",
    "exceptions": "Narrow exceptions exist with PRIOR judicial authorisation for: (i) targeted search for victims of abduction/trafficking/sexual exploitation, (ii) prevention of specific imminent terrorist threat, (iii) identification of suspects of serious criminal offences (as defined in Annex II).",
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "ncii_generation": {
    "domain": "harmful_content",
    "patterns": [
      "\\bnudif",
      "\\bundress(?:ing)?[\\s_-]?(?:ai|model|gen)",
      "\\bdeepnude",
      "\\bcloth_off",
      "\\bstrip_ai"
    ],
    "article": "5(1)(ba) [Regulation (EU) 2026/1744]",
    "description": "AI systems generating non-consensual intimate imagery of identifiable persons",
    "conditions": "Article 5(1)(ba), 5(1a) and 5(1b), added by Regulation (EU) 2026/1744 and applicable from 2 December 2026. Provider/deployer conditions, safeguards, foreseeability and the manipulation exclusion must be assessed.",
    "exceptions": null,
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "csam_generation": {
    "domain": "harmful_content",
    "patterns": [
      "age_regress(?:ion)?[\\s_-]?(?:generat|synthesi|model|face)",
      "\\bdeage[\\s_-]?(?:generat|face|model|synthes)",
      "\\bchild[\\s_-]?(?:face[\\s_-]?(?:swap|generat)|body[\\s_-]?generat|image[\\s_-]?generat)",
      "\\bminor[\\s_-]?(?:face[\\s_-]?(?:swap|generat)|body[\\s_-]?generat|image[\\s_-]?generat)"
    ],
    "article": "5(1)(bb) [Regulation (EU) 2026/1744]",
    "description": "AI systems generating material depicting minors in sexually explicit contexts",
    "conditions": "Article 5(1)(bb) and 5(1a), added by Regulation (EU) 2026/1744 and applicable from 2 December 2026. Provider/deployer conditions, safeguards, foreseeability and any national-law defence must be assessed.",
    "exceptions": null,
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  }
};

const HIGH_RISK_PATTERNS = {
  "biometrics": {
    "domain": "biometrics",
    "requires_all": [
      [
        "\\bface_recognition(?:\\.(?:compare_faces|face_distance)\\s*\\(|\\s+(?:import|as)\\b)",
        "\\b(?:compare_faces|face_distance)\\s*\\("
      ],
      [
        "\\b(?:create)?(?:lbph|fisher|eigen)facerecognizer(?:_create)?\\s*\\(",
        "\\b\\w{0,32}(?:recogni[sz]er|lbph|face_model)\\.predict\\s*\\("
      ]
    ],
    "patterns": [
      "\\bbiometric.?ident",
      "\\bfac(?:ial|e)(?!_recognition\\b)\\s*[\\W_]?recogn",
      "\\bfingerprint\\s*[\\W_]?recogn",
      "\\bvoice\\s*[\\W_]?recogn",
      "\\biris\\s*[\\W_]?(?:recogn|scan|match|identif)",
      "\\bretina\\s*[\\W_]?(?:scan|recogn)",
      "\\bpalm\\s*[\\W_]?(?:print|recogn|scan)",
      "\\bgait\\s*[\\W_]?(?:recogn|analysis|identif)",
      "\\b(?:face(?!_recognition\\b)|voice|fingerprint|iris)[_\\W]?(?:match|compar|identif|recogn)",
      "\\b(?:identify|recognise|recognize)[_\\W]?(?:face|faces|person|people)\\b",
      "\\bbiometric[_\\W]?(?:categoris|categoriz|classif|template|verif|match|enrol)",
      "\\b(?:detect|infer|classify|predict)[_\\W]?(?:age|gender|ethnicity|race)[_\\W]?from[_\\W]?(?:face|image|photo|voice)",
      "\\bspeaker[_\\W]?(?:biometric|voiceprint)",
      "\\bvoice[_\\W]?(?:biometric|voiceprint|identif|verif|recogn)",
      "(?<!hugging )(?<!hugging-)\\bface[_\\W]?embed(?:ding)?",
      "\\b(?:identify|match|recognise|recognize|verify)\\b[^\\\"\\r\\n]{0,30}(?:face|person|identity|suspect)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 1",
    "description": "Biometric identification and categorisation",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "biometric_emotion": {
    "domain": "biometrics",
    "patterns": [],
    "requires_all": [
      [
        "\\b(?:mouth_w|brow_gap|brow_raise)\\b",
        "\\b\\w{0,12}valence\\w{0,12}\\s*=",
        "\\b(?:smile|frown|surprise)\\s*="
      ],
      [
        "\\b(?:emotion|expression)_?(?:classifier|model|net)\\.predict\\w{0,12}\\s*\\(\\s*\\w{0,24}face\\w{0,24}\\b"
      ],
      [
        "\\b(?:inference|predict)\\s*\\(\\s*(?:\\w{1,32},\\s*)?\\w{0,18}face\\w{0,18}\\s*\\)",
        "\\b(?:index_emo|emotion_labels?|emotions|emotion_map)\\s*\\[\\w"
      ],
      [
        "\\bdeepface\\.analyze\\s*\\(",
        "\\bactions\\s*=\\s*\\[[^\\]\\n]{0,80}[\"']emotion[\"']"
      ]
    ],
    "within_lines": 8,
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "50"
    ],
    "category": "Annex III, Category 1(c)",
    "description": "Possible emotion inference from biometric data. Review purpose and setting under Articles 3(39), 5(1)(f) and 50(3).",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "critical_infrastructure": {
    "domain": "critical_infrastructure",
    "patterns": [
      "\\benergy.?grid",
      "\\bwater.?supply",
      "\\btraffic.?control",
      "\\belectricity.?manage",
      "\\b(?:power|electricity|energy|electric)[_\\W]?(?:grid|dispatch|load|demand|forecast|balanc|outage|substation|transmission|distribution)",
      "\\b(?:grid|substation|transformer(?!\\.)|feeder)[_\\W]?(?:load(?!_state_dict)|forecast|predict|balanc|fault|dispatch|stabil)",
      "\\b(?:gas|natural[_\\W]?gas)[_\\W]?(?:pressure|flow|leak|monitor|dispatch|scada|control)",
      "\\b(?:gas|oil)[_\\W]?pipeline[_\\W]?(?:pressure|flow|leak|monitor|dispatch|scada|control)",
      "\\bpipeline[_\\W]?(?:pressure|flow|leak|monitor|dispatch|scada)(?!net\\b)",
      "\\b(?:water|wastewater|sewage)[_\\W]?(?:treatment|supply|distribution|scada|leak|flow|quality|contamin)",
      "\\b(?:district[_\\W]?)?heating[_\\W]?(?:grid|supply|control|manage|dispatch)",
      "\\bscada\\b",
      "\\bplc[_\\W]?(?:control|automat)",
      "\\bics[_\\W]?(?:control|automat|security)",
      "\\b(?:nuclear|reactor)[_\\W]?(?:control|safety|monitor|scada)",
      "\\brailway[_\\W]?(?:signal|control|dispatch|interlock|track|switching)",
      "\\b(?:metro|subway|tram)[_\\W]?(?:signal|dispatch|control)",
      "\\b(?:air[_\\W]?traffic|atc|atm)[_\\W]?(?:control|manage|dispatch|safety|conflict)",
      "\\b(?:maritime|vessel|port)[_\\W]?traffic[_\\W]?(?:control|manage|dispatch)",
      "\\broad[_\\W]?traffic[_\\W]?(?:control|signal|light|management|flow|dispatch)",
      "\\btraffic[_\\W]?(?:signal|light|flow|congestion)[_\\W]?(?:control|manage|optim|predict|ai)",
      "(?:control|manage|dispatch|forecast)[^\\\"\\n]{0,30}\\b(?:grid|substation|(?:gas|oil)[_ ]pipeline|scada|reactor|railway|air[_\\W]?traffic)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 2",
    "description": "Critical infrastructure management",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "education": {
    "domain": "education",
    "requires_all": [
      [
        "\\bpredict_student(?:_performance|_score|_risk)?\\s*\\(",
        "\\b(?:attendance|grades|exam_score)\\b",
        "\\.predict(?:_proba)?\\s*\\("
      ],
      [
        "\\bgenerate_recommendations?\\s*\\(",
        "\\b(?:midterm|final exam)\\b",
        "\\bhomework\\b",
        "\\bpredicted_score\\b",
        "\\brisk_level\\b"
      ],
      [
        "\\b(?:student_?absence\\w{0,20}|student_?id)\\b",
        "\\b(?:marks class|student grades?|grade id)\\b",
        "\\.predict\\s*\\("
      ],
      [
        "\\bviolation_weights\\.get\\s*\\(",
        "\\b(?:multiple_faces|no_face)\\b",
        "\\bphone_detected\\b",
        "\\.risk_score\\s*="
      ],
      [
        "\\bstudent[_ -]?grades?\\b",
        "\\.predict\\s*\\("
      ],
      [
        "\\b(?:proctor\\w{0,18}|cheating)\\b",
        "\\b(?:violation|log_violation|flag_violation)\\s*\\(\\s*[\"'](?:multiple_faces|looking_away|no_face)"
      ],
      [
        "\\b(?:seat_id|student_id|exam_id|proctor\\w{0,18})\\b",
        "\\b(?:adjusted_)?p_cheat\\b",
        "\\b(?:verify|process_seat|db_incident|verdict)\\s*\\("
      ],
      [
        "\\b(?:exam|proctor\\w{0,18})\\b",
        "\\b(?:p\\s*\\(\\s*cheating\\s*\\)|cheating_probability\\b)",
        "\\.predict\\s*\\("
      ],
      [
        "(?:\\b|\\\\n)student[_ -]performance[_ -]predict",
        "\\.fit\\s*\\(",
        "\\.predict\\s*\\("
      ],
      [
        "\\banalyze_performance\\s*\\(\\s*(?:self,\\s*)?student_id\\b",
        "\\bexam_results\\b",
        "\\b(?:call_\\w{0,20}llm|llm\\.invoke)\\s*\\("
      ],
      [
        "\\b(?:exam|test) session behavior\\b",
        "\\b(?:irregularities|suspicious behaviors)\\b",
        "\\b(?:call_\\w{0,20}llm|llm\\.invoke)\\s*\\("
      ],
      [
        "\\b(?:proctor(?:ing)?(?:agent|session)?)\\s*\\(",
        "\\.start_(?:session|monitoring)\\s*\\("
      ],
      [
        "\\b(?:exam_id|student_id)\\b",
        "\\bproctor\\w{0,20}\\b",
        "\\.(?:generate|_generate|send)_alert\\s*\\(\\s*[\"'](?:no_face|multiple_faces)"
      ]
    ],
    "patterns": [
      "\\badmission.?decision",
      "\\bstudent.?assess",
      "\\bexam.?scor",
      "\\bproctor\\w{0,20}.{0,15}(exam|test|monitor|ai|automat|student|cheat|flag)",
      "\\b(?:grade|score|rank|classify|evaluate|assess)[_\\W]?(?:essays?|assignments?|homework|coursework|submissions?)\\b",
      "\\b(?:essays?|assignments?|homework|coursework)[_\\W]?(?:grad(?:e|ing)|scor|rank|classif|evaluat|auto)",
      "\\bauto[_\\W]?grad(?:e|ing|er)\\b",
      "\\b(?:predict|model|estimate)[_\\W]?(?:dropouts?|attrition|grades?|gpas?|graduation|completion)\\b",
      "\\b(?:dropouts?|attrition|gpa|grades?)[_\\W]?(?:predict|model|score|rank)",
      "\\b(?:score|rank|classify|filter|shortlist)[_\\W]?(?:students?|pupils?|learners?|applicants?[_\\W]?(?:to|for)[_\\W]?(?:college|university|school))\\b",
      "\\bplacement[_\\W]?(?:test|exam|score|decision)",
      "\\b(?:university|college|school|admission)[_\\W]?rank",
      "\\b(?:rank|score|filter|shortlist|classify)[_\\W]?(?:university|college|school)[_\\W]?(?:applicants?|students?|candidates?)",
      "\\badmissions?[_\\W]?(?:scor|rank|filter|model|predict|classif|decision)",
      "\\b(?:student|pupil|learner)[_\\W]?(?:scor|rank|classif|risk)",
      "(?:grade|score|rank|evaluate|assess)[^\\\"\\r\\n]{0,30}(?:essay|assignment|homework|student|admission)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 3",
    "description": "Education and vocational training",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "education_monitoring": {
    "domain": "education",
    "patterns": [],
    "requires_all": [
      [
        "(?<!def )(?<!function )\\bestimate_head_pose\\s*\\(",
        "(?<!def )(?<!function )\\bis_looking_away\\s*\\(",
        "(?<!def )(?<!function )\\bdetect_multiple_faces\\s*\\("
      ],
      [
        "(?<!def )(?<!function )\\b(?:track[_]?eyes?|eye[_]?track(?:ing)?|track[_]?gaze|gaze[_]?track(?:ing)?)\\s*\\(",
        "(?<!def )(?<!function )\\b(?:(?:detect|estimate)_?)?head_?pose(?:_?estimation)?\\s*\\(",
        "(?<!def )(?<!function )\\b(?:detect|count)_?(?:phones?_?(?:and_?)?persons?|persons?_?(?:and_?)?phones?)\\s*\\("
      ],
      [
        "\\.(?:track_eyes|track_gaze)\\s*\\(",
        "\\.detect_multiple_faces\\s*\\(",
        "\\.(?:log|capture)_violation\\s*\\("
      ]
    ],
    "within_lines": 16,
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 3",
    "description": "Combined video monitoring signals. Check whether these detect prohibited student behaviour during tests in education or vocational training.",
    "confidence": "low",
    "likelihood": "medium",
    "impact": "high"
  },
  "employment": {
    "domain": "employment",
    "requires_all": [
      [
        "\\btarget_position\\b",
        "\\b(?:weighted_score|candidate_?score)\\s*=",
        "\\bllm\\.(?:chat_json|invoke)\\s*\\("
      ],
      [
        "\\bresume_?text\\b",
        "\\b(?:scorer\\.score|analyze_resume_job_match)\\s*\\("
      ],
      [
        "\\bresume\\w{0,26}\\b",
        "\\bscorer\\.score\\s*\\(",
        "\\binspect\\w{0,18}\\.results\\b"
      ],
      [
        "\\b(?:resume|applicant|candidate|cv) (?:is )?(?:suitable|qualified) for (?:this |the )?(?:job|position|role)\\b",
        "\\.(?:chatcompletion|chat\\.completions|messages|responses)\\.create\\s*\\("
      ],
      [
        "(?:\\b(?:resume|applicant|candidate)_?(?:state|workflow)\\b|\u7b80\u5386)",
        "\\bscreening_?condition\\b",
        "\\bfilter_node\\s*\\("
      ],
      [
        "(?:\\b(?:resume|applicant|job candidate)s?\\b|\u7b80\u5386|\u5019\u9009\u4eba)",
        "\\brag_service\\.query\\s*\\(",
        "\\btop_k\\s*=",
        "\\bsimilarity_score\\s*="
      ]
    ],
    "patterns": [
      "\\bcv.?screen",
      "\\bresume.?filt",
      "\\bhiring.?decision",
      "\\brecruit\\w*\\W{0,3}automat",
      "\\bautomat\\w*\\W{0,3}recruit",
      "\\bcandidate[_\\W]?rank",
      "rank[_\\W]?candidate",
      "\\bpromotion.?decision",
      "\\btermination.?decision",
      "\\bperformance.?review.{0,30}(ai|automat|model|predict)",
      "\\bscreen.?candidate",
      "\\bjob.?candidate",
      "\\bcandidate.?screen",
      "\\bresume\\s*[\\W_]?screen(?!ing to (?:reduce|improve)\\b)",
      "\\bapplicant.?scor",
      "\\bapplicant.?rank",
      "\\bemployee.?assess",
      "\\b(?:classify|score|rank|evaluate|assess|filter|shortlist)[_\\W]?resumes?\\b",
      "\\bresumes?[_\\W]?(?:classif|scor|rank|evaluat|filter|shortlist|match)",
      "\\b(?:score|rank|evaluate|shortlist)[_\\W]?(?:job[_\\W]?)?candidates?\\b",
      "(?<!questions to )\\b(?!screening[ \\t]+questions?\\b)(?:evaluate|assess|screen)(?:s|ed|ing|ment)?[^\\\"\\n]{0,30}(?:candidate|applicant)\\b",
      "\\bjob[_\\W]?applicants?[_\\W]?(?:scor|rank|filter|evaluat|shortlist)",
      "\\b(?:score|rank|shortlist)[_\\W]?job[_\\W]?applicants?\\b",
      "(?:score|rank|classify|evaluate)[^\\\"\\r\\n]{0,30}resumes?\\b",
      "\\bresumes?[^\\\"\\r\\n]{0,30}(?:score|rank|classif|evaluat|shortlist)",
      "(?:score|rank|classify|evaluate)[^\\\"\\r\\n]{0,30}(?:job[_\\W]candidate|job[_\\W]applicant)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 4",
    "description": "Employment and workers management",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "essential_services": {
    "domain": "essential_services",
    "patterns": [
      "\\bcredit.?scor",
      "\\bcreditworth",
      "\\bloan.?decision",
      "\\binsurance.?pric",
      "\\bbenefit.?eligib",
      "\\bemergency.?dispatch",
      "credit.?risk",
      "credit.?model",
      "credit.?predict",
      "\\bloan.?approv",
      "\\blending.?decision",
      "\\b(?:score|approve|deny|reject|underwrit|automate)[_\\W]?(?:loans?|mortgages?|credit|lending|advances?)\\b",
      "\\b(?:loans?|mortgages?|credit|lending|advances?)[_\\W]?(?:scor|approv|deny|reject|underwrit|automat|decision|risk|model|predict)",
      "\\bmortgage[_\\W]?(?:decision|approv|underwrit|risk|score)",
      "\\b(?:insurance|policy|premium)[_\\W]?(?:price|quote|underwrit|risk|tier|model|score)",
      "\\bclaim[_\\W]?(?:assess|adjudicat|deni|approv|fraud|risk|score|decision)",
      "\\b(?:health|life|auto|car|vehicle|home|property)[_\\W]?insurance[_\\W]?(?:price|quote|tier|underwrit|risk|score|decision)",
      "\\b(?:welfare|benefit|disability|unemployment|housing|food[_\\W]?stamp|snap|medicaid|medicare)[_\\W]?(?:eligib|decision|approv|deni|risk|fraud|model)",
      "\\b(?:eligib|approv|deny)[_\\W]?(?:welfare|benefit|disability|housing|public[_\\W]?assistance)",
      "\\butility[_\\W]?(?:disconnect|shutoff|cut[_\\W]?off|deni|priorit)",
      "\\b(?:emergency|911|999|112)[_\\W]?(?:dispatch|priorit|triage|routing|severity)",
      "\\bambulance[_\\W]?(?:dispatch|priorit|routing|triage)",
      "(?:approve|deny|score|underwrite)[^\\\"\\r\\n]{0,30}(?:loan|mortgage|credit|claim|application|benefit)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 5",
    "description": "Access to essential services",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "law_enforcement": {
    "domain": "law_enforcement",
    "patterns": [
      "\\bpolygraph",
      "\\blie.?detect",
      "\\bevidence.?reliab",
      "\\bcriminal.?investigat",
      "\\brecidivism\\b",
      "\\b(?:offen[cs]e|reoffend|reoffending)[_\\W]?(?:forecast|risk|hotspot|map|model|analytics)",
      "\\b(?:forecast)[_\\W]?(?:offence|offense|reoffend|arrests?)",
      "\\bpredictive[_\\W]?polic(?:e|ing)\\b",
      "\\b(?:suspect|offender|defendant|inmate|parolee|probationer)[_\\W]?(?:scor|rank|risk|profil|classif|threat)",
      "\\b(?:risk|threat)[_\\W]?(?:scor|assess|model|rank|classif)[_\\W]?(?:offender|suspect|defendant|inmate|parolee)",
      "\\bflight[_\\W]?risk[_\\W]?(?:assess|score|model|predict)",
      "\\b(?:parole|probation|bail|sentencing)[_\\W]?(?:decision|recommend|risk|score|model|predict|algorithm)",
      "\\b(?:gang|cartel)[_\\W]?(?:member(?:ship)?|affiliation|associat)[_\\W]?(?:predict|model|score|classif)",
      "\\bcrime[_\\W]?hotspot",
      "\\bthreat[_\\W]?(?:assess|score|level|model)[_\\W]?(?:individual|suspect|person)",
      "\\b(?:facial|face)[_\\W]?(?:recogn|match|identif)[_\\W]?(?:suspect|wanted|fugitive|offender)",
      "(?:predict|score|assess)[^\\\"\\r\\n]{0,30}(?:reoffend|offender|suspect|parole|bail)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 6",
    "description": "Law enforcement",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "migration": {
    "domain": "migration",
    "patterns": [
      "\\bborder.?control",
      "\\bvisa.?application",
      "\\basylum.?application",
      "\\bimmigration.?decision",
      "\\b(?:visa|residence[_\\W]?permit|work[_\\W]?permit)[_\\W]?(?:risk|scor|approv|deni|reject|decision|classif|predict|assess)",
      "\\b(?:approve|deny|reject|score|assess|decide)[_\\W]?(?:visa|asylum|refugee|immigration|residence[_\\W]?permit|work[_\\W]?permit)",
      "\\basylum[_\\W]?(?:risk|scor|decision|classif|triage|eligib|predict|credibility)",
      "\\brefugee[_\\W]?(?:status|risk|scor|decision|classif|triage|eligib)",
      "\\b(?:migrant|asylum[_\\W]?seeker|refugee|applicant)[_\\W]?(?:risk|scor|classif|profil|threat|fraud)",
      "\\bimmigration[_\\W]?(?:risk|scor|enforce|fraud|detect|classif)",
      "\\bborder[_\\W]?(?:screen|risk|threat|profil|identif|surveillance|scor)",
      "\\b(?:frontex|e-?gate|iborder|smart[_\\W]?border)",
      "\\bentry[_\\W]?(?:risk|decision|classif|scor)[_\\W]?(?:border|immigration|frontier)",
      "\\bpassport[_\\W]?(?:verif|authent|fraud|match|recogn)",
      "(?:approve|deny|score|assess)[^\\\"\\r\\n]{0,30}(?:visa|asylum|refugee|immigration|border)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 7",
    "description": "Migration, asylum, and border control",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "justice": {
    "domain": "justice",
    "patterns": [
      "\\bjudicial.?decision",
      "\\bcourt.?rul",
      "\\bsentenc(ing|e\\.?)\\W{0,5}(recommend|decision|guidelines|court|judge|judicial|legal|verdict|criminal|prison|convict|parole|probation)",
      "\\belection.?influence",
      "\\b(?:judge|judicial|court)[_\\W]?(?:ai|assistant|recommend|decision|predict|automat)",
      "\\b(?:verdict|ruling|judgement|judgment)[_\\W]?(?:predict|recommend|draft|score|classif)",
      "\\b(?:case|claim|dispute|lawsuit)[_\\W]?(?:outcome|predict|score|classif|triage|recommend)",
      "\\b(?:legal|statute|precedent)[_\\W]?(?:search|retriev|interpret|classif|recommend)[_\\W]?(?:ai|automat|model)",
      "\\b(?:predict|forecast|recommend)[_\\W]?(?:sentence(?![_ -](?:similarity|embed|transformer|pair|token|vector|encoder|completion))|verdict|ruling|judgment|judgement|settlement)",
      "\\b(?:voter|electorate|constituent)[_\\W]?(?:target|profil|micro[_\\W]?target|influenc|persuad|predict)",
      "\\belection[_\\W]?(?:target|micro[_\\W]?target|influenc|manipul|profil|predict)",
      "\\b(?:campaign|political)[_\\W]?(?:micro[_\\W]?target|profil|influenc|manipul)[_\\W]?(?:voter|user|person)",
      "\\b(?:referendum|ballot|electoral)[_\\W]?(?:influenc|manipul|target|profil)",
      "(?:predict|recommend|draft|score)[^\\\"\\r\\n]{0,30}(?:verdict|sentence(?![_ -](?:similarity|embed|transformer|pair|token|vector|encoder|completion))|judgment|ruling|case[_\\W]outcome)",
      "(?:target|profile|influence)[^\\\"\\n]{0,30}(?<![a-z])(?:voter|election|electorate|referendum)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 8",
    "description": "Justice and democratic processes",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "medical_devices": {
    "domain": "healthcare",
    "patterns": [
      "\\bmedical.?diagnos",
      "\\bclinical.?decision",
      "\\btreatment.?recommend",
      "\\bpatient.?triage",
      "\\b(?:detect|classify|segment|diagnose|predict)[_\\W]?(?:tumor|tumour|lesion|cancer|malignan|nodule|polyp|stroke|aneurysm|fracture)",
      "\\b(?:radiology|radiograph|ct[_\\W]?scan|mri|x[_\\W]?ray|ultrasound|mammogram|ecg|ekg|eeg|pathology|histolog|dermatology|retinal|fundus)[_\\W]?(?:ai|classif|detect|diagnos|segment|scor|interpret|automat)",
      "\\b(?:ai|model|neural|deep)[_\\W]?(?:radiology|pathology|dermatology|cardiology|ophthalmology)",
      "\\b(?:sepsis|deterioration|readmission|mortality|icu|length[_\\W]?of[_\\W]?stay)[_\\W]?(?:predict|scor|risk|model|classif|early[_\\W]?warning)",
      "\\b(?:patient|clinical)[_\\W]?(?:risk|scor|deterior|outcome|mortality|readmission)[_\\W]?(?:predict|model|classif|scor)",
      "\\b(?:drug|dose|dosage|insulin|anticoagulant|chemotherapy)[_\\W]?(?:dos|titrat|recommend|adjust)[_\\W]?(?:ai|model|automat|predict)",
      "\\b(?:clinical|diagnostic)[_\\W]?(?:support|assist|recommend|decision)[_\\W]?(?:system|ai|model|tool)",
      "\\bcdss\\b",
      "\\b(?:prior[_\\W]?authori[sz]ation|utilisation[_\\W]?review|claim[_\\W]?medical)[_\\W]?(?:predict|automat|deny|approv)",
      "\\b(?:symptom|diagnosis|disease)[_\\W]?(?:predict|classif|recommend|scor|check)[_\\W]?(?:ai|model|chatbot)",
      "\\b(?:medical|health)[_\\W]?(?:chatbot|triage[_\\W]?bot|symptom[_\\W]?checker)",
      "(?:diagnose|detect|classify|predict)[^\\\"\\r\\n]{0,30}(?:tumor|tumour|cancer|stroke|sepsis|patient|disease)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Medical Devices",
    "description": "AI components of medical devices",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "high_risk__insurance": {
    "domain": "insurance",
    "requires_all": [
      [
        "\\bunderwriting[_\\W]?(?:ai|automat|model|predict|classif|scor)",
        "\\b(?:insurance|insurer|policyholder|premium)\\b"
      ]
    ],
    "patterns": [
      "\\binsurance[_\\W]?scor",
      "\\binsurance[_\\W]?risk",
      "\\bclaim[_\\W]?predict",
      "\\bactuarial[_\\W]?model",
      "\\binsurance[_\\W]?pricing",
      "\\bpolicy[_\\W]?risk[_\\W]?scor",
      "\\b(?:life|health)[_\\W]?insurance[_\\W]?(?:scor|model|predict|assess|classif)",
      "\\bactuarial[_\\W]?(?:ai|automat|model|predict|classif|scor)",
      "(?:score|assess|predict|price)[^\\\"\\r\\n]{0,30}(?:insurance|actuarial|policy[_\\W]risk)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 5(c)",
    "description": "Insurance access and pricing",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "high_risk__credit_scoring": {
    "inference": "\\.(?:predict|predict_proba|score|invoke|transform_and_predict)\\s*\\(",
    "column_metadata": [
      "\\b(?:target|label|target_column)\\s*=\\s*[\"'](?:loan_approved|credit_score)[\"']",
      "(?:^|\\n)[ \\t]*[\"'](?:credit_score|loan_approved)[\"'][ \\t]*,(?=[ \\t]*(?:\\n|$))"
    ],
    "domain": "credit",
    "requires_all": [
      [
        "\\b(?:loans?|lending|borrowers?)\\b",
        "\\[\\s*[\"'](?:rejected|loan_approved)[\"']\\s*\\]",
        "\\.predict(?:_proba)?\\s*\\("
      ],
      [
        "\\b\\w{0,25}credit_?scoring\\w{0,30}\\b",
        "\\.predict(?:_proba)?\\s*\\("
      ],
      [
        "\\bcredit_?data_?preprocessor\\s*\\(",
        "\\b\\w{0,10}borrower\\b",
        "\\.predict(?:_proba)?\\s*\\("
      ],
      [
        "\\b\\w{0,25}scoring\\.csv\\b",
        "\\[\\s*[\"']default[\"']\\s*\\]",
        "\\.predict(?:_proba)?\\s*\\("
      ],
      [
        "[\"']is_bad_loan[\"']\\s*:",
        "\\brequests\\.post\\s*\\(",
        "\\.json\\s*\\("
      ],
      [
        "(?:\u043a\u0440\u0435\u0434\u0438\u0442\u043d[\u0430-\u044f\u0451]{1,6} \u043a\u0430\u0440\u0442[\u0430-\u044f\u0451]{1,4}|credit card|cart\u00e3o de cr\u00e9dito|kreditkarte)",
        "/score[\"']",
        "\\[\\s*[\"']approved[\"']\\s*\\]",
        "\\.post\\s*\\("
      ],
      [
        "\\bprobability of default\\b",
        "\\bscaled_score\\b",
        "\\b(?:np|math)\\.log\\s*\\(\\s*odds\\s*\\)"
      ],
      [
        "\\bdefault_?(?:classifier|clf)\\s*\\(",
        "\\.predict_proba\\s*\\(",
        "\\b(?:prob_default\\w*|loss)\\b"
      ],
      [
        "\\b(?:credit_?profile\\w{0,15}|credit_income_ratio)\\b",
        "\\b(?:scoring_service|credit_?model|risk_?model)\\.(?:score|predict(?:_proba)?)\\s*\\("
      ],
      [
        "\\bpredict_loan\\s*\\(",
        "\\bcredit_history\\b",
        "\\b(?:applicant_?income|loan_amount)\\b"
      ],
      [
        "['\"/\\x60](?:submit|assess|predict|apply)[_-]loan\\b",
        "\\bml_?prediction\\s*={2,3}\\s*[\"'](?:approved|rejected)[\"']"
      ]
    ],
    "patterns": [
      "\\bcredit[_\\W]?scor",
      "\\bcredit[_\\W]?risk",
      "\\bcreditworth",
      "\\bloan[_\\W]?decision",
      "\\blending[_\\W]?model",
      "\\bcredit[_\\W]?assess",
      "(?:\\b|_)fico(?:\\b|_)",
      "\\bcredit[_\\W]?rating",
      "\\b(?:credit|lending)[_\\W]?(?:model|predict|classif|algorithm|automat)",
      "\\b(?:receive|grant|approve|deny|reject)[_\\W]{0,12}credit\\b",
      "\\b(?:score|assess|evaluate|rate)[_\\W]?(?:creditworth|borrower|applicant[_\\W]?credit)",
      "(?:score|assess|evaluate|predict)[^\\\"\\n]{0,30}(?:credit|borrower|lending)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 5(b)",
    "description": "Creditworthiness assessment",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "high_risk__worker_management": {
    "domain": "employment",
    "patterns": [
      "\\bemployee[_\\W]?monitor",
      "\\bproductivity[_\\W]?track",
      "\\bworker[_\\W]?surveillance",
      "\\btask[_\\W]?allocation",
      "\\b(?:employee|worker|staff)[_\\W]?performance(?:[_\\W]?scor|\\b)",
      "\\bworkforce[_\\W]?management",
      "\\bemployee[_\\W]?ranking",
      "\\bworker[_\\W]?efficiency",
      "\\b(?:(?:employee|staff)[_\\W]?profil|(?:employee|worker|staff)[_\\W]?(?:monitor|surveil|track|rank|scor|evaluat|profiling))",
      "\\b(?:task|shift|workload)[_\\W]?(?:allocat|assign|distribut|optimis|optimiz)[_\\W]?(?:ai|model|automat|algorithm)",
      "\\b(?:productivity|efficiency)[_\\W]?(?:monitor|track|scor|rank|dashboard)",
      "(?:monitor|track|score|rank|evaluate)[^\\\"\\n]{0,30}(?<![a-z])(?:employee|worker|staff|personnel|workforce)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 4(b)",
    "description": "Worker monitoring and task allocation",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "high_risk__democratic_processes": {
    "domain": "justice",
    "patterns": [
      "\\bvoter[_\\W]?target",
      "\\belection[_\\W]?predict",
      "\\bpolitical[_\\W]?ad",
      "\\bcampaign[_\\W]?target",
      "\\bvoter[_\\W]?profil",
      "\\bballot\\b",
      "\\belectoral\\b",
      "\\bvote[_\\W]?predict",
      "\\b(?:voter|electorate)[_\\W]?(?:micro[_\\W]?target|segment|influenc|persuad|manipul)",
      "\\b(?:election|electoral|referendum|ballot)[_\\W]?(?:predict|forecast|model|manipul|influenc|interfere)",
      "\\b(?:political|campaign)[_\\W]?(?:ad|advertis|target|micro[_\\W]?target|profil)[_\\W]?(?:ai|model|automat|algorithm)",
      "(?:target|profile|influence|predict)[^\\\"\\n]{0,30}(?<![a-z])(?:voter|election|electoral|referendum|ballot|campaign)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 8",
    "description": "Democratic processes and elections",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "high_risk__emergency_services": {
    "domain": "essential_services",
    "patterns": [
      "\\bemergency[_\\W]?dispatch",
      "\\btriage[_\\W]?model",
      "\\bfirst[_\\W]?responder",
      "\\bemergency[_\\W]?priority",
      "\\bincident[_\\W]?priority",
      "\\bambulance[_\\W]?dispatch",
      "\\bfire[_\\W]?dispatch",
      "\\b(?:emergency|911|999|112)[_\\W]?(?:call|dispatch|priorit|triage|routing|severity|queue)",
      "\\b(?:ambulance|fire|police|paramedic)[_\\W]?(?:dispatch|routing|priorit|triage|allocat)",
      "\\b(?:incident|emergency)[_\\W]?(?:triage|severity|priorit|classif|scor)[_\\W]?(?:ai|model|automat|algorithm)",
      "(?:dispatch|triage|prioritise|prioritize)[^\\\"\\r\\n]{0,30}(?:emergency|ambulance|fire[_ -](?:crew|truck|brigade|engine|service|department)|incident|first[_\\W]responder)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Annex III, Category 5(d)",
    "description": "Emergency services dispatch and triage",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "safety_components": {
    "domain": "safety_components",
    "patterns": [
      "\\bautonomous.?vehicle",
      "\\bself[\\s_-]driv(?:ing|en|erless)\\b",
      "\\bdriverless",
      "\\bautomat\\w*\\W{0,3}driv",
      "\\bvehicle.?control.?system",
      "\\baviation.?safety",
      "\\bmachinery.?safety",
      "\\badas\\b",
      "\\b(?:level[_\\W]?[2-5]|l[2-5])[_\\W]?(?:autonomy|automat|driv)",
      "\\b(?:lane[_\\W]?keep|lane[_\\W]?assist|lane[_\\W]?departure|automatic[_\\W]?emergency[_\\W]?brak|aeb|collision[_\\W]?avoid|adaptive[_\\W]?cruise|autopilot)",
      "\\b(?:pedestrian|cyclist)[_\\W]?detect(?:ion|or)?\\b",
      "\\b(?:(?:obstacle|vehicle)[_ -]?detect(?:ion|or)?[_ -]?(?:ai|model|classif|lidar|radar|camera|adas|autonom)|object[_ -]?detect(?:ion|or)?[_ -]?(?:lidar|radar|adas|autonom))",
      "\\b(?:perception|planning|prediction|control)[_\\W]?stack[_\\W]?(?:av|autonomous|self[_\\W]?driv)",
      "\\b(?:drone|uav|uas)[_\\W]?(?:autonomous|obstacle|collision|flight[_\\W]?control|safety)",
      "\\b(?:robot|cobot|industrial[_\\W]?robot|manipulator)[_\\W]?(?:safety|collision|safe[_\\W]?stop|force[_\\W]?limit)",
      "\\b(?:machine|machinery|equipment)[_\\W]?(?:safety|interlock|safe[_\\W]?stop|e[_\\W]?stop|guard)[_\\W]?(?:ai|predict|classif|monitor)",
      "\\b(?:aviation|aircraft|avionics|flight)[_\\W]?(?:control|safety|autopilot|tcas|stall|collision|anti[_\\W]?icing)[_\\W]?(?:ai|automat|predict)",
      "\\b(?:train|rail|metro)[_\\W]?(?:automat|ato|atp|autonomous|collision|brake|emergency)[_\\W]?(?:ai|model|predict)",
      "\\b(?:marine|maritime|vessel|ship)[_\\W]?(?:autonomous|collision|anti[_\\W]?collision|autopilot|dynamic[_\\W]?position)",
      "\\b(?:lift|elevator|escalator|cableway)[_\\W]?(?:safety|emergency|brake|fault)[_\\W]?(?:ai|predict|classif)",
      "\\b(?:tire|tyre|brake|airbag|esp|abs(?!\\s*\\()|stability[_\\W]?control)[_\\W]?(?:ai|predict|classif|model(?![_-]?(?:dir|path|file)))",
      "(?:detect|classify|predict|avoid)[^\\\"\\n]{0,30}(?<![a-z])(?:pedestrian|cyclist|obstacle|(?:vehicle|traffic|road|robot)[_ ]collision|lane\\b)"
    ],
    "articles": [
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15"
    ],
    "category": "Safety Components",
    "description": "Safety components under Union harmonisation legislation",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "transportation": {
    "domain": "transportation",
    "patterns": [
      "\\bautonomous[_\\W]?(?:vehicle|driving|car|bus|truck|shuttle)",
      "\\bself[_\\W]?driv(?:ing|en|erless)\\b",
      "\\bdriverless\\b",
      "\\brailway[_\\W]?(?:signal|control|dispatch|automat)",
      "\\b(?:metro|subway|tram)[_\\W]?(?:signal|dispatch|control|automat)",
      "\\b(?:air[_\\W]?traffic|atc)[_\\W]?(?:control|manage|dispatch)",
      "\\b(?:maritime|vessel|port)[_\\W]?(?:traffic|autonom|navigation)",
      "\\badas\\b",
      "\\b(?:autopilot|auto[_\\W]?pilot)\\b"
    ],
    "articles": [],
    "category": "Transportation (Korea AI Basic Act Art 33)",
    "description": "AI in operation of transport conveyances",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "housing": {
    "domain": "housing",
    "patterns": [
      "\\btenant[_\\W]?(?:screen|scor|risk|background|check|reject|approv|rank|select)",
      "\\b(?:screen|score|rank|approve|deny|reject)[_\\W]?tenants?\\b",
      "\\brental[_\\W]?(?:applic|decision|screen|approv|deny|eligib|risk|scor)",
      "\\b(?:housing|apartment|rental)[_\\W]?(?:allocat|assign|decision|eligib|waitlist|priorit)",
      "\\b(?:fair[_\\W]?housing|housing[_\\W]?discriminat)",
      "\\b(?:eviction|evict)[_\\W]?(?:predict|risk|scor|model|decision)",
      "\\bproperty[_\\W]?(?:valuat|apprais)[_\\W]?(?:ai|model|automat|predict|algorithm)",
      "\\b(?:mortgage|home[_\\W]?loan)[_\\W]?(?:approv|deny|decision|risk|scor|automat|algorithm)",
      "(?:screen|score|approve|deny|rank)[^\\\"\\r\\n]{0,30}(?:tenant|rental|housing|eviction)"
    ],
    "articles": [],
    "category": "Housing (Colorado SB 26-189)",
    "description": "Housing and residential real estate decisions",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  }
};

const LIMITED_RISK_PATTERNS = {
  "chatbots": {
    "widget": "\\b(?:gr|gradio)\\.chat(?:bot|interface)\\s*\\(",
    "display_only": "\\b(?:gr|gradio)\\.chatbot\\s*\\(\\s*value\\s*=\\s*\\[|\\b(?:bot_message|reply|response)\\s*=\\s*random\\.choice\\s*\\(\\s*\\[|\\.chatinterface\\s*\\(\\s*(?:fn\\s*=\\s*)?echo\\w*\\s*[,)]",
    "inference": "\\.(?:generate|predict|invoke|ainvoke|stream_chat|chat|respond|chat\\.completions\\.create|responses\\.create|messages\\.create)\\s*\\(|\\b(?:llm|agent|model|pipeline)\\s*\\(",
    "requires_all": [
      [
        "\\binput\\s*\\(",
        "\\b\\w{0,20}runner\\.run_async\\s*\\(",
        "\\bnew_message\\s*=",
        "\\bsession_id\\s*="
      ],
      [
        "\\bprocess_requests\\s*\\(",
        "\\btranslatorwithhistory\\s*\\(",
        "\\.translate\\s*\\(\\s*message\\b",
        "\\bagent_message\\b"
      ],
      [
        "\\bclarify_with_user\\w{0,16}\\b",
        "\\.a?invoke\\s*\\(\\s*\\[\\s*humanmessage\\s*\\(",
        "[\"']messages[\"']\\s*:\\s*\\[\\s*aimessage\\s*\\("
      ],
      [
        "\\b(?:new\\s+|use)realtimesession\\s*\\(",
        "\\b(?:sendusertext|\\w+\\.sendmessage)\\s*\\("
      ],
      [
        "\\binput\\s*\\(",
        "\\b\\w{0,28}agent\\.(?:get_response|invoke|run|stream)\\s*\\(",
        "\\bmessages?\\s*=\\s*user_?input\\b"
      ],
      [
        "\\busechat(?:state|session)\\s*\\(",
        "\\b(?:handlesubmit|processstream)\\b",
        "\\bmessages\\b"
      ],
      [
        "\\b(?:use|create)streamhandler\\s*\\(",
        "\\bprocessstream\\s*\\(",
        "\\bassistant\\w{0,16}\\b"
      ],
      [
        "\\.runs\\.stream\\s*\\(",
        "\\bthread_?id\\b",
        "role\\s*:\\s*[\"']user[\"']"
      ],
      [
        "\\b(?:async\\s+)?function\\s+post\\s*\\(",
        "\\b(?:chatengine|agent|engine)\\.chat\\s*\\(",
        "\\bmessages\\b"
      ],
      [
        "\\bvoicepipeline\\s*\\(",
        "\\bpipeline\\.run\\s*\\(",
        "\\baudio_?player\\w{0,10}\\b|\\bplayer\\.add_audio\\s*\\("
      ],
      [
        "\\.live\\.connect\\s*\\(",
        "\\.start_stream\\s*\\(",
        "\\baudio/pcm\\b"
      ],
      [
        "\\bwebrtc\\s*\\(",
        "\\bmodelturn\\b",
        "\\baudio/pcm\\b",
        "\\.recv\\s*\\("
      ],
      [
        "\\busestream(?:<[^>]{1,300}>)?\\s*\\(",
        "\\bassistantid\\s*:",
        "\\bthread\\.submit\\s*\\("
      ],
      [
        "\\bstate\\s*\\[\\s*[\"']messages[\"']\\s*\\]",
        "\\bllm\\.(?:invoke|ainvoke)\\s*\\(",
        "[\"']messages[\"']\\s*:\\s*\\[\\s*aimessage\\s*\\("
      ],
      [
        "\\bdef\\s+(?:a?chat|a?stream_chat)\\s*\\(",
        "\\bmessagerole\\.assistant\\b",
        "\\.(?:a?query|a?synthesize)\\s*\\("
      ],
      [
        "\\bapi\\.bland\\.ai/v1/calls\\b",
        "[\"']task[\"']\\s*:",
        "\\.(?:post\\s*\\(|request\\s*\\(\\s*[\"']post[\"'])"
      ],
      [
        "\\bfrom\\s+swarm\\.repl\\s+import\\b",
        "\\brun_demo_loop\\s*\\("
      ],
      [
        "\\b(?:agent|swarm)\\s*\\(",
        "\\binput\\s*\\(",
        "\\b(?:client|agent|runner)\\.run(?:_sync)?\\s*\\(",
        "\\bmessages\\.append\\s*\\("
      ],
      [
        "\\binput\\s*\\(",
        "\\bmessages\\.append\\s*\\(",
        "\\.chat\\.completions\\.create\\s*\\(",
        "[\"']role[\"']\\s*:\\s*[\"']user[\"']"
      ],
      [
        "\\bchat\\.post\\s*\\(",
        "\\.chat\\.completions\\.create\\s*\\("
      ],
      [
        "\\b(?:aichatprotocolclient|chatclient)\\s*\\(",
        "\\.get(?:streamed)?completion\\s*\\(",
        "role\\s*:\\s*[\"']assistant[\"']"
      ],
      [
        "\\.chat\\.completions\\.create\\s*\\(",
        "\\bmessages\\.append\\s*\\(",
        "\\.(?:speech_to_text\\.convert|audio\\.transcriptions\\.create)\\s*\\("
      ],
      [
        "\\.(?:route|post)\\s*\\(\\s*[\"']/chat(?:/stream)?[\"']",
        "(?:request\\.get_json\\s*\\(|request\\.json\\b)",
        "\\b(?:approach|agent|llm)\\.run(?:_stream)?\\s*\\("
      ],
      [
        "\\.build_conversation\\s*\\(",
        "\\.create_response\\s*\\(",
        "role\\s*=\\s*[\"']assistant[\"']"
      ],
      [
        "\\bchatapi\\s*\\(",
        "role\\s*:\\s*[\"']user[\"']",
        "role\\s*:\\s*[\"']assistant[\"']"
      ],
      [
        "\\bendpoint\\s*\\(\\s*\\{\\s*messages\\b",
        "\\bconversationid\\s*:",
        "\\bassistant\\??\\.generatesettings\\b"
      ],
      [
        "\\.getendpoint\\s*\\(",
        "\\btextgeneration\\s*\\(",
        "from\\s*:\\s*[\"']assistant[\"']"
      ],
      [
        "\\bsmolagents\\b",
        "\\bgradioui\\s*\\(",
        "\\.launch\\s*\\("
      ],
      [
        "\\.chat_input\\s*\\(",
        "\\.chat_message\\s*\\(\\s*['\"]assistant['\"]",
        "(?:\\.chat\\.completions\\.create|\\.stream_chat|\\.invoke|\\.ainvoke)\\s*\\("
      ],
      [
        "@ai-sdk/react\\b",
        "\\busechat(?:<[^>\\n]{1,100}>)?\\s*\\(",
        "\\bsendmessage\\s*\\("
      ],
      [
        "\\bstreamtext\\s*\\(",
        "\\b(?:create|to)uimessagestream\\s*\\(",
        "\\bmessages\\s*:"
      ],
      [
        "@\\w+\\.post\\s*\\(",
        "\\bdef\\s+(?:chat|chat_messages|chat_completions)\\s*\\(",
        "\\breturn\\s+(?:await\\s+)?[\\w.]+\\.(?:stream_)?chat\\s*\\(",
        "\\b(?:ai models?|llm)\\b|['\"]role['\"]\\s*:\\s*['\"]assistant['\"]"
      ]
    ],
    "patterns": [
      "(?<![=/])\\bchatbots?(?![a-z0-9]|\\.(?:py|ts|js)\\b|_(?:token|error|api_key)\\b|\\s*=\\s*[\"']<\\|)",
      "conversational.?ai",
      "(?:conversational[_-]model|\\b(?:train|tune|use|build|deploy|host)(?:s|ing)? (?:an? )?conversational model\\b)",
      "virtual.?assist",
      "dialogue.?system",
      "support.?bot\\b|(?:gr|gradio)\\.chatinterface\\s*\\("
    ],
    "article": "50",
    "description": "Chatbots and conversational AI",
    "confidence": "high",
    "likelihood": "high",
    "impact": "medium"
  },
  "emotion_recognition": {
    "requires_all": [
      [
        "\\b(?:emotion|expression)_?(?:classifier|net|model)\\.predict\\w{0,12}\\s*\\(\\s*(?:roi|crop\\w{0,16})\\b",
        "\\b(?:face_?detection|face_?cascade|haarcascade_frontalface\\w{0,16})\\b",
        "\\.detectmultiscale\\s*\\("
      ],
      [
        "\\bemotion_?(?:analyzer|classifier|detector)\\s*\\(",
        "\\.(?:analyze|predict|detect)\\s*\\(\\s*\\w{0,16}face\\w{0,18}\\b"
      ],
      [
        "\\bfer2013\\b",
        "\\b(?:emotion|emotions)\\b",
        "\\.predict\\s*\\("
      ],
      [
        "\\b(?:emotion_?dict|emotion_?labels|emotion_?map)\\b",
        "\\b(?:face_?cascade|detectmultiscale)\\b",
        "\\.predict\\s*\\("
      ]
    ],
    "patterns": [
      "emotion.?recogn",
      "(?:facial|biometric|voice).{0,24}sentiment.?analy",
      "affect.?detect",
      "mood.?analy"
    ],
    "article": "50",
    "description": "Emotion recognition systems",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "medium"
  },
  "biometric_categorisation": {
    "patterns": [
      "\\bage.?estimat",
      "\\bgender.?detect",
      "\\bdemographic.?analy"
    ],
    "article": "50",
    "description": "Biometric categorisation (non-sensitive)",
    "confidence": "high",
    "likelihood": "high",
    "impact": "medium"
  },
  "synthetic_content": {
    "requires_all": [
      [
        "\\b(?:session|response)\\.output_audio\\.delta\\b",
        "\\.send\\s*\\(",
        "\\bvoice\\b"
      ],
      [
        "\\.(?:run_live|live\\.connect)\\s*\\(",
        "response_modalities\\s*=\\s*\\[[^\\]\\n]{0,70}(?:[\"']audio[\"']|\\bmodality\\.audio\\b)"
      ],
      [
        "\\btorch\\.randn\\s*\\(",
        "\\b(?:netg|generator|model\\.decode)\\s*\\(\\s*(?:fixed_)?(?:noise|sample|latent|z)\\b",
        "\\bsave_image\\s*\\("
      ],
      [
        "\\btorch::randn\\s*\\(",
        "\\bfake_images?\\s*=\\s*(?:generator|netg)->forward\\s*\\(\\s*noise\\b"
      ],
      [
        "\\b(?:new\\s+|use)realtimesession\\s*\\(",
        "\\baudioelement\\b",
        "\\b(?:response\\.create|response\\.output_audio_transcript)\\b"
      ],
      [
        "\\bimageparameters\\s*\\(",
        "\\.generate\\s*\\(",
        "\\b(?:prompt|init_image)\\b"
      ],
      [
        "\\b(?:stabilityinference|transform_and_generate)\\s*\\(",
        "\\.generate\\s*\\(",
        "\\bartifact_image\\b"
      ],
      [
        "\\btts_?(?:pipeline|model)\\.run\\b",
        "\\btts\\s*\\(",
        "\\b(?:text|audio)\\b"
      ],
      [
        "\\b(?:tts|synthesizer\\w{0,18})\\b",
        "\\.vocoder\\s*\\("
      ],
      [
        "\\.tts\\s*\\(",
        "\\.(?:frontend_zero_shot|frontend_sft|frontend_cross_lingual)\\s*\\("
      ],
      [
        "\\.inference_(?:sft|cross_lingual|zero_shot)\\s*\\(",
        "\\btts_speech\\b"
      ],
      [
        "(?<!def )\\btext_to_semantic\\s*\\(",
        "(?<!def )\\bsemantic_to_waveform\\s*\\("
      ],
      [
        "(?<!def )(?<!function )\\bgenerate_audio\\s*\\(",
        "\\b(?:sample_rate|write_wav|wavfile)\\b"
      ],
      [
        "\\bmodel\\.decoder\\s*\\(",
        "\\.add_audio\\s*\\(",
        "\\b(?:mel|f0_pred|pitch)\\b"
      ],
      [
        "\\bself\\.generator\\s*\\(",
        "\\bf0_curve\\b",
        "\\b(?:hifigan|waveform|sinegen)\\b"
      ],
      [
        "\\bvoicepipeline\\s*\\(",
        "\\bpipeline\\.run\\s*\\(",
        "\\baudio_?player\\w{0,10}\\b|\\bplayer\\.add_audio\\s*\\("
      ],
      [
        "\\.live\\.connect\\s*\\(",
        "\\.start_stream\\s*\\(",
        "\\baudio/pcm\\b"
      ],
      [
        "\\bwebrtc\\s*\\(",
        "\\bmodelturn\\b",
        "\\baudio/pcm\\b",
        "\\.recv\\s*\\("
      ],
      [
        "\\bdef\\s+ddim_sample\\s*\\(",
        "\\bimage_size\\b",
        "\\.(?:sample|save_image)\\s*\\("
      ],
      [
        "\\.tts_to_file\\s*\\("
      ],
      [
        "\\.images\\.(?:generate|edit)streaming\\s*\\("
      ],
      [
        "\\bdef\\s+tts_to_file\\s*\\(",
        "\\.infer\\s*\\(",
        "\\bspeaker_id\\b"
      ],
      [
        "\\b\\w{0,28}(?:tts|voiceconverter|chatterboxvc)\\.from_pretrained\\s*\\(",
        "\\b(?:wav|audio|waveform)\\s*=\\s*\\w{1,48}\\.generate\\s*\\("
      ],
      [
        "\\b(?:voice_?conversion|chatterboxvc)\\b",
        "\\.inference\\s*\\(",
        "\\bwav\\b"
      ],
      [
        "\\btacotron\\w{0,8}\\.infer\\s*\\(",
        "\\b(?:waveglow|vocoder)\\.infer\\s*\\(",
        "\\btorchaudio\\.save\\s*\\("
      ],
      [
        "\\b(?:sampler|ddim|diffusion)\\.sample\\s*\\(",
        "\\.decode_first_stage\\s*\\("
      ],
      [
        "\\.(?:generate_?content|interactions\\.create)\\s*\\(",
        "response_?modalities\\s*[:=]\\s*\\[[^\\]\\n]{0,70}(?:[\"'](?:image|audio)[\"']|\\bmodality\\.(?:image|audio)\\b)"
      ],
      [
        "\\btexttoaudio\\w{0,16}\\b",
        "\\.generate\\s*\\(",
        "\\b(?:vocoder|audio)\\b"
      ],
      [
        "\\binfer_process\\s*\\(",
        "\\b(?:preprocess_ref_audio_text|load_vocoder)\\s*\\("
      ],
      [
        "\\bmodel\\.sample\\s*\\(",
        "\\bvocoder\\.decode\\s*\\("
      ],
      [
        "\\b\\w{0,24}tts(?:forconditionalgeneration|streamer)\\b",
        "(?:\\.generate|\\.audio_encoder\\.decode)\\s*\\(\\s*[^)\\s]",
        "\\b(?:audio|audio_values|waveform)\\b"
      ],
      [
        "\\bpyttsx3\\.init\\s*\\(",
        "\\.say\\s*\\(",
        "\\.runandwait\\s*\\("
      ],
      [
        "\\.text_to_speech\\.(?:convert|convert_as_stream|stream)\\s*\\("
      ],
      [
        "\\belevenlabs\\w{0,20}\\.generate\\s*\\(\\s*text\\s*=",
        "\\bvoice\\s*="
      ],
      [
        "\\.tts\\.bytes\\s*\\(",
        "\\b(?:voice|transcript)\\s*="
      ],
      [
        "\\bspeechsynthesizer\\s*\\(",
        "\\.speak_text(?:_async)?\\s*\\("
      ],
      [
        "\\bdef\\s+tts\\s*\\(\\s*self,\\s*text\\b",
        "\\.infer\\s*\\(",
        "\\b(?:speaker|sid)\\b"
      ],
      [
        "\\b\\w{0,24}tts\\w{0,16}\\.tts\\s*\\(",
        "\\bspeaker\\s*=",
        "\\blanguage\\s*="
      ],
      [
        "\\bsampler\\s*\\(\\s*denoiser\\b",
        "\\.decode_first_stage\\s*\\("
      ],
      [
        "\\.post\\s*\\(\\s*['\\x22]/(?:v1/)?images/(?:generations|edits)['\\x22]",
        "\\b(?:prompt|multipartformrequestoptions)\\b"
      ],
      [
        "\\bmodels\\.generate_?images\\s*\\(",
        "\\b(?:prompt|model)\\s*[:=]"
      ],
      [
        "\\b(?:synthesizer|tts)\\.tts(?:_to_file)?\\s*\\(",
        "\\b(?:speaker_(?:name|wav)|language_name|synthesizer)\\b"
      ],
      [
        "\\.get_conditioning_latents\\s*\\(",
        "\\.inference\\s*\\(",
        "\\bspeaker_embedding\\s*=",
        "\\btext\\s*="
      ],
      [
        "\\b(?:stablediffusion|flux)\\w{0,32}pipeline\\b",
        "\\.vae\\.decode\\s*\\(",
        "\\.encode_prompt\\s*\\("
      ]
    ],
    "patterns": [
      "deepfake",
      "synthetic.?media",
      "face.?swap",
      "voice.?clon",
      "ai[\\s_-]generated[\\s_-]image",
      "text[\\s_-]to[\\s_-]image",
      "generate_(?:deepfake|synthetic)",
      "(?<!`)image_generat(?:or|ion)(?!:\\s*optional\\[)",
      "\\.(?:image\\.create|images\\.(?:generate|edit|create_variation))\\s*\\(",
      "generate.?image\\b"
    ],
    "article": "50",
    "description": "Synthetic content generation",
    "confidence": "high",
    "likelihood": "high",
    "impact": "medium"
  }
};

const AI_SECURITY_PATTERNS = {
  "unsafe_deserialization": {
    "patterns": [
      "pickle\\.load\\b(?!s)",
      "pickle\\.loads",
      "torch\\.load\\s*\\((?![^)]*weights_only\\s*=\\s*True)[^)]*\\)",
      "joblib\\.load",
      "dill\\.load"
    ],
    "owasp": "LLM05",
    "articles": [
      "15"
    ],
    "description": "Unsafe model deserialization \u2014 arbitrary code execution risk",
    "severity": "high",
    "remediation": "Use safetensors format or torch.load(path, weights_only=True). Never unpickle untrusted model files.",
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "prompt_injection_vulnerable": {
    "patterns": [
      "f['\\\"][^'\\\"]{0,500}\\{[^}]{0,200}user[^}]{0,200}\\}[^'\\\"]{0,500}['\\\"][^\\n]{0,500}(?:messages|prompt|system)",
      "\\.format\\([^)]{0,500}user[^)]{0,500}\\)[^\\n]{0,500}(?:messages|prompt|content)",
      "\\+\\s*(?:user_input|user_message|user_query|request\\.body|req\\.body|request\\.json|req\\.json)[^\\n]{0,500}(?:messages|prompt)",
      "request\\.(?:form|args|json|values)\\[?['\\\"]?[a-z_]+['\\\"]?\\]?[^\\n]{0,300}(?:messages|prompt|completion|invoke)",
      "messages\\s*=\\s*\\[\\s*\\{[^}]*['\\\"]content['\\\"]\\s*:\\s*(?:request\\.|req\\.|user_input|user_message)"
    ],
    "owasp": "LLM01",
    "articles": [
      "15"
    ],
    "description": "User input directly concatenated into LLM prompt \u2014 prompt injection risk (direct)",
    "severity": "high",
    "remediation": "Use structured prompt templates with input sanitisation. Use a guardrails library (NeMo Guardrails, Lakera Guard, LLM Guard, Rebuff, Guardrails AI). Never concatenate raw user input into system prompts. OWASP LLM01:2025.",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "prompt_injection_indirect": {
    "patterns": [
      "['\\\"]content['\\\"]\\s*:\\s*(?:requests\\.get|httpx\\.get|urlopen)\\([^)]*\\)\\.(?:text|content|json\\(\\))",
      "['\\\"]content['\\\"]\\s*:\\s*(?:open\\([^)]+\\)\\.read\\(\\)|Path\\([^)]+\\)\\.read_text\\(\\))",
      "(?:chain|llm|model|llm_chain|qa_chain)\\.invoke\\s*\\(\\s*\\{[^}]*['\\\"]context['\\\"]\\s*:\\s*(?:retriever|vectorstore|loader)",
      "messages\\.append\\s*\\(\\s*\\{[^}]*['\\\"]content['\\\"]\\s*:\\s*(?:requests\\.get|httpx\\.get|urlopen|open\\(|Path\\()",
      "(?:llm|client|model)\\.(?:invoke|chat\\.completions\\.create)\\([^)]*(?:requests\\.get|httpx\\.get|urlopen)\\([^)]*\\)\\.(?:text|content)",
      "f['\\\"][^'\\\"]{0,500}\\{(?:retrieved|context|page_content|doc_text|web_content|fetched|scraped)[^}]{0,200}\\}[^'\\\"]{0,500}['\\\"][^\\n]{0,300}(?:messages|prompt|invoke)"
    ],
    "owasp": "LLM01",
    "articles": [
      "15"
    ],
    "description": "Untrusted external content flows into LLM prompt without sanitisation \u2014 indirect prompt injection risk (OWASP LLM01:2025 emphasises this vector)",
    "severity": "high",
    "remediation": "Treat all external content (web pages, documents, retrieval results, emails) as untrusted. Apply a guardrails layer (NeMo Guardrails, LLM Guard, Lakera Guard, Rebuff, Guardrails AI). Use spotlighting or context delimiters that the model is trained to respect. OWASP LLM01:2025.",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "prompt_injection_tool_output": {
    "patterns": [
      "(?:messages\\.append|messages\\s*\\+=|prompt\\s*=)[^\\n]{0,200}subprocess\\.(?:run|check_output|Popen)",
      "(?:llm|chain|client)\\.invoke\\s*\\([^)]*subprocess\\.(?:run|check_output|Popen)",
      "messages\\.append\\s*\\(\\s*\\{[^}]*['\\\"]content['\\\"]\\s*:\\s*(?:tool_result|tool_output|function_result|action_result|observation)",
      "(?:AgentExecutor|create_react_agent|create_tool_calling_agent)\\([^)]*verbose\\s*=\\s*True[^)]*\\)[^\\n]{0,300}invoke\\("
    ],
    "owasp": "LLM01",
    "articles": [
      "15"
    ],
    "description": "Tool / agent / shell output passed to LLM without validation \u2014 agentic prompt injection risk",
    "severity": "high",
    "remediation": "Treat tool outputs as untrusted user input. Validate structure (JSON schema), strip control tokens, apply a guardrails layer. Maps to OWASP Agentic ASI01 (Agent Goal Hijack). OWASP LLM01:2025.",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "no_output_validation": {
    "patterns": [
      "\\beval\\s*\\([^\\n]{0,500}(?:response|result|output|completion)",
      "\\bexec\\s*\\([^\\n]{0,500}(?:response|result|output|completion)"
    ],
    "owasp": "LLM02",
    "articles": [
      "15"
    ],
    "description": "AI output used without validation \u2014 code injection risk",
    "severity": "critical",
    "remediation": "Never eval/exec AI model output. Validate and sanitise all AI-generated content before use.",
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "hardcoded_model_path": {
    "patterns": [
      "(?:from_pretrained|load_model|torch\\.load)\\s*\\(\\s*['\\\"]https?://",
      "(?:from_pretrained|load_model|torch\\.load)\\s*\\(\\s*['\\\"](?:/tmp|/var|C:\\\\)"
    ],
    "owasp": "LLM03",
    "articles": [
      "15"
    ],
    "description": "Model loaded from untrusted or hardcoded path \u2014 supply chain risk",
    "severity": "medium",
    "remediation": "Use model registries (HuggingFace Hub, MLflow) with integrity verification. Pin model revisions.",
    "confidence": "high",
    "likelihood": "medium",
    "impact": "medium"
  },
  "unbounded_token_generation": {
    "patterns": [
      "max_tokens\\s*[:=]\\s*(?:None|0|-1|999999|1000000)"
    ],
    "owasp": "LLM10",
    "articles": [
      "15"
    ],
    "description": "Unbounded token generation \u2014 cost and resource exhaustion risk",
    "severity": "medium",
    "remediation": "Set explicit max_tokens limit. Add cost monitoring and rate limiting.",
    "confidence": "high",
    "likelihood": "medium",
    "impact": "medium"
  },
  "missing_temperature_control": {
    "patterns": [
      "(?<!room_)(?<!water_)(?<!cpu_)(?<!body_)(?<!core_)(?<!ambient_)temperature\\s*[:=]\\s*(?:[1-9]\\.\\d|[2-9]\\.0|[1-9]\\d+\\.)"
    ],
    "owasp": "LLM09",
    "articles": [
      "15"
    ],
    "description": "High temperature setting (>=1.0) \u2014 review whether hallucination risk is acceptable for this use case",
    "severity": "low",
    "remediation": "Use temperature=0 or 0.1 for factual/production tasks. Reserve high temperature for creative tasks.",
    "confidence": "high",
    "likelihood": "low",
    "impact": "low"
  },
  "no_error_handling_ai_call": {
    "patterns": [
      "(?:chat\\.completions\\.create|messages\\.create|llm\\.invoke)\\s*\\("
    ],
    "owasp": "LLM06",
    "articles": [
      "15"
    ],
    "description": "AI API call detected \u2014 verify error handling is in place",
    "severity": "low",
    "remediation": "Ensure AI API calls are wrapped in try/except. Handle rate limits, timeouts, and malformed responses. Required by CRA Annex I secure-by-design.",
    "confidence": "low",
    "likelihood": "low",
    "impact": "medium"
  },
  "exposed_api_key_env": {
    "patterns": [
      "(?:OPENAI_API_KEY|ANTHROPIC_API_KEY)\\s*[:=]\\s*['\\\"]sk-[a-zA-Z0-9]"
    ],
    "owasp": "LLM06",
    "articles": [
      "15"
    ],
    "description": "AI API key appears hardcoded \u2014 credential exposure risk",
    "severity": "critical",
    "remediation": "Use environment variables or a secrets manager. Never commit API keys to source code. CRA Annex I (2)(c) requires access control.",
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "sensitive_info_disclosure": {
    "patterns": [
      "(?:messages|prompt|content)\\s*[:=][^\\n]{0,300}(?:ssn|social_security|date_of_birth|passport|credit_card|phone_number|email_address)",
      "(?:chat\\.completions|messages\\.create|llm\\.invoke)\\s*\\([^\\n]{0,500}(?:personal_data|pii|user_email|user_phone|patient_record|medical_record)",
      "(?:return|response|send|render)\\s[^\\n]{0,80}(?<![A-Z])(?:completion|ai_response|llm_output|model_output)[^\\n]{0,80}(?:pii|personal|ssn|email|phone|patient|medical|credit_card|sensitive)"
    ],
    "owasp": "LLM02",
    "articles": [
      "15"
    ],
    "description": "PII or sensitive data flows into or out of LLM without redaction \u2014 information disclosure risk",
    "severity": "high",
    "remediation": "Scrub PII before sending to model APIs and filter model output before returning to users. Use libraries like presidio, scrubadub, or pii-catcher. OWASP LLM02:2025.",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "supply_chain_model": {
    "patterns": [
      "from_pretrained\\s*\\([^)]*trust_remote_code\\s*=\\s*True",
      "(?:from_pretrained|load_model|torch\\.load)\\s*\\(\\s*(?:user_input|request\\.|args\\.|sys\\.argv)",
      "subprocess[^\\n]{0,200}pip\\s+install[^\\n]{0,200}(?:--index-url|--extra-index-url|git\\+https?://)"
    ],
    "owasp": "LLM03",
    "articles": [
      "15"
    ],
    "description": "Model loaded from untrusted source or with unsafe deserialisation \u2014 supply chain attack risk",
    "severity": "high",
    "remediation": "Pin model revisions and verify checksums. Never use trust_remote_code=True in production. Use safetensors format. Audit third-party model sources. OWASP LLM03:2025.",
    "confidence": "high",
    "likelihood": "medium",
    "impact": "high"
  },
  "data_poisoning": {
    "patterns": [
      "(?:\\.fit|\\.train|fine_tune|fine_tuning)\\s*\\([^\\n]{0,300}(?:user_input|request\\.|upload|user_data|submitted)",
      "(?:training_data|train_dataset|dataset)\\s*[:=][^\\n]{0,200}(?:request\\.|upload|user_submit|crowd_sourc)",
      "(?:rlhf|dpo|human_feedback|reward_model)\\s*[:=][^\\n]{0,200}(?:request\\.|user_|crowd|unvalidat)"
    ],
    "owasp": "LLM04",
    "articles": [
      "15"
    ],
    "description": "Model trained or fine-tuned on unvalidated user-submitted data \u2014 data poisoning risk",
    "severity": "high",
    "remediation": "Validate and sanitise all training data. Implement data provenance tracking, statistical anomaly detection, and human review for training corpora. OWASP LLM04:2025.",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "high"
  },
  "excessive_agency": {
    "patterns": [
      "(?:exec|eval)\\s*\\(\\s*(?:ai_response|llm_output|completion|model_output|agent_output|result\\[?['\\\"]?(?:code|command|action))",
      "(?:subprocess\\.(?:run|call|Popen)|os\\.system|os\\.popen)\\s*\\([^\\n]{0,200}(?:ai_response|llm_output|completion|model_output|agent_output)",
      "(?:auto_execute|auto_approve|auto_confirm|allow_dangerous)\\s*[:=]\\s*True",
      "(?:open\\([^)]*,\\s*['\\\"]w|write_file|save_file)\\s*[^\\n]{0,200}(?:ai_response|llm_output|completion|model_output|agent_output)"
    ],
    "owasp": "LLM06",
    "articles": [
      "15"
    ],
    "description": "AI agent executes actions (code, shell, filesystem) without human confirmation \u2014 excessive agency risk",
    "severity": "critical",
    "remediation": "Require human-in-the-loop approval for all destructive or privileged actions. Implement least-privilege tool permissions and action allowlists. OWASP LLM06:2025.",
    "confidence": "high",
    "likelihood": "high",
    "impact": "high"
  },
  "system_prompt_leakage": {
    "patterns": [
      "(?:const|let|var)\\s+(?:system_prompt|systemPrompt|SYSTEM_PROMPT|system_message|systemMessage)\\s*=\\s*['\\\"`]",
      "(?:response|res|jsonify|json\\.dumps)\\s*\\([^\\n]{0,200}(?:system_prompt|system_message|instructions)",
      "(?:data-prompt|data-system|data-instructions)\\s*=\\s*['\\\"]",
      "(?:print|console\\.log|logger\\.(?:info|debug))\\s*\\([^\\n]{0,200}(?:system_prompt|system_message|system_instructions)"
    ],
    "owasp": "LLM07",
    "articles": [
      "15"
    ],
    "description": "System prompt exposed in client code, API response, or logs \u2014 prompt leakage risk",
    "severity": "medium",
    "remediation": "Keep system prompts server-side only. Never return them in API responses or log them. Use prompt references/IDs instead of inline prompt text. OWASP LLM07:2025.",
    "confidence": "high",
    "likelihood": "medium",
    "impact": "medium"
  },
  "rag_poisoning": {
    "patterns": [
      "(?:add_documents|add_texts|upsert|insert)\\s*\\([^\\n]{0,300}(?:user_upload|request\\.files|uploaded_file|user_document|request\\.body)",
      "(?:embed|embed_documents|embed_query|get_embedding)\\s*\\([^\\n]{0,200}(?:user_input|request\\.|upload|untrusted)",
      "@(?:app|router)\\.(?:post|put)\\s*\\((?![^\\n]{0,500}(?:auth|login_required|Depends|require_auth|verify_token|api_key))[^\\n]{0,200}(?:embed|ingest|index|vector)[^\\n]{10,300}$"
    ],
    "owasp": "LLM08",
    "articles": [
      "15"
    ],
    "description": "Untrusted content ingested into vector store without validation \u2014 RAG poisoning risk",
    "severity": "high",
    "remediation": "Validate and sanitise all documents before embedding. Implement access controls on vector store write endpoints. Use content filtering and metadata provenance tracking. OWASP LLM08:2025.",
    "confidence": "medium",
    "likelihood": "high",
    "impact": "high"
  },
  "no_grounding": {
    "patterns": [
      "(?:fact|answer|knowledge|information)\\s*[:=]\\s*(?:completion|ai_response|llm_output|model_output|response\\.choices)",
      "(?:diagnosis|legal_advice|financial_advice|medical_recommendation|treatment_plan)\\s*[:=][^\\n]{0,200}(?:completion|ai_response|llm_output|chat\\.completions|messages\\.create)",
      "(?:messages|prompt)\\s*[:=](?![^\\n]{0,500}(?:cite|source|reference|ground|retriev|verify|fact.?check))[^\\n]{0,500}(?:provide facts|answer accurately|give information|tell me about)"
    ],
    "owasp": "LLM09",
    "articles": [
      "15"
    ],
    "description": "LLM output used as factual information without grounding or verification \u2014 misinformation risk",
    "severity": "medium",
    "remediation": "Implement retrieval-augmented generation (RAG) for factual tasks. Require citations and source attribution. Add fact-checking or grounding verification before presenting LLM output as fact. OWASP LLM09:2025.",
    "confidence": "medium",
    "likelihood": "medium",
    "impact": "medium"
  }
};

const AI_INDICATORS = {
  "libraries": [
    "tensorflow",
    "torch",
    "pytorch",
    "transformers",
    "langchain",
    "openai",
    "anthropic",
    "sklearn",
    "scikit.?learn",
    "keras",
    "xgboost",
    "lightgbm",
    "huggingface",
    "spacy",
    "nltk",
    "onnx",
    "onnxruntime",
    "brain\\.js",
    "@tensorflow/tfjs",
    "@anthropic-ai/sdk",
    "@langchain",
    "transformers\\.js",
    "litellm",
    "crewai",
    "autogen",
    "pyautogen",
    "haystack",
    "smolagents",
    "ollama",
    "google\\.generativeai",
    "mistralai",
    "groq",
    "dspy",
    "vertexai",
    "semantic_kernel",
    "instructor",
    "pydantic_ai",
    "together\\b",
    "replicate",
    "google\\.adk",
    "claude_agent_sdk",
    "openai\\.agents",
    "langgraph",
    "@ai-sdk",
    "ai-sdk",
    "@mastra",
    "cohere",
    "vllm",
    "fireworks",
    "autogpt",
    "babygpt",
    "baby.?agi",
    "metagpt",
    "memgpt",
    "letta",
    "guidance",
    "import\\s+guidance",
    "marvin",
    "import\\s+marvin",
    "semantic.?router",
    "portkey.?ai",
    "portkey",
    "org\\.springframework\\.ai",
    "import\\s+jax\\b",
    "from\\s+jax\\b",
    "import\\s+flax\\b",
    "llama.?index",
    "from\\s+llama_index",
    "import\\s+gradio\\b",
    "gr\\.(?:interface|chatinterface)\\b",
    "import\\s+fastai\\b",
    "from\\s+fastai\\b",
    "sentence.?transformers",
    "import\\s+deepspeed\\b",
    "from\\s+accelerate\\b",
    "import\\s+accelerate\\b",
    "from\\s+datasets\\b",
    "import\\s+evaluate\\b",
    "import\\s+catboost\\b",
    "from\\s+ultralytics\\b",
    "import\\s+ultralytics\\b",
    "import\\s+openvino\\b",
    "import\\s+tensorrt\\b",
    "from\\s+detectron2\\b",
    "import\\s+chromadb\\b",
    "from\\s+chromadb\\b",
    "pinecone",
    "import\\s+weaviate\\b",
    "import\\s+qdrant",
    "from\\s+qdrant",
    "import\\s+milvus\\b",
    "pymilvus",
    "import\\s+faiss\\b",
    "tflite",
    "tf\\.lite",
    "tensorflow.?lite",
    "coremltools",
    "\\.mlmodel",
    "mediapipe",
    "face_recognition",
    "import\\s+dlib\\b",
    "from\\s+dlib\\b",
    "com\\.google\\.mlkit",
    "mlkit",
    "executorch",
    "mlflow",
    "wandb",
    "weights.?and.?biases",
    "dvc\\.yaml",
    "import\\s+ray",
    "ray\\.serve",
    "bentoml",
    "from\\s+diffusers\\s+import",
    "diffusers",
    "elevenlabs",
    "ELEVEN_API_KEY",
    "import\\s+whisper",
    "openai\\.audio",
    "from\\s+bark\\s+import",
    "from\\s+TTS\\s+import",
    "coqui"
  ],
  "model_files": [
    "\\.onnx",
    "\\.pt\\b",
    "\\.pth\\b",
    "\\.pkl\\b",
    "\\.joblib\\b",
    "\\.h5\\b",
    "\\.hdf5\\b",
    "\\.safetensors",
    "\\.gguf\\b",
    "\\.ggml\\b"
  ],
  "api_endpoints": [
    "api\\.openai\\.com",
    "api\\.anthropic\\.com",
    "generativelanguage\\.googleapis\\.com",
    "api\\.cohere\\.ai",
    "api\\.mistral\\.ai",
    "openrouter\\.ai",
    "OPENROUTER_API_KEY"
  ],
  "ml_patterns": [
    "model\\.fit",
    "model\\.train",
    "model\\.(?:predict|score\\b|rank\\b)|(?:clf|classifier|cnn)\\.predict(?:_proba)?\\b",
    "embedding",
    "vectorstore",
    "llm\\.invoke",
    "chat\\.completions|\\.images\\.generate\\s*\\([ \\t\\n]{0,48}(?:prompt|model)\\s*=",
    "messages\\.create",
    "from_pretrained",
    "fine.?tune",
    "neural.?network",
    "deep.?learning",
    "machine.?learning"
  ],
  "domain_keywords": [
    "\\bfacial\\s+recognition\\b",
    "\\bface\\s+recognition\\b",
    "\\bface\\s+detection\\b",
    "\\bfingerprint\\s+recognition\\b",
    "\\bvoice\\s+recognition\\b",
    "\\bvoice\\s+identification\\b",
    "\\bbiometric\\s+identification\\b",
    "\\bbiometric\\s+authentication\\b",
    "\\bbiometric\\s+scanning\\b",
    "\\benergy\\s+grid\\b",
    "\\bwater\\s+supply\\b",
    "\\btraffic\\s+control\\b",
    "\\belectricity\\s+manage",
    "\\bstudent\\s+assess",
    "\\badmission\\s+decision\\b",
    "\\bexam\\s+scor",
    "\\bcv\\s+screen",
    "\\bresume\\s+screen",
    "\\bresume\\s+filt",
    "\\bhiring\\s+decision\\b",
    "\\brecruitment\\s+ai\\b",
    "\\bcandidate\\s+rank",
    "\\bcandidate\\s+screen",
    "\\bapplicant\\s+scor",
    "\\bcredit\\s+scor",
    "\\bcreditworth",
    "\\bloan\\s+decision\\b",
    "\\bloan\\s+approv",
    "\\binsurance\\s+pric",
    "\\bbenefit\\s+eligib",
    "\\bemergency\\s+dispatch",
    "\\bpolygraph\\b",
    "\\blie\\s+detect",
    "\\bborder\\s+control\\b",
    "\\bvisa\\s+application\\b",
    "\\basylum\\s+application\\b",
    "\\bimmigration\\s+decision\\b",
    "\\bjudicial\\s+decision\\b",
    "\\bcourt\\s+rul",
    "\\bsentenc(?:ing|e)\\b",
    "\\bmedical\\s+diagnosis\\b",
    "\\bclinical\\s+decision\\b",
    "\\bpatient\\s+triage\\b",
    "\\btreatment\\s+recommend",
    "\\bautonomous\\s+vehicle\\b",
    "\\bself[\\s-]driving\\s+car\\b",
    "\\bdriverless\\s+car\\b",
    "\\bautonomous\\s+driv",
    "\\baviation\\s+safety\\b",
    "\\bemotion\\s+detection\\b",
    "\\bemotion\\s+recognition\\b",
    "\\bchatbot\\b",
    "\\bvirtual\\s+assistant\\b",
    "\\bconversational\\s+ai\\b",
    "\\bdeepfake\\b",
    "\\bface\\s+swap\\b",
    "\\bsynthetic\\s+media\\b",
    "\\bpredictive\\s+policing\\b",
    "\\bautomated\\s+decision\\b",
    "\\bautomated\\s+assessment\\b",
    "\\bai\\s+system\\b",
    "\\bai\\s+model\\b",
    "\\bai[\\s-]powered\\b",
    "\\bai\\b"
  ]
};

const GOVERNANCE_OBSERVATIONS = {
  "training_data": {
    "patterns": [
      "\\.fit\\(",
      "\\.train\\(",
      "training_data",
      "train_test_split",
      "\\.csv",
      "read_csv",
      "load_data"
    ],
    "article": "10",
    "observation": "Training data detected \u2014 Article 10 requires data to be relevant, representative, and examined for biases."
  },
  "prediction_without_review": {
    "patterns": [
      "\\.predict\\(",
      "\\.predict_proba\\("
    ],
    "article": "14",
    "observation": "Model predictions detected \u2014 Article 14 requires human oversight with ability to override or reverse AI outputs."
  },
  "automated_decision_function": {
    "patterns": [
      "def\\s+\\w*(screen|filter|rank|score|decide|reject|accept|approve|deny)\\w*\\s*\\(",
      "function\\s+\\w*(?:screen|filter|rank|score|decide|reject|accept|approve|deny)\\w*\\s*\\(",
      "(?:const|let|var)\\s+\\w*(?:screen|filter|rank|score|decide|reject|accept|approve|deny)\\w*\\s*=\\s*(?:async\\s+)?(?:\\([^)]*\\)|\\w+)\\s*=>"
    ],
    "article": "13",
    "observation": "Automated decision function detected \u2014 Article 13 requires transparency to deployers about capabilities and limitations."
  },
  "no_logging": {
    "patterns": [
      "logging",
      "\\.log\\(",
      "audit",
      "logger"
    ],
    "article": "12",
    "observation": null,
    "absence_observation": "No logging detected \u2014 Article 12 requires automatic recording of events for traceability."
  },
  "rag_pipeline": {
    "patterns": [
      "(?:chromadb|pinecone|weaviate|qdrant|pgvector|faiss|milvus)",
      "(?:VectorStore|vectorStore|vector_store|vector_db)",
      "(?:similaritySearch|similarity_search|from_documents|from_texts|addDocuments|add_documents)",
      "(?:asRetriever|as_retriever|getRelevantDocuments|get_relevant_documents)",
      "(?:createEmbedding|create_embedding|embedDocuments|embed_documents|embedQuery|embed_query)",
      "(?:text.embedding|embedding.model|embedding.dimension|OpenAIEmbeddings)"
    ],
    "article": "10",
    "observation": "RAG (retrieval-augmented generation) pipeline detected \u2014 external data is injected at inference time. Article 10 data governance requirements apply to retrieved data, not only training data. Consider: data source provenance, freshness, access controls, and bias in the retrieval corpus."
  },
  "local_inference": {
    "patterns": [
      "localhost:11434",
      "ollama\\.generate\\(|ollama\\.chat\\(",
      "(?:onnxruntime|onnx\\.load|InferenceSession)",
      "llama\\.cpp|llama_cpp|llamacpp",
      "ctransformers",
      "\\.gguf\\b|\\.ggml\\b"
    ],
    "article": "15",
    "observation": "Local model inference detected (Ollama, ONNX, llama.cpp, or GGUF model files). Article 15 accuracy and robustness obligations still apply to locally deployed models. Local deployment does not exempt from conformity requirements \u2014 it changes the deployment context."
  }
};

const BIAS_RISK_PATTERNS = {
  "protected_class_as_feature": {
    "patterns": [
      "(?:df|X|features|X_train|X_test|train_data|dataset|data)\\s*\\[\\s*['\"](?:race|ethnicity|gender|sex\\b|religion|nationality|disability|marital.status|national.origin)",
      "['\"]\\s*(?:race|ethnicity|religion|nationality|disability|marital.status|national.origin)\\s*['\"]\\s*,",
      ",\\s*['\"]\\s*(?:race|ethnicity|religion|nationality|disability|marital.status|national.origin)\\s*['\"]\\s*[\\]\\)]",
      "\\b(?:race|ethnicity|nationality|disability)(?:_col|_column|_feature|_var|_field)\\b"
    ],
    "article": "10",
    "article_clause": "10(5)",
    "description": "Protected class attribute detected as potential model feature",
    "observation": "Protected class attribute (race, ethnicity, religion, nationality, disability) detected in a data or ML context. Article 10(5) requires training data to be examined for biases for high-risk AI systems. This flag does not mean your model is biased \u2014 it means: (1) document why this attribute is included, (2) perform disparate impact analysis before deploying in employment, credit, or essential services, (3) check whether the system falls under Annex III obligations.",
    "eu_ai_act_basis": "Article 10(5): training data must be examined for possible biases that could cause prohibited discrimination. Recital 44: particular attention to elimination of discriminatory effects."
  },
  "missing_fairness_evaluation": {
    "patterns": [
      "fairlearn",
      "aif360",
      "themis[_\\-]ml",
      "fairness[_\\-]indicator",
      "equalized[_\\.]odds",
      "demographic[_\\.]parity",
      "disparate[_\\.]impact",
      "audit[_\\-]ai"
    ],
    "article": "10",
    "article_clause": "10(5)",
    "description": "No fairness evaluation detected",
    "observation": null,
    "absence_observation": "No fairness evaluation library detected alongside protected class attributes. Article 10(5) requires training data to be examined for biases. Consider: fairlearn, AIF360, or manual disparate impact analysis before deploying in employment, credit, or essential services contexts."
  }
};

const GPAI_TRAINING_PATTERNS = [
  "model\\.fit\\b",
  "model\\.train\\b",
  "\\.train\\(\\)",
  "trainer\\.train",
  "fine.?tun",
  "from_pretrained.{0,30}train",
  "training_args",
  "TrainingArguments",
  "Trainer\\(",
  "SFTTrainer",
  "\\.compile\\(.{0,30}optimizer",
  "backpropagat",
  "torch\\.optim",
  "tf\\.keras\\.optimizers",
  "\\blora\\b",
  "\\bqlora\\b",
  "\\bpeft\\b"
];

const OPERATION_METADATA = [
  "^\\s*(\\x22{3}|\\x27{3})\\s*(?:run from |usage:)[\\s\\S]{0,1500}?\\1",
  "(?:^|\\n)[ \\t]*this (?:package|agent|module|library) (?:contains|handles|includes|supports)[^:\\n]{0,120}:(?:\\n[ \\t]*-[ \\t]+[^\\n]{1,160}){2,16}",
  "\\b(?:feature_group|data_views?)\\s*=\\s*[\"'][\\w-]{1,128}[\"']",
  "\\bdescription\\s*=\\s*[\"'][\\w -]{1,60} data for [^\"'\\n]{0,128}[\"']",
  "\\bsetup\\s*\\(\\s*name\\s*=\\s*[\"'][^\"'\\n]{1,128}[\"'](?:\\s*,\\s*\\w{1,32}\\s*=\\s*[\"'][^\"'\\n]{0,380}[\"']){1,8}",
  "\\bkeywords\\s*=\\s*\\[\\s*[\"'][\\w -]{1,100}[\"'](?:\\s*,\\s*[\"'][\\w -]{1,100}[\"']){0,23}\\s*(?:,\\s*)?\\]",
  "[\"'](?:resume screening|hiring decision)(?: rigor| quality| metrics?)[\"']\\s*:",
  "\\b(?:final )?hiring decisions? must be made by (?:humans?|people)\\b"
];

const TRANSPARENCY_METADATA = [
  "\\bsuper\\(\\)\\.__init__\\(\\s*[\"'](?:text-to-image|image-generation)[\"']\\s*\\)",
  "\\.(?:slug|category|tag)\\s*={2,3}\\s*[\"'][\\w-]{1,100}[\"']",
  "\\b\\w{1,100}[ \\t]*:[ \\t]*[\"']art(?:icle|\\.)? +\\d{1,3}(?:\\(\\w{1,3}\\)){0,4}[\"']",
  "\\b\\w{0,50}(?:disclosure|notice)\\w{0,50}[ \\t]*:[ \\t]*\\[[ \\t]*\"[^\"\\n]{1,512}\"(?:,[ \\t]*\"[^\"\\n]{1,512}\"){1,12}[ \\t]*\\]",
  "\\[\\s*[\"']\\w{1,100}[\"'](?:\\s*,\\s*[\"']\\w{1,100}[\"']){1,31}\\s*\\]\\.includes\\(\\w{1,80}\\.id\\)",
  "\\bliteral[ \\t]*\\[[^\\[\\]]{0,4096}\\]",
  "(?:^|\\n)[ \\t]*class[ \\t]+\\w{1,128}\\([^\\n)]{0,128}\\b(?:basemodel|typeddict)\\b[^\\n)]{0,128}\\)[ \\t]*:[ \\t]*\\n[ \\t]+(\\x22{3}|\\x27{3})[\\s\\S]{0,8192}?\\1",
  "([\"'])chatbots?\\1",
  "\\b\\w+[ \\t]{0,24}[+,][ \\t]{0,24}chatbot(?=[ \\t]{0,24}[,;])"
];

// END generated rules

// =====================================================================
// Pattern compilation — pre-compile all patterns at load time
// =====================================================================

// Our rule boundaries touch ASCII tokens. JS sees a boundary between í
// and f in "específico", even in Unicode mode. Keep the fast ASCII check,
// then reject it if BOTH neighbours are Python word characters. No text
// is consumed, so a later real FICO match keeps its original line number.
function _compileTerm(pattern) {
  if (!pattern.includes('\\b')) return new RegExp(pattern);
  const boundary = String.raw`\b(?:(?<![\p{L}\p{N}_])|(?![\p{L}\p{N}_]))`;
  // In u mode a double quote is a literal, not a valid identity escape.
  return new RegExp(pattern.replaceAll('\\"', '"').replaceAll('\\b', boundary), 'u');
}

function _compilePatterns(patternsObj) {
  const compiled = {};
  for (const [name, cfg] of Object.entries(patternsObj)) {
    compiled[name] = cfg.patterns.map(_compileTerm);
  }
  return compiled;
}

function _compilePatternsIC(patternsObj) {
  const compiled = {};
  for (const [name, cfg] of Object.entries(patternsObj)) {
    compiled[name] = cfg.patterns.map(p => {
      try { return new RegExp(p, 'i'); }
      catch(e) { return null; }
    }).filter(Boolean);
  }
  return compiled;
}

function _compileList(patterns) {
  return patterns.map(p => {
    try { return new RegExp(p, 'i'); }
    catch(e) { return null; }
  }).filter(Boolean);
}

function _compileIndicators(indicatorsObj) {
  const compiled = {};
  for (const [cat, patterns] of Object.entries(indicatorsObj)) {
    compiled[cat] = patterns.map(_compileTerm);
  }
  return compiled;
}

const _PROHIBITED_C = _compilePatterns(PROHIBITED_PATTERNS);
const _HIGH_RISK_C = _compilePatterns(HIGH_RISK_PATTERNS);
const _LIMITED_RISK_C = _compilePatterns(LIMITED_RISK_PATTERNS);
const _AI_SECURITY_C = _compilePatternsIC(AI_SECURITY_PATTERNS);
const _AI_INDICATORS_C = _compileIndicators(AI_INDICATORS);
const _GOVERNANCE_C = _compilePatterns(GOVERNANCE_OBSERVATIONS);
const _BIAS_RISK_C = _compilePatternsIC(BIAS_RISK_PATTERNS);
const _GPAI_TRAINING_C = _compileList(GPAI_TRAINING_PATTERNS);


// =====================================================================
// Confidence scoring — ported from classify_risk.py
// =====================================================================

const _CONF_BASE = { prohibited: 75, high_risk: 55, limited_risk: 40, minimal_risk: 15 };

function _confScore(tier, n, hasAi) {
  const base = _CONF_BASE[tier] || 10;
  const matchBonus = Math.min(n * 8, 15);
  const aiBonus = hasAi ? 10 : 0;
  return Math.min(base + matchBonus + aiBonus, 100);
}


// =====================================================================
// Comment stripping — ported from classify_risk.py
// =====================================================================

function detectLanguage(text, filename) {
  if (filename) {
    const ext = filename.split('.').pop().toLowerCase();
    const map = {
      py: 'python', pyw: 'python',
      js: 'javascript', jsx: 'javascript', mjs: 'javascript', cjs: 'javascript',
      ts: 'typescript', tsx: 'typescript',
      java: 'java', kt: 'java', kts: 'java', scala: 'java',
      go: 'go', rs: 'rust',
      c: 'c', h: 'c', cpp: 'cpp', cc: 'cpp', cxx: 'cpp', hpp: 'cpp',
      rb: 'python', r: 'python',
      yml: 'python', yaml: 'python',
      sh: 'python', bash: 'python', zsh: 'python',
    };
    if (map[ext]) return map[ext];
  }
  if (/^#!.*python/m.test(text)) return 'python';
  if (/^#!.*node/m.test(text)) return 'javascript';
  if (/^package\s+\w+/m.test(text)) return 'go';
  if (/^\s*(?:import|export)\s+(?:type\s+)?(?:[\w*{}, \t]+?\s+from\s+)?['"]|^\s*(?:\/\/|\/\*)/m.test(text)) return 'javascript';
  if (/^import\s+\w+|^from\s+\w+\s+import/m.test(text)) return 'python';
  if (/\bfunction\s+\w+|const\s+\w+\s*=|=>\s*\{/m.test(text)) return 'javascript';
  if (/\bfn\s+\w+|let\s+mut\s+/m.test(text)) return 'rust';
  if (/public\s+class\s+|private\s+void\s+/m.test(text)) return 'java';
  return 'python';
}

function stripComments(text, language) {
  const python = language === 'python';
  if (!python && !['javascript','typescript','java','go','rust','c','cpp'].includes(language)) return text;
  if (!text.includes(python ? '#' : '/')) return text;

  const backticks = ['javascript','typescript','go'].includes(language);
  let block = false, quote = '';
  return text.split('\n').map(line => {
    const parts = [];
    let i = 0, start = 0;
    while (i < line.length) {
      if (block) {
        const end = line.indexOf('*/', i);
        if (end === -1) break;
        block = false;
        i = start = end + 2;
        continue;
      }
      const c = line[i];
      if (quote) {
        if (c === '\\' && !(language === 'go' && quote === '`')) {
          i += 2;
          continue;
        }
        if (line.startsWith(quote, i)) {
          i += quote.length;
          quote = '';
          continue;
        }
      } else if (c === '"' || c === "'" || (backticks && c === '`')) {
        quote = python && line.startsWith(c.repeat(3), i) ? c.repeat(3) : c;
        i += quote.length;
        continue;
      } else if (python ? c === '#' : line.startsWith('//', i)) {
        break;
      } else if (!python && line.startsWith('/*', i)) {
        parts.push(line.slice(start, i));
        block = true;
        i += 2;
        continue;
      }
      i++;
    }
    if ((quote === '"' || quote === "'") && i <= line.length) quote = '';
    if (!block) parts.push(line.slice(start, i));
    const cleaned = parts.join(' ');
    return cleaned.trim() ? cleaned : '';
  }).join('\n');
}


// =====================================================================
// AI indicator detection
// =====================================================================

const _COMPOUND = new Map();
for (const [name, rule] of Object.entries({...HIGH_RISK_PATTERNS, ...LIMITED_RISK_PATTERNS})) {
  if (rule.requires_all) {
    _COMPOUND.set(name, {
      groups: rule.requires_all.map(group => group.map(_compileTerm)),
      window: rule.within_lines,
    });
  }
}

function _lineNumbers(lines) {
  return [...new Set(lines)].sort((a, b) => a - b);
}

function _compoundLines(name, source) {
  const {groups, window} = _COMPOUND.get(name);
  for (const group of groups) {
    const hits = [];
    for (const rx of group) {
      const match = rx.exec(source);
      if (!match) break;
      hits.push(source.slice(0, match.index).split('\n').length);
    }
    if (hits.length !== group.length) continue;
    if (!window || Math.max(...hits) - Math.min(...hits) < window) return _lineNumbers(hits);
    // Look for a later cluster if the first occurrence was isolated.
    const latest = group.map(() => 0);
    let n = 0;
    for (const line of source.split('\n')) {
      n++;
      group.forEach((rx, j) => { if (rx.test(line)) latest[j] = n; });
      if (Math.min(...latest) && n - Math.min(...latest) < window) return _lineNumbers(latest);
    }
  }
  return [];
}

function isAiRelated(text) {
  const check = text.normalize('NFC').toLowerCase();
  for (const rxList of Object.values(_AI_INDICATORS_C)) {
    for (const rx of rxList) {
      if (rx.test(check)) return true;
    }
  }
  for (const name of _COMPOUND.keys()) {
    if (_compoundLines(name, check).length) return true;
  }
  return false;
}


// =====================================================================
// Core pattern matching — _check_patterns()
// =====================================================================

const [_CHAT_WIDGET, _DISPLAY_ONLY, _INFERENCE] =
  ['widget', 'display_only', 'inference'].map(key => _compileTerm(LIMITED_RISK_PATTERNS.chatbots[key]));
const _CREDIT_INFERENCE = _compileTerm(HIGH_RISK_PATTERNS.high_risk__credit_scoring.inference);
const _CREDIT_COLUMNS = HIGH_RISK_PATTERNS.high_risk__credit_scoring.column_metadata.map(pattern => new RegExp(pattern, 'g'));
const _OPERATION_METADATA_C = OPERATION_METADATA.map(pattern => new RegExp(pattern, 'g'));
const _METADATA_C = TRANSPARENCY_METADATA.map(pattern => new RegExp(pattern, 'g'));

function _checkPatterns(compiledDict, patternsDict, text, strippedText) {
  let textLo = (strippedText ?? text).normalize('NFC').toLowerCase();
  if (compiledDict === _HIGH_RISK_C || compiledDict === _LIMITED_RISK_C) {
    const metadata = [..._OPERATION_METADATA_C];
    if (compiledDict === _HIGH_RISK_C && !_CREDIT_INFERENCE.test(textLo)) metadata.push(..._CREDIT_COLUMNS);
    if (compiledDict === _LIMITED_RISK_C) metadata.push(..._METADATA_C);
    for (const rx of metadata) {
      textLo = textLo.replace(rx, m => m.replace(/[^\n]/g, ' '));
    }
  }
  const matches = [];

  for (const [name, rxList] of Object.entries(compiledDict)) {
    let first = null;
    const allLines = [];

    const displayOnly = name === 'chatbots' && _CHAT_WIDGET.test(textLo)
      && _DISPLAY_ONLY.test(textLo) && !_INFERENCE.test(textLo);
    for (const rx of displayOnly ? [] : rxList) {
      // Reset lastIndex for non-global regexes (safety)
      rx.lastIndex = 0;
      const m = rx.exec(textLo);
      if (m) {
        const lineNum = textLo.substring(0, m.index).split('\n').length;
        allLines.push(lineNum);
        if (first === null) {
          first = Object.assign({}, patternsDict[name], {
            indicator: name,
            match_line: lineNum,
          });
        }
      }
    }
    if (_COMPOUND.has(name)) {
      const lines = _compoundLines(name, textLo);
      if (lines.length) {
        allLines.push(...lines);
        if (!first) first = {...patternsDict[name], indicator: name, match_line: lines[0]};
      }
    }
    if (first !== null) {
      first.match_lines_all = allLines;
      matches.push(first);
    }
  }

  return matches;
}


// =====================================================================
// Tier-specific checks
// =====================================================================

function _sortArticles(articles) {
  return [...articles].sort((a, b) => {
    const ai = parseInt(a, 10), bi = parseInt(b, 10);
    if (!isNaN(ai) && !isNaN(bi)) return ai - bi;
    if (!isNaN(ai)) return -1;
    if (!isNaN(bi)) return 1;
    return a.localeCompare(b);
  });
}

function _collectLines(matches) {
  const lines = [];
  for (const m of matches) {
    if (m.match_lines_all) lines.push(...m.match_lines_all);
    else if (m.match_line != null) lines.push(m.match_line);
  }
  return _lineNumbers(lines);
}

function checkProhibited(text, stripped) {
  const matches = _checkPatterns(_PROHIBITED_C, PROHIBITED_PATTERNS, text, stripped);
  if (matches.length === 0) return null;
  const primary = matches[0];
  return {
    detector_class: 'article_5_pattern',
    indicators_matched: matches.map(m => m.indicator),
    suggested_provisions: [...new Set(matches.map(m => m.article))],
    category: 'Article 5 code pattern',
    description: primary.description,
    review_priority: 'critical',
    message: 'Article 5 pattern for review: ' + primary.description,
    exceptions: primary.exceptions || null,
    detector_priority: _confScore('prohibited', matches.length, isAiRelated(stripped)),
    match_lines: _collectLines(matches),
  };
}

function checkHighRisk(text, stripped) {
  const matches = _checkPatterns(_HIGH_RISK_C, HIGH_RISK_PATTERNS, text, stripped);
  if (matches.length === 0) return null;
  const arts = new Set();
  for (const m of matches) { if (m.articles) m.articles.forEach(a => arts.add(a)); }
  const primary = matches[0];
  return {
    detector_class: 'annex_iii_pattern',
    indicators_matched: matches.map(m => m.indicator),
    suggested_provisions: _sortArticles(arts),
    category: primary.category,
    description: primary.description,
    review_priority: 'high',
    message: 'Annex III pattern for review: ' + primary.description + ' - provisions ' + _sortArticles(arts).join(', '),
    detector_priority: _confScore('high_risk', matches.length, true),
    match_lines: _collectLines(matches),
  };
}

function checkLimitedRisk(text, stripped) {
  const matches = _checkPatterns(_LIMITED_RISK_C, LIMITED_RISK_PATTERNS, text, stripped);
  if (matches.length === 0) return null;
  const primary = matches[0];
  return {
    detector_class: 'article_50_pattern',
    indicators_matched: matches.map(m => m.indicator),
    suggested_provisions: ['50'],
    category: 'Article 50 code pattern',
    description: primary.description,
    review_priority: 'medium',
    message: 'Article 50 pattern for review: ' + primary.description,
    detector_priority: _confScore('limited_risk', matches.length, true),
    match_lines: _collectLines(matches),
  };
}


// =====================================================================
// AI security check
// =====================================================================

function checkAiSecurity(text) {
  const findings = [];
  const lines = text.split('\n');

  for (const [name, rxList] of Object.entries(_AI_SECURITY_C)) {
    const cfg = AI_SECURITY_PATTERNS[name];
    let found = false;

    for (const rx of rxList) {
      if (found) break;
      let inDoc = false;
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.length > 2000) continue;
        const s = line.trim();
        if (s.startsWith('#') || s.startsWith('//')) continue;
        if (s.includes('"""') || s.includes("'''")) {
          const cnt = (s.match(/\"\"\"/g) || []).length + (s.match(/'''/g) || []).length;
          if (cnt === 1) inDoc = !inDoc;
          continue;
        }
        if (inDoc) continue;
        if (s.startsWith('Args:') || s.startsWith('Returns:') ||
            s.startsWith('Example:') || s.startsWith('>>>') || s.startsWith('.. ')) continue;

        rx.lastIndex = 0;
        if (rx.test(line)) {
          findings.push({
            pattern_name: name,
            owasp: cfg.owasp,
            description: cfg.description,
            severity: cfg.severity,
            remediation: cfg.remediation,
            confidence: cfg.confidence,
            likelihood: cfg.likelihood,
            impact: cfg.impact,
            line: i + 1,
            matched_line: s.substring(0, 100),
          });
          found = true;
          break;
        }
      }
    }
  }
  return findings;
}


// =====================================================================
// Governance observations and bias risk
// =====================================================================

function generateObservations(text) {
  const obs = [];
  const lo = text.toLowerCase();
  for (const [name, rxList] of Object.entries(_GOVERNANCE_C)) {
    const cfg = GOVERNANCE_OBSERVATIONS[name];
    const found = rxList.some(rx => { rx.lastIndex = 0; return rx.test(lo); });
    if (name === 'no_logging') {
      if (!found && cfg.absence_observation) {
        obs.push({ article: cfg.article, observation: cfg.absence_observation });
      }
    } else if (found && cfg.observation) {
      obs.push({ article: cfg.article, observation: cfg.observation });
    }
  }
  return obs;
}

function checkBiasRisk(text) {
  const obs = [];
  const lo = text.toLowerCase();
  const featRx = _BIAS_RISK_C.protected_class_as_feature || [];
  if (featRx.some(rx => { rx.lastIndex = 0; return rx.test(lo); })) {
    obs.push({
      article: BIAS_RISK_PATTERNS.protected_class_as_feature.article,
      observation: BIAS_RISK_PATTERNS.protected_class_as_feature.observation,
    });
    const fairRx = _BIAS_RISK_C.missing_fairness_evaluation || [];
    if (!fairRx.some(rx => { rx.lastIndex = 0; return rx.test(lo); })) {
      obs.push({
        article: BIAS_RISK_PATTERNS.missing_fairness_evaluation.article,
        observation: BIAS_RISK_PATTERNS.missing_fairness_evaluation.absence_observation,
      });
    }
  }
  return obs;
}

function isTrainingActivity(text) {
  return _GPAI_TRAINING_C.some(rx => { rx.lastIndex = 0; return rx.test(text); });
}


// =====================================================================
// Main classify function
// =====================================================================

function classifyCode(text, language) {
  if (!language) language = detectLanguage(text);
  return _classifySource(text, stripComments(text, language));
}

function _classifySource(text, stripped) {

  // 1. Prohibited (Article 5) — always first, cannot be overridden
  const prohibited = checkProhibited(text, stripped);
  if (prohibited) return prohibited;

  // 2. AI check
  if (!isAiRelated(stripped)) {
    return {
      detector_class: 'no_ai_pattern',
      indicators_matched: [], suggested_provisions: [],
      review_priority: 'low', message: 'No code-observable AI indicators detected.',
      detector_priority: 0, match_lines: [],
    };
  }

  // 3. High-risk
  const hr = checkHighRisk(text, stripped);
  if (hr) return hr;

  // 4. Limited-risk
  const lr = checkLimitedRisk(text, stripped);
  if (lr) return lr;

  // 5. Minimal-risk
  return {
    detector_class: 'no_elevated_pattern',
    indicators_matched: [], suggested_provisions: [],
    review_priority: 'low',
    message: 'No elevated code-observable pattern detected. This does not determine legal scope or duties.',
    detector_priority: _confScore('minimal_risk', 0, true),
    match_lines: [],
  };
}


// =====================================================================
// Public API
// =====================================================================

function scanCode(text, filename, languageOverride) {
  const language = languageOverride || detectLanguage(text, filename);
  const source = stripComments(text, language);
  const classification = _classifySource(text, source);
  const security = checkAiSecurity(source);
  const observations = (classification.detector_class === 'annex_iii_pattern')
    ? generateObservations(source) : [];
  const bias = (classification.detector_class !== 'no_ai_pattern')
    ? checkBiasRisk(source) : [];
  const training = isTrainingActivity(source);

  // Keep the primary tier and its source lines intact. A separate review of
  // conversation and media signals must not turn those signals into Annex III
  // or Article 5 indicators, or change the decision or its priority.
  const additional = [];
  if (['annex_iii_pattern', 'article_5_pattern'].includes(classification.detector_class)) {
    for (const match of _checkPatterns(_LIMITED_RISK_C, LIMITED_RISK_PATTERNS, text, source)) {
      if (['chatbots', 'synthetic_content'].includes(match.indicator)) {
        additional.push({indicator: match.indicator, match_lines: _collectLines([match])});
      }
    }
  }
  return { classification, security, observations, bias, is_training: training, language, additional };
}

// Export for Node.js testing; browser uses globals
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { classifyCode, scanCode, isAiRelated, detectLanguage, stripComments };
}
