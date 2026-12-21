# Evidence Base — Quantified Findings, Effect Sizes, and Boundary Conditions

This file is the working evidence appendix for the curriculum. `RESEARCH.md` states the
*standard*; this file records the *findings* that modules rely on, with the number, the
source, and — critically — the boundary condition that stops the number from being
misused.

Every entry is classified:

| Class | Meaning | How the course may use it |
|-------|---------|---------------------------|
| **R** | Peer-reviewed research, meta-analysis, or systematic review | May be stated as a finding, with effect size and caveat |
| **L** | Law, regulator guidance, or official standard | May be stated as a requirement, with jurisdiction named |
| **V** | Vendor / practitioner dataset, not peer reviewed | May be cited as *observed in one dataset*, never as a law |
| **F** | Practitioner framework | Taught as a structure for thinking, never as proof |
| **X** | Claim that failed replication or lacks support | Taught explicitly as a thing not to believe |

---

## 1. What actually predicts selling performance

**[R] Verbeke, Dietz & Verwaal (2011), *Journal of the Academy of Marketing Science* 39(3), 407–428.**
Meta-analysis of the 1982–2008 literature, re-estimating the Walker/Churchill/Ford
classification. Five sub-categories held significant multivariate relationships with sales
performance:

| Driver | Standardized β |
|--------|---------------|
| Selling-related knowledge | .28 |
| Degree of adaptiveness | .27 |
| Role ambiguity | −.25 |
| Cognitive aptitude | .23 |
| Work engagement | .23 |

*Boundary condition:* relationships were moderated by measurement method (self-report vs.
objective), research context, and sale type. Note what is **not** at the top of the list:
extraversion, tenure, and generic "personality" measures. The practical reading is that
**what a seller knows and how they adapt outperforms who they are**, and that a manager who
removes role ambiguity is doing performance work, not administration.
Source: <https://link.springer.com/article/10.1007/s11747-010-0211-8>

---

## 2. Buyer indecision, not competitor preference, is the main loss

**[V] Dixon & McKenna, *The JOLT Effect* (2022).** **56% of no-decision losses in one vendor
corpus (2.5M+ Tethr conversations, Dixon & McKenna 2022)** involved a buyer who wanted to
change but could not carry the decision through — indecision rather than satisfaction with
the status quo. The percentage is graded **V only**: it is author-reported from a proprietary
corpus, not peer reviewed and not independently replicated.

**[R] Mechanism (separate from the percentage).** The mechanism the authors name is
**omission bias**: people fear an error of commission (choosing wrongly) more than an error
of omission (failing to act). Omission bias and ambiguity aversion are independently
supported in decision research; that R-grade support covers the *mechanism*, not the 56%
figure.

**[V] FOMO backfire and corroboration.** In the JOLT research programme, amplifying
FOMO / cost-of-inaction with indecisive buyers backfires **~87% of the time** (V). RAIN Group
(2025) reports **48% of sellers** name buyer indecision as the top closing obstacle (V) —
seller-reported corroboration of salience, not an independent measurement of the 56%.

*Boundary condition:* proprietary practitioner dataset, population skewing to recorded B2B
software conversations. Treat 56% as one dataset's estimate with the denominator above —
never as "56% of objections" or "56% of all deals" (the same corpus reports 40–60% of
qualified opportunities ending in no decision at all).

**Course consequence:** the classic seller reflex — add more urgency, add more ROI — is the
wrong medicine for indecision, because it raises the perceived stakes of getting it wrong.
The evidence-consistent moves are reducing the option space, making a recommendation,
and de-risking the decision (see Module 09 and Module 10).

---

## 3. Influence principles replicate unevenly

**[R] Social proof / conformity** is the strongest of Cialdini's principles empirically.
Bond's (2005) meta-analysis of 125 Asch-type studies found a weighted mean effect of
**g ≈ 0.89** (Hedges' g against no-pressure controls — label the metric g, not d; the set is
heterogeneous, median study 1966). Franzen & Mäder (2023, *PLOS ONE*, N=210) reproduced
conformity errors of **33% without incentives, falling to 25% with incentives** — the most
commercially relevant boundary: real stakes reduce conformity, so lab conformity rates
overstate what a buyer with budget on the line will do.

**[R] Scarcity** replicates but modestly. Ladeira et al. (2023, *Psychology & Marketing*)
found a pooled product-scarcity effect of **r = 0.2776** (95% CI [0.2243, 0.3209]), i.e. real
but small-to-moderate. The load-bearing moderator is scarcity type: **excessive-demand
scarcity (0.55) outperforms restricted-supply scarcity (0.19)**, with further moderation by
product type and perceived authenticity. *Outcome bound:* the underlying outcomes are
consumer purchase decisions and intentions in product contexts; B2B scarcity (capacity,
cohort, implementation calendar) is an extrapolation from that base, not a direct
measurement. Manufactured scarcity that buyers detect reverses the effect via reactance.
Source: <https://onlinelibrary.wiley.com/doi/full/10.1002/mar.21816>

**[R] Loss aversion — direction robust, ratio context-dependent.** Brown, Imai, Vieider &
Camerer (*Journal of Economic Literature*, 2024; 607 estimates) report a mean loss-aversion
coefficient of **λ = 1.955** (95% CI [1.82, 2.10]), bias-adjusted to **≈1.73–1.74**; the
analysis rules out both λ = 1 (no loss aversion) and the textbook 2.25. Walasek et al.
(2024), refitting raw choice data, estimate **λ = 1.31** [1.10, 1.53]. The honest summary:
losses do loom larger than equivalent gains on average, but the multiplier is not a
constant — quote λ≈1.96 (≈1.73 bias-adjusted; ≈1.31 in raw-data refits) and **never use
"2:1" as a multiplier in a business case**.
Source: <https://www.aeaweb.org/articles?id=10.1257%2Fjel.20221698>

