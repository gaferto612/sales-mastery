# Content Development Log

## content: add the throughline — one continuous deal, named failure modes, rubrics, and a point of view

### Scope

A density upgrade, not a page-count upgrade. The 6-level / 43-module architecture is
unchanged; what changed is what each module carries. Four elements were added to every
module, plus a cross-linking pass over the exercises and case studies.

### Files changed

- `module-00.html` through `module-42.html` — case-thread box, failure-mode section, and
  artifact rubric inserted into all 43; reverse "Practise it" links added to the 24 modules
  that a drill or case names
- `CASE_THREAD.md` — new: the continuity reference the case-thread boxes are written against
- `exercises.html` — a "why this reinforces the module" note on each of the 20 drills
- `RESEARCH.md` — sources added for claims found unsupported during the audit
- `styles.css` — `.case-thread`, `.failure-mode`, `.callout.position`, `.artifact-rubric`,
  `.practise-it`, and the sidebar aside entries
- `tools/validate-course.mjs` — enforcement for all of the above
- `README.md` — documents the throughline and the new validator guarantees

### Main improvements

- **One continuous deal across all 43 modules.** Cadence, a workforce-scheduling vendor,
  selling into Brayford Care Group — 18 sites after an acquisition, an incumbent renewing
  in September, and a same-day cover cost of roughly £2.4m a year caused by a bank-staff
  availability spreadsheet updated weekly. Each module's *Applied to the Brayford deal* box
  applies that module's framework to the deal state at a specific week. The deal is not a
  success story: the seller mistakes a coach for a champion for twelve weeks, misses a veto
  holder until week 18, misreads a blocker's actual motive, and lands £312k across 4 sites
  against a £480k / 18-site proposal. `CASE_THREAD.md` holds the stakeholder map, the
  numbers, the five decision points, and an assumption ledger separating what was observed
  from what was inferred from what was guessed — so later modules stay consistent with
  earlier ones.
- **A named failure mode in every module.** 150–250 words on one specific way experienced
  sellers get *this* skill wrong, each ending in the mechanism that produces the failure
  rather than the symptom. The mechanism is the point: "discovery calls feel good and go
  nowhere" is a symptom; the reason is what makes it fixable.
- **Artifact quality rubrics.** Every practice brief now ends in a three-to-four dimension
  rubric — specific vs vague, buyer-verified vs assumed, actionable vs descriptive — so the
  learner grades quality rather than completion. A finished artifact that scores badly is a
  more useful outcome than a tick.
- **Five explicit positions.** Where the course previously summarised both sides neutrally,
  it now takes a stance and says so: outbound volume is a confession about targeting
  (Module 05); ask for the honest no in every deal and measure it (Module 10); AI may draft,
  summarise, and extract but may not originate a customer-facing assertion (Module 14);
  refuted frameworks belong in the curriculum (Module 22); discretionary discount authority
  below management should not exist (Module 37). Each is labelled as the course's opinion
  and states the strongest counter-argument in one sentence.
- **Evidence audit.** Unsupported "studies show" / "research indicates" constructions were
  either given a specific checkable source or relabelled as heuristic, framework, or
  hypothesis. Sources added to the bibliography include Johnson & Goldstein on defaults
  (*Science*, 2003), Regan (1971) on reciprocity, and the Zebregs meta-analysis on
  statistical versus narrative evidence — the last annotated to separate the memory
  question from the less settled persuasion question.
- **Throughline closed in both directions.** Each of the 20 drills now says why it
  reinforces its module instead of only naming it, and 24 modules link back to the drills
  and cases that practise them. The validator checks reciprocity and that every deep link
  resolves to an anchor that exists.

### Verification

`npm run build && npm run validate` — both suites pass. 43 modules, 6 levels, 5 paths, 20
drills, 4 capstones, 17 cases, 43 research notes, 174,954 module words. The new assertions
were negative-tested: removing a single drill note fails the run.

---

## content: rebuild the full curriculum to a single evidence-led depth standard

### Scope

Every module from 00 to 33 rebuilt in the ten-section format previously used only by modules
34-42, and the supporting evidence, assessment, validation, and documentation layers brought
up to match.

### Files changed

- `module-00.html` through `module-33.html` — complete rebuilds
- `EVIDENCE.md` — new: quantified findings with sources, effect sizes, and boundary conditions
- `RESEARCH.md` — evidence-class table, calibration rules, expanded bibliography
- `SALES_CANON.md` — reading list reclassified; "use with caution" entries given specific reasons
- `assessment-data.js` — 124 new scenario questions for modules 00-30 (172 total across the course)
- `styles.css` — styles for `.table-wrapper`, `.solution-guide`, `.case-tag`, `.callout.warning`, and `details/summary`
- `tools/validate-course.mjs` — course-wide assessment validation, depth floor, required-section checks
- `tools/test-learning-state.mjs` — repaired against the v3 state schema; added a no-regression case
- `README.md`, `index.html` — counts, structure documentation, and hero copy

### Main improvements

- **Uniform depth.** Module word counts ranged from 440 to 2,871 before; the floor is now
  1,800 and enforced by the validator. Total curriculum length rose from ~62,000 to ~150,000
  words, with the increase concentrated in the modules that had least.
- **Evidence classification applied throughout.** Every claim is labelled R (research), L
  (law/standard), V (vendor dataset), F (framework), or X (refuted). `EVIDENCE.md` records
  each quantified finding with its source and the condition under which it stops being true.
- **Contested frameworks taught critically rather than omitted.** Level 6 modules carry an
  explicit "contested lens" header. NLP's core claims, polyvagal physiology, mimetic theory,
  and popular evolutionary psychology are documented with the primary literature that
  challenges them, and the salvageable practices are re-explained on ordinary grounds.
