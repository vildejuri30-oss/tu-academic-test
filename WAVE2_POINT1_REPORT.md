# Wave 2 — Point 1: portable generator module API

**Status:** implementation and automated contract tests complete on isolated branch. Not merged to `main`.  
**Branch:** `wave2/generator-module-api`  
**Base commit:** `51a5f1471f465e51f1264f5cef42e462a8fba390`  
**Evidence head before this report:** `c2c2d24ba474c1e1a71259af65b53829feaba199`  
**CI:** [run #53140963430](https://github.com/vildejuri30-oss/tu-academic-test/actions/runs/53140963430) — success.

## Deliverables

| File | Purpose |
|---|---|
| `generator-module.js` | Host-independent API adapter; CommonJS and browser global export |
| `GENERATOR_MODULE_API.md` | API contract, JSON schema, host responsibilities and error contract |
| `generator-module-tests.js` | Node.js contract tests |
| `.github/workflows/generator-module-tests.yml` | CI execution on wave2 branch pushes and pull requests |
| `generator.js` | M03 provider exported as CommonJS + `globalThis` |
| `curriculum-generator.js` | Mathematics provider exported as CommonJS + `globalThis` |
| `advanced-generator.js` | Advanced provider exported as CommonJS + `globalThis` |

## Contract

The host constructs the module by injecting three providers. The public call is:

```js
const api = TUGeneratorModule.create({
  m03: M03Generator,
  math: TUCurriculumGenerator,
  advanced: TUAdvancedGenerator
});
const item = api.generate('percent', 2);
```

The returned object is JSON serializable and contains `type`, `level`, `question`, four `options`, `correctAnswer`, `explanation`, deep-copied `parameters`, `hashes.parameter`, `hashes.semantic` and `metadata`.

The module does not read or write DOM, `localStorage`, project journals, attempt history or progress. It does not own repeat prevention: the host persists the semantic hash and applies its own deduplication/retry policy. This is intentional so a different test system can own its own storage and learner state.

Semantic hashes ignore wording-only parameter selectors (`phr`, `phrase`, `wording`, `formulation`, `askText`); parameter hashes preserve all parameters. The test suite verifies that changing only `phr` changes the parameter hash but not the semantic hash.

## Reproducible results

| Metric | Result |
|---|---:|
| Provider families | 35 (14 M03 + 12 mathematics + 9 advanced) |
| Levels tested per family | 3 |
| Generation contract cases | **105** |
| Four-option contract failures | **0** |
| Missing/duplicate correct options | **0** |
| JSON serialization failures | **0** |
| Forbidden module dependency matches | **0** |
| CommonJS provider imports | **3/3** |
| Canonical hash test | PASS |
| Wording-independent semantic hash test | PASS |
| CI workflow | **SUCCESS** |

The test harness executes in Node.js 22.24.0 on GitHub Actions. The storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` were not changed.

## Boundaries / remaining migration work

1. The adapter is independent; the legacy application still uses its existing direct generator integration. This point does not switch the live PWA to the new API.
2. The three providers expose CommonJS exports while preserving their existing browser global names. Their legacy `generate(data, ...)` methods still contain project journal logic, but the portable adapter never calls them; it consumes only `TYPES`, `candidates` and optional pure M03 `makeItem`.
3. Provider candidate-generation logic remains in the three provider files. This is a stable injection boundary, not a fully bundled single-file distribution.
4. No application release, storage migration or merge to `main` was performed.

**Acceptance scope:** point 1 of Wave 2 only. Points 2–10 have not been started.
