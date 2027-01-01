TÜ Academic Test — branch status (2027-01-01)
Application version: v0.4.112 (Wave 3 algebra package C validation pending)
Active target: 56 families — 15 visual/spatial, 12 core mathematics, 9 advanced logic/data, 4 data package A, 4 algebra package B, 4 data package B, 4 data package C, 4 algebra package C.
New algebra package C: quadratic-equation, powers-roots, compound-interest, age-system. Existing linear-equations and fraction-operations remain active in algebra package B.
No merge to main or production publication. Storage key tu-academic-test-data-v1 and schema v1 unchanged. Manual iPhone Safari acceptance and psychometric calibration are not claimed.

---

TÜ Academic Test — branch status (2027-01-01)
Application version: v0.4.111 (Wave 3 data package C validation pending)
Active target: 52 families — 15 visual/spatial, 12 core mathematics, 9 advanced logic/data, 4 data package A, 4 data package B, 4 data package C, 4 algebra package B.
New package C: conditional-share, table-missing, index-numbers, map-reading. Each targets 4,500 semantic tasks across three levels and is integrated into the provider API and mixed data block.
No merge to main or production publication. Storage key tu-academic-test-data-v1 and schema v1 unchanged. Manual iPhone Safari acceptance and psychometric calibration are not claimed.

---

TÜ Academic Test — current branch status (2027-01-01)
Application version: v0.4.110 (CI validation pending)
Active scope: 48 generator families: 15 visual/spatial, 12 mathematics, 9 advanced probability/data/logic, 8 Wave 3 data-literacy, and 4 Wave 3 algebra families.
Wave 3 data package B adds histogram, box-plot, scatter-correlation and stacked-composition; each targets 1,500 semantic tasks per level (4,500 total), with SVG/data consistency checks and mixed-mode integration.
No merge to main or production publication. Storage key tu-academic-test-data-v1 and schema v1 unchanged. Manual iPhone Safari acceptance and psychometric calibration are not claimed.

---

TÜ Academic Test — current branch status (2027-01-01)
Application version: v0.4.109 (metadata/cache version; final CI for this metadata head is running)
Active scope: 44 generator families across five modules/providers:
- 15 visual/spatial families
- 12 mathematics families
- 9 advanced probability/data/logic families
- 4 data-literacy families (Wave 3 package A)
- 4 algebra families (Wave 3 package B)

Recent verified work:
- Wave 3 package A and B are integrated into direct selection, mixed practice, provider API and CI.
- Each new Wave 3 family has 1,500 semantic tasks per level and 4,500 per family, with family-specific answer validation and remediation feedback.
- dice-probability L3 now tests the intersection of two events over ordered pairs from two fair dice; independent enumeration and cross-level overlap tests passed in CI #53188858694.
- grid-area prompt wording was corrected so the three phrasing selectors render three distinct prompt formulations. Independent geometry, answer-option and cross-level semantic tests have been added; latest CI is pending.
- Last completed full acceptance/exhaustion audit: 44/44 families passed; 4,500 unique mixed tasks issued; no exhaustion at the 30-day target. Mixed capacity on that code head: 707,815.

Data compatibility: localStorage key `tu-academic-test-data-v1`; `minimumDataSchema: 1`. No schema migration.
Release boundary: no merge to main and no production publication. Manual iPhone Safari acceptance and external psychometric calibration are not claimed.

---

TÜ Academic Test — PWA v0.4.94

Current active test scope
- 36 parametric academic test families:
  - 15 visual and spatial reasoning families (M03Generator), including inverse transformation chains (1–3 steps).
  - 12 mathematics families (TUCurriculumGenerator).
  - 9 advanced reasoning, probability, data and logic families (TUAdvancedGenerator).
- Mixed mode samples only these 36 active academic families. Within each family and level, unused tasks are issued in ascending parameter-based difficulty score (L1 0–33, L2 33–67, L3 67–100).
- Estonian-language exercises are not part of the current academic test set. The former language-generator.js source is retained in the repository as legacy material, but is no longer loaded by the app, exposed in the selector, cached by the service worker, or included in mixed mode.
- Question prompts remain in Estonian; this is distinct from testing Estonian grammar as a subject.

Architecture and learner data
- Parametric generation only. Tasks are assembled at issue time by the active generator modules.
- No prewritten question bank is bundled or accumulated.
- Persistent learner data remains in localStorage key tu-academic-test-data-v1.
- Generator journals store issued parameter hashes; attempts and error records are learner data.
- The service worker manages the app shell only and never clears learner localStorage.
- Updates are manual and require the learner to use the in-app update control.
- Data schema remains version 1; review snapshots are additive and stored only for incorrect answers or Prediction Gate errors. Existing learner records remain readable.

Active generator modules
- generator.js — 15 visual/spatial reasoning families.
- curriculum-generator.js — 12 mathematics families.
- advanced-generator.js — 9 probability, data and advanced-logic families.

Mixed difficulty
- The mixed-difficulty setting chooses an explicit level 1, 2, or 3 for each generated mathematics and advanced-reasoning task. Visual reasoning already samples across levels.

Review and statistics
- The review screen reads incorrect answers and Prediction Gate errors from the existing attempts history.
- Error snapshots preserve answer values and SVG options only for mistakes, limiting storage growth.
- Statistics are calculated from confirmed attempts in the active 36-family pool; legacy language-generator attempts are excluded from current accuracy.

