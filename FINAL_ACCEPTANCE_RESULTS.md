# Wave 2 — item 10: final generator acceptance table

**Branch:** `wave2/generator-module-api`  
**Evidence run:** [GitHub Actions #53166807565](https://github.com/vildejuri30-oss/tu-academic-test/actions/runs/53166807565)  
**Evidence commit:** `47f7c4a8cd020b831cabb824ed0da6889959e90c`  
**Version under test:** v0.4.104 (same generator semantics as v0.4.105; v0.4.105 only caches static difficulty rankings).

## Aggregate results

**Answer-position method:** the reported A/B/C/D counts come from a deliberately balanced audit sample (50 per position in 200 tasks); the live generator itself places the correct answer using uniform random placement, not a guaranteed 25% quota in every 200-task window.

| Metric | Result |
|---|---:|
| Active generator families | 36 |
| Families passing final sample audit | 36 / 36 |
| Families failing | 0 |
| Total semantic capacity | 672,004 |
| Minimum family capacity | 4,500 |
| Maximum family capacity | 95,040 |
| Sample per family | 200 |
| Unique sample tasks | 7,200 / 7,200 |
| Correct-answer positions per family | A=50, B=50, C=50, D=50 |
| Candidate option/key defects | 0 |
| Generated option/key defects | 0 |

## Per-family results

All rows below are from the machine-generated `FINAL_ACCEPTANCE_TABLE` in CI logs. Every family issued 200 tasks; the 200 semantic signatures were unique; all 4 options were distinct; the answer key matched the recorded correct position.

| Provider | Family | Semantic capacity | Unique sample | A/B/C/D | Defects | Result |
|---|---|---:|---:|---:|---:|---|
| M03 | `sequence` | 15,008 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `rotation` | 4,608 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `reflection` | 4,608 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `reverse-transformation` | 56,064 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `counting` | 5,898 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `odd-one-out` | 4,896 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `composite-counting` | 11,748 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `cube-net` | 47,520 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `cube-net-validity` | 95,040 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `matrix` | 7,394 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `analogy` | 25,344 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `feature-sequence` | 5,760 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `paper-fold` | 16,000 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `symmetry` | 6,300 | 200/200 | 50/50/50/50 | 0 | PASS |
| M03 | `underdetermined` | 89,208 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `percent` | 4,800 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `reverse-percent` | 17,600 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `percent-change` | 4,800 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `sequential-percent` | 5,280 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `ratio` | 13,500 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `scale` | 4,500 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `motion` | 5,437 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `average-speed` | 4,680 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `work` | 33,165 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `mixture` | 68,040 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `numeric-sequence` | 6,020 | 200/200 | 50/50/50/50 | 0 | PASS |
| Math | `numeric-odd` | 19,800 | 200/200 | 50/50/50/50 | 0 | PASS |
| Advanced | `divisibility` | 6,636 | 200/200 | 50/50/50/50 | 0 | PASS |
| Advanced | `probability` | 13,480 | 200/200 | 50/50/50/50 | 0 | PASS |
| Advanced | `dice-probability` | 7,843 | 200/200 | 50/50/50/50 | 0 | PASS |
| Advanced | `grid-area` | 4,688 | 200/200 | 50/50/50/50 | 0 | PASS |
| Advanced | `data-graph` | 32,725 | 200/200 | 50/50/50/50 | 0 | PASS |
| Advanced | `graph-assertion` | 4,838 | 200/200 | 50/50/50/50 | 0 | PASS |
| Advanced | `logic-statements` | 4,520 | 200/200 | 50/50/50/50 | 0 | PASS |
| Advanced | `matching` | 9,240 | 200/200 | 50/50/50/50 | 0 | PASS |
| Advanced | `order` | 5,016 | 200/200 | 50/50/50/50 | 0 | PASS |

## Exhaustion simulation

The same successful CI run executed `exhaustion-audit.js`:
- 36 / 36 families have at least 4,500 unique semantic candidates.
- Per family: 4,500 unique tasks can be selected over 30 × 150 slots without reuse.
- Mixed pool capacity: 672,004.
- Mixed stream: 4,500 / 4,500 unique tasks.
- `PARAMETER_SPACE_EXHAUSTED`: 0.
- Per-family failures: 0.

**Method note:** exhaustion audit enumerates and canonicalizes each finite candidate pool, then simulates unique index selection. It is a finite-space exhaustion simulation, not 4,500 calls to the browser UI. The final acceptance audit separately invokes each provider's `generate()` 200 times per family.

## Other required checks in the same CI run

- `generator-module-tests.js`: PASS
- `mixed-mode-tests.js`: PASS
- `diagnostic-d0-tests.js`: PASS
- `error-bank-tests.js`: PASS
- `final-acceptance-audit.js`: PASS
- `exhaustion-audit.js`: PASS

## Scope and limitations

- This report is evidence for generator contracts, finite semantic capacity, 200-task samples and finite-pool exhaustion simulation.
- It does not certify psychometric validity, official exam equivalence, external main-system import acceptance, iPhone Safari behavior or a production deployment.
- No merge to `main` and no deployment were performed.
- The storage key and schema remain unchanged.

## Final optimized-head verification — v0.4.105
- CI run #53167654399 completed with conclusion `success` on commit `72a4030e4274ac68ba0836248cd890193c8dd192`.
- All 9 workflow steps passed: generator module contracts, mixed mode, D0, error bank, final acceptance audit, exhaustion audit, and runner cleanup.
- The v0.4.105 change only caches the per-pool difficulty ranking; it does not change generator candidate semantics.
- Final acceptance totals remain 36/36 families, 672,004 semantic candidates, 7,200/7,200 unique sample items, zero candidate/generated defects, and balanced A/B/C/D positions (50 each per family).
- Exhaustion simulation remains 36/36 families with 4,500 issued each, mixed stream 4,500/4,500 unique, and zero `PARAMETER_SPACE_EXHAUSTED`.
- This closes Wave 2 item 10 on the feature branch. It does not constitute external approval or permission to merge/deploy.


## Wave 3 — v0.4.107 data package A

- 40/40 active generator families passed final acceptance.
- Four new data-literacy families: truncated-axis, dual-axis, percent-point, scale-claim.
- Each new family: 4,500 unique semantic tasks (1,500 per level), 200/200 unique sampled tasks, zero candidate defects, zero generated answer/option defects.
- Exact rendered cross-level semantic overlap: 0 for each of the four new families.
- Exhaustion: 40/40 families support 4,500 unique tasks; mixed capacity 690,004; mixed 4,500/4,500 unique; no exhaustion.
- CI workflow run #53180195381 passed all steps, including final acceptance and exhaustion audit. Head at that verification: 892f9b1a21de83858e4e161528e9d36d9913795b. Version metadata subsequently advanced to v0.4.107 for the final feature head; a CI run for that metadata-only revision is separate.


## Wave 3 — v0.4.108 algebra package B

- 44/44 active generator families passed final acceptance.
- Four new algebra families: fraction-operations, linear-equations, power-laws, linear-inequalities.
- Each new family: 4,500 semantic tasks (1,500 per level); all three levels have zero exact semantic overlap.
- Independent formula checks, answer-option uniqueness, answer-position output and family-specific misconception feedback passed.
- Exhaustion: 44/44 families support 4,500 unique tasks; mixed capacity 708,004; mixed stream 4,500/4,500 unique; no exhaustion.
- CI workflow run #53186270730 passed all checks on head 77dbd080eb70f3e8428cc8718f124b7d5046afe9.
- Storage key and schema unchanged. No psychometric calibration or manual iPhone Safari acceptance is claimed.


## v0.4.109 — dice probability construct update

- CI workflow #53188858694 passed all checks on code head 265581f09720a22498224c43d966cdc43081992f.
- 44/44 active families passed final acceptance and exhaustion.
- Mixed capacity: 707,815; mixed unique issue simulation: 4,500/4,500.
- The dice-probability L3 update passed exhaustive independent answer recomputation and zero cross-level semantic-overlap tests.
- Metadata/cache version subsequently advanced to v0.4.109; validate the resulting metadata head with its own CI run.


## v0.4.110 — Wave 3 data package B (pending CI)

- Four new data families: histogram, box-plot, scatter-correlation, stacked-composition.
- Target: 1,500 semantic tasks per level and 4,500 per family.
- New family-level tests independently recalculate answers and check SVG/data consistency, four-option uniqueness and zero cross-level overlap.
- Integrated into the data block, mixed mode, module provider registry, final acceptance and exhaustion audit.
- Current active family target: 48. CI has been triggered; acceptance numbers are not yet certified.


## v0.4.111 — Wave 3 data package C (pending validation)

- Four new data families: conditional-share, table-missing, index-numbers, map-reading.
- Each targets 1,500 semantic tasks per level (4,500 per family).
- Added independent arithmetic and visual-parameter tests, four-option checks, and cross-level overlap checks.
- Integrated into mixed data block, provider API, final acceptance and exhaustion scripts.
- Active target: 52 families. Awaiting CI and exhaustive audits.


## v0.4.112 — Wave 3 algebra package C (pending validation)

- Four new algebra families: quadratic-equation, powers-roots, compound-interest, age-system.
- Existing linear-equations and fraction-operations continue to cover the corresponding items in the approved algebra scope.
- Each new family targets 4,500 semantic tasks across three levels.
- Integrated into mathematics mixed mode, provider API, final acceptance and exhaustion scripts.
- Active target: 56 families. CI validation pending.
