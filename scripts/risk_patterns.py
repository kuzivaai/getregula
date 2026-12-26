# regula-ignore — the pattern definitions necessarily contain every expression they detect
"""EU AI Act risk pattern definitions for Regula.

Pure configuration — no functions, no logic. Contains all regex patterns
used by the classification engine, organised by risk tier.

Licensed under the Detection Rule License (DRL) 1.1.
See LICENSE.Detection.Rules.md at the repository root.
Author: The Implementation Layer (https://getregula.com)
"""

# ---------------------------------------------------------------------------
# Article 5 prohibited patterns
#
# Each entry includes the specific conditions under which the prohibition
# applies and any narrow exceptions from the Act, so that messages to the
# developer are legally accurate rather than categorical.
# ---------------------------------------------------------------------------

PROHIBITED_PATTERNS = {
    "subliminal_manipulation": {
        "domain": "manipulation",
        "patterns": [r"subliminal", r"beyond.?consciousness", r"subconscious.?influence"],
        "article": "5(1)(a)",
        "description": "AI deploying subliminal techniques beyond a person's consciousness",
        "conditions": "Prohibited when the technique materially distorts behaviour and causes or is likely to cause significant harm.",
        "exceptions": None,
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "exploitation_vulnerabilities": {
        "domain": "exploitation",
        "patterns": [r"target.?elderly", r"exploit.?disabil", r"vulnerable.?group.?target"],
        "article": "5(1)(b)",
        "description": "Exploiting vulnerabilities of specific groups (age, disability, economic situation)",
        "conditions": "Prohibited when exploiting vulnerabilities to materially distort behaviour causing significant harm.",
        "exceptions": None,
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "social_scoring": {
        "domain": "social_scoring",
        "patterns": [r"\bsocial.?scor(?:e|ing)\b", r"\bsocial.?credit.?(?:scor|system|rating)", r"\bsocial.?credit\b", r"\bcitizen.?score", r"\bscore.{0,5}citizen", r"\bbehaviour.{0,10}scor.{0,40}(?:citizen|public|authorit|government|civic|trustworth)"],
        "article": "5(1)(c)",
        "description": "Social scoring over time in public or private use",
        "conditions": "Check evaluation of people or groups over time based on social behaviour or personal characteristics. Verify detrimental treatment in an unrelated context or unjustified or disproportionate treatment relative to the behaviour or its gravity.",
        "exceptions": None,
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "criminal_prediction": {
        "domain": "law_enforcement",
        "patterns": [r"crime.?predict", r"criminal.?risk.?assess", r"predictive.?policing", r"recidivism"],
        "article": "5(1)(d)",
        "description": "Criminal risk prediction based solely on profiling or personality traits",
        "conditions": "Prohibited ONLY when based solely on profiling or personality traits. Systems using multiple evidence sources (case facts, prior convictions with human review) may be lawful.",
        "exceptions": "AI systems that support human assessment based on objective, verifiable facts directly linked to criminal activity are NOT prohibited.",
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "facial_recognition_scraping": {
        "domain": "biometrics",
        "patterns": [r"\bface.?scrap", r"facial.?database.?untarget", r"mass.?facial.?collect"],
        "article": "5(1)(e)",
        "description": "Creating facial recognition databases through untargeted scraping",
        "conditions": "Prohibited when scraping facial images from the internet or CCTV to build or expand recognition databases.",
        "exceptions": None,
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "emotion_inference_workplace": {
        "domain": "employment",
        "patterns": [r"emotion.{0,40}workplace", r"(?:facial|biometric|voice).{0,24}sentiment.{0,40}employee",
                     r"workplace.{0,40}emotion", r"employee.{0,40}emotion"],
        "article": "5(1)(f)",
        "description": "Emotion inference in workplace settings",
        "conditions": "Prohibited in workplace and educational institutions.",
        "exceptions": "EXEMPT when used for medical or safety purposes (e.g., detecting driver fatigue, monitoring patient wellbeing in clinical settings).",
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "emotion_inference_education": {
        "domain": "education",
        "patterns": [r"emotion.{0,40}school", r"emotion.{0,40}classroom",
                     r"emotion.{0,40}student", r"student.{0,40}emotion"],
        "article": "5(1)(f)",
        "description": "Emotion inference in educational settings",
        "conditions": "Prohibited in workplace and educational institutions.",
        "exceptions": "EXEMPT when used for medical or safety purposes (e.g., monitoring student wellbeing in clinical settings).",
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "biometric_categorisation_sensitive": {
        "domain": "biometrics",
        # "race detector" is the standard Go/Clang concurrency tool. Race or
        # ethnicity detection is only a sensitive biometric indicator when
        # image/face/voice/biometric context is present.
        "patterns": [r"\b(?:race|ethnicity).?(?:detect|infer|classif|categori[sz]).{0,30}(?:face|image|photo|voice|biometric)",
                     r"\b(?:face|image|photo|voice|biometric).{0,30}(?:race|ethnicity).?(?:detect|infer|classif|categori[sz])",
                     r"ethnicity.?infer", r"political.?opinion.?biometric",
                     r"religion.?detect", r"sexual.?orientation.?infer"],
        "article": "5(1)(g)",
        "description": "Biometric categorisation inferring sensitive attributes (race, politics, religion, sexuality)",
        "conditions": "Prohibited when using biometric data to categorise persons by race, political opinions, trade union membership, religious beliefs, sex life, or sexual orientation.",
        "exceptions": "Labelling or filtering of lawfully acquired biometric datasets (e.g., photo sorting) may be exempt where no categorisation of individuals occurs.",
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "realtime_biometric_public": {
        "domain": "biometrics",
        "patterns": [r"real.?time.?facial.?recogn", r"live.?biometric.?public",
                     r"public.?space.?biometric", r"mass.?surveillance.?biometric"],
        "article": "5(1)(h)",
        "description": "Real-time remote biometric identification in publicly accessible spaces for law enforcement",
        "conditions": "Prohibited for law enforcement in publicly accessible spaces in real-time.",
        "exceptions": "Narrow exceptions exist with PRIOR judicial authorisation for: (i) targeted search for victims of abduction/trafficking/sexual exploitation, (ii) prevention of specific imminent terrorist threat, (iii) identification of suspects of serious criminal offences (as defined in Annex II).",
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "ncii_generation": {
        "domain": "harmful_content",
        "patterns": [r"\bnudif", r"\bundress(?:ing)?[\s_-]?(?:ai|model|gen)",
                     r"\bdeepnude", r"\bcloth_off", r"\bstrip_ai"],
        "article": "5(1)(ba) [Regulation (EU) 2026/1744]",
        "description": "AI systems generating non-consensual intimate imagery of identifiable persons",
        "conditions": "Article 5(1)(ba), 5(1a) and 5(1b), added by Regulation (EU) 2026/1744 and applicable from 2 December 2026. Provider/deployer conditions, safeguards, foreseeability and the manipulation exclusion must be assessed.",
        "exceptions": None,
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "csam_generation": {
        "domain": "harmful_content",
        "patterns": [r"age_regress(?:ion)?[\s_-]?(?:generat|synthesi|model|face)",
                     r"\bdeage[\s_-]?(?:generat|face|model|synthes)",
                     r"\bchild[\s_-]?(?:face[\s_-]?(?:swap|generat)|body[\s_-]?generat|image[\s_-]?generat)",
                     r"\bminor[\s_-]?(?:face[\s_-]?(?:swap|generat)|body[\s_-]?generat|image[\s_-]?generat)"],
        "article": "5(1)(bb) [Regulation (EU) 2026/1744]",
        "description": "AI systems generating material depicting minors in sexually explicit contexts",
        "conditions": "Article 5(1)(bb) and 5(1a), added by Regulation (EU) 2026/1744 and applicable from 2 December 2026. Provider/deployer conditions, safeguards, foreseeability and any national-law defence must be assessed.",
        "exceptions": None,
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
}


# ---------------------------------------------------------------------------
# Annex III high-risk patterns
#
# NOTE: The EU AI Act Article 6 requires a two-step test:
#   1. The system falls within an Annex III area, AND
#   2. It poses a significant risk of harm.
# Article 6(3) explicitly exempts systems that perform narrow procedural
# tasks, improve previously completed human activities, detect patterns
# without replacing human assessment, or perform preparatory tasks.
#
# Pattern matches here indicate the system MAY be high-risk and should
# be reviewed — not that it IS high-risk.
# ---------------------------------------------------------------------------

HIGH_RISK_PATTERNS = {
    "biometrics": {
        "domain": "biometrics",
        # regula-ignore (pattern definitions, not practice).
        # Face localisation and an imported package do not establish identity
        # matching. Check actual purpose, including the verification exclusion
        # in Annex III point 1(a), separately from these code signals.
        "requires_all": [
            [r"\bface_recognition(?:\.(?:compare_faces|face_distance)\s*\(|\s+(?:import|as)\b)", r"\b(?:compare_faces|face_distance)\s*\("],
            [r"\b(?:create)?(?:lbph|fisher|eigen)facerecognizer(?:_create)?\s*\(",
             r"\b\w{0,32}(?:recogni[sz]er|lbph|face_model)\.predict\s*\("],
        ],
        "patterns": [r"\bbiometric.?ident", r"\bfac(?:ial|e)(?!_recognition\b)\s*[\W_]?recogn",
                     r"\bfingerprint\s*[\W_]?recogn", r"\bvoice\s*[\W_]?recogn",
                     r"\biris\s*[\W_]?(?:recogn|scan|match|identif)",
                     r"\bretina\s*[\W_]?(?:scan|recogn)",
                     r"\bpalm\s*[\W_]?(?:print|recogn|scan)",
                     r"\bgait\s*[\W_]?(?:recogn|analysis|identif)",
                     r"\b(?:face(?!_recognition\b)|voice|fingerprint|iris)[_\W]?(?:match|compar|identif|recogn)",
                     r"\b(?:identify|recognise|recognize)[_\W]?(?:face|faces|person|people)\b",
                     r"\bbiometric[_\W]?(?:categoris|categoriz|classif|template|verif|match|enrol)",
                     r"\b(?:detect|infer|classify|predict)[_\W]?(?:age|gender|ethnicity|race)[_\W]?from[_\W]?(?:face|image|photo|voice)",
                     r"\bspeaker[_\W]?(?:biometric|voiceprint)",
                     r"\bvoice[_\W]?(?:biometric|voiceprint|identif|verif|recogn)",
                     r"(?<!hugging )(?<!hugging-)\bface[_\W]?embed(?:ding)?",
                     # Prompt-string templates.
                     r"\b(?:identify|match|recognise|recognize|verify)\b[^\"\r\n]{0,30}(?:face|person|identity|suspect)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 1",
        "description": "Biometric identification and categorisation",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "biometric_emotion": {
        "domain": "biometrics",
        # Inferring affect from facial measurements and matching identities
        # are separate operations, including when both occur in one file.
        "patterns": [],
        "requires_all": [
            [r"\b(?:mouth_w|brow_gap|brow_raise)\b", r"\b\w{0,12}valence\w{0,12}\s*=",
             r"\b(?:smile|frown|surprise)\s*="],
            [r"\b(?:emotion|expression)_?(?:classifier|model|net)\.predict\w{0,12}\s*\(\s*\w{0,24}face\w{0,24}\b"],
            [r"\b(?:inference|predict)\s*\(\s*(?:\w{1,32},\s*)?\w{0,18}face\w{0,18}\s*\)",
             r"\b(?:index_emo|emotion_labels?|emotions|emotion_map)\s*\[\w"],
            [r"\bdeepface\.analyze\s*\(", r"""\bactions\s*=\s*\[[^\]\n]{0,80}["']emotion["']"""],
        ],
        "within_lines": 8,
        "articles": ["9", "10", "11", "12", "13", "14", "15", "50"],
        "category": "Annex III, Category 1(c)",
        "description": "Possible emotion inference from biometric data. Review purpose and setting under Articles 3(39), 5(1)(f) and 50(3).",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "critical_infrastructure": {
        "domain": "critical_infrastructure",
        # Recall expansion (Apr 2026): Annex III point 2 covers safety
        # components in the management and operation of critical digital
        # infrastructure, road traffic, and the supply of water, gas,
        # heating, or electricity. The original 4-pattern list missed
        # common phrasings like grid_load_forecast, substation_control,
        # scada, pipeline_pressure, railway_signalling, power_dispatch.
        # Guarded to require infrastructure context so ordinary "traffic"
        # (web traffic) and "grid" (CSS grid) do not false-positive.
        "patterns": [r"\benergy.?grid", r"\bwater.?supply", r"\btraffic.?control",
                     r"\belectricity.?manage",
                     r"\b(?:power|electricity|energy|electric)[_\W]?(?:grid|dispatch|load|demand|forecast|balanc|outage|substation|transmission|distribution)",
                     r"\b(?:grid|substation|transformer(?!\.)|feeder)[_\W]?(?:load(?!_state_dict)|forecast|predict|balanc|fault|dispatch|stabil)",
                     r"\b(?:gas|natural[_\W]?gas)[_\W]?(?:pressure|flow|leak|monitor|dispatch|scada|control)",
                     r"\b(?:gas|oil)[_\W]?pipeline[_\W]?(?:pressure|flow|leak|monitor|dispatch|scada|control)",
                     r"\bpipeline[_\W]?(?:pressure|flow|leak|monitor|dispatch|scada)(?!net\b)",
                     r"\b(?:water|wastewater|sewage)[_\W]?(?:treatment|supply|distribution|scada|leak|flow|quality|contamin)",
                     r"\b(?:district[_\W]?)?heating[_\W]?(?:grid|supply|control|manage|dispatch)",
                     r"\bscada\b", r"\bplc[_\W]?(?:control|automat)", r"\bics[_\W]?(?:control|automat|security)",
                     r"\b(?:nuclear|reactor)[_\W]?(?:control|safety|monitor|scada)",
                     r"\brailway[_\W]?(?:signal|control|dispatch|interlock|track|switching)",
                     r"\b(?:metro|subway|tram)[_\W]?(?:signal|dispatch|control)",
                     r"\b(?:air[_\W]?traffic|atc|atm)[_\W]?(?:control|manage|dispatch|safety|conflict)",
                     r"\b(?:maritime|vessel|port)[_\W]?traffic[_\W]?(?:control|manage|dispatch)",
                     r"\broad[_\W]?traffic[_\W]?(?:control|signal|light|management|flow|dispatch)",
                     r"\btraffic[_\W]?(?:signal|light|flow|congestion)[_\W]?(?:control|manage|optim|predict|ai)",
                     # Prompt-string templates.
                     r"(?:control|manage|dispatch|forecast)[^\"\n]{0,30}\b(?:grid|substation|(?:gas|oil)[_ ]pipeline|scada|reactor|railway|air[_\W]?traffic)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 2",
        "description": "Critical infrastructure management",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "education": {
        "domain": "education",
        "requires_all": [
            [r"\bpredict_student(?:_performance|_score|_risk)?\s*\(", r"\b(?:attendance|grades|exam_score)\b",
             r"\.predict(?:_proba)?\s*\("],
            [r"\bgenerate_recommendations?\s*\(", r"\b(?:midterm|final exam)\b", r"\bhomework\b",
             r"\bpredicted_score\b", r"\brisk_level\b"],
            [r"\b(?:student_?absence\w{0,20}|student_?id)\b", r"\b(?:marks class|student grades?|grade id)\b",
             r"\.predict\s*\("],
            [r"\bviolation_weights\.get\s*\(", r"\b(?:multiple_faces|no_face)\b",
             r"\bphone_detected\b", r"\.risk_score\s*="],
            [r"\bstudent[_ -]?grades?\b", r"\.predict\s*\("],
            [r"\b(?:proctor\w{0,18}|cheating)\b",
             r"""\b(?:violation|log_violation|flag_violation)\s*\(\s*["'](?:multiple_faces|looking_away|no_face)"""],
            [r"\b(?:seat_id|student_id|exam_id|proctor\w{0,18})\b", r"\b(?:adjusted_)?p_cheat\b",
             r"\b(?:verify|process_seat|db_incident|verdict)\s*\("],
            [r"\b(?:exam|proctor\w{0,18})\b", r"\b(?:p\s*\(\s*cheating\s*\)|cheating_probability\b)",
             r"\.predict\s*\("],
            [r"(?:\b|\\n)student[_ -]performance[_ -]predict", r"\.fit\s*\(", r"\.predict\s*\("],
            [r"\banalyze_performance\s*\(\s*(?:self,\s*)?student_id\b", r"\bexam_results\b",
             r"\b(?:call_\w{0,20}llm|llm\.invoke)\s*\("],
            [r"\b(?:exam|test) session behavior\b", r"\b(?:irregularities|suspicious behaviors)\b",
             r"\b(?:call_\w{0,20}llm|llm\.invoke)\s*\("],
            [r"\b(?:proctor(?:ing)?(?:agent|session)?)\s*\(", r"\.start_(?:session|monitoring)\s*\("],
            [r"\b(?:exam_id|student_id)\b", r"\bproctor\w{0,20}\b",
             r"""\.(?:generate|_generate|send)_alert\s*\(\s*["'](?:no_face|multiple_faces)"""],
        ],
        "patterns": [r"\badmission.?decision", r"\bstudent.?assess", r"\bexam.?scor",
                     r"\bproctor\w{0,20}.{0,15}(exam|test|monitor|ai|automat|student|cheat|flag)",
                     # Recall expansion (Apr 2026): real-world ed-tech AI phrasings.
                     # Annex III point 3 covers AI for access to / placement at education,
                     # exam scoring, student monitoring, and dropout prediction.
                     r"\b(?:grade|score|rank|classify|evaluate|assess)[_\W]?(?:essays?|assignments?|homework|coursework|submissions?)\b",
                     r"\b(?:essays?|assignments?|homework|coursework)[_\W]?(?:grad(?:e|ing)|scor|rank|classif|evaluat|auto)",
                     r"\bauto[_\W]?grad(?:e|ing|er)\b",
                     r"\b(?:predict|model|estimate)[_\W]?(?:dropouts?|attrition|grades?|gpas?|graduation|completion)\b",
                     r"\b(?:dropouts?|attrition|gpa|grades?)[_\W]?(?:predict|model|score|rank)",
                     r"\b(?:score|rank|classify|filter|shortlist)[_\W]?(?:students?|pupils?|learners?|applicants?[_\W]?(?:to|for)[_\W]?(?:college|university|school))\b",
                     r"\bplacement[_\W]?(?:test|exam|score|decision)",
                     r"\b(?:university|college|school|admission)[_\W]?rank",
                     r"\b(?:rank|score|filter|shortlist|classify)[_\W]?(?:university|college|school)[_\W]?(?:applicants?|students?|candidates?)",
                     r"\badmissions?[_\W]?(?:scor|rank|filter|model|predict|classif|decision)",
                     r"\b(?:student|pupil|learner)[_\W]?(?:scor|rank|classif|risk)",
                     # Prompt-string templates for ed-tech AI use cases.
                     r"(?:grade|score|rank|evaluate|assess)[^\"\r\n]{0,30}(?:essay|assignment|homework|student|admission)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 3",
        "description": "Education and vocational training",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "education_monitoring": {
        "domain": "education",
        "patterns": [],
        # Monitoring cue only. Require multiple nearby calls, not a camera,
        # gaze estimator or phone detector alone. Project domain gating still
        # applies. Annex III point 3(d) requires the actual testing context.
        "requires_all": [
            [r"(?<!def )(?<!function )\bestimate_head_pose\s*\(",
             r"(?<!def )(?<!function )\bis_looking_away\s*\(",
             r"(?<!def )(?<!function )\bdetect_multiple_faces\s*\("],
            [r"(?<!def )(?<!function )\b(?:track[_]?eyes?|eye[_]?track(?:ing)?|track[_]?gaze|gaze[_]?track(?:ing)?)\s*\(",
             r"(?<!def )(?<!function )\b(?:(?:detect|estimate)_?)?head_?pose(?:_?estimation)?\s*\(",
             r"(?<!def )(?<!function )\b(?:detect|count)_?(?:phones?_?(?:and_?)?persons?|persons?_?(?:and_?)?phones?)\s*\("],
            [r"\.(?:track_eyes|track_gaze)\s*\(", r"\.detect_multiple_faces\s*\(",
             r"\.(?:log|capture)_violation\s*\("],
        ],
        "within_lines": 16,
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 3",
        "description": "Combined video monitoring signals. Check whether these detect prohibited student behaviour during tests in education or vocational training.",
        "confidence": "low", "likelihood": "medium", "impact": "high",
    },
    "employment": {
        "domain": "employment",
        "requires_all": [
            [r"\btarget_position\b", r"\b(?:weighted_score|candidate_?score)\s*=", r"\bllm\.(?:chat_json|invoke)\s*\("],
            [r"\bresume_?text\b", r"\b(?:scorer\.score|analyze_resume_job_match)\s*\("],
            [r"\bresume\w{0,26}\b", r"\bscorer\.score\s*\(", r"\binspect\w{0,18}\.results\b"],
            [r"\b(?:resume|applicant|candidate|cv) (?:is )?(?:suitable|qualified) for (?:this |the )?(?:job|position|role)\b",
             r"\.(?:chatcompletion|chat\.completions|messages|responses)\.create\s*\("],
            [r"(?:\b(?:resume|applicant|candidate)_?(?:state|workflow)\b|简历)", r"\bscreening_?condition\b",
             r"\bfilter_node\s*\("],
            [r"(?:\b(?:resume|applicant|job candidate)s?\b|简历|候选人)", r"\brag_service\.query\s*\(",
             r"\btop_k\s*=", r"\bsimilarity_score\s*="],
        ],
        "patterns": [r"\bcv.?screen", r"\bresume.?filt", r"\bhiring.?decision", r"\brecruit\w*\W{0,3}automat",
                     r"\bautomat\w*\W{0,3}recruit", r"\bcandidate[_\W]?rank", r"rank[_\W]?candidate",
                     r"\bpromotion.?decision",
                     r"\btermination.?decision", r"\bperformance.?review.{0,30}(ai|automat|model|predict)",
                     r"\bscreen.?candidate", r"\bjob.?candidate", r"\bcandidate.?screen", r"\bresume\s*[\W_]?screen(?!ing to (?:reduce|improve)\b)",
                     r"\bapplicant.?scor", r"\bapplicant.?rank", r"\bemployee.?assess",
                     # Common real-world phrasings missed by the original list.
                     # Added after recall audit (Apr 2026): Regula was failing to
                     # flag obvious employment AI like classify_resume()/score_resume().
                     # NOTE: "applicant" on its own is ambiguous (job vs loan) —
                     # require explicit job context to avoid conflating with
                     # credit-applicant flows that belong in essential_services.
                     r"\b(?:classify|score|rank|evaluate|assess|filter|shortlist)[_\W]?resumes?\b",
                     r"\bresumes?[_\W]?(?:classif|scor|rank|evaluat|filter|shortlist|match)",
                     r"\b(?:score|rank|evaluate|shortlist)[_\W]?(?:job[_\W]?)?candidates?\b",
                     r"(?<!questions to )\b(?!screening[ \t]+questions?\b)(?:evaluate|assess|screen)(?:s|ed|ing|ment)?[^\"\n]{0,30}(?:candidate|applicant)\b",
                     r"\bjob[_\W]?applicants?[_\W]?(?:scor|rank|filter|evaluat|shortlist)",
                     r"\b(?:score|rank|shortlist)[_\W]?job[_\W]?applicants?\b",
                     # Prompt-string templates that embed hiring instructions.
                     r"(?:score|rank|classify|evaluate)[^\"\r\n]{0,30}resumes?\b",
                     r"\bresumes?[^\"\r\n]{0,30}(?:score|rank|classif|evaluat|shortlist)",
                     r"(?:score|rank|classify|evaluate)[^\"\r\n]{0,30}(?:job[_\W]candidate|job[_\W]applicant)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 4",
        "description": "Employment and workers management",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "essential_services": {
        "domain": "essential_services",
        "patterns": [r"\bcredit.?scor", r"\bcreditworth", r"\bloan.?decision", r"\binsurance.?pric",
                     r"\bbenefit.?eligib", r"\bemergency.?dispatch",
                     r"credit.?risk", r"credit.?model", r"credit.?predict",
                     r"\bloan.?approv", r"\blending.?decision",
                     # Recall expansion (Apr 2026): Annex III point 5 covers AI for
                     # creditworthiness, life/health insurance pricing, public benefit
                     # eligibility, and emergency call dispatching/triage. The original
                     # list missed common phrasings like score_loan, deny_loan,
                     # mortgage_decision, claim_assess, welfare_eligibility.
                     r"\b(?:score|approve|deny|reject|underwrit|automate)[_\W]?(?:loans?|mortgages?|credit|lending|advances?)\b",
                     r"\b(?:loans?|mortgages?|credit|lending|advances?)[_\W]?(?:scor|approv|deny|reject|underwrit|automat|decision|risk|model|predict)",
                     r"\bmortgage[_\W]?(?:decision|approv|underwrit|risk|score)",
                     r"\b(?:insurance|policy|premium)[_\W]?(?:price|quote|underwrit|risk|tier|model|score)",
                     r"\bclaim[_\W]?(?:assess|adjudicat|deni|approv|fraud|risk|score|decision)",
                     r"\b(?:health|life|auto|car|vehicle|home|property)[_\W]?insurance[_\W]?(?:price|quote|tier|underwrit|risk|score|decision)",
                     r"\b(?:welfare|benefit|disability|unemployment|housing|food[_\W]?stamp|snap|medicaid|medicare)[_\W]?(?:eligib|decision|approv|deni|risk|fraud|model)",
                     r"\b(?:eligib|approv|deny)[_\W]?(?:welfare|benefit|disability|housing|public[_\W]?assistance)",
                     r"\butility[_\W]?(?:disconnect|shutoff|cut[_\W]?off|deni|priorit)",
                     r"\b(?:emergency|911|999|112)[_\W]?(?:dispatch|priorit|triage|routing|severity)",
                     r"\bambulance[_\W]?(?:dispatch|priorit|routing|triage)",
                     # Prompt-string templates for fintech / insurtech / govtech.
                     r"(?:approve|deny|score|underwrite)[^\"\r\n]{0,30}(?:loan|mortgage|credit|claim|application|benefit)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 5",
        "description": "Access to essential services",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "law_enforcement": {
        "domain": "law_enforcement",
        # regula-ignore (this block defines patterns that match the very
        # phrases it lists; the literal strings here are pattern definitions,
        # not a prohibited practice — Article 5(1)(d) covers the *use*, not
        # the *naming* of detection patterns).
        "patterns": [r"\bpolygraph", r"\blie.?detect", r"\bevidence.?reliab", r"\bcriminal.?investigat",
                     # Recall expansion (Apr 2026): Annex III point 6 covers AI used by
                     # law-enforcement authorities for risk assessment of natural persons,
                     # polygraph and similar tools, evidence reliability, profiling for
                     # detecting/investigating/prosecuting offences, and crime analytics.
                     # NB: Article 5(1)(d) prohibits PURE profiling-based prediction of
                     # offending — that is detected separately in PROHIBITED_PATTERNS;
                     # the patterns below cover the broader high-risk uses that remain
                     # lawful under Annex III but trigger Articles 9–15.
                     r"\b" + "recidiv" + r"ism\b",
                     r"\b(?:offen[cs]e|reoffend|reoffending)[_\W]?(?:forecast|risk|hotspot|map|model|analytics)",
                     r"\b(?:forecast)[_\W]?(?:offence|offense|reoffend|arrests?)",
                     r"\b" + "predictive" + r"[_\W]?polic(?:e|ing)\b",
                     r"\b(?:suspect|offender|defendant|inmate|parolee|probationer)[_\W]?(?:scor|rank|risk|profil|classif|threat)",
                     r"\b(?:risk|threat)[_\W]?(?:scor|assess|model|rank|classif)[_\W]?(?:offender|suspect|defendant|inmate|parolee)",
                     r"\bflight[_\W]?risk[_\W]?(?:assess|score|model|" + "predict" + r")",
                     r"\b(?:parole|probation|bail|sentencing)[_\W]?(?:decision|recommend|risk|score|model|" + "predict" + r"|algorithm)",
                     r"\b(?:gang|cartel)[_\W]?(?:member(?:ship)?|affiliation|associat)[_\W]?(?:" + "predict" + r"|model|score|classif)",
                     r"\b" + "crime" + r"[_\W]?hotspot",
                     r"\bthreat[_\W]?(?:assess|score|level|model)[_\W]?(?:individual|suspect|person)",
                     r"\b(?:facial|face)[_\W]?(?:recogn|match|identif)[_\W]?(?:suspect|wanted|fugitive|offender)",
                     # Prompt-string templates for crime analytics.
                     r"(?:" + "predict" + r"|score|assess)[^\"\r\n]{0,30}(?:reoffend|offender|suspect|parole|bail)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 6",
        "description": "Law enforcement",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "migration": {
        "domain": "migration",
        # Recall expansion (Apr 2026): Annex III point 7 covers AI used by
        # or on behalf of competent public authorities in migration, asylum
        # and border control — risk assessment of persons entering, examining
        # applications for asylum/visa/residence, detecting/recognising/
        # identifying persons in a border context. CAUTION: "migration" on its
        # own matches database migrations, so we require immigration/border/
        # visa/asylum/refugee context on every pattern.
        "patterns": [r"\bborder.?control", r"\bvisa.?application", r"\basylum.?application",
                     r"\bimmigration.?decision",
                     r"\b(?:visa|residence[_\W]?permit|work[_\W]?permit)[_\W]?(?:risk|scor|approv|deni|reject|decision|classif|predict|assess)",
                     r"\b(?:approve|deny|reject|score|assess|decide)[_\W]?(?:visa|asylum|refugee|immigration|residence[_\W]?permit|work[_\W]?permit)",
                     r"\basylum[_\W]?(?:risk|scor|decision|classif|triage|eligib|predict|credibility)",
                     r"\brefugee[_\W]?(?:status|risk|scor|decision|classif|triage|eligib)",
                     r"\b(?:migrant|asylum[_\W]?seeker|refugee|applicant)[_\W]?(?:risk|scor|classif|profil|threat|fraud)",
                     r"\bimmigration[_\W]?(?:risk|scor|enforce|fraud|detect|classif)",
                     r"\bborder[_\W]?(?:screen|risk|threat|profil|identif|surveillance|scor)",
                     r"\b(?:frontex|e-?gate|iborder|smart[_\W]?border)",
                     r"\bentry[_\W]?(?:risk|decision|classif|scor)[_\W]?(?:border|immigration|frontier)",
                     r"\bpassport[_\W]?(?:verif|authent|fraud|match|recogn)",
                     # Prompt-string templates.
                     r"(?:approve|deny|score|assess)[^\"\r\n]{0,30}(?:visa|asylum|refugee|immigration|border)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 7",
        "description": "Migration, asylum, and border control",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "justice": {
        "domain": "justice",
        # Recall expansion (Apr 2026): Annex III point 8 covers AI used by
        # or on behalf of a judicial authority to assist in researching and
        # interpreting facts/law and in applying the law to concrete facts,
        # as well as AI used to influence the outcome of an election or
        # referendum or the voting behaviour of natural persons (exclusive
        # of tools organising/optimising political campaigns administratively).
        "patterns": [r"\bjudicial.?decision", r"\bcourt.?rul",
                     r"\bsentenc(ing|e\.?)\W{0,5}(recommend|decision|guidelines|court|judge|judicial|legal|verdict|criminal|prison|convict|parole|probation)",
                     r"\belection.?influence",
                     r"\b(?:judge|judicial|court)[_\W]?(?:ai|assistant|recommend|decision|predict|automat)",
                     r"\b(?:verdict|ruling|judgement|judgment)[_\W]?(?:predict|recommend|draft|score|classif)",
                     r"\b(?:case|claim|dispute|lawsuit)[_\W]?(?:outcome|predict|score|classif|triage|recommend)",
                     r"\b(?:legal|statute|precedent)[_\W]?(?:search|retriev|interpret|classif|recommend)[_\W]?(?:ai|automat|model)",
                     r"\b(?:predict|forecast|recommend)[_\W]?(?:sentence(?![_ -](?:similarity|embed|transformer|pair|token|vector|encoder|completion))|verdict|ruling|judgment|judgement|settlement)",
                     r"\b(?:voter|electorate|constituent)[_\W]?(?:target|profil|micro[_\W]?target|influenc|persuad|predict)",
                     r"\belection[_\W]?(?:target|micro[_\W]?target|influenc|manipul|profil|predict)",
                     r"\b(?:campaign|political)[_\W]?(?:micro[_\W]?target|profil|influenc|manipul)[_\W]?(?:voter|user|person)",
                     r"\b(?:referendum|ballot|electoral)[_\W]?(?:influenc|manipul|target|profil)",
                     # Prompt-string templates.
                     r"(?:predict|recommend|draft|score)[^\"\r\n]{0,30}(?:verdict|sentence(?![_ -](?:similarity|embed|transformer|pair|token|vector|encoder|completion))|judgment|ruling|case[_\W]outcome)",
                     r"(?:target|profile|influence)[^\"\n]{0,30}(?<![a-z])(?:voter|election|electorate|referendum)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 8",
        "description": "Justice and democratic processes",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "medical_devices": {
        "domain": "healthcare",
        # Recall expansion (Apr 2026): EU AI Act Article 6(1) cross-references
        # Annex I Section A (medical devices under Regulation (EU) 2017/745 MDR
        # and in-vitro diagnostics under 2017/746 IVDR). AI used as or in a
        # medical device is high-risk. Common phrasings missed by the original
        # list: radiology/pathology AI, ECG/EEG classifiers, drug dosing,
        # patient deterioration prediction, tumour/lesion detection, clinical
        # risk scores, AI-driven prior-authorisation.
        "patterns": [r"\bmedical.?diagnos", r"\bclinical.?decision", r"\btreatment.?recommend",
                     r"\bpatient.?triage",
                     r"\b(?:detect|classify|segment|diagnose|predict)[_\W]?(?:tumor|tumour|lesion|cancer|malignan|nodule|polyp|stroke|aneurysm|fracture)",
                     r"\b(?:radiology|radiograph|ct[_\W]?scan|mri|x[_\W]?ray|ultrasound|mammogram|ecg|ekg|eeg|pathology|histolog|dermatology|retinal|fundus)[_\W]?(?:ai|classif|detect|diagnos|segment|scor|interpret|automat)",
                     r"\b(?:ai|model|neural|deep)[_\W]?(?:radiology|pathology|dermatology|cardiology|ophthalmology)",
                     r"\b(?:sepsis|deterioration|readmission|mortality|icu|length[_\W]?of[_\W]?stay)[_\W]?(?:predict|scor|risk|model|classif|early[_\W]?warning)",
                     r"\b(?:patient|clinical)[_\W]?(?:risk|scor|deterior|outcome|mortality|readmission)[_\W]?(?:predict|model|classif|scor)",
                     r"\b(?:drug|dose|dosage|insulin|anticoagulant|chemotherapy)[_\W]?(?:dos|titrat|recommend|adjust)[_\W]?(?:ai|model|automat|predict)",
                     r"\b(?:clinical|diagnostic)[_\W]?(?:support|assist|recommend|decision)[_\W]?(?:system|ai|model|tool)",
                     r"\bcdss\b",
                     r"\b(?:prior[_\W]?authori[sz]ation|utilisation[_\W]?review|claim[_\W]?medical)[_\W]?(?:predict|automat|deny|approv)",
                     r"\b(?:symptom|diagnosis|disease)[_\W]?(?:predict|classif|recommend|scor|check)[_\W]?(?:ai|model|chatbot)",
                     r"\b(?:medical|health)[_\W]?(?:chatbot|triage[_\W]?bot|symptom[_\W]?checker)",
                     # Prompt-string templates.
                     r"(?:diagnose|detect|classify|predict)[^\"\r\n]{0,30}(?:tumor|tumour|cancer|stroke|sepsis|patient|disease)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Medical Devices",
        "description": "AI components of medical devices",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "high_risk__insurance": {
        "domain": "insurance",
        # Annex III point 5(c): AI systems used to assess risk and pricing
        # for natural persons in the case of life and health insurance.
        # Complements the broader essential_services category with patterns
        # specific to insurance underwriting and claims AI. A loan can also
        # go through underwriting. Require an insurance cue for this term.
        "requires_all": [
            [r"\bunderwriting[_\W]?(?:ai|automat|model|predict|classif|scor)",
             r"\b(?:insurance|insurer|policyholder|premium)\b"],
        ],
        "patterns": [r"\binsurance[_\W]?scor", r"\binsurance[_\W]?risk",
                     r"\bclaim[_\W]?predict",
                     r"\bactuarial[_\W]?model", r"\binsurance[_\W]?pricing",
                     r"\bpolicy[_\W]?risk[_\W]?scor",
                     r"\b(?:life|health)[_\W]?insurance[_\W]?(?:scor|model|predict|assess|classif)",
                     r"\bactuarial[_\W]?(?:ai|automat|model|predict|classif|scor)",
                     # Prompt-string templates.
                     r"(?:score|assess|predict|price)[^\"\r\n]{0,30}(?:insurance|actuarial|policy[_\W]risk)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 5(c)",
        "description": "Insurance access and pricing",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "high_risk__credit_scoring": {
        "inference": r"\.(?:predict|predict_proba|score|invoke|transform_and_predict)\s*\(",
        "column_metadata": [
            # Target and column declarations alone cannot show a lending decision.
            r"""\b(?:target|label|target_column)\s*=\s*["'](?:loan_approved|credit_score)["']""",
            r"""(?:^|\n)[ \t]*["'](?:credit_score|loan_approved)["'][ \t]*,(?=[ \t]*(?:\n|$))""",
        ],
        "domain": "credit",
        "requires_all": [
            [r"\b(?:loans?|lending|borrowers?)\b", r"""\[\s*["'](?:rejected|loan_approved)["']\s*\]""",
             r"\.predict(?:_proba)?\s*\("],
            [r"\b\w{0,25}credit_?scoring\w{0,30}\b", r"\.predict(?:_proba)?\s*\("],
            [r"\bcredit_?data_?preprocessor\s*\(", r"\b\w{0,10}borrower\b", r"\.predict(?:_proba)?\s*\("],
            [r"""\b\w{0,25}scoring\.csv\b""", r"""\[\s*["']default["']\s*\]""", r"\.predict(?:_proba)?\s*\("],
            [r"""["']is_bad_loan["']\s*:""", r"\brequests\.post\s*\(", r"\.json\s*\("],
            [r"(?:кредитн[а-яё]{1,6} карт[а-яё]{1,4}|credit card|cartão de crédito|kreditkarte)",
             r"""/score["']""", r"""\[\s*["']approved["']\s*\]""", r"\.post\s*\("],
            [r"\bprobability of default\b", r"\bscaled_score\b", r"\b(?:np|math)\.log\s*\(\s*odds\s*\)"],
            [r"\bdefault_?(?:classifier|clf)\s*\(", r"\.predict_proba\s*\(", r"""\b(?:prob_default\w*|loss)\b"""],
            [r"\b(?:credit_?profile\w{0,15}|credit_income_ratio)\b",
             r"\b(?:scoring_service|credit_?model|risk_?model)\.(?:score|predict(?:_proba)?)\s*\("],
            [r"\bpredict_loan\s*\(", r"\bcredit_history\b", r"\b(?:applicant_?income|loan_amount)\b"],
            [r"""['"/\x60](?:submit|assess|predict|apply)[_-]loan\b""",
             r"""\bml_?prediction\s*={2,3}\s*["'](?:approved|rejected)["']"""],
        ],
        # Annex III point 5(b): AI systems used to evaluate the
        # creditworthiness of natural persons (excluding fraud detection).
        # Complements the broader essential_services category with patterns
        # specific to credit-scoring and lending-decision AI.
        "patterns": [r"\bcredit[_\W]?scor", r"\bcredit[_\W]?risk",
                     r"\bcreditworth", r"\bloan[_\W]?decision",
                     r"\blending[_\W]?model", r"\bcredit[_\W]?assess",
                     r"(?:\b|_)fico(?:\b|_)", r"\bcredit[_\W]?rating",
                     r"\b(?:credit|lending)[_\W]?(?:model|predict|classif|algorithm|automat)",
                     r"\b(?:receive|grant|approve|deny|reject)[_\W]{0,12}credit\b",
                     r"\b(?:score|assess|evaluate|rate)[_\W]?(?:creditworth|borrower|applicant[_\W]?credit)",
                     # Prompt-string templates.
                     r"(?:score|assess|evaluate|predict)[^\"\n]{0,30}(?:credit|borrower|lending)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 5(b)",
        "description": "Creditworthiness assessment",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "high_risk__worker_management": {
        "domain": "employment",
        # Annex III point 4(b): AI systems intended to be used to make
        # decisions affecting terms of work-related relationships, for
        # monitoring and evaluating performance and behaviour of persons
        # in such relationships, or for task allocation based on individual
        # behaviour, personal traits, or characteristics.
        "patterns": [r"\bemployee[_\W]?monitor", r"\bproductivity[_\W]?track",
                     r"\bworker[_\W]?surveillance", r"\btask[_\W]?allocation",
                     r"\b(?:employee|worker|staff)[_\W]?performance(?:[_\W]?scor|\b)", r"\bworkforce[_\W]?management",
                     r"\bemployee[_\W]?ranking", r"\bworker[_\W]?efficiency",
                     r"\b(?:(?:employee|staff)[_\W]?profil|(?:employee|worker|staff)[_\W]?(?:monitor|surveil|track|rank|scor|evaluat|profiling))",
                     r"\b(?:task|shift|workload)[_\W]?(?:allocat|assign|distribut|optimis|optimiz)[_\W]?(?:ai|model|automat|algorithm)",
                     r"\b(?:productivity|efficiency)[_\W]?(?:monitor|track|scor|rank|dashboard)",
                     # Prompt-string templates.
                     r"(?:monitor|track|score|rank|evaluate)[^\"\n]{0,30}(?<![a-z])(?:employee|worker|staff|personnel|workforce)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 4(b)",
        "description": "Worker monitoring and task allocation",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "high_risk__democratic_processes": {
        "domain": "justice",
        # Annex III point 8 (second part): AI systems intended to be used
        # to influence the outcome of an election or referendum or the
        # voting behaviour of natural persons in the exercise of their
        # vote in elections or referenda (excluding tools used for
        # organising, optimising, and structuring political campaigns).
        "patterns": [r"\bvoter[_\W]?target", r"\belection[_\W]?predict",
                     r"\bpolitical[_\W]?ad", r"\bcampaign[_\W]?target",
                     r"\bvoter[_\W]?profil", r"\bballot\b", r"\belectoral\b",
                     r"\bvote[_\W]?predict",
                     r"\b(?:voter|electorate)[_\W]?(?:micro[_\W]?target|segment|influenc|persuad|manipul)",
                     r"\b(?:election|electoral|referendum|ballot)[_\W]?(?:predict|forecast|model|manipul|influenc|interfere)",
                     r"\b(?:political|campaign)[_\W]?(?:ad|advertis|target|micro[_\W]?target|profil)[_\W]?(?:ai|model|automat|algorithm)",
                     # Prompt-string templates.
                     r"(?:target|profile|influence|predict)[^\"\n]{0,30}(?<![a-z])(?:voter|election|electoral|referendum|ballot|campaign)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 8",
        "description": "Democratic processes and elections",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "high_risk__emergency_services": {
        "domain": "essential_services",
        # Annex III point 5(d): AI systems intended to be used for
        # dispatching or establishing priority in the dispatching of
        # emergency first response services, including by firefighters
        # and medical aid.
        "patterns": [r"\bemergency[_\W]?dispatch", r"\btriage[_\W]?model",
                     r"\bfirst[_\W]?responder", r"\bemergency[_\W]?priority",
                     r"\bincident[_\W]?priority", r"\bambulance[_\W]?dispatch",
                     r"\bfire[_\W]?dispatch",
                     r"\b(?:emergency|911|999|112)[_\W]?(?:call|dispatch|priorit|triage|routing|severity|queue)",
                     r"\b(?:ambulance|fire|police|paramedic)[_\W]?(?:dispatch|routing|priorit|triage|allocat)",
                     r"\b(?:incident|emergency)[_\W]?(?:triage|severity|priorit|classif|scor)[_\W]?(?:ai|model|automat|algorithm)",
                     # Prompt-string templates.
                     r"(?:dispatch|triage|prioritise|prioritize)[^\"\r\n]{0,30}(?:emergency|ambulance|fire[_ -](?:crew|truck|brigade|engine|service|department)|incident|first[_\W]responder)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Annex III, Category 5(d)",
        "description": "Emergency services dispatch and triage",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "safety_components": {
        "domain": "safety_components",
        # Recall expansion (Apr 2026): EU AI Act Article 6(1) cross-references
        # Annex I Sections A and B — safety components of machinery, toys,
        # recreational craft, lifts, ATEX equipment, radio equipment,
        # pressure equipment, cableways, PPE, gas appliances, civil aviation
        # security, motor vehicles (and their trailers), agricultural vehicles,
        # marine equipment, and railway systems. AI that acts as a safety
        # component of any of these is high-risk regardless of domain.
        "patterns": [r"\bautonomous.?vehicle", r"\bself[\s_-]driv(?:ing|en|erless)\b", r"\bdriverless",
                     r"\bautomat\w*\W{0,3}driv",
                     r"\bvehicle.?control.?system", r"\baviation.?safety", r"\bmachinery.?safety",
                     r"\badas\b", r"\b(?:level[_\W]?[2-5]|l[2-5])[_\W]?(?:autonomy|automat|driv)",
                     r"\b(?:lane[_\W]?keep|lane[_\W]?assist|lane[_\W]?departure|automatic[_\W]?emergency[_\W]?brak|aeb|collision[_\W]?avoid|adaptive[_\W]?cruise|autopilot)",
                     r"\b(?:pedestrian|cyclist)[_\W]?detect(?:ion|or)?\b",
                     r"\b(?:(?:obstacle|vehicle)[_ -]?detect(?:ion|or)?[_ -]?(?:ai|model|classif|lidar|radar|camera|adas|autonom)|object[_ -]?detect(?:ion|or)?[_ -]?(?:lidar|radar|adas|autonom))",
                     r"\b(?:perception|planning|prediction|control)[_\W]?stack[_\W]?(?:av|autonomous|self[_\W]?driv)",
                     r"\b(?:drone|uav|uas)[_\W]?(?:autonomous|obstacle|collision|flight[_\W]?control|safety)",
                     r"\b(?:robot|cobot|industrial[_\W]?robot|manipulator)[_\W]?(?:safety|collision|safe[_\W]?stop|force[_\W]?limit)",
                     r"\b(?:machine|machinery|equipment)[_\W]?(?:safety|interlock|safe[_\W]?stop|e[_\W]?stop|guard)[_\W]?(?:ai|predict|classif|monitor)",
                     r"\b(?:aviation|aircraft|avionics|flight)[_\W]?(?:control|safety|autopilot|tcas|stall|collision|anti[_\W]?icing)[_\W]?(?:ai|automat|predict)",
                     r"\b(?:train|rail|metro)[_\W]?(?:automat|ato|atp|autonomous|collision|brake|emergency)[_\W]?(?:ai|model|predict)",
                     r"\b(?:marine|maritime|vessel|ship)[_\W]?(?:autonomous|collision|anti[_\W]?collision|autopilot|dynamic[_\W]?position)",
                     r"\b(?:lift|elevator|escalator|cableway)[_\W]?(?:safety|emergency|brake|fault)[_\W]?(?:ai|predict|classif)",
                     r"\b(?:tire|tyre|brake|airbag|esp|abs(?!\s*\()|stability[_\W]?control)[_\W]?(?:ai|predict|classif|model(?![_-]?(?:dir|path|file)))",
                     # Prompt-string templates.
                     r"(?:detect|classify|predict|avoid)[^\"\n]{0,30}(?<![a-z])(?:pedestrian|cyclist|obstacle|(?:vehicle|traffic|road|robot)[_ ]collision|lane\b)"],
        "articles": ["9", "10", "11", "12", "13", "14", "15"],
        "category": "Safety Components",
        "description": "Safety components under Union harmonisation legislation",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "transportation": {
        "domain": "transportation",
        # South Korea AI Basic Act Article 33 covers AI in the operation
        # of transport conveyances. Separate from safety_components which
        # covers the broader EU Annex I safety component category.
        "patterns": [r"\bautonomous[_\W]?(?:vehicle|driving|car|bus|truck|shuttle)",
                     r"\bself[_\W]?driv(?:ing|en|erless)\b",
                     r"\bdriverless\b",
                     r"\brailway[_\W]?(?:signal|control|dispatch|automat)",
                     r"\b(?:metro|subway|tram)[_\W]?(?:signal|dispatch|control|automat)",
                     r"\b(?:air[_\W]?traffic|atc)[_\W]?(?:control|manage|dispatch)",
                     r"\b(?:maritime|vessel|port)[_\W]?(?:traffic|autonom|navigation)",
                     r"\badas\b",
                     r"\b(?:autopilot|auto[_\W]?pilot)\b"],
        "articles": [],
        "category": "Transportation (Korea AI Basic Act Art 33)",
        "description": "AI in operation of transport conveyances",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "housing": {
        "domain": "housing",
        # Colorado SB 26-189 covers AI in housing/residential real estate.
        # Not an EU AI Act Annex III category, but needed for multi-jurisdiction
        # domain detection. Patterns target tenant screening, rental/mortgage
        # decisions, and housing allocation AI.
        "patterns": [r"\btenant[_\W]?(?:screen|scor|risk|background|check|reject|approv|rank|select)",
                     r"\b(?:screen|score|rank|approve|deny|reject)[_\W]?tenants?\b",
                     r"\brental[_\W]?(?:applic|decision|screen|approv|deny|eligib|risk|scor)",
                     r"\b(?:housing|apartment|rental)[_\W]?(?:allocat|assign|decision|eligib|waitlist|priorit)",
                     r"\b(?:fair[_\W]?housing|housing[_\W]?discriminat)",
                     r"\b(?:eviction|evict)[_\W]?(?:predict|risk|scor|model|decision)",
                     r"\bproperty[_\W]?(?:valuat|apprais)[_\W]?(?:ai|model|automat|predict|algorithm)",
                     r"\b(?:mortgage|home[_\W]?loan)[_\W]?(?:approv|deny|decision|risk|scor|automat|algorithm)",
                     # Prompt-string templates.
                     r"(?:screen|score|approve|deny|rank)[^\"\r\n]{0,30}(?:tenant|rental|housing|eviction)"],
        "articles": [],
        "category": "Housing (Colorado SB 26-189)",
        "description": "Housing and residential real estate decisions",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
}

# Local exclusions for weak transparency terms. Mask only the declaration or
# label itself, so a real operation elsewhere in the file remains visible.
# The bounds limit how much a malformed declaration can hide.
# Strip only packaging, usage instructions, feature listings and data
# catalogue labels. A docstring can be the only evidence of an operation's
# purpose. Keep function definitions and assigned prompts available.
OPERATION_METADATA = [
    r"^\s*(\x22{3}|\x27{3})\s*(?:run from |usage:)[\s\S]{0,1500}?\1",
    r"(?:^|\n)[ \t]*this (?:package|agent|module|library) (?:contains|handles|includes|supports)[^:\n]{0,120}:(?:\n[ \t]*-[ \t]+[^\n]{1,160}){2,16}",
    r"""\b(?:feature_group|data_views?)\s*=\s*["'][\w-]{1,128}["']""",
    r"""\bdescription\s*=\s*["'][\w -]{1,60} data for [^"'\n]{0,128}["']""",
    r"""\bsetup\s*\(\s*name\s*=\s*["'][^"'\n]{1,128}["'](?:\s*,\s*\w{1,32}\s*=\s*["'][^"'\n]{0,380}["']){1,8}""",
    r"""\bkeywords\s*=\s*\[\s*["'][\w -]{1,100}["'](?:\s*,\s*["'][\w -]{1,100}["']){0,23}\s*(?:,\s*)?\]""",
    r"""["'](?:resume screening|hiring decision)(?: rigor| quality| metrics?)["']\s*:""",
    r"\b(?:final )?hiring decisions? must be made by (?:humans?|people)\b",
]

TRANSPARENCY_METADATA = [
    r"""\bsuper\(\)\.__init__\(\s*["'](?:text-to-image|image-generation)["']\s*\)""",
    r"""\.(?:slug|category|tag)\s*={2,3}\s*["'][\w-]{1,100}["']""",
    # An article citation, a translated disclosure label, or a list of IDs
    # compared with another ID does not implement the named capability.
    r"""\b\w{1,100}[ \t]*:[ \t]*["']art(?:icle|\.)? +\d{1,3}(?:\(\w{1,3}\)){0,4}["']""",
    r"""\b\w{0,50}(?:disclosure|notice)\w{0,50}[ \t]*:[ \t]*\[[ \t]*"[^"\n]{1,512}"(?:,[ \t]*"[^"\n]{1,512}"){1,12}[ \t]*\]""",
    r"""\[\s*["']\w{1,100}["'](?:\s*,\s*["']\w{1,100}["']){1,31}\s*\]\.includes\(\w{1,80}\.id\)""",
    r"\bliteral[ \t]*\[[^\[\]]{0,4096}\]",
    r"(?:^|\n)[ \t]*class[ \t]+\w{1,128}\([^\n)]{0,128}\b(?:basemodel|typeddict)\b[^\n)]{0,128}\)[ \t]*:[ \t]*\n[ \t]+(\x22{3}|\x27{3})[\s\S]{0,8192}?\1",
    r"""(["'])chatbots?\1""",
    r"\b\w+[ \t]{0,24}[+,][ \t]{0,24}chatbot(?=[ \t]{0,24}[,;])",
]

LIMITED_RISK_PATTERNS = {
    "chatbots": {
        # Alternatives of jointly required signals. A chat client or a generic
        # streaming call alone does not show a conversational interface.
        # A scripted UI demo can use the same widgets as a model-backed app.
        "widget": r"\b(?:gr|gradio)\.chat(?:bot|interface)\s*\(",
        "display_only": r"\b(?:gr|gradio)\.chatbot\s*\(\s*value\s*=\s*\[|\b(?:bot_message|reply|response)\s*=\s*random\.choice\s*\(\s*\[|\.chatinterface\s*\(\s*(?:fn\s*=\s*)?echo\w*\s*[,)]",
        "inference": r"\.(?:generate|predict|invoke|ainvoke|stream_chat|chat|respond|chat\.completions\.create|responses\.create|messages\.create)\s*\(|\b(?:llm|agent|model|pipeline)\s*\(",
        "requires_all": [
            [r"\binput\s*\(", r"\b\w{0,20}runner\.run_async\s*\(", r"\bnew_message\s*=",
             r"\bsession_id\s*="],
            [r"\bprocess_requests\s*\(", r"\btranslatorwithhistory\s*\(",
             r"\.translate\s*\(\s*message\b", r"\bagent_message\b"],
            [r"\bclarify_with_user\w{0,16}\b", r"\.a?invoke\s*\(\s*\[\s*humanmessage\s*\(",
             r"""["']messages["']\s*:\s*\[\s*aimessage\s*\("""],
            [r"\b(?:new\s+|use)realtimesession\s*\(", r"\b(?:sendusertext|\w+\.sendmessage)\s*\("],
            [r"\binput\s*\(", r"\b\w{0,28}agent\.(?:get_response|invoke|run|stream)\s*\(",
             r"\bmessages?\s*=\s*user_?input\b"],
            [r"\busechat(?:state|session)\s*\(", r"\b(?:handlesubmit|processstream)\b", r"\bmessages\b"],
            [r"\b(?:use|create)streamhandler\s*\(", r"\bprocessstream\s*\(", r"\bassistant\w{0,16}\b"],
            [r"\.runs\.stream\s*\(", r"\bthread_?id\b", r"""role\s*:\s*["']user["']"""],
            [r"\b(?:async\s+)?function\s+post\s*\(", r"\b(?:chatengine|agent|engine)\.chat\s*\(",
             r"\bmessages\b"],
            [r"\bvoicepipeline\s*\(", r"\bpipeline\.run\s*\(", r"\baudio_?player\w{0,10}\b|\bplayer\.add_audio\s*\("],
            [r"\.live\.connect\s*\(", r"\.start_stream\s*\(", r"\baudio/pcm\b"],
            [r"\bwebrtc\s*\(", r"\bmodelturn\b", r"\baudio/pcm\b", r"\.recv\s*\("],
            [r"\busestream(?:<[^>]{1,300}>)?\s*\(", r"\bassistantid\s*:", r"\bthread\.submit\s*\("],
            [r"""\bstate\s*\[\s*["']messages["']\s*\]""", r"\bllm\.(?:invoke|ainvoke)\s*\(",
             r"""["']messages["']\s*:\s*\[\s*aimessage\s*\("""],
            [r"\bdef\s+(?:a?chat|a?stream_chat)\s*\(", r"\bmessagerole\.assistant\b",
             r"\.(?:a?query|a?synthesize)\s*\("],
            [r"\bapi\.bland\.ai/v1/calls\b", r"""["']task["']\s*:""",
             r"""\.(?:post\s*\(|request\s*\(\s*["']post["'])"""],
            [r"\bfrom\s+swarm\.repl\s+import\b", r"\brun_demo_loop\s*\("],
            [r"\b(?:agent|swarm)\s*\(", r"\binput\s*\(", r"\b(?:client|agent|runner)\.run(?:_sync)?\s*\(",
             r"\bmessages\.append\s*\("],
            # Require a turn or handler and a model/response operation.
            [r"\binput\s*\(", r"\bmessages\.append\s*\(", r"\.chat\.completions\.create\s*\(",
             r"""["']role["']\s*:\s*["']user["']"""],
            [r"\bchat\.post\s*\(", r"\.chat\.completions\.create\s*\("],
            [r"\b(?:aichatprotocolclient|chatclient)\s*\(", r"\.get(?:streamed)?completion\s*\(",
             r"""role\s*:\s*["']assistant["']"""],
            [r"\.chat\.completions\.create\s*\(", r"\bmessages\.append\s*\(",
             r"\.(?:speech_to_text\.convert|audio\.transcriptions\.create)\s*\("],
            [r"""\.(?:route|post)\s*\(\s*["']/chat(?:/stream)?["']""",
             r"""(?:request\.get_json\s*\(|request\.json\b)""", r"\b(?:approach|agent|llm)\.run(?:_stream)?\s*\("],
            [r"\.build_conversation\s*\(", r"\.create_response\s*\(", r"""role\s*=\s*["']assistant["']"""],
            [r"\bchatapi\s*\(", r"""role\s*:\s*["']user["']""", r"""role\s*:\s*["']assistant["']"""],
            [r"\bendpoint\s*\(\s*\{\s*messages\b", r"\bconversationid\s*:", r"\bassistant\??\.generatesettings\b"],
            [r"\.getendpoint\s*\(", r"\btextgeneration\s*\(", r"""from\s*:\s*["']assistant["']"""],
            [r"\bsmolagents\b", r"\bgradioui\s*\(", r"\.launch\s*\("],
            [r"\.chat_input\s*\(", r"""\.chat_message\s*\(\s*['"]assistant['"]""",
             r"(?:\.chat\.completions\.create|\.stream_chat|\.invoke|\.ainvoke)\s*\("],
            [r"@ai-sdk/react\b", r"\busechat(?:<[^>\n]{1,100}>)?\s*\(", r"\bsendmessage\s*\("],
            [r"\bstreamtext\s*\(", r"\b(?:create|to)uimessagestream\s*\(", r"\bmessages\s*:"],
            [r"@\w+\.post\s*\(", r"\bdef\s+(?:chat|chat_messages|chat_completions)\s*\(",
             r"\breturn\s+(?:await\s+)?[\w.]+\.(?:stream_)?chat\s*\(",
             r"""\b(?:ai models?|llm)\b|['"]role['"]\s*:\s*['"]assistant['"]"""],
        ],
        "patterns": [r"""(?<![=/])\bchatbots?(?![a-z0-9]|\.(?:py|ts|js)\b|_(?:token|error|api_key)\b|\s*=\s*["']<\|)""", r"conversational.?ai", r"(?:conversational[_-]model|\b(?:train|tune|use|build|deploy|host)(?:s|ing)? (?:an? )?conversational model\b)", r"virtual.?assist",
                     r"dialogue.?system", r"support.?bot\b|(?:gr|gradio)\.chatinterface\s*\("],
        "article": "50",
        "description": "Chatbots and conversational AI",
        "confidence": "high", "likelihood": "high", "impact": "medium",
    },
    "emotion_recognition": {
        "requires_all": [
            [r"\b(?:emotion|expression)_?(?:classifier|net|model)\.predict\w{0,12}\s*\(\s*(?:roi|crop\w{0,16})\b",
             r"\b(?:face_?detection|face_?cascade|haarcascade_frontalface\w{0,16})\b",
             r"\.detectmultiscale\s*\("],
            [r"\bemotion_?(?:analyzer|classifier|detector)\s*\(", r"\.(?:analyze|predict|detect)\s*\(\s*\w{0,16}face\w{0,18}\b"],
            [r"\bfer2013\b", r"""\b(?:emotion|emotions)\b""", r"\.predict\s*\("],
            [r"\b(?:emotion_?dict|emotion_?labels|emotion_?map)\b", r"\b(?:face_?cascade|detectmultiscale)\b",
             r"\.predict\s*\("],
        ],
        "patterns": [r"emotion.?recogn", r"(?:facial|biometric|voice).{0,24}sentiment.?analy", r"affect.?detect", r"mood.?analy"],
        "article": "50",
        "description": "Emotion recognition systems",
        "confidence": "medium", "likelihood": "medium", "impact": "medium",
    },
    "biometric_categorisation": {
        "patterns": [r"\bage.?estimat", r"\bgender.?detect", r"\bdemographic.?analy"],
        "article": "50",
        "description": "Biometric categorisation (non-sensitive)",
        "confidence": "high", "likelihood": "high", "impact": "medium",
    },
    "synthetic_content": {
        "requires_all": [
            # Audio must be requested or received, not just supplied as input.
            [r"\b(?:session|response)\.output_audio\.delta\b", r"\.send\s*\(", r"\bvoice\b"],
            [r"\.(?:run_live|live\.connect)\s*\(",
             r"""response_modalities\s*=\s*\[[^\]\n]{0,70}(?:["']audio["']|\bmodality\.audio\b)"""],
            # Sample a latent variable, generate an image and use the result.
            [r"\btorch\.randn\s*\(", r"\b(?:netg|generator|model\.decode)\s*\(\s*(?:fixed_)?(?:noise|sample|latent|z)\b",
             r"\bsave_image\s*\("],
            [r"\btorch::randn\s*\(", r"\bfake_images?\s*=\s*(?:generator|netg)->forward\s*\(\s*noise\b"],
            [r"\b(?:new\s+|use)realtimesession\s*\(", r"\baudioelement\b",
             r"\b(?:response\.create|response\.output_audio_transcript)\b"],
            [r"\bimageparameters\s*\(", r"\.generate\s*\(", r"\b(?:prompt|init_image)\b"],
            [r"\b(?:stabilityinference|transform_and_generate)\s*\(", r"\.generate\s*\(",
             r"\bartifact_image\b"],
            [r"\btts_?(?:pipeline|model)\.run\b", r"\btts\s*\(", r"\b(?:text|audio)\b"],
            [r"\b(?:tts|synthesizer\w{0,18})\b", r"\.vocoder\s*\("],
            [r"\.tts\s*\(", r"\.(?:frontend_zero_shot|frontend_sft|frontend_cross_lingual)\s*\("],
            [r"\.inference_(?:sft|cross_lingual|zero_shot)\s*\(", r"\btts_speech\b"],
            [r"(?<!def )\btext_to_semantic\s*\(", r"(?<!def )\bsemantic_to_waveform\s*\("],
            [r"(?<!def )(?<!function )\bgenerate_audio\s*\(", r"\b(?:sample_rate|write_wav|wavfile)\b"],
            [r"\bmodel\.decoder\s*\(", r"\.add_audio\s*\(", r"\b(?:mel|f0_pred|pitch)\b"],
            [r"\bself\.generator\s*\(", r"\bf0_curve\b", r"\b(?:hifigan|waveform|sinegen)\b"],
            [r"\bvoicepipeline\s*\(", r"\bpipeline\.run\s*\(", r"\baudio_?player\w{0,10}\b|\bplayer\.add_audio\s*\("],
            [r"\.live\.connect\s*\(", r"\.start_stream\s*\(", r"\baudio/pcm\b"],
            [r"\bwebrtc\s*\(", r"\bmodelturn\b", r"\baudio/pcm\b", r"\.recv\s*\("],
            [r"\bdef\s+ddim_sample\s*\(", r"\bimage_size\b", r"\.(?:sample|save_image)\s*\("],
            [r"\.tts_to_file\s*\("],
            [r"\.images\.(?:generate|edit)streaming\s*\("],
            [r"\bdef\s+tts_to_file\s*\(", r"\.infer\s*\(", r"\bspeaker_id\b"],
            [r"\b\w{0,28}(?:tts|voiceconverter|chatterboxvc)\.from_pretrained\s*\(",
             r"\b(?:wav|audio|waveform)\s*=\s*\w{1,48}\.generate\s*\("],
            [r"\b(?:voice_?conversion|chatterboxvc)\b", r"\.inference\s*\(", r"\bwav\b"],
            [r"\btacotron\w{0,8}\.infer\s*\(", r"\b(?:waveglow|vocoder)\.infer\s*\(", r"\btorchaudio\.save\s*\("],
            # Sample and decode, or request generated media explicitly.
            [r"\b(?:sampler|ddim|diffusion)\.sample\s*\(", r"\.decode_first_stage\s*\("],
            [r"\.(?:generate_?content|interactions\.create)\s*\(",
             r"""response_?modalities\s*[:=]\s*\[[^\]\n]{0,70}(?:["'](?:image|audio)["']|\bmodality\.(?:image|audio)\b)"""],
            [r"\btexttoaudio\w{0,16}\b", r"\.generate\s*\(", r"\b(?:vocoder|audio)\b"],
            [r"\binfer_process\s*\(", r"\b(?:preprocess_ref_audio_text|load_vocoder)\s*\("],
            [r"\bmodel\.sample\s*\(", r"\bvocoder\.decode\s*\("],
            [r"\b\w{0,24}tts(?:forconditionalgeneration|streamer)\b",
             r"(?:\.generate|\.audio_encoder\.decode)\s*\(\s*[^)\s]", r"\b(?:audio|audio_values|waveform)\b"],
            [r"\bpyttsx3\.init\s*\(", r"\.say\s*\(", r"\.runandwait\s*\("],
            [r"\.text_to_speech\.(?:convert|convert_as_stream|stream)\s*\("],
            [r"\belevenlabs\w{0,20}\.generate\s*\(\s*text\s*=", r"\bvoice\s*="],
            [r"\.tts\.bytes\s*\(", r"\b(?:voice|transcript)\s*="],
            [r"\bspeechsynthesizer\s*\(", r"\.speak_text(?:_async)?\s*\("],
            [r"\bdef\s+tts\s*\(\s*self,\s*text\b", r"\.infer\s*\(", r"\b(?:speaker|sid)\b"],
            [r"\b\w{0,24}tts\w{0,16}\.tts\s*\(", r"\bspeaker\s*=", r"\blanguage\s*="],
            [r"\bsampler\s*\(\s*denoiser\b", r"\.decode_first_stage\s*\("],
            [r"\.post\s*\(\s*['\x22]/(?:v1/)?images/(?:generations|edits)['\x22]", r"\b(?:prompt|multipartformrequestoptions)\b"],
            [r"\bmodels\.generate_?images\s*\(", r"\b(?:prompt|model)\s*[:=]"],
            [r"\b(?:synthesizer|tts)\.tts(?:_to_file)?\s*\(", r"\b(?:speaker_(?:name|wav)|language_name|synthesizer)\b"],
            [r"\.get_conditioning_latents\s*\(", r"\.inference\s*\(", r"\bspeaker_embedding\s*=", r"\btext\s*="],
            [r"\b(?:stablediffusion|flux)\w{0,32}pipeline\b", r"\.vae\.decode\s*\(", r"\.encode_prompt\s*\("],
        ],
        "patterns": [r"deepfake", r"synthetic.?media", r"face.?swap", r"voice.?clon",
                     r"ai[\s_-]generated[\s_-]image", r"text[\s_-]to[\s_-]image",
                     r"generate_(?:deepfake|synthetic)", r"""(?<!`)image_generat(?:or|ion)(?!:\s*optional\[)""",
                     r"\.(?:image\.create|images\.(?:generate|edit|create_variation))\s*\(", r"generate.?image\b"],
        "article": "50",
        "description": "Synthetic content generation",
        "confidence": "high", "likelihood": "high", "impact": "medium",
    },
}

# ---------------------------------------------------------------------------
# AI Security Antipatterns — Code patterns that indicate AI-specific
# vulnerabilities.  These map to OWASP LLM Top 10 and are reported as
# Article 15 (cybersecurity) findings.
# ---------------------------------------------------------------------------

AI_SECURITY_PATTERNS = {
    "unsafe_deserialization": {
        "patterns": [
            r"pickle\.load\b(?!s)",
            r"pickle\.loads",
            r"torch\.load\s*\((?![^)]*weights_only\s*=\s*True)[^)]*\)",  # torch.load without weights_only=True
            r"joblib\.load",
            r"dill\.load",
        ],
        "owasp": "LLM05",
        "articles": ["15"],
        "description": "Unsafe model deserialization — arbitrary code execution risk",
        "severity": "high",
        "remediation": "Use safetensors format or torch.load(path, weights_only=True). Never unpickle untrusted model files.",
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "prompt_injection_vulnerable": {
        "patterns": [
            # f-string with user-named variable interpolated near prompt context
            r"f['\"][^'\"]{0,500}\{[^}]{0,200}user[^}]{0,200}\}[^'\"]{0,500}['\"][^\n]{0,500}(?:messages|prompt|system)",
            # .format() with user input flowing into prompt context
            r"\.format\([^)]{0,500}user[^)]{0,500}\)[^\n]{0,500}(?:messages|prompt|content)",
            # string concat from common request-body sources into prompt
            r"\+\s*(?:user_input|user_message|user_query|request\.body|req\.body|request\.json|req\.json)[^\n]{0,500}(?:messages|prompt)",
            # Flask/FastAPI request handler concatenating request data into prompt directly
            r"request\.(?:form|args|json|values)\[?['\"]?[a-z_]+['\"]?\]?[^\n]{0,300}(?:messages|prompt|completion|invoke)",
            # Common pattern: passing the raw request body as the message content
            r"messages\s*=\s*\[\s*\{[^}]*['\"]content['\"]\s*:\s*(?:request\.|req\.|user_input|user_message)",
        ],
        "owasp": "LLM01",
        "articles": ["15"],
        "description": "User input directly concatenated into LLM prompt — prompt injection risk (direct)",
        "severity": "high",
        "remediation": "Use structured prompt templates with input sanitisation. Use a guardrails library (NeMo Guardrails, Lakera Guard, LLM Guard, Rebuff, Guardrails AI). Never concatenate raw user input into system prompts. OWASP LLM01:2025.",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "prompt_injection_indirect": {
        "patterns": [
            # One-liner: fetched web content passed straight to prompt content
            r"['\"]content['\"]\s*:\s*(?:requests\.get|httpx\.get|urlopen)\([^)]*\)\.(?:text|content|json\(\))",
            # One-liner: file content read inline into prompt content
            r"['\"]content['\"]\s*:\s*(?:open\([^)]+\)\.read\(\)|Path\([^)]+\)\.read_text\(\))",
            # LangChain RAG one-liner: retriever result passed straight to chain.invoke
            r"(?:chain|llm|model|llm_chain|qa_chain)\.invoke\s*\(\s*\{[^}]*['\"]context['\"]\s*:\s*(?:retriever|vectorstore|loader)",
            # messages.append with web/file fetched content
            r"messages\.append\s*\(\s*\{[^}]*['\"]content['\"]\s*:\s*(?:requests\.get|httpx\.get|urlopen|open\(|Path\()",
            # Direct invoke with raw fetched content
            r"(?:llm|client|model)\.(?:invoke|chat\.completions\.create)\([^)]*(?:requests\.get|httpx\.get|urlopen)\([^)]*\)\.(?:text|content)",
            # f-string template with retriever / loader / fetched variable
            r"f['\"][^'\"]{0,500}\{(?:retrieved|context|page_content|doc_text|web_content|fetched|scraped)[^}]{0,200}\}[^'\"]{0,500}['\"][^\n]{0,300}(?:messages|prompt|invoke)",
        ],
        "owasp": "LLM01",
        "articles": ["15"],
        "description": "Untrusted external content flows into LLM prompt without sanitisation — indirect prompt injection risk (OWASP LLM01:2025 emphasises this vector)",
        "severity": "high",
        "remediation": "Treat all external content (web pages, documents, retrieval results, emails) as untrusted. Apply a guardrails layer (NeMo Guardrails, LLM Guard, Lakera Guard, Rebuff, Guardrails AI). Use spotlighting or context delimiters that the model is trained to respect. OWASP LLM01:2025.",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "prompt_injection_tool_output": {
        "patterns": [
            # Subprocess stdout in the same line as messages/prompt assignment
            r"(?:messages\.append|messages\s*\+=|prompt\s*=)[^\n]{0,200}subprocess\.(?:run|check_output|Popen)",
            # subprocess result piped straight into invoke
            r"(?:llm|chain|client)\.invoke\s*\([^)]*subprocess\.(?:run|check_output|Popen)",
            # tool_result / observation as messages content (one-liner)
            r"messages\.append\s*\(\s*\{[^}]*['\"]content['\"]\s*:\s*(?:tool_result|tool_output|function_result|action_result|observation)",
            # LangChain AgentExecutor.invoke with raw input + verbose=True is a soft signal — paired with tool_calls in same line
            r"(?:AgentExecutor|create_react_agent|create_tool_calling_agent)\([^)]*verbose\s*=\s*True[^)]*\)[^\n]{0,300}invoke\(",
        ],
        "owasp": "LLM01",
        "articles": ["15"],
        "description": "Tool / agent / shell output passed to LLM without validation — agentic prompt injection risk",
        "severity": "high",
        "remediation": "Treat tool outputs as untrusted user input. Validate structure (JSON schema), strip control tokens, apply a guardrails layer. Maps to OWASP Agentic ASI01 (Agent Goal Hijack). OWASP LLM01:2025.",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "no_output_validation": {
        "patterns": [
            r"\beval\s*\([^\n]{0,500}(?:response|result|output|completion)",  # eval on AI output
            r"\bexec\s*\([^\n]{0,500}(?:response|result|output|completion)",  # exec on AI output
        ],
        "owasp": "LLM02",
        "articles": ["15"],
        "description": "AI output used without validation — code injection risk",
        "severity": "critical",
        "remediation": "Never eval/exec AI model output. Validate and sanitise all AI-generated content before use.",
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "hardcoded_model_path": {
        "patterns": [
            r"(?:from_pretrained|load_model|torch\.load)\s*\(\s*['\"]https?://",  # loading model from URL
            r"(?:from_pretrained|load_model|torch\.load)\s*\(\s*['\"](?:/tmp|/var|C:\\)",  # loading from temp/uncontrolled path
        ],
        "owasp": "LLM03",
        "articles": ["15"],
        "description": "Model loaded from untrusted or hardcoded path — supply chain risk",
        "severity": "medium",
        "remediation": "Use model registries (HuggingFace Hub, MLflow) with integrity verification. Pin model revisions.",
        "confidence": "high", "likelihood": "medium", "impact": "medium",
    },
    "unbounded_token_generation": {
        "patterns": [
            r"max_tokens\s*[:=]\s*(?:None|0|-1|999999|1000000)",  # unbounded or very high token limit
        ],
        "owasp": "LLM10",
        "articles": ["15"],
        "description": "Unbounded token generation — cost and resource exhaustion risk",
        "severity": "medium",
        "remediation": "Set explicit max_tokens limit. Add cost monitoring and rate limiting.",
        "confidence": "high", "likelihood": "medium", "impact": "medium",
    },
    "missing_temperature_control": {
        "patterns": [
            r"(?<!room_)(?<!water_)(?<!cpu_)(?<!body_)(?<!core_)(?<!ambient_)temperature\s*[:=]\s*(?:[1-9]\.\d|[2-9]\.0|[1-9]\d+\.)",  # AI model temperature >= 1.0 (hallucination risk)
        ],
        "owasp": "LLM09",
        "articles": ["15"],
        "description": "High temperature setting (>=1.0) — review whether hallucination risk is acceptable for this use case",
        "severity": "low",
        "remediation": "Use temperature=0 or 0.1 for factual/production tasks. Reserve high temperature for creative tasks.",
        "confidence": "high", "likelihood": "low", "impact": "low",
    },
    # Vibe-coding architecture gaps — common in AI-generated code that skips
    # security review. These map to CRA secure-by-design and AI Act Art. 15.
    "no_error_handling_ai_call": {
        "patterns": [
            r"(?:chat\.completions\.create|messages\.create|llm\.invoke)\s*\(",  # detects AI API call; cannot verify surrounding try/except via regex
        ],
        "owasp": "LLM06",
        "articles": ["15"],
        "description": "AI API call detected — verify error handling is in place",
        "severity": "low",
        "remediation": "Ensure AI API calls are wrapped in try/except. Handle rate limits, timeouts, and malformed responses. Required by CRA Annex I secure-by-design.",
        "confidence": "low", "likelihood": "low", "impact": "medium",
    },
    "exposed_api_key_env": {
        "patterns": [
            r"(?:OPENAI_API_KEY|ANTHROPIC_API_KEY)\s*[:=]\s*['\"]sk-[a-zA-Z0-9]",  # hardcoded key in config
        ],
        "owasp": "LLM06",
        "articles": ["15"],
        "description": "AI API key appears hardcoded — credential exposure risk",
        "severity": "critical",
        "remediation": "Use environment variables or a secrets manager. Never commit API keys to source code. CRA Annex I (2)(c) requires access control.",
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    # --- OWASP LLM Top 10 (2025) gap-fill patterns ---
    "sensitive_info_disclosure": {
        "patterns": [
            # User PII variables flowing into LLM calls without redaction
            r"(?:messages|prompt|content)\s*[:=][^\n]{0,300}(?:ssn|social_security|date_of_birth|passport|credit_card|phone_number|email_address)",
            # Personal data sent to completion endpoints without a scrubbing step
            r"(?:chat\.completions|messages\.create|llm\.invoke)\s*\([^\n]{0,500}(?:personal_data|pii|user_email|user_phone|patient_record|medical_record)",
            # Model output returned to user without PII filtering (proximity match only;
            # file-level redaction check is in classify_risk.py).
            # Narrowed Apr 2026: require PII/sensitive context nearby to avoid
            # matching generic API response handlers. Benchmark: multiple FPs
            # from Flask/Django views that return completion results.
            r"(?:return|response|send|render)\s[^\n]{0,80}(?<![A-Z])(?:completion|ai_response|llm_output|model_output)[^\n]{0,80}(?:pii|personal|ssn|email|phone|patient|medical|credit_card|sensitive)",
        ],
        "owasp": "LLM02",
        "articles": ["15"],
        "description": "PII or sensitive data flows into or out of LLM without redaction — information disclosure risk",
        "severity": "high",
        "remediation": "Scrub PII before sending to model APIs and filter model output before returning to users. Use libraries like presidio, scrubadub, or pii-catcher. OWASP LLM02:2025.",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "supply_chain_model": {
        "patterns": [
            # trust_remote_code=True allows arbitrary code execution from Hub models
            r"from_pretrained\s*\([^)]*trust_remote_code\s*=\s*True",
            # Loading model from arbitrary user-supplied path
            r"(?:from_pretrained|load_model|torch\.load)\s*\(\s*(?:user_input|request\.|args\.|sys\.argv)",
            # pip install from untrusted URL in code
            r"subprocess[^\n]{0,200}pip\s+install[^\n]{0,200}(?:--index-url|--extra-index-url|git\+https?://)",
        ],
        "owasp": "LLM03",
        "articles": ["15"],
        "description": "Model loaded from untrusted source or with unsafe deserialisation — supply chain attack risk",
        "severity": "high",
        "remediation": "Pin model revisions and verify checksums. Never use trust_remote_code=True in production. Use safetensors format. Audit third-party model sources. OWASP LLM03:2025.",
        "confidence": "high", "likelihood": "medium", "impact": "high",
    },
    "data_poisoning": {
        "patterns": [
            # Training/fine-tuning on user-submitted data without validation
            r"(?:\.fit|\.train|fine_tune|fine_tuning)\s*\([^\n]{0,300}(?:user_input|request\.|upload|user_data|submitted)",
            # Training data loaded from unvalidated external source
            r"(?:training_data|train_dataset|dataset)\s*[:=][^\n]{0,200}(?:request\.|upload|user_submit|crowd_sourc)",
            # RLHF/DPO with unvalidated human feedback
            r"(?:rlhf|dpo|human_feedback|reward_model)\s*[:=][^\n]{0,200}(?:request\.|user_|crowd|unvalidat)",
        ],
        "owasp": "LLM04",
        "articles": ["15"],
        "description": "Model trained or fine-tuned on unvalidated user-submitted data — data poisoning risk",
        "severity": "high",
        "remediation": "Validate and sanitise all training data. Implement data provenance tracking, statistical anomaly detection, and human review for training corpora. OWASP LLM04:2025.",
        "confidence": "medium", "likelihood": "medium", "impact": "high",
    },
    "excessive_agency": {
        "patterns": [
            # Executing AI output as code/shell command
            r"(?:exec|eval)\s*\(\s*(?:ai_response|llm_output|completion|model_output|agent_output|result\[?['\"]?(?:code|command|action))",
            # subprocess/os.system running AI-generated commands
            r"(?:subprocess\.(?:run|call|Popen)|os\.system|os\.popen)\s*\([^\n]{0,200}(?:ai_response|llm_output|completion|model_output|agent_output)",
            # Auto-execute or auto-approve flags for agent tool use
            r"(?:auto_execute|auto_approve|auto_confirm|allow_dangerous)\s*[:=]\s*True",
            # Writing AI output directly to filesystem without review
            r"(?:open\([^)]*,\s*['\"]w|write_file|save_file)\s*[^\n]{0,200}(?:ai_response|llm_output|completion|model_output|agent_output)",
        ],
        "owasp": "LLM06",
        "articles": ["15"],
        "description": "AI agent executes actions (code, shell, filesystem) without human confirmation — excessive agency risk",
        "severity": "critical",
        "remediation": "Require human-in-the-loop approval for all destructive or privileged actions. Implement least-privilege tool permissions and action allowlists. OWASP LLM06:2025.",
        "confidence": "high", "likelihood": "high", "impact": "high",
    },
    "system_prompt_leakage": {
        "patterns": [
            # System prompt in client-side JavaScript
            r"(?:const|let|var)\s+(?:system_prompt|systemPrompt|SYSTEM_PROMPT|system_message|systemMessage)\s*=\s*['\"`]",
            # System prompt returned in API response body
            r"(?:response|res|jsonify|json\.dumps)\s*\([^\n]{0,200}(?:system_prompt|system_message|instructions)",
            # System prompt stored in HTML/template
            r"(?:data-prompt|data-system|data-instructions)\s*=\s*['\"]",
            # System prompt logged to console/stdout
            r"(?:print|console\.log|logger\.(?:info|debug))\s*\([^\n]{0,200}(?:system_prompt|system_message|system_instructions)",
        ],
        "owasp": "LLM07",
        "articles": ["15"],
        "description": "System prompt exposed in client code, API response, or logs — prompt leakage risk",
        "severity": "medium",
        "remediation": "Keep system prompts server-side only. Never return them in API responses or log them. Use prompt references/IDs instead of inline prompt text. OWASP LLM07:2025.",
        "confidence": "high", "likelihood": "medium", "impact": "medium",
    },
    "rag_poisoning": {
        "patterns": [
            # User-uploaded documents added to vector store without validation
            r"(?:add_documents|add_texts|upsert|insert)\s*\([^\n]{0,300}(?:user_upload|request\.files|uploaded_file|user_document|request\.body)",
            # Embedding user content without sanitisation
            r"(?:embed|embed_documents|embed_query|get_embedding)\s*\([^\n]{0,200}(?:user_input|request\.|upload|untrusted)",
            # Unauthenticated vector store write endpoint
            # Bounded lookahead: check within the 500-char match window for auth
            # keywords, not the entire remaining text (avoids O(n²) on long lines).
            r"@(?:app|router)\.(?:post|put)\s*\((?![^\n]{0,500}(?:auth|login_required|Depends|require_auth|verify_token|api_key))[^\n]{0,200}(?:embed|ingest|index|vector)[^\n]{10,300}$",
        ],
        "owasp": "LLM08",
        "articles": ["15"],
        "description": "Untrusted content ingested into vector store without validation — RAG poisoning risk",
        "severity": "high",
        "remediation": "Validate and sanitise all documents before embedding. Implement access controls on vector store write endpoints. Use content filtering and metadata provenance tracking. OWASP LLM08:2025.",
        "confidence": "medium", "likelihood": "high", "impact": "high",
    },
    "no_grounding": {
        "patterns": [
            # LLM output used for factual claims without retrieval or verification
            r"(?:fact|answer|knowledge|information)\s*[:=]\s*(?:completion|ai_response|llm_output|model_output|response\.choices)",
            # Medical/legal/financial advice from LLM without grounding
            r"(?:diagnosis|legal_advice|financial_advice|medical_recommendation|treatment_plan)\s*[:=][^\n]{0,200}(?:completion|ai_response|llm_output|chat\.completions|messages\.create)",
            # No citation or source requirement in prompt for factual task
            # Bounded lookahead: check the 500-char match window for grounding keywords,
            # not the entire remaining text (avoids O(n²) on long single-line inputs).
            r"(?:messages|prompt)\s*[:=](?![^\n]{0,500}(?:cite|source|reference|ground|retriev|verify|fact.?check))[^\n]{0,500}(?:provide facts|answer accurately|give information|tell me about)",
        ],
        "owasp": "LLM09",
        "articles": ["15"],
        "description": "LLM output used as factual information without grounding or verification — misinformation risk",
        "severity": "medium",
        "remediation": "Implement retrieval-augmented generation (RAG) for factual tasks. Require citations and source attribution. Add fact-checking or grounding verification before presenting LLM output as fact. OWASP LLM09:2025.",
        "confidence": "medium", "likelihood": "medium", "impact": "medium",
    },
}

AI_INDICATORS = {
    "libraries": [r"tensorflow", r"torch", r"pytorch", r"transformers", r"langchain",
                  r"openai", r"anthropic", r"sklearn", r"scikit.?learn", r"keras",
                  r"xgboost", r"lightgbm", r"huggingface", r"spacy", r"nltk",
                  r"onnx", r"onnxruntime", r"brain\.js", r"@tensorflow/tfjs",
                  r"@anthropic-ai/sdk", r"@langchain", r"transformers\.js",
                  r"litellm", r"crewai", r"autogen", r"pyautogen",
                  r"haystack", r"smolagents", r"ollama",
                  r"google\.generativeai", r"mistralai", r"groq",
                  r"dspy", r"vertexai", r"semantic_kernel",
                  r"instructor", r"pydantic_ai", r"together\b", r"replicate",
                  r"google\.adk",
                  r"claude_agent_sdk",
                  r"openai\.agents",
                  r"langgraph",
                  r"@ai-sdk",
                  r"ai-sdk",
                  r"@mastra",
                  r"cohere",
                  r"vllm",
                  r"fireworks",
                  # Agent frameworks
                  r"autogpt", r"babygpt", r"baby.?agi", r"metagpt",
                  r"memgpt", r"letta",
                  r"guidance", r"import\s+guidance",
                  r"marvin", r"import\s+marvin",
                  r"semantic.?router",
                  r"portkey.?ai", r"portkey",
                  # Spring AI (Java)
                  r"org\.springframework\.ai",
                  # Major ML frameworks (M14 audit — April 2026)
                  r"import\s+jax\b", r"from\s+jax\b", r"import\s+flax\b",
                  r"llama.?index", r"from\s+llama_index",
                  r"import\s+gradio\b", r"gr\.(?:interface|chatinterface)\b",
                  r"import\s+fastai\b", r"from\s+fastai\b",
                  r"sentence.?transformers",
                  r"import\s+deepspeed\b",
                  r"from\s+accelerate\b", r"import\s+accelerate\b",
                  r"from\s+datasets\b", r"import\s+evaluate\b",
                  r"import\s+catboost\b",
                  r"from\s+ultralytics\b", r"import\s+ultralytics\b",
                  r"import\s+openvino\b", r"import\s+tensorrt\b",
                  r"from\s+detectron2\b",
                  # Vector databases (AI data infrastructure)
                  r"import\s+chromadb\b", r"from\s+chromadb\b",
                  r"pinecone", r"import\s+weaviate\b",
                  r"import\s+qdrant", r"from\s+qdrant",
                  r"import\s+milvus\b", r"pymilvus",
                  r"import\s+faiss\b",
                  # Edge / Mobile AI
                  r"tflite", r"tf\.lite", r"tensorflow.?lite",
                  r"coremltools", r"\.mlmodel",
                  r"mediapipe",
                  r"face_recognition", r"import\s+dlib\b", r"from\s+dlib\b",
                  r"com\.google\.mlkit", r"mlkit",
                  r"executorch",
                  # MLOps / Data
                  r"mlflow",
                  r"wandb", r"weights.?and.?biases",
                  r"dvc\.yaml",
                  r"import\s+ray", r"ray\.serve",
                  r"bentoml",
                  # Generative / Media AI
                  r"from\s+diffusers\s+import", r"diffusers",
                  r"elevenlabs", r"ELEVEN_API_KEY",
                  r"import\s+whisper", r"openai\.audio",
                  r"from\s+bark\s+import", r"from\s+TTS\s+import", r"coqui"],
    "model_files": [r"\.onnx", r"\.pt\b", r"\.pth\b", r"\.pkl\b", r"\.joblib\b",
                    r"\.h5\b", r"\.hdf5\b", r"\.safetensors", r"\.gguf\b", r"\.ggml\b"],
    "api_endpoints": [r"api\.openai\.com", r"api\.anthropic\.com",
                      r"generativelanguage\.googleapis\.com",
                      r"api\.cohere\.ai", r"api\.mistral\.ai",
                      r"openrouter\.ai", r"OPENROUTER_API_KEY"],
    "ml_patterns": [r"model\.fit", r"model\.train", r"model\.(?:predict|score\b|rank\b)|(?:clf|classifier|cnn)\.predict(?:_proba)?\b", r"embedding",
                    r"vectorstore", r"llm\.invoke", r"chat\.completions|\.images\.generate\s*\([ \t\n]{0,48}(?:prompt|model)\s*=",
                    r"messages\.create", r"from_pretrained", r"fine.?tune",
                    r"neural.?network", r"deep.?learning", r"machine.?learning"],
    # Domain keywords so classify() works on plain-text system descriptions,
    # not only on code with library imports. Must mirror HIGH_RISK_PATTERNS
    # vocabulary to avoid false negatives on Annex III descriptions.
    "domain_keywords": [
        # Biometrics (Annex III Cat 1)
        r"\bfacial\s+recognition\b", r"\bface\s+recognition\b", r"\bface\s+detection\b",
        r"\bfingerprint\s+recognition\b", r"\bvoice\s+recognition\b", r"\bvoice\s+identification\b",
        r"\bbiometric\s+identification\b", r"\bbiometric\s+authentication\b", r"\bbiometric\s+scanning\b",
        # Critical infrastructure (Annex III Cat 2)
        r"\benergy\s+grid\b", r"\bwater\s+supply\b", r"\btraffic\s+control\b", r"\belectricity\s+manage",
        # Education (Annex III Cat 3)
        r"\bstudent\s+assess", r"\badmission\s+decision\b", r"\bexam\s+scor",
        # Employment (Annex III Cat 4)
        r"\bcv\s+screen", r"\bresume\s+screen", r"\bresume\s+filt",
        r"\bhiring\s+decision\b", r"\brecruitment\s+ai\b",
        r"\bcandidate\s+rank", r"\bcandidate\s+screen", r"\bapplicant\s+scor",
        # Essential services (Annex III Cat 5)
        r"\bcredit\s+scor", r"\bcreditworth", r"\bloan\s+decision\b", r"\bloan\s+approv",
        r"\binsurance\s+pric", r"\bbenefit\s+eligib", r"\bemergency\s+dispatch",
        # Law enforcement (Annex III Cat 6)
        r"\bpolygraph\b", r"\blie\s+detect",
        # Migration (Annex III Cat 7)
        r"\bborder\s+control\b", r"\bvisa\s+application\b", r"\basylum\s+application\b", r"\bimmigration\s+decision\b",
        # Justice (Annex III Cat 8)
        r"\bjudicial\s+decision\b", r"\bcourt\s+rul", r"\bsentenc(?:ing|e)\b",
        # Medical devices
        r"\bmedical\s+diagnosis\b", r"\bclinical\s+decision\b", r"\bpatient\s+triage\b",
        r"\btreatment\s+recommend",
        # Safety components
        r"\bautonomous\s+vehicle\b", r"\bself[\s-]driving\s+car\b", r"\bdriverless\s+car\b",
        r"\bautonomous\s+driv", r"\baviation\s+safety\b",
        # Limited-risk (Article 50)
        r"\bemotion\s+detection\b", r"\bemotion\s+recognition\b",
        r"\bchatbot\b", r"\bvirtual\s+assistant\b", r"\bconversational\s+ai\b",
        r"\bdeepfake\b", r"\bface\s+swap\b", r"\bsynthetic\s+media\b",
        # Prohibited (Article 5)
        r"\bpredictive\s+policing\b",
        # Generic AI indicators for descriptions
        r"\bautomated\s+decision\b", r"\bautomated\s+assessment\b",
        r"\bai\s+system\b", r"\bai\s+model\b", r"\bai[\s-]powered\b", r"\bai\b",
    ],
}

# Patterns that indicate model TRAINING (not just inference) — may trigger
# GPAI obligations if building a general-purpose model (>10^23 FLOPs)
GPAI_TRAINING_PATTERNS = [
    r"model\.fit\b", r"model\.train\b", r"\.train\(\)", r"trainer\.train",
    r"fine.?tun", r"from_pretrained.{0,30}train", r"training_args",
    r"TrainingArguments", r"Trainer\(", r"SFTTrainer",
    r"\.compile\(.{0,30}optimizer", r"backpropagat",
    r"torch\.optim", r"tf\.keras\.optimizers",
    r"\blora\b", r"\bqlora\b", r"\bpeft\b",
]

# Compact ISO 42001 mapping for high-risk classification output.
# Full mapping in references/iso_42001_mapping.yaml.
ISO_42001_MAP = {
    "9":  "ISO 42001: 6.1 (Risk assessment), A.5.3 (AI risk management)",
    "10": "ISO 42001: A.6.6 (Data for AI systems), A.7.4 (Documentation of data)",
    "11": "ISO 42001: A.6.4 (AI system documentation), 7.5 (Documented information)",
    "12": "ISO 42001: A.6.10 (Logging and monitoring)",
    "13": "ISO 42001: A.6.8 (Transparency and explainability)",
    "14": "ISO 42001: A.6.3 (Human oversight of AI systems)",
    "15": "ISO 42001: A.6.9 (Performance and monitoring)",
}

# Pattern-to-Article observations: when specific code patterns co-occur
# with high-risk indicators, generate Article-specific governance notes.
GOVERNANCE_OBSERVATIONS = {
    "training_data": {
        "patterns": [r"\.fit\(", r"\.train\(", r"training_data", r"train_test_split",
                     r"\.csv", r"read_csv", r"load_data"],
        "article": "10",
        "observation": "Training data detected — Article 10 requires data to be relevant, representative, and examined for biases.",
    },
    "prediction_without_review": {
        "patterns": [r"\.predict\(", r"\.predict_proba\("],
        "article": "14",
        "observation": "Model predictions detected — Article 14 requires human oversight with ability to override or reverse AI outputs.",
    },
    "automated_decision_function": {
        "patterns": [
            # Python function definitions
            r"def\s+\w*(screen|filter|rank|score|decide|reject|accept|approve|deny)\w*\s*\(",
            # JS/TS function declarations and arrow functions (camelCase lowercased)
            r"function\s+\w*(?:screen|filter|rank|score|decide|reject|accept|approve|deny)\w*\s*\(",
            r"(?:const|let|var)\s+\w*(?:screen|filter|rank|score|decide|reject|accept|approve|deny)\w*\s*=\s*(?:async\s+)?(?:\([^)]*\)|\w+)\s*=>",
        ],
        "article": "13",
        "observation": "Automated decision function detected — Article 13 requires transparency to deployers about capabilities and limitations.",
    },
    "no_logging": {
        "patterns": [r"logging", r"\.log\(", r"audit", r"logger"],
        "article": "12",
        "observation": None,  # Only flag ABSENCE — see check below
        "absence_observation": "No logging detected — Article 12 requires automatic recording of events for traceability.",
    },
    "rag_pipeline": {
        "patterns": [
            # Vector store imports and usage
            r"(?:chromadb|pinecone|weaviate|qdrant|pgvector|faiss|milvus)",
            r"(?:VectorStore|vectorStore|vector_store|vector_db)",
            r"(?:similaritySearch|similarity_search|from_documents|from_texts|addDocuments|add_documents)",
            r"(?:asRetriever|as_retriever|getRelevantDocuments|get_relevant_documents)",
            # Embedding calls
            r"(?:createEmbedding|create_embedding|embedDocuments|embed_documents|embedQuery|embed_query)",
            r"(?:text.embedding|embedding.model|embedding.dimension|OpenAIEmbeddings)",
        ],
        "article": "10",
        "observation": (
            "RAG (retrieval-augmented generation) pipeline detected — external data is injected at inference time. "
            "Article 10 data governance requirements apply to retrieved data, not only training data. "
            "Consider: data source provenance, freshness, access controls, and bias in the retrieval corpus."
        ),
    },
    "local_inference": {
        "patterns": [
            r"localhost:11434",  # Ollama default
            r"ollama\.generate\(|ollama\.chat\(",
            r"(?:onnxruntime|onnx\.load|InferenceSession)",
            r"llama\.cpp|llama_cpp|llamacpp",
            r"ctransformers",
            r"\.gguf\b|\.ggml\b",
        ],
        "article": "15",
        "observation": (
            "Local model inference detected (Ollama, ONNX, llama.cpp, or GGUF model files). "
            "Article 15 accuracy and robustness obligations still apply to locally deployed models. "
            "Local deployment does not exempt from conformity requirements — it changes the deployment context."
        ),
    },
}

# ---------------------------------------------------------------------------
# Bias Risk Patterns — Article 10(5)
#
# Detects protected class attributes used as model features in ML pipelines.
# This is a "did you consider this?" check, NOT evidence of discrimination.
# Article 10(5) requires training data to be examined for biases.
# Limitation: can detect absence of attempt, not actual model bias.
# ---------------------------------------------------------------------------

# ---------------------------------------------------------------------------
# Lifecycle Phase Mapping
#
# Maps each pattern category key to the AI system lifecycle phases where
# the finding is most actionable. Aligned with ISO 22989 / ISO 5338 /
# Algoritmekader lifecycle phases:
#   plan    — risk classification, applicability assessment
#   design  — architecture decisions, privacy-by-design patterns
#   develop — code patterns, bias testing, documentation gaps
#   deploy  — credential exposure, dependency pinning, conformity readiness
#   operate — logging, audit trails, human oversight, post-market readiness
#   retire  — data retention, model decommissioning
#
# Some categories span multiple phases.
# ---------------------------------------------------------------------------

CATEGORY_LIFECYCLE_PHASES = {
    # Prohibited (Article 5) — detected at plan/assess phase
    "subliminal_manipulation": ["plan"],
    "exploitation_vulnerabilities": ["plan"],
    "social_scoring": ["plan"],
    "criminal_prediction": ["plan"],
    "facial_recognition_scraping": ["plan"],
    "emotion_inference_workplace": ["plan"],
    "emotion_inference_education": ["plan"],
    "biometric_categorisation_sensitive": ["plan"],
    "realtime_biometric_public": ["plan"],
    "ncii_generation": ["plan"],
    "csam_generation": ["plan"],
    # High-risk (Annex III) — primarily plan + develop
    "biometrics": ["plan", "develop"],
    "biometric_emotion": ["plan", "develop", "deploy"],
    "critical_infrastructure": ["plan", "develop"],
    "education": ["plan", "develop"],
    "education_monitoring": ["plan", "develop"],
    "employment": ["plan", "develop"],
    "essential_services": ["plan", "develop"],
    "law_enforcement": ["plan", "develop"],
    "migration": ["plan", "develop"],
    "justice": ["plan", "develop"],
    "medical_devices": ["plan", "develop"],
    "high_risk__insurance": ["plan", "develop"],
    "high_risk__credit_scoring": ["plan", "develop"],
    "high_risk__worker_management": ["plan", "develop"],
    "high_risk__democratic_processes": ["plan", "develop"],
    "high_risk__emergency_services": ["plan", "develop"],
    "safety_components": ["plan", "develop"],
    "transportation": ["plan", "develop"],
    "housing": ["plan", "develop"],
    # Limited risk (Article 50) — develop + deploy
    "chatbots": ["develop", "deploy"],
    "emotion_recognition": ["develop", "deploy"],
    "biometric_categorisation": ["develop", "deploy"],
    "synthetic_content": ["develop", "deploy"],
    # AI Security — develop + deploy
    "unsafe_deserialization": ["develop"],
    "prompt_injection_vulnerable": ["develop"],
    "prompt_injection_indirect": ["develop"],
    "prompt_injection_tool_output": ["develop"],
    "no_output_validation": ["develop"],
    "hardcoded_model_path": ["develop", "deploy"],
    "unbounded_token_generation": ["develop"],
    "missing_temperature_control": ["develop"],
    "no_error_handling_ai_call": ["develop"],
    "exposed_api_key_env": ["develop", "deploy"],
    "sensitive_info_disclosure": ["develop", "operate"],
    "supply_chain_model": ["deploy"],
    "data_poisoning": ["develop"],
    "excessive_agency": ["develop", "operate"],
    "system_prompt_leakage": ["develop", "deploy"],
    "rag_poisoning": ["develop"],
    "no_grounding": ["develop"],
    # Bias — develop + operate
    "protected_class_as_feature": ["develop"],
    "missing_fairness_evaluation": ["develop", "operate"],
}

BIAS_RISK_PATTERNS = {
    "protected_class_as_feature": {
        "patterns": [
            # DataFrame/array column access with protected class names
            r"""(?:df|X|features|X_train|X_test|train_data|dataset|data)\s*\[\s*['"](?:race|ethnicity|gender|sex\b|religion|nationality|disability|marital.status|national.origin)""",
            # Protected attribute in feature list: ['income', 'race', 'age'] — before comma
            r"""['"]\s*(?:race|ethnicity|religion|nationality|disability|marital.status|national.origin)\s*['"]\s*,""",
            # Protected attribute as last element in a list: ['income', 'race']
            r""",\s*['"]\s*(?:race|ethnicity|religion|nationality|disability|marital.status|national.origin)\s*['"]\s*[\]\)]""",
            # Variable names strongly implying protected attribute as feature
            r"""\b(?:race|ethnicity|nationality|disability)(?:_col|_column|_feature|_var|_field)\b""",
        ],
        "article": "10",
        "article_clause": "10(5)",
        "description": "Protected class attribute detected as potential model feature",
        "observation": (
            "Protected class attribute (race, ethnicity, religion, nationality, disability) "
            "detected in a data or ML context. "
            "Article 10(5) requires training data to be examined for biases for high-risk AI systems. "
            "This flag does not mean your model is biased — it means: "
            "(1) document why this attribute is included, "
            "(2) perform disparate impact analysis before deploying in employment, credit, or essential services, "
            "(3) check whether the system falls under Annex III obligations."
        ),
        "eu_ai_act_basis": (
            "Article 10(5): training data must be examined for possible biases that could cause prohibited discrimination. "
            "Recital 44: particular attention to elimination of discriminatory effects."
        ),
    },
    "missing_fairness_evaluation": {
        "patterns": [
            # Fairness library imports — used for ABSENCE detection
            r"fairlearn",
            r"aif360",
            r"themis[_\-]ml",
            r"fairness[_\-]indicator",
            r"equalized[_\.]odds",
            r"demographic[_\.]parity",
            r"disparate[_\.]impact",
            r"audit[_\-]ai",
        ],
        "article": "10",
        "article_clause": "10(5)",
        "description": "No fairness evaluation detected",
        "observation": None,
        "absence_observation": (
            "No fairness evaluation library detected alongside protected class attributes. "
            "Article 10(5) requires training data to be examined for biases. "
            "Consider: fairlearn, AIF360, or manual disparate impact analysis "
            "before deploying in employment, credit, or essential services contexts."
        ),
    },
}