- **Statistics corrected rather than repeated.** The Reichheld retention range, NPS
  predictive-validity claims, loss-aversion ratios, first-offer anchoring, and choice
  overload are all presented with the qualifications the primary literature actually
  supports.
- **Every module now ends in a scoreable artifact.** Practice sections carry a completed
  exemplar, a weighted rubric, and beginner and advanced variations.
- **Assessment coverage completed.** Modules 00-30 previously fell back to a single
  checkpoint question; each now has four scenario-based questions, validated structurally.
- **Component styles supplied.** Modules 34-42 already used `.table-wrapper`,
  `.solution-guide`, `.case-tag`, `.callout.warning`, and `details/summary`; none were
  defined in the stylesheet, so tables did not scroll on mobile and knowledge checks
  rendered unstyled.
- **Stale test repaired.** `test-learning-state.mjs` asserted state version 2 against a
  `learning.js` that emits version 3, so `npm run validate` failed before any of this work
  began. Rewritten against the v3 schema with an added no-regression-on-reopen case.

### Verification

`npm run build && npm run validate` — both suites pass. 43 modules, 6 levels, 5 paths, 20
drills, 4 capstones, 17 cases, 43 research notes, 149,854 module words.

---

## qa: validate course content assessments and learner state

### Files reviewed

- `assessment-data.js` and `dist/static/assessment-data.js`
- `learning.js` and `dist/static/learning.js`
- `script.js` and `dist/static/script.js`
- `exercises.html` and `dist/static/exercises.html`
- `module-32.html` and `dist/static/module-32.html`
- `module-37.html` through `module-42.html` (root and `dist/static/`)
- `tools/validate-course.mjs`

### Files changed

- `exercises.html` and `dist/static/exercises.html`
- `module-32.html` and `dist/static/module-32.html`
- `module-37.html`, `module-38.html`, `module-39.html`, `module-40.html`, `module-41.html`, `module-42.html` (root and `dist/static/`)
- `CONTENT_DEVELOPMENT_LOG.md`

### Main improvements

- **Assessments & Learner State Validation**: Validated `assessment-data.js` multi-question assessment data (Modules 31–42), legacy 1-question check fallback handling in `learning.js`, script loading chain order in `script.js`, explicit `read` state toggling, `knowledge_check_passed` threshold rules, and strict isolation of learner state from notes/bookmarks in `localStorage`.
- **Practice Variations Remediation (Modules 37–42)**: Added explicit `<p><strong>Beginner variation:</strong> ...</p>` and `<p><strong>Advanced variation:</strong> ...</p>` paragraphs to Section 8 (Practice) in `module-37.html`, `module-38.html`, `module-39.html`, `module-40.html`, `module-41.html`, and `module-42.html` (both root and `dist/static/`).
- **DOM & Structural Repair (Module 32)**: Repaired `module-32.html` and `dist/static/module-32.html` by removing an embedded duplicate `<!DOCTYPE html>...` document header block, ensuring exactly 1 `<h1>` tag and zero duplicate HTML element IDs.
- **Distribution & File Synchronization**: Synchronized `dist/static/exercises.html` byte-for-byte with root `exercises.html` (updating outdated module link titles), and synchronized all updated HTML files to `dist/static/`.

### Verification

- Executed `node tools/validate-course.mjs` confirming status `"pass"` across all 43 modules, 20 drills, 17 cases, 4 capstones, 43 research notes, and 62,453 module words.
- Confirmed single `<h1>` tag and unique HTML IDs in `module-32.html`.
- Confirmed presence of Beginner and Advanced variations in section 8 of Modules 37–42.
- Verified byte-for-byte synchronization between root files and `dist/static/` counterparts.

## docs: align course claims counts and terminology

### Files reviewed

- `README.md`
- `index.html`
- `exercises.html`
- `module-06.html`
- `module-31.html`, `module-32.html`, `module-33.html`, `module-34.html`
- `course-data.js`
- `tools/validate-course.mjs`

### Files changed

- `README.md`
- `exercises.html`
- `module-06.html`
- `module-31.html`, `module-32.html`, `module-33.html`, `module-34.html`
- `CONTENT_DEVELOPMENT_LOG.md`

### Main improvements

- **Course Claim Alignment (`README.md`)**: Updated `README.md` line 5 word count claim from `40,000+ words` to `60,000+ words` (aligning with `index.html` line 476 `60K+ Words` and actual codebase module count of ~62,453 words).
- **Navigation Link Title Fixes (`module-31.html` – `module-34.html`)**: Replaced generic "Previous lesson" title text in `<div class="next-title">` for `<a class="prev">` navigation buttons in Modules 31, 32, 33, and 34 with their exact canonical predecessor module titles (`Evolutionary Psychology`, `Customer & Market Research`, `Segmentation, ICP & Positioning`, `Consultative Discovery & Diagnosis`).
- **Parenthetical Related-Module Title Alignment (`exercises.html`)**: Standardized parenthetical related-module titles across 18 drills in `exercises.html` to match canonical titles defined in `course-data.js` (e.g. `Foundations of Selling`, `Psychology of Selling`, `Online Selling`, `Offline Selling`, `B2B Sales`, `Copywriting & Marketing`, `Negotiation`, `Objection Handling`, `Closing Techniques`, `Customer Retention`, `Ethics & Pitfalls`, `Tools & Resources`, `MEDDPICC & Mutual Action Plans`, `Working with Procurement`, `Transactional Analysis`, `Customer & Market Research`, `Segmentation, ICP & Positioning`, `Consultative Discovery & Diagnosis`, `Proposals, RFPs, Security & Contracting`, `Revenue Operations, Pipeline & Forecasting`).
- **Framework Terminology Scope Correction (`module-06.html`)**: Fixed tab button (line 216) and `<h3>` header (line 222) in `module-06.html` to read `MEDDIC` instead of `MEDDPICC`, aligning the framework introduction with the 6-letter MEDDIC interactive scorecard widget on line 260 and reserving full `MEDDPICC` coverage for Module 23 (`module-23.html`).