**Course consequence:** the course teaches influence principles as **compressed evidence
about a real situation**, not as levers. Social proof is legitimate when the comparable is
real, sourced, and genuinely comparable; scarcity is legitimate when the constraint exists
(capacity, cohort, implementation calendar). Both are misconduct when fabricated — see
Module 02 and Module 12.

---

## 4. Conversation structure: what recorded calls show

**[V] Gong Labs conversation-intelligence dataset (519,291 discovery calls; 2019–20
vintage — pre-AI-buying era, date-stamp it when quoting).** Across that corpus:

- Talk-to-listen ratio for top performers on discovery calls clusters near **46/54**
  (seller talks less).
- Discovery calls that convert tend to contain roughly **11–14 targeted questions**; both
  far fewer and substantially more (≈20+) associate with worse outcomes — interrogation is
  not discovery. **C-suite exception: 4–8 questions (optimum ~4)** — executive calls that
  convert ask far fewer, sharper questions; do not apply the 11–14 range to C-suite
  conversations.
- **Speaker switches per minute** (≈3.2/min in the corpus) correlate with follow-up
  meetings more reliably than raw talk time: the signal is genuine dialogue, not seller
  silence.
- Winning calls tend to explore **3–4 customer problems**, not one and not ten.

*Boundary condition:* vendor dataset, observational, not randomized. Confounded by deal
quality (good-fit buyers talk more because they care). Treat these as **diagnostic ranges
for coaching**, never as targets to game. A seller who hits 46/54 by saying nothing useful
has learned nothing. Later vendor claims tying AI deal guidance to higher win rates (e.g.
Gong Labs 2024, 1M+ opportunities) remain V-grade: measured on the vendor's own users with
no control groups; the defensible mechanism is 100% call coverage versus 5–10% manual
review, not a proven causal lift.
Source: <https://www.gong.io/blog/talk-to-listen-conversion-ratio>

---

## 5. The buying group and the seller's shrinking share of attention

**[V] Forrester, *State of Business Buying 2026* (2025 Buyers' Journey Survey, ~18,000
buyers in the underlying programme).** A typical purchase involves **13 internal
stakeholders + 9 external influencers**. Counting rule matters: Forrester counts the wider
network (vote / veto / influence), where older Gartner figures counted decision-makers in
the room — the gap is the offstage influencers, and it is why the undated "6–10 people"
figure is retired as the citable headline. **Procurement is a decision-maker from the start
in 53% of buying cycles**, scrutinizing efficiency as well as price. Purchases involving
genAI features involve roughly twice as many people (**~14 vs 7**).
Source: <https://www.forrester.com/press-newsroom/forrester-2026-the-state-of-business-buying/>

**[V] 6sense 2025 Buyer Experience Report (nearly 4,000 buyers, NA/EMEA/APAC).**
**94%** of buyers used LLMs in the journey; **94%** had ranked preferred vendors before
first contact; the winning vendor was on the Day-One shortlist in **95%** of deals and the
pre-contact favourite won **~77–80%**; buyers evaluated **5.1 vendors** on average, first
contacted a seller at **61%** of the journey (the old "70/30" is now "60/40"; the CEB 2012
"57%" figure is history, not current fact), and the average cycle ran **10.1 months**.
6sense sells intent data — direction credible, exact percentages vendor-observed.
Source: <https://6sense.com/science-of-b2b/buyer-experience-report-2025>

**[V] Gartner, May 2026 validator survey (n=645 B2B buyers, fielded Aug–Sep 2025).**
**67%** prefer a rep-free experience and **70%** prefer fully digital self-service — yet
**69% prefer to validate AI-generated insights with sales reps**. Buyers used an average of
**7 information sources**; **45%** used GenAI. Misleading information is now distrusted
almost evenly: **51%** say they are more likely to encounter it from GenAI, **49%** from a
sales rep. In Gartner's CSO research (V), humans beat GenAI by **+39pp** on "understands my
needs" and **+32pp** on confidence/trust. The seller's surviving role is validator and
meaning-maker, not information source.
Source: <https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights>

**[V] G2, *The Answer Economy* (March 2026, n=1,076 B2B software decision-makers).**
**51%** start their research with an AI chatbot more often than Google, and **69%** report
a chatbot surfaced information that led them to choose a different vendor than expected.
Scope: B2B *software* buyers — keep that qualifier when quoting.
Source: <https://images.g2crowd.com/uploads/attachment/file/1966486/Answer-Economy-Report-Q1-FY27.pdf>

**[V] Retained pre-AI Gartner figures — date-stamped, not current.** Buying groups spent
roughly **17% of total purchase time** with suppliers, ~**5% per supplier** (Gartner 2019,
n=750). Two separate sense-making items must not be conflated (Gartner 2019, n=1,174):
**55%** reported an "overwhelming amount of trustworthy information" and **44%** found
information "trustworthy but contradictory." Both predate the AI-buying era; quote them
with year and n, or use the 2025–2026 replacements above.
Source: <https://www.gartner.com/en/sales/trends/challenger-make-sense-of-sense-making>

*Boundary condition:* analyst/vendor surveys, self-reported preferences and time
allocation, enterprise-technology skew. Percentages from different surveys use different
question wording (e.g. 6sense's 94% "any LLM use" vs Gartner's 45% stricter wording) —
quote the question with the number.