Approved curriculum boundary
- The approved plan remains 24 weeks, 96 lessons, 6 modules, and 4 lessons per week: mathematics, data analysis, flat patterns, spatial reasoning, complex tasks, and exam practice.
- The PWA shows this six-module structure but does not yet contain the complete 96-lesson calendar or synchronized lesson-completion records. Generator attempts do not automatically close curriculum lessons.

Prompt integrity corrections
- Sequence tasks now show at least one full pattern cycle before asking for the next element.
- Feature-sequence SVGs preserve rotation while applying scale.
- Paper-fold prompts display the actual cut geometry (circle, square, or triangle).
- Motion meeting prompts always state both speeds.
- Probability prompts always state the red/blue counts needed to solve the event.

Cross-level duplicate protection
- Mathematics and advanced-reasoning generators now record an additive semantic hash of the rendered prompt, keyed answer, and sorted distractors. Previously issued semantic items are excluded across levels as well as by parameter hash. Existing parameter hashes and learner history remain compatible.

Level differentiation
- The five previously identical mathematics pools (`percent`, `ratio`, `scale`, `average-speed`, `mixture`) now use separate parameter bands at L1, L2, and L3. This provides different numerical loads but is not psychometric calibration and does not by itself prove a full conceptual difficulty progression.

Validation boundaries
- Latest exhaustive structural scan: 239,978 candidate items across all 35 families and three levels passed four-option uniqueness and single-key checks (v0.4.32).
- Structural and arithmetic regression checks do not replace expert review of reasoning validity, task wording, semantic uniqueness, SVG rendering, or real-device acceptance.
- The app is a preparation tool, not an official TÜ question bank or an official exam simulation.

Deployment
Upload the app-shell files to the repository root on GitHub Pages (HTTPS).
Never upload exported learner JSON backups to this public repository.


Prompt audit update — v0.4.33
- Catch-up motion prompts now explicitly state same-direction travel and that the faster mover starts behind, matching the relative-speed formula.
- Corrected one Estonian probability-question wording error.


v0.4.34–v0.4.35 visual QA updates
- Symmetry visuals now match their keyed axis counts: equilateral triangle (3), irregular heptagon (0), regular octagon (8).
- Odd-one-out categories corrected: a rotated-square diamond is not treated as a no-right-angle shape, and a symmetric arrow is not treated as an asymmetric shape.
- Regression checks: 360 symmetry candidates with zero answer-key mismatches; 5,376 odd-one-out candidates with zero feature-category mismatches.
- Full generator scan: 239,978 candidates across 105 family/level pools; zero empty pools and zero distractor-contract failures. All JavaScript syntax checks passed.


v0.4.36 composite-counting rendering fix
- Rectangular counting diagrams now size their SVG viewport to the generated grid height and rotate around the grid centre.
- Triangular counting diagrams use a viewport/rotation origin that keeps the largest L3 grids inside the visible area.
- Bounds regression: 1,230 candidates checked; zero rectangle or rotated-triangle clipping cases.

Additional visual-logic solver regression (v0.4.36):
- 11 valid cube nets independently recomputed; 1,980 opposite-face tasks and 3,960 impossible-corner tasks passed answer/distractor validation.
- 2,268 paper-fold tasks independently recomputed across vertical, horizontal, double, and diagonal folds; zero coordinate or option-set failures.

Independent answer-key arithmetic audit (v0.4.36):
- 34,368 mathematics candidates independently recomputed across all 12 families and three levels; zero formula mismatches.
- 118,068 advanced numeric candidates independently recomputed across probability, divisibility, graph, grid-area, matching and ordering families; zero formula mismatches.

Version metadata check: the internal APP_VERSION constant, visible HTML labels, version.json, and service-worker cache identifier are all aligned at v0.4.36.

v0.4.37 logic and analogy QA:
- Negation tasks now explicitly ask for the exact logical negation; disjoint syllogisms use abstract A/B/C groups to avoid contradictory real-world category assumptions.
- 584 finite truth-table models checked; zero inference-entailment or negation-equivalence failures.
- Visual analogies now use only asymmetric figures; 1,152 candidates checked and zero rotation/reflection collisions across tested orientations.

v0.4.37 full regression: all 105 family/level pools re-enumerated (207,551 candidates); zero empty pools and zero answer-option contract failures. The reduced total is intentional after removing symmetric analogy shapes that made transformations ambiguous. All JavaScript syntax and version-alignment checks passed.

v0.4.38 ordering reasoning QA:
- Ordering clues are now rotated so the displayed comparisons never appear in the final answer order.
- 15,048 candidates across L1–L3 checked; zero clue-order, answer-key, or option-integrity failures.

v0.4.39 probability/analogy QA:
- Probability options are restricted to [0,1] and checked for distinct numeric values; 1,653 probability items passed with zero range violations, duplicate numeric options, or distractor shortages.
- Visual analogy prompt wording now matches the image-based answer choices.
- Full active-pool regression: 105 pools, 207,551 candidates; zero empty pools or answer-option contract failures.

v0.4.40 mathematics distractor QA:
- Percentage-change distractors now use plausible nonnegative alternatives; generic numeric fallback no longer creates negative options for nonnegative answers.
- 34,368 math candidates checked; zero negative numeric options and zero numeric-equivalent option duplicates.
