# Wave 2 — Point 2: inverse transformation chains

**Status:** implementation and automated verification complete on isolated branch. Not merged to `main`.  
**Branch:** `wave2/generator-module-api`  
**Application version:** v0.4.93  
**CI:** [run #53142075120](https://github.com/vildejuri30-oss/tu-academic-test/actions/runs/53142075120) — success.

## Implementation

Added active M03 family `reverse-transformation` and exposed it in the practice selector.

Each task shows the final orientation of an asymmetric silhouette and a sequence of operations that produced it. The learner must recover the initial orientation by applying inverse operations in reverse order.

Operations:
- clockwise rotations: 45°, 90°, 135°, 180°;
- reflections: horizontal, vertical and two diagonal axes.

Difficulty progression is based on operation-chain length:
- **L1:** one operation;
- **L2:** two ordered operations;
- **L3:** three ordered operations.

This is a structural increase in working-memory and inverse-operation demand. It is not a psychometric calibration or a claim that the resulting levels are normed to TÜ.

## Candidate enumeration and independent checks

| Level | Chain length | Candidates | Unique rendered tasks | Invalid keys/options |
|---|---:|---:|---:|---:|
| L1 | 1 | 768 | 768 | 0 |
| L2 | 2 | 6,144 | 6,144 | 0 |
| L3 | 3 | 49,152 | 49,152 | 0 |
| **Total** | — | **56,064** | **56,064** | **0** |

Independent verification replays every operation from the initial orientation to the final orientation, then reverses the chain and applies inverse rotations/reflections to recover the initial orientation. All candidate keys match. Every task has four distinct answer values including the correct answer.

Exact rendered semantic overlap:
- L1 ↔ L2: 0
- L1 ↔ L3: 0
- L2 ↔ L3: 0

## Regression / integration

- 36 active generator families (15 M03 + 12 mathematics + 9 advanced).
- 108 API contract calls (all 36 families × 3 levels).
- 0 four-option contract failures.
- 0 JSON serialization failures.
- 0 forbidden dependencies in the portable API.
- CommonJS import of all three providers: pass.
- Existing app dispatch uses the M03 type registry, so the new family is available in mixed mode and direct mode.
- Practice selector now exposes “Обратные преобразования — цепочки 1–3 шага”.
- PWA version/cache metadata bumped to v0.4.93.
- Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged.

## Boundaries

- No merge to `main`.
- No production release/publish.
- No iPhone Safari or external expert validation claimed.
- This report covers point 2 only; subsequent Wave 2 items remain pending.