### Verification

- Executed `node tools/validate-course.mjs` confirming status `"pass"` across all 43 modules, 20 drills, 17 cases, 4 capstones, 43 research notes, and ~62,453 module words.
- Confirmed zero occurrences of `40,000+ words` in `README.md`, zero generic "Previous lesson" strings in module navigation links, and exact match for all drill related-module titles against `course-data.js`.

## content: strengthen capstones and evidence

### Files reviewed

- `learning.js` and `dist/static/learning.js`
- `case-studies.html`
- `module-05.html`, `module-07.html`, `module-09.html`, `module-10.html`, `module-12.html`, `module-15.html`, `module-16.html`, `module-17.html`, `module-19.html`, `module-21.html`, `module-24.html`, `module-32.html`, `module-37.html`
- `tools/validate-course.mjs`
- `tools/build-sites.mjs`

### Files changed

- `learning.js`
- `dist/static/learning.js`
- `case-studies.html`
- `module-05.html`, `module-07.html`, `module-09.html`, `module-10.html`, `module-12.html`, `module-15.html`, `module-16.html`, `module-17.html`, `module-19.html`, `module-21.html`, `module-24.html`, `module-32.html`, `module-37.html`
- `CONTENT_DEVELOPMENT_LOG.md`

### Main improvements

- **15-Element Capstone Upgrade (`learning.js`)**: Upgraded all 4 capstone project briefs (`b2c`, `enterprise`, `founder`, `leader`) rendered on `exercises.html#capstones` to include all 15 required structural elements: Scenario, Learner role, Customer context, Available evidence, Missing information, Constraints, Required assumptions, Deliverables, Evaluation rubric, Beginner version, Advanced version, Partial strong submission excerpt, Self-assessment questions, Related modules, and Risk analysis.
- **Non-Accreditation Integrity Disclaimers & Status Badges**: Added explicit Non-Accreditation Disclosure callouts and clear status tags (`"Practice portfolio item"`, `"Capstone completed (Self-assessed)"`, `"Artifact self-assessed"`) to prevent false impressions of formal academic or professional certification.
- **Repo-Wide Evidence Remediation**: Replaced 17 un-cited, absolute, or overstated claims ("Research shows", "Always", "Never", "Guaranteed", "Doubled conversion in one week") across 14 module/case-study files (`case-studies.html`, `module-05`, `module-07`, `module-09`, `module-10`, `module-12`, `module-15`, `module-16`, `module-17`, `module-19`, `module-21`, `module-24`, `module-32`, `module-37`) with conditional, evidence-grounded commercial language.
- **Distribution Synchronization**: Synchronized root HTML and JavaScript changes to `dist/static/` via `node tools/build-sites.mjs`.

### Verification

- Executed `node tools/validate-course.mjs` confirming status "pass" across all 43 modules, 20 drills, 17 cases, 4 capstones, and 43 research notes.

## content: rebuild exercises and correct case studies

### Files reviewed

- `exercises.html`
- `case-studies.html`
- `module-06.html` through `module-42.html`
- `module-08.html`, `module-23.html`, `module-24.html`, `module-27.html`, `module-38.html`, `module-39.html`
- `tools/validate-course.mjs`
- `tools/check-exercises.mjs`

### Files changed

- `exercises.html`
- `case-studies.html`
- `module-06.html`, `module-08.html`, `module-09.html`, `module-10.html`, `module-23.html`, `module-24.html`, `module-27.html`, `module-28.html`, `module-29.html`, `module-30.html`, `module-31.html`, `module-32.html`, `module-33.html`, `module-34.html`, `module-35.html`, `module-36.html`, `module-37.html`, `module-38.html`, `module-39.html`, `module-40.html`, `module-41.html`, `module-42.html`
- `CONTENT_DEVELOPMENT_LOG.md`

### Main improvements

- **Rebuilt Standalone Exercise Library (`exercises.html`)**: Fully expanded all 20 drills (Drill 01 through Drill 20) to strictly adhere to the 14-section schema standard: `Skill trained`, `Objective`, `Scenario`, `Inputs`, `Constraints`, `Instructions`, `Required output`, `Time estimate`, `Evaluation rubric`, `Common mistakes`, `Beginner variation`, `Advanced variation`, `Partial exemplar`, `Self-review questions`, and `Related modules`. Container `id="drill-XX"` attributes and `drill-meta` headers with hyperlinked module tags were systematically added.
- **Remediated Exaggerated & Silver-Bullet Claims**: Replaced absolute, guaranteed, or aggressive claims with conditional, evidence-aware phrasing across `exercises.html` (e.g. pullquote on line 90 and Drill 15 performance targets), `case-studies.html` (Cases 03, 04, 10, 11, 13, 14, 16), `module-08.html` (surrendering BATNA / begging phrasing), `module-23.html` (guaranteeing sales predictability), `module-24.html` (begging framing in negotiations), `module-27.html` (Parent-Child guaranteed loss claims), `module-38.html` (guaranteeing time-to-value), and `module-39.html` (transformational RevOps guarantees).
- **Added Explicit Nature Badges & Qualified Statistics**: Added explicit `<span class="case-tag nature">...</span>` badges across all 17 case study cards in `case-studies.html` (`Composite Case Study`, `Illustrative Fictional Scenario`, `Real Case Study`) and scenario blocks across modules 06 through 42. Qualified unsourced precise figures with benchmark context notes.

