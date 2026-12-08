# Curriculum audit remediation

This file records the publication checklist identified during the repository audit and its current status.

## Release blockers (Resolved)

- [x] Complete the missing failure-mode section and `failure-mode` anchor in `module-35.html`.
- [x] Replace any exact statistic that is not traceable to a primary source with bounded, conditional language.
- [x] Run `npm run build` followed by `npm run validate` and keep generated assets synchronized.

## Content improvements (Resolved)

- [x] Add explicit “This is different from…” boundaries to modules covering discovery (`module-33.html`), qualification (`module-06.html`, `module-23.html`), negotiation (`module-08.html`, `module-24.html`), retention (`module-11.html`), and account strategy / forecasting (`module-35.html`, `module-39.html`).
- [x] Label cases as real, composite, or illustrative wherever they appear, and describe the collection as “case studies and realistic scenarios” on `index.html`, `README.md`, and `case-studies.html`.
- [x] Enable interactive dimension-level rubric self-grading inside every module (`learning.js`) rather than relying solely on multiple-choice checks.
- [x] Mark contested lenses (`module-20`–`22`, `27`–`30`) as optional with prerequisite guidance and explicit “When not to use this” subsections.
- [x] Add `further-reading` sections to the remaining 4 modules (`00`, `21`, `25`, `26`) so all 43 modules include academic references.
- [x] Add R&D upgrades: Reflective listening & conversational adaptation (`module-33.html`), Post-sale value review & Customer Success loop (`module-11.html`), Organizational incentive & quota-pressure audit (`module-12.html`, `module-41.html`), and cross-industry transfer prompts (`learning.js`).

## Product improvements (Resolved)

- [x] Add level, role-path, core/optional track, and completion/review-due filters plus a diagnostic entry router and spaced-review/interleaved retrieval dashboard to the module index (`learning.js`).
- [x] Reduce card density on small screens (`index.html`) and group long module navigation into Learn, Apply, and Review (`learning.js`).
- [x] Add an interactive Forecast Calibration Lab (Brier score simulator) to `module-39.html` (`learning.js`).
- [x] Add a GitHub Actions CI workflow (`.github/workflows/validate.yml`) that builds, validates, and runs state tests on every change.
- [x] Add `.agents/` to `.gitignore` and keep build artifacts synchronized.
