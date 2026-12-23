# regula-ignore
"""Colorado (US) — Colorado ADMT law (SB 26-189) coverage page.

Data file consumed by scripts/build_regulations.py to generate
colorado-ai-regulation.html. Every claim is traceable to primary or
primary-adjacent sources cited in the `sources` list at the bottom.

Key verified facts (2026-07-16, verified against the signed bill text at
leg.colorado.gov/bill_files/116489/download and the bill page at
leg.colorado.gov/bills/sb26-189):
- SB 24-205 ("Colorado Artificial Intelligence Act", 2024) never took
  effect: SB 25B-004 (28 Aug 2025) delayed it to 30 June 2026, and
  SB 26-189 (signed 14 May 2026) repealed and reenacted C.R.S. Title 6,
  Article 1, Part 17 before that date arrived.
- SB 26-189 regulates "covered automated decision-making technology"
  (ADMT) used in consequential decisions. Substantive developer and
  deployer duties apply on and after 1 January 2027 (section 6-1-1702(1)).
- Duties: developer documentation to deployers (6-1-1702), three-year
  record retention by developers (6-1-1702(4)) and deployers (6-1-1703),
  consumer notice and post-adverse-outcome disclosure (6-1-1704),
  consumer correction and meaningful human review and reconsideration
  rights (6-1-1705), AG-only enforcement through the Colorado Consumer
  Protection Act with a 60-day cure period that sunsets 1 Jan 2030 and
  no private right of action (6-1-1706).
- The algorithmic-discrimination duty of care and impact-assessment
  regime of SB 24-205 was NOT reenacted.
- Litigation context: xAI LLC v. Weiser (filed April 2026); DOJ
  intervened; enforcement of the original Act was suspended by
  agreement in April 2026. Whether that stay reaches SB 26-189 is
  publicly unresolved (Norton Rose Fulbright, June 2026).
- Docket detail added 2026-07-27 (verified vs Civil Rights Litigation
  Clearinghouse case page): xAI LLC v. Weiser, D. Colo.,
  No. 1:26-cv-01515, complaint filed 9 April 2026; DOJ moved to
  intervene 24 April 2026; joint motion to suspend enforcement granted
  27 April 2026.

Two further 2026 Colorado AI statutes, added 2026-07-29 (verified against
leg.colorado.gov primary bill pages):
- HB 26-1263, "Conversational Artificial Intelligence Service Operator
  Requirements" (the Chatbot Safety Act). Governor Signed 29 May 2026
  (leg.colorado.gov/bills/hb26-1263 history line "05/29/2026"); act
  effective 12 August 2026, operator duties from 1 January 2027.
  Requires AI-interaction disclosure, age estimation, self-harm response
  protocols, and bars representing output as licensed professional
  services.
- A 2026 health-care AI statute covering payers and utilisation review
  (AI in coverage decisions, licensed-clinician review of denials,
  restrictions on carrier-funded AI psychotherapy). The bill number is
  reported as HB 26-1139 by a secondary source and is NOT yet verified
  against leg.colorado.gov. Treat the number as unconfirmed.

CROSSWALK DECISION, 2026-07-29 (reasons recorded either way):
- HB 26-1263: IN SCOPE for a future crosswalk hook. Its AI-interaction
  disclosure duty is statically detectable by the same mechanism Regula
  already uses for AI Act Article 50 transparency, and its audience
  (operators of conversational AI) is Regula's audience. NOT implemented
  here: new detection scope belongs in the Phase 4 plan, not in a
  factual-correction commit.
- The health-care statute: OUT OF SCOPE. Its duties fall on insurers and
  utilisation reviewers, not on the builders of AI systems, and they are
  organisational (clinician review of denials, payment restrictions)
  rather than detectable in code. Adding it would widen the crosswalk to
  a population Regula does not serve and cannot scan.

ENFORCEMENT POSITION, checked 2026-07-29: the Colorado AG's own AI page
(coag.gov/ai/) names SB 26-189 and HB 26-1263, records that pre-rulemaking
comment closed 13 July 2026, and states that formal rulemaking detail
follows once that process begins. It does NOT say the AG will decline to
enforce pending rulemaking. A widely repeated claim to that effect is
therefore UNVERIFIED at the primary source and is not asserted here. The
verified enforcement fact remains the 27 April 2026 suspension in xAI v.
Weiser, whose reach to SB 26-189 is still publicly unresolved.
"""