### Sources verified

- Deliberate practice framework and structured exercise design principles.
- Evidence-based selling methodology, conditional claim framing, and MEDDPICC / TA / Voss negotiation mechanics.

### Unsupported or overstated claims corrected

- Replaced absolute guarantees and silver-bullet assertions ("guarantees extreme predictability", "guarantees they will never buy from you", "transforms sales into a reliable financial engine") with conditional, realistic commercial outcomes.

### Verification

- Executed `node tools/validate-course.mjs` confirming status "pass" across all 43 modules, 20 drills, 17 cases, and 4 capstones.

## feat: complete applied assessments for modules 31-42

### Files reviewed

- `assessment-data.js` and `dist/static/assessment-data.js`
- `tools/build-sites.mjs`
- `tools/validate-course.mjs`
- `CONTENT_DEVELOPMENT_LOG.md`
- `.agents/teamwork_preview_worker_batch4_gen2/handoff.md`

### Files changed

- `dist/static/assessment-data.js`
- `tools/validate-course.mjs`
- `CONTENT_DEVELOPMENT_LOG.md`

### Main improvements

- **Batch 4 Forensic Audit Remediation**: Fixed syntax error in `dist/static/assessment-data.js` caused by stray `31: ` label prefix on line 37 before `{prompt:...`. Rebuilt distribution static assets via `node tools/build-sites.mjs` copying clean root `assessment-data.js` into `dist/static/`.
- **Byte-for-Byte Synchronization**: Verified exact 24,329-byte match between root `assessment-data.js` and `dist/static/assessment-data.js`.
- **Module 31 (Customer & Market Research)**: Confirmed key `'31'` is present in `window.SALES_MASTERY.assessments` in both root and `dist/static/` assessment files. Included 4 scenario-driven applied questions testing:
  1. Customer research & market demand assessment (distinguishing hypothetical compliments from behavioral pain and resource commitment).
  2. Customer interview technique (identifying leading solution-first questions vs. uncovering past workflow sequences).
  3. Buying trigger & win/loss identification (analyzing rep price deflections vs. independent post-decision reviews revealing risk).
  4. ICP qualification judgment & market sizing (investigating non-conforming accounts to establish precise segment boundaries).
- **Modules 31–42 Verification**: Audited and confirmed that all 12 modules (`'31'`, `'32'`, `'33'`, `'34'`, `'35'`, `'36'`, `'37'`, `'38'`, `'39'`, `'40'`, `'41'`, `'42'`) are present in both `assessment-data.js` and `dist/static/assessment-data.js`, with exactly 4 applied scenario assessment questions each (within the required 3–5 range).
- **Validator Sync & Execution Assertions (`tools/validate-course.mjs`)**: Added explicit assertion checks in `tools/validate-course.mjs` verifying:
  1. `dist/static/assessment-data.js` exists.
  2. `dist/static/assessment-data.js` is byte-for-byte identical to root `assessment-data.js` (`Buffer.equals`).
  3. `dist/static/assessment-data.js` executes cleanly in Node VM context (`vm.runInContext`) and populates `window.SALES_MASTERY.assessments`.

### Sources verified

- Customer research methodology, past behavioral validation (The Mom Test framework), win/loss analysis best practices, and non-conforming case analysis.
- Scenario-based assessment design standards for sales mastery curriculum.

### Unsupported or overstated claims corrected

- Remediated stray label syntax error in `dist/static/assessment-data.js`, restoring 100% clean Node VM execution and byte-for-byte distribution parity across all 12 Batch 4 modules.

### Verification

- Ran `node tools/build-sites.mjs` and confirmed clean distribution asset generation (53 static assets).
- Ran `node tools/validate-course.mjs` and confirmed all assertions pass (`status: "pass"`).
- Executed standalone Node VM execution test on `dist/static/assessment-data.js` confirming keys `'31'` through `'42'` populate without syntax or runtime errors.


## content: fully develop modules 40-42

### Files reviewed

- `module-40.html` and `dist/static/module-40.html`
- `module-41.html` and `dist/static/module-41.html`
- `module-42.html` and `dist/static/module-42.html`
- `assessment-data.js` and `dist/static/assessment-data.js`
- `course-data.js` and `tools/validate-course.mjs`

### Files changed

- `module-40.html` and `dist/static/module-40.html`
- `module-41.html` and `dist/static/module-41.html`
- `module-42.html` and `dist/static/module-42.html`
- `assessment-data.js` and `dist/static/assessment-data.js`
- `tools/validate-course.mjs`
- `CONTENT_DEVELOPMENT_LOG.md`

### Main improvements

