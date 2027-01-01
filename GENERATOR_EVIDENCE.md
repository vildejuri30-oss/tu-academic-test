# Generator evidence — acceptance point 1

**Branch:** `feature/attempt-review-statistics`  
**Generator revision:** `v0.4.92` (merged to `main`; GitHub Pages deployment succeeded for the published source commit recorded below)  
**Scope:** active generators only; 35 families across M03, mathematics and advanced reasoning. Language generator excluded from the active pool.  
**Reproducible harness:** [`generator-evidence-tests.html`](./generator-evidence-tests.html)  
**Method:** full enumeration through each generator's `candidates(type, level)`; semantic capacity excludes phrase-only parameters. The harness independently inspects rendered SVG geometry for reflection and symmetry. It does not read or write learner storage.

## 1. Semantic capacity

Raw candidates include wording variants. Semantic capacity is counted after removing phrase-only fields (`ask`, `phr`, and equivalent wording selectors) and normalizing known presentation-only rotations. For counting, prompts that ask different mathematical quantities remain separate constructs. For symmetry, geometry is canonicalized against translation, rotation, reflection, polygon start vertex and polygon ordering; a rotation of the same composite figure is not counted as a new task.

| Block | Family | L1 raw / semantic | L2 raw / semantic | L3 raw / semantic | Unique across levels | Cross-level duplicates |
|---|---|---:|---:|---:|---:|---:|
| M03 | sequence | 192 / 48 | 288 / 72 | 288 / 72 | 192 | 0 |
| M03 | rotation | 64 / 16 | 128 / 32 | 256 / 64 | 112 | 0 |
| M03 | reflection | 384 / 384 | 768 / 768 | 1,152 / 1,152 | **2,304** | 0 |
| M03 | counting | 588 / 119 | 882 / 294 | 432 / 432 | 845 | 0 |
| M03 | odd-one-out | 1,152 / 72 | 1,536 / 96 | 96 / 24 | 192 | 0 |
| M03 | composite-counting | 90 / 12 | 102 / 13 | 138 / 16 | 41 | 0 |
| M03 | cube-net | 72 / 24 | 324 / 108 | 108 / 36 | 168 | 0 |
| M03 | cube-net-validity | 144 / 48 | 648 / 216 | 216 / 72 | 336 | 0 |
| M03 | matrix | 3,042 / 1,014 | 9,738 / 3,246 | 5,586 / 1,862 | 6,122 | 0 |
| M03 | analogy | 384 / 128 | 384 / 128 | 384 / 128 | 352 | **32** |
| M03 | feature-sequence | 216 / 72 | 216 / 72 | 216 / 72 | 216 | 0 |
| M03 | paper-fold | 90 / 30 | 96 / 32 | 288 / 96 | 158 | 0 |
| M03 | symmetry | 120 / 120 | 120 / 120 | 120 / 120 | **360** | 0 |
| M03 | underdetermined | 68 / 24 | 64 / 24 | 360 / 128 | 176 | 0 |
| Math | percent | 60 / 20 | 90 / 30 | 108 / 36 | 86 | 0 |
| Math | reverse-percent | 120 / 40 | 360 / 120 | 600 / 200 | 360 | 0 |
| Math | percent-change | 470 / 160 | 480 / 160 | 420 / 140 | 460 | 0 |
| Math | sequential-percent | 480 / 160 | 1,080 / 360 | 756 / 360 | 880 | 0 |
| Math | ratio | 90 / 30 | 180 / 60 | 180 / 60 | 150 | 0 |
| Math | scale | 27 / 9 | 45 / 15 | 24 / 8 | 32 | 0 |
| Math | motion | 5,196 / 1,732 | 3,408 / 1,136 | 2,400 / 800 | 3,668 | 0 |
| Math | average-speed | 90 / 30 | 90 / 30 | 126 / 42 | 102 | 0 |
| Math | work | 270 / 90 | 729 / 243 | 600 / 200 | 533 | 0 |
| Math | mixture | 405 / 135 | 756 / 252 | 540 / 180 | 567 | 0 |
| Math | numeric-sequence | 510 / 510 | 840 / 840 | 360 / 360 | 1,710 | 0 |
| Math | numeric-odd | 1,995 / 665 | 570 / 190 | 1,995 / 665 | 1,520 | 0 |
| Advanced | divisibility | 13,500 / 4,500 | 576 / 192 | 5,832 / 1,944 | 6,636 | 0 |
| Advanced | probability | 432 / 144 | 270 / 90 | 270 / 90 | 324 | 0 |
| Advanced | dice-probability | 162 / 54 | 156 / 52 | 45 / 15 | 121 | 0 |
| Advanced | grid-area | 1,820 / 1,820 | 1,288 / 1,288 | 1,580 / 1,580 | 4,688 | 0 |
| Advanced | data-graph | 26,244 / 26,244 | 4,080 / 4,080 | 2,401 / 2,401 | 32,725 | 0 |
| Advanced | graph-assertion | 5,040 / 1,680 | 4,434 / 1,478 | 5,040 / 1,680 | 4,838 | 0 |
| Advanced | logic-statements | 120 / 40 | 63 / 21 | 63 / 21 | 82 | 0 |
| Advanced | matching | 288 / 96 | 288 / 96 | 1,800 / 600 | 792 | 0 |
| Advanced | order | 288 / 96 | 1,800 / 600 | 12,960 / 4,320 | 5,016 | 0 |