**Course consequence:** the design implication is severe and is the backbone of Modules 06,
36, and 25. Preference is largely formed before first contact, so the artifact you leave
behind — the one they circulate when you are not in the room — and your ability to validate
and reconcile what buyers found across ~7 sources do more of your selling than your pitch
does. Sense-making outperforms volume of information.

---

## 6. Negotiation: first offers move value — and charge for it

**[R] Petrowsky et al. (2025), *Organizational Behavior and Human Decision Processes*
191:104448 — the anchoring anchor.** Pre-registered meta-analysis (90 studies, 374 effects,
N=16,334) plus two pre-registered experiments (N=2,121):

- First-mover advantage: **g = 0.42**.
- First-offer magnitude ↔ agreement value: **r = 0.62**.
- Ambitious vs moderate first offers: **g = 1.14** on value obtained.
- Costs of ambition: more impasses (**g = −0.42**) and worse counterpart subjective value
  (**g = −0.40**), driven by anger; benefits run through selective accessibility.
- Complexity moderates: more issues → smaller effects. Heterogeneity is high
  (**I² 84–97%**) — the average is real, any single negotiation's effect varies widely.

Teach the **three-outcome frame**: every first offer trades off (1) value obtained,
(2) impasse risk, and (3) subjective value. In multi-year subscriptions, subjective value
is a renewal variable, not a soft extra.
Source: <https://doi.org/10.1016/j.obhdp.2025.104448>

**[R] Orr & Guthrie (2005/2006) — retained as the secondary, corrected citation.** Their
meta-analysis reported **r = .497 (≈.50)** between first offers and outcomes across 19
simulated-negotiation results. By Cohen's correlation benchmarks (.10/.30/.50) that is a
**large** correlation — not "small-to-medium" — but it comes from small, single-issue
simulations (Galinsky & Mussweiler 2001 found r = .85 in one chemical-plant simulation
with small MBA samples), and field effects shrink as counterpart **information and
expertise** increase. Against a professional procurement team with market data, the anchor
is a starting position, not a spell.

**Course consequence:** Module 08 teaches preparation (BATNA, reservation value,
trade variables) as the dominant term and the first offer as a three-outcome decision —
ambitious enough to anchor value, defensible enough to avoid impasse and anger.
Sources: <https://www.sciencedirect.com/science/article/pii/S0749597825000603>,
<https://link.springer.com/article/10.1007/s10726-023-09813-5>

---

## 7. Hiring: what predicts sales performance before you hire

**[R] Schmidt & Hunter (1998), *Psychological Bulletin*; Schmidt, Oh & Shaffer (2016)
update — a working paper, graded R with that caveat.** The combinations **.65/.63/.63**
(GMA + integrity ≈.65, GMA + work sample ≈.63, GMA + structured interview ≈.63) are the
**1998** figures, not 2016. The 2016 working paper reports different magnitudes and a
different ranking: **GMA + integrity .78**, **GMA + structured interview .76**, GMA alone
.65 — and standalone work-sample validity **fell from .54 to .33**, dropping generic work
samples out of the top combinations. The ordinal ranking did **not** preserve. Persistently
near the bottom in both: unstructured interviews, years of experience, years of education.

**Course consequence:** Module 41 may no longer justify work-sample-first hiring on
Schmidt's authority. Sales work samples must be re-justified on job-specific grounds
(a scored sales simulation is not a generic work sample and may outperform one), while
structured interviews and GMA-based combinations carry the strongest general validity.
"Great in the interview" (unstructured) remains the weakest available signal. Any
optimism/personality screen added on top needs its own validity and adverse-impact
justification — Schmidt supplies neither.
Source: <https://home.ubalt.edu/tmitch/645/session%204/Schmidt%20&%20Oh%20validity%20and%20util%20100%20yrs%20of%20research%20Wk%20PPR%202016.pdf>

---

## 8. Retention economics: use the mechanism, distrust the slogan

**[X→R] "A 5% increase in retention increases profits 25–95%."** Traceable to Reichheld &
Sasser's work at Bain. The *direction* is sound and the mechanism is arithmetically obvious
(longer life × compounding expansion × lower re-acquisition cost). The *range* is not a
general law: it came from specific industry models with specific margin structures and has
never been established as a cross-industry constant.

**[X] Net Promoter Score as a superior predictor of growth.** Keiningham, Cooil, Andreassen
& Aksoy (2007, *Journal of Marketing*) failed to reproduce the claim that NPS outperforms
other satisfaction metrics; the 9–10 / 0–6 cut points are not statistically justified and
mask meaningful movement. Some later work finds NPS explains a moderate share of growth
variance in some industries — that is a much weaker claim than "the one number you need
to grow."

**Course consequence:** Module 11 teaches cohort retention, NRR/GRR, and time-to-first-value
as the primary instruments, and treats NPS as one weakly-calibrated signal among several.

---

## 9. SaaS operating benchmarks (2024–2025 medians)

**[V] Aleph × Benchmarkit CY2025 (2026 report, n≈198–342), consistent with KeyBanc,
Bessemer, ChartMogul, and OpenView reporting.**

| Metric | Median | Top quartile |
|--------|--------|--------------|
| CAC payback | ~16 months (improving from ~20–25 in 2022–24) | ≤ 6–12 months |
| SaaS magic number | ~1.37 (2025), up from 0.94 (2024) | > 1.0 sustained |
| Blended CAC ratio | ~$1.30 S&M per $1 of **net new** ARR (new-customer ratio $1.63) | < $1.00 |
| NRR (at scale) | **102%** — >100% is the pass mark, not the goal | **≈108%** (CY2025) |

The previously quoted NRR top-quartile band of 115–130% is not the current top quartile;
it describes older or named high-growth cohorts and must be re-scoped with a year if used
at all.