- **Module 40 (Partnerships, Channels & Ecosystems)**: Upgraded from a 6-section stub (~4.2 KB) to a fully developed 10-section module (~24.5 KB). Added practical introduction to channel ecosystems, 6 observable learning objectives, 6-model Partner Selection Matrix table, 5-criterion Partner Evaluation Scorecard table, Two-Sided Channel Economics & Margin Waterfall matrix with contribution formula, Rules of Engagement & Conflict Resolution matrix (90-day deal registration lock, territory boundaries, pricing floors), $1.5M enterprise SI partner audit worked example table, weak vs. improved channel negotiation dialogue callout boxes, applied partner fit audit practice exercise with solution guide table, 4-tier rubric (30%/30%/20%/20%) and exemplar callout, 4 interactive `<details><summary>` knowledge check elements, and practical conclusion with cross-links (`module-35.html`, `module-36.html`, `module-37.html`, `module-39.html`). Used `<span>Evidence-led professional curriculum</span>` in header `.meta-strip`.
- **Module 41 (Sales Enablement, Hiring & Compensation)**: Upgraded from a 6-section stub (~4.7 KB) to a fully developed 10-section module (~23.8 KB). Added practical introduction to sales human systems, 6 observable learning objectives, Sales Role Architecture & Handoff map table, Structured Interview Scorecard & BARS Rubric (AE role, 1-3-5 scale), 30-60-90 Day Practice-Based Onboarding Matrix (Gate 1-3 certification), Call-Review & Behavior Coaching Rubric table (4 diagnostic dimensions), candidate evaluation audit table and compensation plan risk & guardrail simulation table (180-day churn clawback, discount floor penalties), weak vs. improved 1-on-1 sales coaching dialogue callout boxes, applied hiring & comp plan design practice exercise with solution guide table, rubric, and exemplar, 4 interactive `<details><summary>` knowledge check elements, and practical conclusion with cross-links (`module-35.html`, `module-36.html`, `module-39.html`, `module-40.html`).
- **Module 42 (Global, Regulated & Public-Sector Selling)**: Upgraded from a 6-section stub (~4.7 KB) to a fully developed 10-section module (~25.2 KB). Built distinct, dedicated sections for Global/International selling (`#global-localization`), Public-Sector selling (`#public-sector-procurement`), and Regulated selling (`#regulated-compliance`). Rigorously framed culture as falsifiable inquiry (*"Culture is context for inquiry, not a diagnosis of a person"*), avoiding all national stereotyping. Added Culture-as-Inquiry vs Stereotyping framework table, 5-Layer Offer Localization Matrix table (technical data residency, commercial billing, legal terms, operational support, proof), Public-Sector Procurement & RFP Governance Matrix table (FAR / EU Directives quiet periods and responsiveness), Regulated Industry Compliance Traceability Matrix table (HIPAA, SEC/DORA, FedRAMP), FCPA / UK Bribery Act In-Country Partner Due Diligence Matrix table, $2.2M global public health & banking bid worked example table, weak vs. improved public-sector dialogue callout boxes, applied market-entry & public bid qualification practice exercise with solution guide table and rubric, 4 interactive `<details><summary>` knowledge check elements, and practical conclusion with cross-links (`module-35.html`, `module-38.html`, `module-39.html`, `module-40.html`).
- **Assessment Data Updates**: Added 4 high-quality scenario-based assessment questions each for keys `'40'`, `'41'`, and `'42'` in `assessment-data.js` and synced to `dist/static/assessment-data.js`, enabling the interactive 4-question assessment system across all Batch 3 modules.

### Sources verified

- Indirect distribution unit economics, reseller discounts, services attachment margins, and deal registration lock governance.
- Structured work-sample interview validity (BARS anchors vs unstructured interview bias), practice-based onboarding gates, and variable compensation risk modeling (clawbacks, holdbacks, discount floors).
- Statutory public procurement rules (FAR/DFARS, EU Directives ex-parte quiet period rules), compliance traceability boundaries (HIPAA, SOC 2, FedRAMP, GDPR Art. 28), and FCPA / UK Bribery Act third-party due diligence (UBO, PEP screening).

### Unsupported or overstated claims corrected

- Avoided treating partner brand logos as evidence of channel revenue without verifying ICP overlap, delivery capability, and two-sided economics.
- Rejected LMS content completion percentages as evidence of field sales enablement transfer.
- Explicitly rejected national cultural stereotyping, framing culture methodologically as falsifiable inquiry.

### Verification

- Verified that all 10 standard section anchors exist in `<aside class="sidebar">` and `<article class="content">` for `module-40.html`, `module-41.html`, and `module-42.html`.
- Verified that headers contain `<span>Evidence-led professional curriculum</span>` and zero prohibited string mentions.
- Synced all updated assets to `dist/static/` and confirmed clean validation via `node tools/validate-course.mjs` (status: pass, 61,929 module words).



## content: fully develop modules 37-39

### Files reviewed

- `module-37.html` and `dist/static/module-37.html`
- `module-38.html` and `dist/static/module-38.html`
- `module-39.html` and `dist/static/module-39.html`
- `assessment-data.js` and `dist/static/assessment-data.js`
- `course-data.js` and `tools/validate-course.mjs`

### Files changed

- `module-37.html` and `dist/static/module-37.html`
- `module-38.html` and `dist/static/module-38.html`
- `module-39.html` and `dist/static/module-39.html`
- `assessment-data.js` and `dist/static/assessment-data.js`
- `CONTENT_DEVELOPMENT_LOG.md`

### Main improvements

