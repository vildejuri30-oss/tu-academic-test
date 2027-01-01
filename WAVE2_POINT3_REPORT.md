# Wave 2 — Point 3: within-level difficulty progression

**Status:** implementation and exhaustive parameter-pool audit complete on `wave2/generator-module-api`. No merge to `main`, no production publication.  
**PWA version in branch:** v0.4.94  
**CI:** [run #53144321997](https://github.com/vildejuri30-oss/tu-academic-test/actions/runs/53144321997) — success on head `c1b453744ca85c35f7f0a58035381069a71fb648` (36 families × 3 levels = 108 API cases; 0 contract failures).

## Scoring model

For each candidate, compute:
- 35% numeric parameter magnitude: mean `log(1 + |x|)`, excluding level, wording and loop/index metadata;
- 35% distractor proximity: closer numeric distractor to the correct answer means a higher score;
- 30% rule depth: explicit steps, chain length, sequence pattern length and number of components.

Within each family and level, normalize the raw feature score to a percentile from 0 to 100. Map that percentile to continuous level bands:
- L1: 0–33;
- L2: 33–67;
- L3: 67–100.

Available candidates are sorted by this score before selection, including mixed-level pools where each task is ranked within its own level band. The issue result carries `difficulty: {score, rank, total}`; the practice card displays `Индекс сложности · N/100`. The ranking is cached per candidate pool so large enumerated families are not re-sorted on every task.

This is a deterministic adaptive-ordering heuristic, not psychometric calibration.

## Exhaustive distribution

| Level | Families | Candidate items | Score range | Families with >1 score | Ordered pools |
|---|---:|---:|---:|---:|---:|
| L1 | 36 | 64,981 | 0–33 | 36/36 | 36/36 |
| L2 | 36 | 43,021 | 33–67 | 36/36 | 36/36 |
| L3 | 36 | 96,892 | 67–100 | 36/36 | 36/36 |
| **Total** | **108 pools** | **204,894** | **0–100** | **36/36 each level** | **108/108** |

Median of the 36 family medians by level: **18 / 53 / 86** for L1 / L2 / L3.

Boundary checks:
- L1 maximum = 33; L2 minimum = 33: shared boundary at 33.
- L2 maximum = 67; L3 minimum = 67: shared boundary at 67.
- Every pool is nondecreasing after sorting; no flat family remains.
- Flat pools: 0/108. Unordered pools: 0/108.

Per-family/per-level quantiles and candidate counts are in [DIFFICULTY_AUDIT.csv](./DIFFICULTY_AUDIT.csv), 108 data rows plus header.

## Verification

- 36 active families × 3 levels = 108 pools.
- 204,894 candidates scored.
- 36/36 families have a non-flat score distribution at each level.
- 108/108 sorted pools are nondecreasing.
- Three provider-level issue simulations (M03, mathematics, advanced), 8 tasks each: scores did not decrease.\n- Mixed-level ranking unit test: all candidates sorted globally in L1/L2/L3 bands without overlap or gap.
- Synthetic unit tests check magnitude, distractor proximity, rule depth, sequence-index ordering and continuous level bands.
- API contract regression: 36 families × 3 levels = 108 cases; 0 contract failures in the successful CI run.
- Storage key `tu-academic-test-data-v1` and schema `minimumDataSchema: 1` unchanged.

## Limitations

The score is family-relative within each level, then mapped to a level band. It supports ordered progression, but a score of 30 in two different families is not proof of equal cognitive difficulty. External psychometric calibration and learner pilot data are not included.

**Acceptance scope:** Wave 2 point 3 only. Points 4–10 have not been started.