*Boundary condition:* survivor-biased vendor surveys, definitional drift (what counts as
S&M, what counts as net new ARR), and heavy skew toward venture-funded North American
SaaS. Use these to sanity-check a model, never to set a target for a business with
different gross margins.
Source: <https://www.benchmarkit.ai/2025benchmarks>

---

## 10. Digital conversion: where the money actually leaks

**[V] Baymard Institute** (vendor research — Baymard sells checkout research; state the
interest when quoting), meta-analysis of 50 published cart-abandonment studies plus
large-scale checkout usability testing across 300+ top-grossing sites. Reason shares below
are the current vintage (updated Oct 2026):

- Documented average cart abandonment: **70.22%** (mobile ~80%, desktop ~66%).
- Largest stated reason overall: **"just browsing / not ready to buy" (42%)** — excluded
  from Baymard's fixable-reasons ranking, and itself evidence for diagnosing demand before
  buying traffic.
- Leading fixable stated reasons: **extra costs 40%** (down from 48% in older vintages),
  slow delivery **20%**, trust concerns **~19%**, long/complicated checkout **17%**.
- The average US checkout contains **23.48 form elements** against an optimal **12–14**.
- Baymard estimates the average large site can gain **35.26%** conversion from checkout
  redesign alone.

**Course consequence:** Module 03 teaches diagnosis of the *constrained* stage before
buying more traffic, because a 35% checkout gain applied to existing traffic is almost
always cheaper than a 35% traffic increase.
Source: <https://baymard.com/lists/cart-abandonment-rate>

---

## 11. Outreach is a legal activity before it is a creative one

**[L] United States — CAN-SPAM.** The FTC's business guidance is explicit that the Act makes
**no B2B exemption**. Requirements: accurate header/sender information, non-deceptive
subject lines, identification as an advertisement, a valid physical postal address, a
functioning opt-out honored within 10 business days. Maximum civil penalty per
non-compliant email was adjusted to **$53,088** effective January 2025.
Source: <https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business>

**[L] EU — GDPR + ePrivacy.** Requires a lawful basis. B2B outreach is commonly run under
*legitimate interests*, which is not a free pass: it requires a documented Legitimate
Interests Assessment (purpose, necessity, balancing test), transparency, and an
unconditional right to object. Maximum administrative fines: €20m or 4% of global annual
turnover.

**[L] UK — UK GDPR + PECR.** Corporate subscribers are treated more permissively than
individuals; sole traders and most partnerships are treated as individuals. Opt-out and
identification are still mandatory. See ICO direct-marketing guidance.

**[L] Canada — CASL.** The strictest of the four: express or implied consent is generally
required *before* the first commercial electronic message. Maximum penalties C$10m
(organizations) / C$1m (individuals).

**[L] EU — AI Act Article 50 (transparency) + Article 4 (AI literacy), Regulation (EU)
2024/1689, applying 2 Aug 2026.** Providers of AI systems that interact directly with
people must inform them they are interacting with AI at the **first interaction** — the
duty covers professionals as well as consumers, so **B2B buyers count**, and the "obvious
from context" exception is read restrictively; email, chat, and voice agents are in scope.
AI-generated or manipulated content must carry machine-readable **marking** (for systems
placed on the market before 2 Aug 2026, the marking duty transitions to **2 Dec 2026**);
deployers must disclose **emotion-recognition / biometric categorisation** use and label
**deepfakes** and public-interest AI-generated text. **Workplace emotion recognition is
prohibited** outright. Breaches of Article 50 fines reach **€15M or 3% of global turnover**
(Art. 99). Separately, **Article 4** imposes an AI-literacy duty on providers and deployers,
in force since **2 Feb 2025**. (The Digital Omnibus deferred Annex III high-risk duties to
2 Dec 2027; Article 50 was left in force.) Article 50 is a *disclosure* duty — it is not
permission to contact anyone.
Sources: <https://artificialintelligenceact.eu/article/50/>,
<https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai>,
<https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act>

**[L] Denmark — Markedsføringsloven §10.** Direct marketing by email and similar channels
requires the recipient's **prior consent** (with a narrow existing-customer exception for
similar products); the Forbrugerombudsmanden's spam guidance treats B2B marketing to named
individuals as in scope. For a Denmark-based seller: AI disclosure under Article 50 never
substitutes for §10 consent — design outreach to satisfy both.

**Course consequence:** Module 05 treats jurisdiction as a **field on the prospect record**,
not an afterthought, because a single EU or Canadian contact inside a US-designed sequence
collapses the compliance logic of the whole campaign.

---

## 12. Claims the course explicitly refuses to teach as true