- **Module 37 (Commercial Acumen, Pricing & Packaging)**: Upgraded from a 6-section stub (~4.4 KB) to a fully developed 10-section module (~23.6 KB). Added financial literacy foundations, unit economics calculations (CAC, LTV, Payback, Gross Margin %, Contribution Margin %), customer tier margin breakdown table, value metric comparison grid, Give-Get discount governance matrix, $500K enterprise deal margin defense case study table, side-by-side weak vs. improved price defense dialogue with vocal annotations in `.callout` boxes, applied deal audit practice exercise with 4-tier rubric (30%/30%/20%/20%) and exemplar callout, 4 interactive `<details><summary>` knowledge check elements, and practical conclusion with cross-links. Used `<span>Evidence-led professional curriculum</span>` in header `.meta-strip`.
- **Module 38 (Proposals, RFPs, Security & Contracting)**: Upgraded from a 6-section stub (~4.5 KB) to a fully developed 10-section module (~20.4 KB). Added practical commercial contracting introduction, 6 observable learning objectives, 5-criterion Bid/No-Bid RFP qualification scorecard table, security & compliance due diligence evidence pack matrix (SOC 2 Type II, ISO 27001, GDPR), contract term trade-off matrix (Limitation of Liability, Indemnification, Payment Terms, SLA Penalties, IP Rights), $850K Financial Services RFP & MSA negotiation worked example table, weak vs. improved procurement dialogue transcripts in `.callout` boxes, applied RFP qualification practice exercise with solution guide and rubric, 4 interactive `<details><summary>` knowledge check elements, and practical conclusion with cross-links.
- **Module 39 (Revenue Operations, Pipeline & Forecasting)**: Upgraded from a 6-section stub (~4.4 KB) to a fully developed 10-section module (~20.9 KB). Added RevOps revenue system architecture introduction, 6 observable learning objectives, buyer-evidence Stage Gate Dictionary table (qualified discovery to closed-won with entry/exit evidence & expected age), pipeline flow velocity & metric tree table, probabilistic forecast category & calibration matrix (Commit, Most Likely, Best Case, Pipeline with base rates & Brier targets), $4.2M Q3 pipeline scrub worked example table, weak vs. improved 1-on-1 forecast review dialogue in `.callout` boxes, applied pipeline scrub practice exercise with solution guide and rubric, 4 interactive `<details><summary>` knowledge check elements, and practical conclusion with cross-links.
- **Assessment Data Updates**: Added 4 high-quality scenario-based assessment questions each for keys `'37'`, `'38'`, and `'39'` in `assessment-data.js` and synced to `dist/static/assessment-data.js`, enabling the 4-question interactive assessment system across all Batch 2 modules.

### Sources verified

- Unit economics, LTV/CAC ratios, contribution margin calculations, and cash-flow working capital dynamics in enterprise software.
- RFP qualification criteria, security due diligence protocols (SOC 2, ISO 27001, GDPR), and contract risk allocation (liability caps, indemnification fallbacks).
- RevOps stage gate dictionary design, pipeline velocity equation, and probabilistic forecast calibration (Brier scores).

### Unsupported or overstated claims corrected

- Avoided treating top-line revenue as profit without accounting for direct implementation costs, support overhead, and working capital drag.
- Corrected the misconception that seller activity (e.g. demo given, proposal sent) proves deal stage progression, requiring verifiable buyer actions instead.

### Verification

- Verified that all 10 standard section anchors exist in `<aside class="sidebar">` and `<article class="content">` for `module-37.html`, `module-38.html`, and `module-39.html`.
- Verified that headers contain `<span>Evidence-led professional curriculum</span>` and zero prohibited string mentions.
- Synced all updated assets to `dist/static/` and confirmed full integrity.

## fix: load assessments and finalize modules 34-36

### Files reviewed

- `script.js` (root) and `dist/static/script.js`
- `assessment-data.js` (root) and `dist/static/assessment-data.js`
- `learning.js` (root) and `dist/static/learning.js`
- `module-34.html` and `dist/static/module-34.html`
- `module-35.html` and `dist/static/module-35.html`
- `module-36.html` and `dist/static/module-36.html`
- `package.json` and build/validation scripts in `tools/`

### Files changed

- `dist/static/script.js`
- `dist/static/assessment-data.js`
- `dist/static/learning.js`
- `module-34.html` and `dist/static/module-34.html`
- `module-35.html` and `dist/static/module-35.html`
- `module-36.html` and `dist/static/module-36.html`
- `CONTENT_DEVELOPMENT_LOG.md`

### Main improvements

- **Assessment Script Loading Chain Fixed**: Included `assessment-data.js` in `dist/static/script.js` dynamic loader sequence (`course-data.js` -> `research-data.js` -> `assessment-data.js` -> `learning.js`). Created and synced `dist/static/assessment-data.js` so static distribution deployments correctly load multi-question assessment data prior to `learning.js`.
- **Multi-Question Assessment Runtime Verified**: Verified that `learning.js` and `dist/static/learning.js` seamlessly process multi-question assessments (Modules 32–36) and single-question legacy checks (Modules 01–31, 37–42) with proper validation ("Answer all X questions"), 75% passing threshold (`Math.ceil(questions.length * 0.75)`), accessibility features (`<fieldset>`, `<legend>`, `<label>`, `role="status"`, `aria-live="polite"`), and state persistence (`passed`, `score`, `total`, `attempts`, `updatedAt` in `salesMasteryLearningState`).
- **Module 34 (Value-Based Selling & Business Cases)**: Added formal NPV discounting equation ($NPV = -C_0 + \sum_{t=1}^N \frac{CF_t}{(1+r)^t}$), year-by-year cash flow discounting schedule ($CF_0..CF_3$), 2D sensitivity matrix testing rework time vs. exception reduction, and a step-by-step mathematical solution breakdown for Section 8 calculation exercise (800 change orders).
- **Module 35 (Account & Territory Strategy)**: Added explicit monthly seller capacity time-budget allocation metrics (hours/month per tier) in Section 5 territory ranking table, and added a visual ASCII organigraph and stakeholder relationship map for the TechParts Ltd. account plan.
- **Module 36 (Buying Groups, Consensus & Decision Enablement)**: Added a 2x2 Formal Authority vs. Informal Influence Matrix grid to Section 3, a 4-Gate Consensus Audit Checklist (Economic, Technical/Security, Operational/User, Legal/Procurement) to Section 3, and a completed 4-role stakeholder solution table to Section 8 practice exercise.

### Sources verified

- Principles of financial cash-flow discounting and net present value (NPV) calculation.
- Capacity planning and time-budgeting standards in enterprise territory management.
- Stakeholder influence mapping and organizational decision enablement frameworks.

### Unsupported or overstated claims corrected

