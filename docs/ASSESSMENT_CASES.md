# Testing Regula against documented workflows

Reviewed 2026-12-25 for model `2026-12-25.1`.

Run `node tests/test_questionnaire_scoring.js` from the repository root.
The [case file](../tests/fixtures/assessment_cases.json) defines the facts,
required and excluded rule or duty IDs, and facts that must remain open.
The runner also checks whether the form can express each case and recover
its answers from a link. The [conformance suite](../references/decision_conformance.v1.json)
separately checks the Python and browser evaluators.

## How to read a case

The public records below establish examples of tasks. The test authors
supply the jurisdiction, roles, AI status, intended use, legal conditions,
evidence and counterfactuals. A complaint is an allegation. The cases
neither determine the status of a named organisation nor apply new law
retroactively. They use invented answers and contain no customer records.
The scenarios are selected regression tests. They give no estimate of
population accuracy. Some workflows have the same legal inputs.

In the [regional assessment](https://getregula.com/assess/), choose one
region and one specific use. Enter the scope and role answers, view results,
then use **Check a specific use** for the EU or Korea. A skipped or uncertain
exception remains open while it could change the result. Recheck older
links because answers to materially changed questions are cleared.
The short homepage check and source scanner have different inputs.

## Workflow evidence and counterexamples

| Case prefix | Public workflow evidence | What changes the expected result |
| --- | --- | --- |
| `faces` | [CNIL publication decision on facial recognition](https://www.cnil.fr/sites/default/files/atoms/files/decision_ndeg_medp-2021-002.pdf) describes extracting images from online sources. | Assume database creation. Untargeted internet or CCTV scraping triggers an Article 5(1)(e) candidate. Targeted acquisition fails that specific test. Uncertain sourcing leaves it open. |
| `device` | The [FDA review of IDx-DR](https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN180001.pdf) describes software for detecting diabetic retinopathy. | EU product coverage and mandatory third-party review are hypothetical. Compare software as the product with a safety component, neither route, missing mandate and limited Section B coverage. A US authorisation establishes none of those EU conditions. |
| `credit` | [CJEU C-634/21](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62021CJ0634) describes credit scoring under data protection law. | For an assumed AI use, compare scoring a person with financial fraud detection alone. Profiling blocks the Article 6(3) exception even with a preparatory task. |
| `bot` | [KLM booking bot](https://news.klm.com/klm-welcomes-bluebot-bb-to-its-service-family/) illustrates direct passenger interaction. | Change obviousness and provider role. Separate hypothetical controls test authorised criminal use and the public crime reporting proviso. |
| `brief` | [NAVER AI Briefing](https://www.navercorp.com/story/storyDetail?seq=32525) illustrates generative search output. | Vary Korean notice and marking exceptions independently. A confirmed exception for one duty alone leaves the other intact. |
| `decision-application` | [EEOC settlement announcement](https://www.eeoc.gov/newsroom/itutorgroup-pay-365000-settle-eeoc-discriminatory-hiring-suit) describes alleged age-based filtering in hiring software. | Assume a Colorado employment decision and covered consumer. A computed filter can count without machine learning. A missing notice does not determine coverage. |
| `decision-tenant`, `decision-both`, `decision-supplier` | A [US Justice Department filing](https://www.justice.gov/archives/opa/press-release/file/1561526/dl) describes allegations about a rental score. | Assume Colorado residential housing. Vary supplier and user roles, material influence and adverse outcome. Keep general notices separate from post-decision duties. |

## Rule boundaries and primary sources

### European Union

Read [Regulation 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng)
with [Regulation 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng),
especially amending Article 1(7)–(8) and the changes to Articles 111 and 113.
Check transitional provisions for the system and date in question.

* Article 5(1)(c), (e), (f) requires different facts for each practice.
  Test social evaluation over time with and without the specified detrimental
  treatment. Check workplace or educational emotion inference against the
  medical or safety exception. Other prohibitions need separate review.
* Articles 2(2) and 6(1)–(1c) distinguish product status, safety,
  mandatory conformity assessment and limited Section B application.
  Under Articles 6(2)–(4) and Annex III points 1(a), 4(a) and 5(b),
  check the exact use before examining significant risk, profiling and
  qualifying exceptions. A human signature alone cannot resolve the test.
  Providers relying on Article 6(3) must document the assessment before
  market placement or putting into service.
* Article 50(1)–(4) separates provider interaction notices and machine-readable
  marking from deployer disclosures. Test standard editing and no substantial
  change separately. A human review or editorial control **and** publication
  responsibility matter for public-interest text. That exception does not
  dispose of a separate deepfake disclosure. Also test who is exposed to
  emotion recognition. Check first exposure and accessibility under 50(5).

### Republic of Korea

* [AI Basic Act Article 31](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031810723)
  and [Decree Article 23](https://www.law.go.kr/lsLinkCommonInfo.do?lspttninfSeq=198075)
  distinguish advance notice, output marking and clear disclosure for
  realistic virtual media. Supplying such media can itself raise paragraph 3.
  An exception can be partial. Use unsure unless its effect on the specific
  duty is established. Machine-readable marking under Decree 23(2) also
  requires notifying users at least once.
* [Article 32](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031810739)
  and [Decree Article 24(1)](https://www.law.go.kr/lsLinkCommonInfo.do?lspttninfSeq=198077)
  require the training threshold of at least 10²⁶ floating-point operations,
  frontier technology and the specified widespread significant risk together.
  Test each missing criterion. Keep the operator and jurisdiction requirements.
  The separate [Article 33](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1034285075)
  product or service review must not suppress that safety test.

### Colorado

* [SB26-189](https://www.leg.colorado.gov/bill_files/116489/download),
  effective 2027-01-01, §§ 6-1-1701(1)–(6), (13) and 1708.
  Check the consumer, personal data, computed output, consequential decision,
  actual effect and exclusions. Routine routing, administrative tools,
  qualifying health activities and employment carve-outs have different
  boundaries. A health exception can leave separate patient notices.
* [Adopted 4 CCR 904-6](https://coag.gov/app/uploads/2026/12/AdoptedRules02026-00360.pdf),
  rules 6.2–6.3, [effective 2027-01-14](https://www.sos.state.co.us/CCR/eDocketDetails.do?trackingNum=2026-00360).
  Check the output, timing and use of a ranking, screen or automatic decision.
  Human involvement alone does not rebut the presumption. Compare the hiring
  and housing examples with clerical sorting. The form asks for the resulting
  materiality assessment. It cannot verify rebuttal evidence.
* Under §§ 6-1-1702–1705, check roles and adverse results separately.
  For covered material influence and an adverse outcome, check disclosure
  within 30 days after the decision, alternatives and sector-specific
  procedures. On request, check data access and correction instructions,
  and meaningful human review and reconsideration to the extent commercially
  reasonable. Scores and predictions themselves need not be corrected here.