**[X] Neuro-Linguistic Programming's core mechanisms.** Witkowski (2010) screened 315
database articles down to 63 ISI-journal papers and **33 empirical tests: 9 supportive
(18.2% of 33, not of 315), 18 non-supportive, 6 uncertain**. Sturt et al. (2012, *British
Journal of General Practice* 62(604), e757–e764 — not *BMJ Open*) systematically reviewed
**10 experimental studies** (5 RCTs with n=22–106, 5 pre-post; 4 of 5 RCTs null). Their
actual conclusion: the "little evidence" **"reflects limited quantity/quality rather than
robust evidence of no effect"** — insufficient evidence is not proof of no effect, and the
X grade for the specific mechanism claims below rests on Sharpley, Heap, and Witkowski.
Specifically on **preferred
representational systems** — the "visual/auditory/kinaesthetic buyer" idea — Sharpley (1984)
reviewed 15 predicate-matching studies and found correlations typically below .30; Heap
concluded there "never has been any substance" to the conjecture that people have a
preferred internal modality inferable from word choice or eye movement.
Module 22 therefore teaches the *ordinary communication skills* (adapting pace, reusing the
buyer's own terms, offering the buyer a choice of evidence format) with the mechanism
claims removed.
Source: <https://pmc.ncbi.nlm.nih.gov/articles/PMC3481516/>

**[X] Reading honesty, confidence, or objection from a single non-verbal cue.** Deception-
detection research consistently finds accuracy near chance for untrained and trained
observers alike. Module 04 teaches observation of *behavior sequences* and verbal
checking ("Did I get that right?") instead of cue-reading.

**[X] "Neuroscience" explanations for ordinary conversational effects.** Polyvagal Theory's
specific physiological claims have been challenged in the primary literature (Grossman,
2023). Module 28 keeps the practical instruction — reduce avoidable pressure, allow
silence, notice observable disengagement — and drops the biological mechanism.

**[X] Deterministic cultural or personality typing of buyers.** Module 42 uses cultural
frameworks strictly as *hypothesis generators* that must be verified with the specific
buyer in front of you.

---

## 13. How the course itself is designed (learning-science basis)

**[R] Roediger & Karpicke (2006), test-enhanced learning.** Retrieval practice produces
substantially better long-term retention than restudying the same material. This is why
every module ends in a scenario-based retrieval check rather than a summary.

**[R] Implementation intentions — real but small.** Gollwitzer & Sheeran (2006, 94 tests)
reported **d = .65** for specifying *when, where, and how* an intention will be enacted.
Sheeran et al.'s 2024 update (642 comparisons) puts the bias-corrected effect at
**d ≈ .15** (uncorrected .36). Quote it as "d = .65 (2006); ≈.15–.36 in the 2024
bias-corrected update — real but small." A small, reliable follow-through gain still
justifies ending every module with a single concrete **Immediate action** rather than a
list of takeaways — but no one should budget .65-sized effects from it.

**[R] Work-sample and behaviorally-anchored assessment** (see §7) is why every module's
deliverable is an **artifact** — a written plan, a model, a script, a dossier — that can be
scored against a rubric, rather than a feeling of understanding.

**[R] Bisra, Liu, Nesbit, Salimi &amp; Winne (2018), self-explanation meta-analysis
(*g* = 0.55) — the anchor for the course's pairing.** Learner-generated causal
explanations improve learning over passive reading. Barbieri, Miller-Cotto, Clerjuste &amp;
Chawla (2023) report a worked-examples effect of *g* ≈ 0.48, but that synthesis is
**mathematics-specific** (I² = 94%), and its cross-study moderator runs the other way:
pairing worked examples with self-explanation prompts was associated with *smaller*
effects (β = −.24, a non-causal comparison). The course therefore rests its
worked-example + self-explanation design on **Bisra (2018) plus theory**, not on Barbieri,
and treats the Barbieri moderator as a caution against assuming the pairing always helps.
Each module pairs worked examples and weak/improved contrasts with a scaffolded
self-explanation reflection prompt before rubric grading.

**[R] Adaptive selling, listening, AI trust, and calibration additions (Modules 11, 12, 14, 15, 33, 39):**
- **Franke &amp; Park (2006)** &amp; **Itani, Goad &amp; Jaramillo (2019)**: adaptive selling behaviour predicts performance on self-, manager-, and objective-rated measures (155 samples, >31,000 salespeople); customer orientation predicts **only self-rated** performance, and the supported structural direction is **adaptive selling → customer orientation** — do not state a mediation claim for customer orientation's effect. Active listening is separately supported (Module 33; talk ratio remains diagnostic only).
- **Hochstein, Voorhees, Pratt, Rangarajan, Nagel &amp; Mehrotra (2023)** (*International Journal of Research in Marketing*): proactive Customer Success management, customer health tracking, and retention loop (Module 11).
- **Luo, Tong, Fang &amp; Qu (2019)** (*Marketing Science* 38(6)): in >6,200 randomized outbound calls at a **single firm in China, with pre-LLM chatbots**, upfront AI disclosure reduced purchase rates **by more than 79.7% in that study**; the undisclosed bot matched proficient human agents (≈4× inexperienced ones). Bounds that must travel with the number: **late disclosure and prior AI experience mitigate the penalty**, and a 2019 single-firm voice/chat setting does not transfer mechanically to 2026 LLM outreach. Teach "disclosure timing and buyer experience change the penalty," not "disclosure = −79.7%" (Module 14).
- **Dietvorst, Simmons &amp; Massey (2015)** (*JEP: General*): algorithm aversion causes buyers to penalize algorithmic errors more heavily than human errors unless failure modes and override controls are visible (Module 15).
- **Lawrence, Goodwin, O'Connor &amp; Önkal (2006)** (*International Journal of Forecasting*): calibration feedback and Brier scoring reduce judgmental forecast optimism (Module 39).
- **Frankfurt (2005)** (*On Bullshit*): epistemic indifference—making persuasive claims without verifying truth value—is distinct from deliberate falsehood and applies directly to unverified AI copy and ROI claims (Module 12).

---

## 14. Narrative memory: a standardised advantage, not a doubling

**[R] Mar, Li, Nguyen & Ta (2021), *Psychonomic Bulletin & Review* 28(3)** — meta-analysis
of narrative versus expository text (37 articles, 150 effects, 33,078 participants):
overall **g = .55** (95% CI [.31, .79]), **memory g = .72**, comprehension g = .48. There is
**no "factor of two" / 2× recall ratio in the source** — g = .72 implies roughly a 69%
probability that a narrative reader out-recalls an expository reader, not double the
recall. Caveats that must travel with the number: evidence of publication bias in the
memory studies, and content was equated across conditions in only **~28% of effects**, so
part of the advantage may be content, not form. Transfer from text recall to spoken
commercial storytelling is an **inference**, and the persuasion question is separate and
less settled (Zebregs et al. 2015: statistical evidence can outperform narrative for
belief/attitude change).

**Course consequence:** Modules 07 and 19 teach "medium-to-large standardised advantage
(g≈.55 overall, .72 for memory) in text-recall studies" — stories aid memory and
comprehension; they are not proof, and high-stakes decisions still require representative
data with uncertainty stated.
Source: <https://pmc.ncbi.nlm.nih.gov/articles/PMC8219577/>

---

## 15. Methodology appraisal: MEDDPICC and mutual action plans

**[V] MEDDPICC effectiveness — three lenses, never one number.** Ebsta/Pavilion (2023,
3.2M opportunities, 364 companies): fully-completed MEDDPICC associated with a **+311%
relative** win rate (completing Metrics + Decision Criteria + Paper Process: +206%
relative). That is a *relative* lift in a correlational vendor dataset — completion and
timing are confounded (healthy deals get completed), and no denominators are published.
The adoption gap is the more actionable finding: **61% of companies use MEDDPICC, only 15%
of opportunities are fully qualified, and 62% of Commit-stage deals have no economic-buyer
meeting**. Gong (2025, 1M+ opportunities): a confirmed economic-buyer meeting by stage 3
associates with **51% vs 13%** win rates. Teach the three readings explicitly: **relative
lift ≠ percentage points ≠ causation**, and watch for "8 lies in 8 fields" — checkbox
theatre that completes the framework without evidencing the deal. Fit thresholds (F/V
judgement, not measurement): MEDDPICC is overkill below ~$25K with a single decision-maker;
it fits above ~$75K with 5+ stakeholders and 3+ month cycles.

**[V] Mutual action plans (MAPs).** Revspire benchmark (Oct 2025–Sep 2026, ~40 B2B
companies; self-selection acknowledged by the source): MAP deals win **35% vs 28%** and
close **20–35 days faster**, but buyers own only **20% of milestones**, and security/legal
review is the most delayed step (**34%** of plans). Course consequence (Modules 23, 38):
set a buyer-owned milestone quota and start security review in week 1–2 with a named buyer
owner — that fixes the single largest slippage point.
Sources: <https://www.coffee.ai/articles/meddpicc-success-rate-benchmarks/>,
<https://www.revspire.io/research/mutual-action-plan-benchmark>

---

## 16. AI-era outreach: hybrid beats automated, denominators decide

**[V] Hunter, *State of Email Outreach 2026* (31M emails sent by Hunter users in 2025,
plus a decision-maker survey).** Average sequence reply rate **4.5%** per recipient (sales
outreach **3.0%**); **hand-edited emails 5.2% vs fully automated 4.4%**; two personalisation
attributes lift replies **3.6% → 5.6%**; small segments of **21–50 recipients reply at
6.2% vs 2.4% for 500+**. In the survey, **69%** of decision-makers say they are bothered
when AI wrote the email (complaints: too sales-focused 65%, irrelevance 61%, generic 48%) —
yet most could not reliably detect AI-written email (<4/9 correct), so buyers reject
genericness, not AI as such.

**Denominator literacy (V):** Belkins reports **0.45% replies per email sent**, Instantly
**3.43% including follow-ups**, Hunter **4.5% per sequence recipient** — a 10× spread that
is mostly denominators, not performance. No reply-rate claim is quotable in this course
without its denominator.

**Course consequence:** the hybrid doctrine for Modules 05 and 07 — AI drafts and targets,
a human edits, segments stay small, and every send still has to pass the §11 legal gates
(consent first; Article 50 disclosure where AI interacts). AI voice outreach carries the
same disclosure logic plus consent regimes (US TCPA treats AI voices under consent rules);
Luo et al. (2019, §13) remains the peer-reviewed anchor for disclosure effects.
Source: <https://hunter.io/the-state-of-cold-email>

---

## 17. Denmark: consent-first outreach, GDPR layering, green claims, culture

**[L] Markedsføringsloven §10 (LBK nr 1420 af 02/12/2024, Gældende).** §10(1): no electronic-post/automated-call/fax direct marketing without **prior consent**; withdrawal easy and free. §2 no. 14: consent = voluntary, specific, informed, unambiguous. §2 no. 15: electronic post = stored-until-retrieved messages — inbox messages count. §10(2) soft opt-in: address from a sale → own **similar** products only, opt-out at collection **and** every contact. §10(3): identifiable marketing, clear terms, unconcealed sender, compliant links, stop address. §10(4)/(6): other channels to natural persons — trader/CPR opt-outs bind, first-contact opt-out information, easy free opt-out. §13: document factual-claim accuracy. §37(3): §10 breach finable (§37(7) weighs duration/extent).
Sources: <https://www.retsinformation.dk/api/pdf/246620>

**[L — regulator interpretation] Forbrugerombudsmanden spam guidance (Dec 2018, updated Dec 2026).** Ban covers **all recipients** (companies, authorities; info@ = named employee). Social private messages/notifications/tags/addressed comments are electronic post; feed posts/stories/likes are not. Consent-request messages are themselves marketing; following/liking ≠ consent. Service vs marketing turns on purpose/content — promotional additions convert service mail into marketing. Sender must document consent (who/when/text/channel); bought consents keep the buyer responsible.
Sources: <https://forbrugerombudsmanden.dk/media/1czlccaz/spamvejledningen-2026.pdf>, <https://forbrugerombudsmanden.dk/pressemeddelelser/2026/20261215-forbrugerombudsmanden-har-opdateret-spamvejledningen>

**[L] Datatilsynet direct-marketing guidance (June 2023).** Direct marketing includes collection, selection, sharing and profiling for outreach. ePrivacy Art. 13(1) is implemented partly via §10; processing violating other law ordinarily breaches GDPR Art. 5(1)(a). **Legitimate interest does not replace §10 consent**: §10-consent marketing pairs with GDPR consent (Art. 6(1)(a)); §10(2) may pair with legitimate interest only if its conditions hold; a §10(2) opt-out ends LI processing (Art. 21(3)). LI requires a pre-documented purpose–necessity–balancing assessment. Objection (Art. 21) = stop + suppress everywhere. CVR Act §19 bars marketing use of protected CVR details.
Source: <https://www.datatilsynet.dk/Media/638237218449834564/Vejledning%20om%20direkte%20markedsf%C3%B8ring.pdf>

**[L] Green claims from 27 Sep 2026 (ECGT).** Always misleading: sustainability labels without certification/public authority (Annex 1 no. 2a); generic claims (miljøvenlig/klimavenlig/grøn) without recognised excellent performance (no. 4a); whole-product/company claims for one aspect (no. 4b); offset-based neutral/reduced/positive CO2 claims (no. 4c). Future-performance claims need verifiable commitments in a detailed, independently checked plan (§5(2) no. 12). §§5–6/§8 and §13 apply beyond the blacklist.
Source: <https://forbrugerombudsmanden.dk/pressemeddelelser/2026/20260701-nye-regler-om-miljoemarkedsfoering-fra-september-2026-forbrugerombudsmanden-reviderer-anbefalinger-til-virksomheders-markedsfoering>

**[L — official statistics] Population (1 Jan 2025).** Total 5,992,734; immigrants/descendants 977,180 (16%); MENAP+Türkiye 304,363 (5%); Syria 46,064, Iraq 35,173, Lebanon 28,459 (combined 109,696). Addressable market = the far smaller seller/founder subset; no mass-market claim without Eurostat-grade sourcing.
Source: <https://uim.dk/media/ayrhzyxl/international-migration-denmark-2025.pdf> (Statistics Denmark Tables 3.1–3.2)

**[L — official guidance / F] Danish workplace culture.** WorkinDenmark: flat, partly invisible hierarchy; decision lines not always obvious (ask who the immediate manager is); team-based work; 37-hour Mon–Fri week; punctuality important; high independence with proactive problem-raising; informal first-name tone incl. leaders; status humility. Course consequence (F): map decision lines by name, agenda + 24-hour written summary, modest §13-documented claims; consensus/directness/self-promotion tendencies are hypotheses to verify in the room, never individual predictions.
Source: <https://www.workindenmark.dk/working-in-denmark/workplace-culture-in-denmark>

**Course consequence:** Module 43 teaches classify-before-sending (§10 class + filed evidence), suppression-proof objection handling, specific documented claims, and the 48-term Arabic–Danish–English glossary. Legal content is educational, verified 2026-12-21, and must be rechecked against official sources before republication.

---
## 18. Danish public procurement: law-grade operating rules (Module 44)

Module 44's claims are Grade L (statute and official guidance) except the bid/no-bid scorecard, a course framework graded F. Thresholds are the KFST-published EU thresholds in force from 1 January 2026 (Commission Regulations 2025/2150/EU, 2025/2151/EU, 2025/2152/EU, 2025/2487/EU): ordinary goods/services DKK 1,044,400 (state) and DKK 1,611,360 (regional/municipal and bodies governed by public law); light regime (Part III) DKK 5,595,000; works DKK 40,313,840; utilities goods/services DKK 3,222,720; concessions DKK 40,313,840; lots DKK 596,800 / DKK 7,460,000. Verified against KFST on 2026-12-21. Because §9 revises §§6–8 thresholds biennially, the module teaches checking KFST rather than memorising statute figures, and records source+date with every threshold.

Statute anchors (LBK nr 116 af 03/02/2025): §1 purpose (best use of public funds through effective competition); §2 equal treatment, transparency, proportionality and the ban on favouring design; §30 value excl. VAT including options/extensions/prizes; §§10–11 Parts IV (clear cross-border interest) and V (≥ DKK 500,000 excl. VAT); §§95–100 frameworks (max 4 years; direct award §§98–99; reopened competition §100). Notice-level mechanics (exclusion §§134a–137, self-cleaning §138, serviceattest ≤6 months, two years' accounts, Klagenævnet for Udbud deadlines) are taken from a real udbud.dk notice (Aarhus Kommune 00240163-2025) and labelled notice-stated. Supplier-practice claims (ESPD as preliminary proof, EAN e-invoicing via virk.dk, supplier lists as exposure without commitment, consortium advice) follow Frederiksberg Kommune's official supplier guide. Dated 2027 content: labour clauses from 1 Jan 2027 and Tilbudsloven repeal 1 Jul 2027 (LOV nr 1290 af 15/12/2026; KFST press release 2026-12-10), with scheduled re-verification. The module carries a visible "educational, not legal advice" note; illustrative figures in the practice exemplar are labelled illustrative and never presented as law.
## 19. Social, video and sales rooms: relevance density, measured presence

**Grade V (vendor/analyst data) throughout, except the Danish law (L).** PhantomBuster, *State of Sales on LinkedIn for 2026* (December 2025): top performers (≥5 meetings/month) send fewer than 25 connection requests per week with manual relevance checks, against 100+ for average performers; daily extensive AI users were 3.5× more likely to book >5 qualified meetings/month (correlational); 56% of teams lack CRM integration, 10% fully integrated. LinkedIn/Ipsos, *The Trust Advantage* (875 sellers, seven markets; ~900 buyers): top performers track 18% more buying signals; 86% of buyers say expertise drives trust but only 45% find sellers trustworthy; 88% value seller engagement most mid-journey. This converges with §16's Hunter segment economics (21–50 recipients at 6.2% vs 2.4% at 500+): relevance density beats volume in every channel measured.

**Video (V).** Vidyard, *Future of Revenue* (April 2025; n>650 senior US/CA professionals, ±3.8%): 93% of video-using GTM leaders report positive results; among revenue-KPI measurers, 47% hit targets more easily, 44% improved funnel conversion, 35% higher win rates, 27% shorter cycles — while 22% measure video not at all and 35% track usage, not revenue. Self-reported and self-selected: association, not causation. Course rule: measure replies, meetings and wins with denominators; views are diagnostics.

**Digital sales rooms (V).** SalesHood (50,000 rooms, ~$1B influenced pipeline): high-performing rooms average 16 repeat buyer visits; 7+ buyer contacts → ~7× single-threaded engagement (69% of deals have ≤3 contacts); content engagement pricing/commercial 72%, implementation 65%, business case 50%, product 36%, case studies 10%; personalised video ≈3× platform-average engagement (vendor composite). Revspire (~40 companies, Oct 2025–Sep 2026): active-room deals win 35% vs 28%. Flowla (30,000+ rooms): ~48% of rooms never engaged. All self-selected platform/customer data — engagement thresholds are forecast signals that trigger conversations, not proof rooms cause wins.

**Danish social law (L).** *Markedsføringsloven* §10(1) requires prior consent for electronic post for direct marketing (§10(2): narrow own-similar-products exception for existing customers). The Forbrugerombudsmanden's updated spam guidance (December 2026) reads the prohibition to cover social-media messages, tags and notifications, protecting companies and public authorities as well as consumers; asking for consent is itself marketing; consent must be documented. The social-media applications are the regulator's interpretation and are labelled as such. Module 05A applies §10 to social channels; Module 43 treats it in depth.

**Refused as evidence:** denominator-free vendor multiples ("200–300% more replies" from video; rooms "30% bigger, 36% faster") — no sample, denominator or control. Marketing-grade; quoted in Module 05A only as examples of what not to cite.

---

## 20. CRM data quality and forecast inspection: hygiene before agents

**[V] Salesforce, *State of Sales* 7th ed. (n=4,050, 22 countries incl. Denmark;
fielded Aug–Sep 2025, published 3 Feb 2026).** **51%** of leaders with AI say
disconnected systems slow AI initiatives; **74%** focus on data cleansing; high
performers prioritise hygiene **79% vs 54%**. Average seller **40%** of time selling
(Gen Z 35%, ~2h/week manual entry). Vendor survey — Salesforce sells Agentforce;
direction converges with HubSpot/Gartner/McKinsey, magnitudes vendor-observed.
Source: <https://www.salesforce.com/news/stories/state-of-sales-report-announcement-2026>

**[V] HubSpot 2026 (1,000+ US decision-makers; 300+ global revenue leaders).**
**72%** say tools cannot access complete accurate revenue data; **43%** lose
6–10h/month reconciling (22% lose 11–20h). Source: <https://blog.hubspot.com/sales/AI-in-sales>

**[V] Forecast reality.** Median quarterly miss **13–17%**, ~**7%** of teams at 90%+,
improvement **~3pp since 2020** (Gartner/Forrester 2025 as secondarily reported; no
primary methodology published for the 3pp — quote as "reported", always with the
accuracy definition: taken when, vs what, horizon, tolerance). Vendor "95% accuracy"
typically denotes a tolerance band, not accuracy.

**[V] Signals.** MAPs 35% vs 28%, 20–35d faster, buyer-owned milestones 20%,
security most delayed 34% (Revspire). DSRs: 16 repeat visits, 7+ contacts → 7×
engagement, ~48% never engage (SalesHood). CI guidance +35% win association, no
controls; credible mechanism is 100% coverage vs 5–10% manual review (Gong Labs 2024).

**[L] Legal floor for CRM AI.** GDPR: documented lawful basis per source; objection
to direct marketing absolute with cross-system suppression; legitimate interest does
not replace Markedsføringsloven §10 consent. Article 50 disclosure for buyer-facing
AI from 2 Aug 2026. Worker monitoring/evaluation AI is Annex III 4(b) high-risk;
duties deferred to 2 Dec 2027 (Reg. (EU) 2026/1744); workplace emotion recognition
prohibited now. Danish recording: inform first, purpose/basis, opt-out or active
consent for training, fixed deletion (Datatilsynet, Apr 2024).

**Course consequence:** Module 13A operationalises Modules 23/39 — buyer-evidence
gates with expiry, threshold-derived forecast categories, layered coverage, Brier
publication, send-time suppression, and a Mon/Wed/Fri cadence. AI-saved time
(Gartner n=210: 4.8h/week, 72% low reinvestment, V) is reinvested by name or it
evaporates.

---
## Maintenance

When a module states a number, that number belongs here with its class letter, its source,
and the condition under which it stops being true. Every retained pre-AI statistic carries
its year and sample size where known (e.g. Gartner 17%/5% = 2019, n=750; Gong discovery
data = 2019–20) — a number without a vintage reads as current fact, which for pre-2023
buyer research it no longer is. If a finding cannot be given a boundary
condition, it is probably folklore and should be removed from the module rather than
softened.