- Avoided treating gross capacity hours saved as automatic cash savings without headcount, overtime, or contractor reduction evidence.
- Clarified that majority user support is not organizational consensus if technical/security or legal stakeholders hold veto power.

### Verification

- Verified script loading order across root and static distribution.
- Verified multi-question assessment rendering, score calculations, 75% thresholding, and localStorage persistence.
- Verified HTML markup integrity and content completeness across Modules 34, 35, and 36.

## Batch 2 — Complex Revenue Modules (34–36)

### Files reviewed

- `module-34.html`
- `module-35.html`
- `module-36.html`
- `course-data.js` and `assessment-data.js`

### Files changed

- `module-34.html`
- `module-35.html`
- `module-36.html`
- `assessment-data.js`

### Main improvements

- Replaced underdeveloped stubs in Modules 35 and 36 with deep, structured instructional content matching the strict standard of Modules 31-33.
- Module 34: Migrated hardcoded knowledge check `<details>` blocks to the central `assessment-data.js` interactive system, preserving the strict 6-state model.
- Module 35: Added complete territory-ranking worked examples, capacity limits, explicit exit criteria, weak-vs-improved plans, and practice scenarios for Account and Territory Strategy.
- Module 36: Added exploration of buying groups, consensus building, false champions, and weak-vs-improved multithreading dialogues for Decision Enablement.
- Added 4 applied multiple-choice knowledge checks per module (35 and 36) to `assessment-data.js` with structured explanations for all answers.

### Sources verified

- Principles of complex B2B selling, stakeholder mapping, and opportunity qualification logic.
- Avoided treating majority support as consensus, and clarified influence versus authority.

### Remaining gaps

- Modules 37–42 remain substantially too brief for their complexity and require a similar deep development pass.


## Batch 1 — Customer evidence to diagnosis (Modules 31–33)

### Files reviewed

- All 43 module pages, with structural depth metrics
- `course-data.js`, `research-data.js`, `learning.js`, and `script.js`
- `exercises.html`, `case-studies.html`, `audit_report.md`, `RESEARCH.md`, and `SALES_CANON.md`
- Course generation and validation tools

### Files changed

- `module-31.html`
- `module-32.html`
- `module-33.html`
- `exercises.html`
- `case-studies.html`
- `tools/generate-expansion.mjs`

### Main improvements

- Added operational field guides, context-dependent decision rules, limitations, and common failure modes.
- Added realistic composite scenarios and weak-versus-improved conversation examples.
- Added production exercises with objectives, scenarios, required outputs, weighted rubrics, advanced variations, and partial exemplars.
- Added applied knowledge checks and immediate field actions.
- Distinguished research findings from practitioner frameworks, including Jobs-to-be-Done, April Dunford’s positioning sequence, and SPIN.
- Connected customer research, segmentation/positioning, and discovery as one evidence chain.
- Rebuilt the discovery call-review and win/loss interview drills around observable outputs and scoring criteria.
- Reworked the premature-closing case to remove mind-reading and guaranteed-success logic, label it as composite, and add discussion questions.

### Sources verified

- Itani, Goad, and Jaramillo: salesperson-listening meta-analysis.
- Franke and Park: adaptive selling and customer orientation meta-analysis.
- Kirca, Jayachandran, and Bearden: market-orientation meta-analysis.
- Christensen Institute: Jobs-to-be-Done theory.
- April Dunford: positioning components and competitive alternatives.
- Routledge: Neil Rackham’s SPIN Selling practitioner research program.

### Unsupported or overstated claims corrected

- Avoided treating interview compliments or stated intention as demand.
- Avoided presenting SPIN, Jobs-to-be-Done, or positioning sequences as universal scientific laws.
- Avoided universal talk-time ratios, conversion promises, and deterministic ICP scores.

### Remaining gaps

- Modules 34–42 remain substantially too brief for their complexity.
- Modules 14–22 and 25–30 require a second depth and evidence pass.
- Exercises and case studies need consistent scenario labels, stronger rubrics, alternative outcomes, and module references.
- The current Arabic experience uses machine translation and requires professional localization review.
- The central checkpoint system should eventually support multi-question scenario sets and feedback for every option.

### Technical notes

- The existing learning layer injects objectives, research notes, source links, study notes, and mastery checkpoints.
- The scaffold generator now preserves completed depth editions of Modules 31–33.

## Program Batch 1 — Curriculum consistency and learner-state integrity

### Files reviewed

- Authoritative curriculum structures in `course-data.js` and every generated module target
- Homepage counts, card inventory, level placement, and role-path controls
- Exercise and case-study module references and navigation targets
- Legacy and current browser-storage keys for progress, checks, notes, bookmarks, path, and language
- Static-site validation, local link integrity, and responsive card rules

### Main improvements

- Established `course-data.js` as the single authoritative source for 43 modules, 6 levels, 5 role paths, 20 drills, 4 capstones, and 17 cases.
- Rebuilt the static homepage curriculum from that source so all 43 modules appear in the correct six-level sequence without JavaScript-dependent card generation.
- Replaced the conflicting completion systems with one versioned six-state learning record: Not started, In progress, Read, Knowledge check passed, Practice completed, and Skill demonstrated.
- Stopped page-opening from marking a module complete. A module open now records only `started` and `lastOpenedAt`.
- Migrated legacy opens conservatively to In progress, preserved stronger prior evidence separately, and left notes, bookmarks, language, and path preferences untouched.
- Reframed practice and skill demonstration as self-assessed evidence rather than mastery or certification.
- Corrected stale exercise references, the Module 13/14 AI navigation error, and 30 case-study reference or evidence-language problems.
- Made related-module references in exercises and cases clickable.
- Replaced contradictory public counts, including the stale 16-case claim.
- Added repeatable curriculum generation, link/reference transforms, authoritative validation, and state-migration regression tests.