### Totals

| Measure | Result |
|---|---:|
| Active families | 35 |
| Raw candidates enumerated | 148,830 |
| Unique semantic tasks across all levels | **76,864** |
| M03 semantic tasks | **11,574** |
| Mathematics semantic tasks | 10,068 |
| Advanced semantic tasks | 55,222 |
| Cross-level duplicate tasks detected | 32 (M03 `analogy`) |

The 32 M03 `analogy` cross-level duplicates are recorded as an evidence finding. No generator changes were made as part of this evidence-only point.

## 2. Exhaustive reflection verification

Current design: 12 asymmetric base silhouettes × 8 reflection-axis orientations × 4/8/12 source orientations by level. The 3 prompt variants are excluded from semantic capacity. Correct-answer and all three distractor options are rendered as actual transformed SVG figures, not text tokens.

Symmetry design: 12 asymmetric base motifs, four deterministic vertex-morph variants per motif in each of three disjoint level ranges, and three symmetry constructions (0, 1 or 2 actual axes). Each level has 120 raw/semantic compositions; canonicalized across all levels the union contains 360.

The harness enumerates every candidate returned by `M03Generator.candidates('reflection', level)` at all three levels and checks the rendered source SVG and the actual correct-option SVG.

| Measure | Result |
|---|---:|
| Complete reflection candidate space | **2,304** |
| Candidates checked | **2,304** |
| Axis-line orientation/position defects | 0 |
| Correct option not equal to mathematical reflection | 0 |
| Visually colliding four-option sets | 0 |
| Total reflection defects | **0** |

For each task, the source SVG vertices are transformed using the browser's parsed SVG transform matrix. The expected reflected points are independently calculated using the reflection matrix about the stated axis; the point set is compared with the correct option's rendered SVG. The displayed axis line is also checked for its angle and centre. All four rendered answer figures are compared for geometric uniqueness.

## 3. Exhaustive symmetry verification

The harness enumerates all symmetry candidates at all levels, parses every rendered polygon, and independently tests reflection invariance of the complete polygon-edge set.

| Measure | Result |
|---|---:|
| Complete symmetry candidate space | **360** |
| Candidate figures checked | **360** |
| Integer axis hypotheses checked | **64,800** (360 × 180) |
| Computed axis sets differing from generator declaration | 0 |
| Answer count mismatches | 0 |
| Total symmetry defects | **0** |

Axis search covers every integer angle from 0° through 179° for every figure, matching the angular resolution of the generator's declared axis space.

## 4. Reproduction

1. Open `generator-evidence-tests.html` from this branch in a browser (or the corresponding GitHub Pages preview).
2. Press **Run exhaustive evidence checks**.
3. The page displays the 35-family capacity table, reflection/symmetry counts and a machine-readable JSON report in `window.__GENERATOR_EVIDENCE__`.

The test harness is standalone and does not access `localStorage`, learner attempts, checkpoints or progress.

## 5. Scope and limitations

- This report establishes enumerated parameter capacity and the stated SVG transformation/axis-count checks. It is not psychometric calibration, expert acceptance or a real-user pilot.
- Reflection capacity after expansion is **2,304 semantic tasks**, exceeding the target of 1,000. Symmetry has **360 semantic compositions** after geometry canonicalization, exceeding the target of 300. Both are supported by the same exhaustive SVG test harness.
- The harness was syntax-checked and its algorithms were independently run against the branch generator data in the current work session. A browser execution by an external reviewer is still required for outside acceptance.