REGION = {
    "slug": "colorado-ai-regulation",
    "flag": "🇺🇸",
    "nav_label": "Colorado",
    "lang": "en-US",
    "og_locale": "en_US",
    "hreflang_self": "en-us",
    "geo_region": "US-CO",
    "geo_placename": "Colorado",

    "status_cls": "replaced",
    "status_text": "Replaced — SB 26-189 signed 14 May 2026, duties from 1 Jan 2027",

    "title_tag": "Colorado AI Regulation: SB 26-189 ADMT Law Tracker | Regula",
    "title_html": 'Colorado — <span class="hl">ADMT law (SB 26-189)</span> tracker',
    "meta_description": (
        "Colorado repealed SB 24-205; SB 26-189, signed 14 May 2026, takes "
        "over with duties from 1 January 2027. Tracker: ADMT duties, "
        "consumer rights, full history."
    ),
    "meta_keywords": (
        "Colorado AI Act, SB 24-205, SB 26-189, automated decision-making "
        "technology, ADMT, consequential decision, Colorado AG, human review"
    ),
    "og_title": "Colorado AI Regulation — SB 24-205 Repealed, SB 26-189 ADMT Law | Regula",
    "og_description": (
        "SB 24-205 repealed and replaced by SB 26-189: developer "
        "documentation, consumer notice, correction and human-review "
        "rights. Duties apply from 1 January 2027."
    ),
    "twitter_title": "Colorado AI Regulation — SB 26-189 ADMT Law | Regula",
    "twitter_description": (
        "SB 24-205 repealed. SB 26-189: disclosure-focused ADMT duties plus "
        "consumer correction and human-review rights, from 1 Jan 2027."
    ),

    "last_updated": "14 August 2026",
    "published_time": "2026-04-08T00:00:00+00:00",
    "modified_time": "2026-12-23T00:00:00+00:00",

    "lede": (
        "Colorado was the first US state to pass a comprehensive, horizontal "
        "AI statute — and the first to repeal one. Senate Bill 24-205, the "
        "Colorado Artificial Intelligence Act, never took effect: its start "
        "date was delayed to 30 June 2026 by SB 25B-004, and in May 2026 the "
        "General Assembly <strong>repealed and reenacted</strong> the entire "
        "framework as <strong>SB 26-189</strong>, a narrower law governing "
        "<em>automated decision-making technology</em> (ADMT) used in "
        "consequential decisions. Substantive duties apply on and after "
        "<strong>1 January 2027</strong>. This page tracks what SB 26-189 "
        "actually requires, the litigation that reshaped it, and what Regula "
        "can tell you about your codebase today."
    ),

    "tracker_rows": [
        {
            "label": "Statute",
            "value": "SB 26-189 (Automated Decision-Making Technology), C.R.S. Title 6, Article 1, Part 17 — repeals and reenacts SB 24-205",
            "state": "verified",
        },
        {
            "label": "Signed",
            "value": "14 May 2026 (Governor Polis)",
            "state": "verified",
        },
        {
            "label": "Duties apply",
            "value": "On and after 1 January 2027 (section 6-1-1702(1))",
            "state": "verified",
        },
        {
            "label": "Scope",
            "value": "Covered ADMT that makes, or is a substantial factor in making, consequential decisions (education, employment, housing, financial services, insurance, healthcare, government services)",
            "state": "verified",
        },
        {
            "label": "Developer duties",
            "value": "Documentation to deployers (intended uses, training-data categories, limitations, risks) · notice of material modifications · 3-year record retention (section 6-1-1702)",
            "state": "verified",
        },
        {
            "label": "Deployer duties",
            "value": "Consumer notice · post-adverse-outcome disclosure within 30 days · correction and human-review process · 3-year record retention (sections 6-1-1703 to 6-1-1705)",
            "state": "verified",
        },
        {
            "label": "Consumer rights",
            "value": "Correction of inaccurate personal data · meaningful human review and reconsideration after adverse outcomes (section 6-1-1705)",
            "state": "verified",
        },
        {
            "label": "Enforcement",
            "value": "Colorado Attorney General only, via the Colorado Consumer Protection Act · 60-day cure period (cure provision sunsets 1 Jan 2030) · no private right of action (section 6-1-1706)",
            "state": "verified",
        },
        {
            "label": "Not reenacted",
            "value": "SB 24-205's algorithmic-discrimination duty of care, impact assessments, and risk management programme mandates",
            "state": "verified",
        },
        {
            "label": "AG implementing rules",
            "value": "Final rules filed on 9 December 2026. The official docket lists 14 January 2027 for their entry into effect.",
            "state": "verified",
        },
        {
            "label": "Litigation",
            "value": "xAI LLC v. Weiser, D. Colo. No. 1:26-cv-01515 (filed 9 Apr 2026; DOJ moved to intervene 24 Apr): enforcement of the original Act suspended by court-granted joint motion, 27 Apr 2026. Whether the stay reaches SB 26-189 is publicly unresolved",
            "state": "pending",
        },
    ],

    "sections_html": [
        {
            "id": "what-happened",
            "heading": "What happened to the Colorado AI Act",
            "body": """
<p>The short version: the first comprehensive US state AI law was repealed before it ever applied to anyone.</p>
<ol>
    <li><strong>May 2024</strong> — SB 24-205 signed: a horizontal statute imposing a reasonable-care duty against algorithmic discrimination, technical documentation, impact assessments, and consumer notices on developers and deployers of high-risk AI systems, effective 1 February 2026.</li>
    <li><strong>28 August 2025</strong> — SB 25B-004 delayed the effective date to 30 June 2026 after a special session failed to reach a broader compromise.</li>
    <li><strong>April 2026</strong> — xAI sued the Colorado Attorney General (<em>xAI LLC v. Weiser</em>, D. Colo. No. 1:26-cv-01515, filed 9 April) challenging the Act on First Amendment, due-process, and Commerce Clause grounds; the US Department of Justice moved to intervene in support on 24 April — the first time the federal government joined a challenge to a state AI law. On 27 April 2026 the court granted the parties' joint motion suspending enforcement of the Act pending the litigation and any legislative amendment.</li>
    <li><strong>14 May 2026</strong> — Governor Polis signed SB 26-189, which <strong>repeals and reenacts</strong> C.R.S. Title 6, Article 1, Part 17. The algorithmic-discrimination duty of care and the impact-assessment regime are gone; what remains is a notice, documentation, and consumer-rights framework for <em>automated decision-making technology</em> (ADMT), with duties applying on and after 1 January 2027.</li>
</ol>
<p>Whether the April 2026 enforcement stay carries over to SB 26-189 has not been publicly resolved; the passage of SB 26-189 mooted the core claims aimed at the discrimination provisions. We track this below.</p>
""",
        },
        {
            "id": "what-sb-189-requires",
            "heading": "What SB 26-189 actually requires",
            "body": """
<p>SB 26-189 is disclosure-focused, but not disclosure-only: alongside notice and documentation duties it gives consumers enforceable correction and human-review rights. The framework, by section of the reenacted Part 17:</p>
<ul>
    <li><strong>Section 6-1-1701 — Definitions.</strong> "Covered ADMT" is technology that uses computation to make, or be a substantial factor in making, a <em>consequential decision</em> concerning a consumer — a decision materially affecting education, employment, housing, financial services, insurance, healthcare, or government services.</li>
    <li><strong>Section 6-1-1702 — Developer duties (on and after 1 January 2027).</strong> Developers must give deployers reasonably understandable documentation covering intended uses, categories of training data, known limitations, and risks; notify deployers of material modifications; and retain required records for at least three years (6-1-1702(4)).</li>
    <li><strong>Section 6-1-1703 — Deployer record-keeping.</strong> Deployers must retain records demonstrating compliance for at least three years after each consequential decision.</li>
    <li><strong>Section 6-1-1704 — Consumer notice.</strong> Deployers must give clear and conspicuous notice that ADMT is being used, and after an adverse outcome must provide a plain-language description of the ADMT's role within 30 days.</li>
    <li><strong>Section 6-1-1705 — Consumer rights.</strong> Consumers can correct inaccurate personal data and request <em>meaningful human review and reconsideration</em> of adverse outcomes; deployers must designate trained individuals with authority to override ADMT decisions. The Attorney General must adopt implementing rules for these procedures on or before 1 January 2027.</li>
    <li><strong>Section 6-1-1706 — Enforcement.</strong> Enforcement rests with the Colorado Attorney General through the Colorado Consumer Protection Act (civil penalties under the CCPA, C.R.S. section 6-1-112). A 60-day right-to-cure applies (the cure provision sunsets 1 January 2030). No new private right of action.</li>
</ul>
<p>What is <em>not</em> in SB 26-189 matters as much: the reasonable-care duty against algorithmic discrimination, mandatory impact assessments, and risk management programme requirements of SB 24-205 were not reenacted.</p>
""",
        },
        {
            "id": "what-to-do-today",
            "heading": "What Colorado developers and deployers should do today",
            "body": """
<p>The 1 January 2027 date gives organisations a real runway, but the documentation duties reward starting early. The practical sequence:</p>
<ol>
    <li><strong>Map your Colorado exposure.</strong> If your system makes or substantially influences consequential decisions affecting Colorado consumers, you are in scope regardless of where you are headquartered. Enumerate each deployment path.</li>
    <li><strong>Produce developer documentation.</strong> Section 6-1-1702's categories — intended uses, training-data categories, limitations, risks — overlap heavily with EU AI Act Annex IV technical documentation. Regula's <code>regula docs</code> and <code>regula conform</code> commands generate scaffolds covering most of them.</li>
    <li><strong>Trace your human-review path.</strong> Section 6-1-1705's meaningful human review and reconsideration right requires a working override path. Regula's <code>regula oversight</code> command traces AI model outputs through call chains cross-file and flags where a human review gate is absent.</li>
    <li><strong>Stand up record retention.</strong> Both developers and deployers face three-year retention duties. Decide now what "records reasonably necessary to demonstrate compliance" means for your stack.</li>
    <li><strong>Check final rule 4.2.</strong> If a developer integrates covered ADMT into another covered product offered downstream, check how the developer passes on or incorporates upstream documentation and supplies its own. The August assessment model predates these rules.</li>
</ol>
""",
        },
        {
            "id": "where-regula-fits",
            "heading": "Where Regula fits for Colorado teams",
            "body": """
<p>Regula was built primarily against the EU AI Act, but SB 26-189's documentation and human-review concepts map onto work Regula already does. Practical starting commands:</p>
<pre tabindex="0"><code>pip install git+https://github.com/kuzivaai/getregula.git@main

regula discover .              # AI systems present in the project
regula check . --jurisdictions eu,colorado   # Risk indicators + Colorado obligation mapping
regula gap --project .         # Gap assessment (documentation coverage)
regula oversight .             # Cross-file human-review gate detection
regula docs .                  # Technical documentation scaffold
regula conform .               # Evidence pack
regula sbom --ai-bom .         # AI Bill of Materials (CycloneDX 1.7)
</code></pre>
<p>Regula's Colorado jurisdiction config (<code>references/jurisdictions/colorado.yaml</code>) maps detected domain concepts (employment, credit, housing, insurance and others) to the specific Part 17 sections above.</p>
<p>What Regula does <em>not</em> do for Colorado: issue your consumer notices, operate your human-review process, or act as a compliance certificate. The statute is enforced by the Colorado AG against real organisations — Regula helps you produce the evidence, not the legal conclusion.</p>
""",
        },
        {
            "id": "historical-sb-24-205",
            "heading": "Historical: what SB 24-205 would have required",
            "body": """
<p><strong>The duties in this section were repealed by SB 26-189 before taking effect and do not apply.</strong> They are preserved because SB 24-205 shaped every subsequent US state AI bill, and because a future General Assembly could revisit the model.</p>
<p>SB 24-205 would have required developers to use reasonable care to prevent algorithmic discrimination, publish statements about their high-risk systems, provide technical documentation, and notify the AG of discovered discrimination within 90 days. Deployers would have needed a risk management programme, pre-deployment and annual impact assessments, consumer notices, and website disclosures — with a rebuttable presumption of reasonable care for documented adherence to the NIST AI RMF or ISO/IEC 42001.</p>
""",
        },
        {
            "id": "what-we-are-tracking",
            "heading": "What we are tracking for the Colorado page",
            "body": """
<p>This page will be updated as the Colorado landscape moves. Specifically we are watching for:</p>
<ol>
    <li><strong>Colorado Attorney General implementing rules</strong> were filed on 9 December 2026. Check <a href="https://coag.gov/app/uploads/2026/12/AdoptedRules02026-00360.pdf">4 CCR 904-6</a> and the <a href="https://www.sos.state.co.us/CCR/eDocketDetails.do?trackingNum=2026-00360">Secretary of State docket</a>. It records adoption on 19 November 2026, scheduled publication on 25 December 2026 and effect on 14 January 2027. Check the separate statutory start of operator duties on 1 January 2027 with Colorado counsel.</li>
    <li><strong><em>xAI LLC v. Weiser</em></strong> — whether the April 2026 enforcement stay is treated as reaching SB 26-189, and any ruling that affects the 1 January 2027 date.</li>
    <li><strong>Federal preemption pressure</strong> — the DOJ AI Litigation Task Force's posture toward state AI laws generally.</li>
    <li><strong>Enforcement signals</strong> — the first AG action under the reenacted Part 17.</li>
</ol>
<p>If you spot something we have missed, please <a href="https://github.com/kuzivaai/getregula/issues">open an issue</a>.</p>
""",
        },
    ],

    "faq": [
        {
            "q": "Is the Colorado AI Act (SB 24-205) in force?",
            "a": (
                "No. SB 24-205 was repealed before it ever took effect. Its start "
                "date was delayed to 30 June 2026 by SB 25B-004, and on 14 May 2026 "
                "Governor Polis signed SB 26-189, which repealed and reenacted the "
                "framework as a narrower ADMT law with duties applying on and after "
                "1 January 2027."
            ),
        },
        {
            "q": "What does SB 26-189 require?",
            "a": (
                "Developer documentation to deployers (intended uses, training-data "
                "categories, limitations, risks), consumer notice that ADMT is used, "
                "a plain-language explanation within 30 days after an adverse "
                "outcome, consumer rights to correct inaccurate data and request "
                "meaningful human review and reconsideration, and three-year record "
                "retention for both developers and deployers. It is "
                "disclosure-focused, but the human-review right is a substantive "
                "process obligation, not just a notice."
            ),
        },
        {
            "q": "What did SB 26-189 remove from Colorado law?",
            "a": (
                "The algorithmic-discrimination duty of care, mandatory impact "
                "assessments, and risk management programme requirements of "
                "SB 24-205 were not reenacted. The NIST AI RMF / ISO 42001 "
                "rebuttable-presumption mechanism went with them."
            ),
        },
        {
            "q": "Who is covered by SB 26-189?",
            "a": (
                "Developers and deployers of covered automated decision-making "
                "technology — computation that makes, or is a substantial factor in "
                "making, consequential decisions affecting Colorado consumers in "
                "education, employment, housing, financial services, insurance, "
                "healthcare, or government services (C.R.S. section 6-1-1701)."
            ),
        },
        {
            "q": "Is there a private right of action under SB 26-189?",
            "a": (
                "No. Enforcement is exclusive to the Colorado Attorney General "
                "through the Colorado Consumer Protection Act, with a 60-day "
                "right-to-cure that sunsets on 1 January 2030 (section 6-1-1706). "
                "Consumers retain rights under other applicable law."
            ),
        },
        {
            "q": "Does the xAI lawsuit affect SB 26-189?",
            "a": (
                "Partly unresolved. xAI LLC v. Weiser challenged the original "
                "SB 24-205; the Department of Justice intervened and enforcement "
                "of that Act was suspended by agreement in April 2026. SB 26-189's "
                "passage mooted the claims aimed at the discrimination provisions, "
                "but whether the stay reaches the reenacted law has not been "
                "publicly resolved. We track this on this page."
            ),
        },
        {
            "q": "Does Regula cover SB 26-189 obligations?",
            "a": (
                "Partially. regula check --jurisdictions colorado maps detected "
                "domain concepts to the Part 17 sections; the documentation "
                "generator covers most section 6-1-1702 categories; and regula "
                "oversight traces whether a human-review gate exists — the control "
                "section 6-1-1705 expects. Regula does not generate consumer "
                "notices, operate review processes, or replace legal advice."
            ),
        },
    ],

    "sources": [
        {
            "title": "SB26-189 — Automated Decision-Making Technology (Colorado General Assembly)",
            "note": "Bill page: signed 14 May 2026; repeals and reenacts the 2024 Act's provisions.",
            "url": "https://leg.colorado.gov/bills/sb26-189",
        },
        {
            "title": "SB 26-189 — signed act text",
            "note": "The enacted text of C.R.S. Title 6, Article 1, Part 17 as reenacted (sections 6-1-1701 to 6-1-1706 cited on this page).",
            "url": "https://leg.colorado.gov/bill_files/116489/download",
        },
        {
            "title": "SB 24-205 — Consumer Protections for Artificial Intelligence (Colorado General Assembly)",
            "note": "The repealed 2024 Colorado Artificial Intelligence Act (historical).",
            "url": "https://leg.colorado.gov/bills/sb24-205",
        },
        {
            "title": "SB 25B-004 — Increase Transparency for Algorithmic Systems Act",
            "note": "The 2025 special-session amendment that delayed SB 24-205 to 30 June 2026 (historical).",
            "url": "https://leg.colorado.gov/bills/sb25b-004",
        },
        {
            "title": "Colorado enacts revised AI law — Norton Rose Fulbright",
            "note": "Legal summary of SB 26-189 and the xAI LLC v. Weiser enforcement-suspension agreement.",
            "url": "https://www.nortonrosefulbright.com/en-us/knowledge/publications/18733d31/colorado-enacts-revised-ai-law",
        },
        {
            "title": "xAI LLC v. Weiser, No. 1:26-cv-01515 (D. Colo.) — Civil Rights Litigation Clearinghouse",
            "note": "Case page: complaint filed 9 April 2026; DOJ motion to intervene 24 April; joint motion suspending enforcement granted 27 April 2026.",
            "url": "https://clearinghouse.net/case/48129/",
        },
        {
            "title": "Colorado Attorney General — Office of the Attorney General",
            "note": "Enforcement authority under Part 17. Final filing checked 23 December 2026.",
            "url": "https://coag.gov/ai/",
        },
    ],
}