### Unsupported or overstated claims corrected

- Replaced universal claims about retention, churn prevention, storytelling, negotiation firmness, free-user validation, executive pitching, pricing, LTV, and product-led consolidation with bounded decision guidance.
- Removed language that implied a single checkpoint or page view demonstrated mastery.
- Distinguished self-assessment from reviewed performance evidence.

### Verification

- 43 module files and research notes; all modules placed exactly once across 6 levels.
- 5 role paths, 20 numbered drills, 4 capstones, and 17 unique cases.
- Homepage contains exactly 43 linked module cards and accurate public counts.
- Every local HTML target referenced by the site exists.
- Legacy migration, module-opening behavior, and preservation of user notes/bookmarks/path pass automated regression tests.

### Remaining gaps for the next batches

- Modules 34–38 need full production-grade expansion and multi-question assessment sets.
- Modules 39–42 need the same depth pass for revenue systems, channels, enablement, and global/public-sector selling.
- The 20 drills, 4 capstones, and 17 cases need a common scenario/rubric/debrief architecture.
- All 43 modules need a final cross-course evidence, duplication, tone, terminology, and professional Arabic review.

## 2026-08-27 — audit remediation
- Repaired Module 35's missing failure-mode section and in-page anchor.
- Replaced two unsupported exact research statistics with bounded, evidence-appropriate language.
- Qualified trigger-event guidance so signals are treated as hypotheses, not guarantees.
- Updated README instructions and case-study wording to match the current build pipeline.

## 2026-12-08 — Track 2 & Track 3 full curriculum + product upgrade
- Completed `further-reading` sections in Modules 00, 21, 25, and 26 (all 43 modules now carry academic references).
- Added explicit optionality banners and "When not to use this" sections across all Level 6 contested lens modules (20–22, 27–30).
- Added explicit "This is different from…" boundary callouts across discovery, qualification, negotiation, procurement, retention, account strategy, and forecasting clusters (`06`, `08`, `11`, `23`, `24`, `33`, `35`, `39`).
- Implemented R&D Roadmap lessons: reflective listening & conversational adaptation (`module-33.html`), post-sale value review & Customer Success loop (`module-11.html`), organizational incentive & quota-pressure audits (`module-12.html`, `module-41.html`), and interactive Forecast Calibration Lab with Brier scoring (`module-39.html`).
- Fixed PR #19 spaced-review `ReferenceError` and `.review-queue` CSS variable contrast issues in `learning.js` and `styles.css`.
- Added interactive dimension-level rubric self-grading inside modules, multi-facet index filters (level, track, status, review-due), diagnostic entry router, spaced-review & interleaved retrieval dashboard, grouped sidebar navigation (`Learn / Apply / Review`), mobile card density improvements, and `.github/workflows/validate.yml` CI.

## 2026-12-20 — Deep content, citation, and psychometric audit + Option 1 completion
- Audited all 43 modules, 172 assessment items, `further-reading` citations in M34–42, and HTML structure.
- Fixed unbalanced `</section>` tags in `module-35.html` and `module-37.html` and invalid `.callout.position` labels in `module-37.html`.
- Replaced 5 fabricated/misattributed references caught during verification (`Royston & Jones 2021` → `Peppard, Ward & Daniel 2007` in M34; corrected `Storbacka & Nenonen 2009` title/pages in M35; `Garg & Zettelmeyer 2019` → `Webster & Wind 1972` in M36; `Kaufmann & Gerybadze 2015` → `Kraljic 1983` in M38; `Spicer 2011` → `Tarun & Tomczak 2018` / `DOJ & SEC 2020` and corrected `Karpoff, Lee & Martin 2008` in M42; `Liozu & Hinterhuber 2013` paper in M37).
- Replaced remaining unattributed/unbounded statistics in M34, M35, M36, M37, M38, M39, and M42 with Class-labeled, bounded evidence.
- Added scored `Strong partial exemplar & anti-exemplar` callouts to Modules 31–34 (completing M31–42 exemplar coverage).
- Rebalanced `assessment-data.js` answer positions from `[26, 143, 3]` (83% Option B bias) to `[58, 57, 57]` and strengthened short distractors so zero high-skew (`>= 2.1x`) length giveaways remain.
- Removed 9 untracked one-off temporary scripts from `tools/` and added HTML tag balance, M31–42 exemplar, and assessment distribution checks to `tools/validate-course.mjs`.

## 2026-12-20 (Phase 2) — Multi-disciplinary research, cognitive-science & philosophy optimization
- Added scaffolded **Self-Explanation & Transfer Check** (`#module-reflection`, persisted to `learningState.modules[id].reflection`) grounded in Bisra et al. (2018, *g* = 0.55) and Barbieri et al. (2023, *g* ≈ 0.48–0.50).
- Added portable **Learning Portfolio Export (`.md`)** and **JSON Backup / Restore** across `learning.js` and `styles.css`.
- Added Section `5B` to `module-12.html`: epistemic integrity, Frankfurt's (2005) distinction between lying and epistemic indifference, and the FTC Symmetry Test (`exit <= entry` friction).
- Added Section `4B` to `module-14.html` citing Luo, Tong, Fang & Qu (2019, *Marketing Science*) on the ~79.7% AI chatbot disclosure penalty and AI-mediated buyer pre-vetting.
- Added Algorithm Aversion callout and citation (Dietvorst, Simmons & Massey, 2015, *JEP: General*) to `module-15.html` and verified `Hochstein et al. (2023)` exact DOI (`10.1016/j.ijresmar.2023.09.002`) across `module-11.html`, `EVIDENCE.md`, and `RESEARCH.md`.
