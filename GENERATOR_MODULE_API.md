# Portable Generator Module API — Wave 2 / Point 1

## Scope

`generator-module.js` is a host-independent adapter over the three existing candidate providers. It has no dependency on the application UI, DOM, `localStorage`, learner state, issue journal, progress state or service worker.

The host injects providers. The module owns only provider selection, candidate selection, JSON normalization, option-contract validation and deterministic hashing. The host owns persistence, deduplication policy, retries, scheduling, error queues and learner identity.

## Loading

Load the three provider scripts, then load `generator-module.js`. In a CommonJS host, require the three providers through the host's own adapters and pass their exported provider objects to `create`.

```js
const moduleApi = TUGeneratorModule.create({
  m03: M03Generator,
  math: TUCurriculumGenerator,
  advanced: TUAdvancedGenerator
});
const item = moduleApi.generate('percent', 2);
```

The current browser provider files expose globals. That is a legacy provider packaging detail; the portable module itself does not read globals and receives all providers explicitly. A future packaging step can replace provider script loading with ESM/CommonJS exports without changing this API contract.

## API

### `create(providers, options?)`

- `providers`: object of provider adapters. Each provider must expose `TYPES: string[]` and `candidates(type, level): Candidate[]`. The M03 provider may additionally expose pure `makeItem(candidate)` to render its SVG options.
- `options.random`: optional zero-argument function returning a number in [0,1). Defaults to `Math.random`; it controls candidate selection and adapter option ordering. Provider-side rendering may use its own random source.
- Duplicate family names are rejected during registry construction.

### `generate(type, level)`

Returns a JSON-serializable object:

| Field | Type | Meaning |
|---|---|---|
| `type` | string | Family identifier |
| `level` | integer | Requested level 1–3 |
| `question` | string | Full question text, including SVG markup where relevant |
| `options` | array of 4 objects | `value`, `label`, optional `svg` |
| `correctAnswer` | string | Correct option value |
| `explanation` | string | Explanation |
| `parameters` | object | Deep-copied generation parameters |
| `hashes.parameter` | string | FNV-1a hash of canonical type/level/parameters |
| `hashes.semantic` | string | FNV-1a hash of type/level/semantic parameters/answer/sorted option values; wording-only selectors are excluded |
| `metadata` | object | Skill, visual type and provider family |

Errors are explicit: `UNKNOWN_GENERATOR_TYPE`, `INVALID_LEVEL`, `EMPTY_PARAMETER_SPACE`, `INVALID_OPTION_CONTRACT`, `DUPLICATE_GENERATOR_TYPE`.

## Host responsibilities

The module is intentionally stateless. The parameter hash includes all parameters. The semantic hash excludes wording-only selectors (`phr`, `phrase`, `wording`, `formulation`, `askText`) but preserves the rest of the parameters and answer/options. Each call may return a candidate already returned by a previous call. To prevent repeats, the host must retain `hashes.semantic` (and optionally `hashes.parameter`) and decide whether to accept, reject or request another candidate. No journal is created or mutated inside this module.

## Compatibility and current boundaries

- Existing candidate families remain the source of truth: 15 M03 + 12 mathematics + 9 advanced = 36 families.
- The M03 provider now includes `reverse-transformation`: inverse chains of 1, 2 and 3 operations (rotation and reflection), with 768 / 6,144 / 49,152 candidates and zero exact rendered semantic overlap across levels.\n- Storage schema and key are untouched.
- Existing in-app generators are not yet replaced by this adapter in point 1; this point establishes and tests the migration API independently.
- Candidate providers are currently legacy browser scripts. The adapter does not depend on their UI or storage behavior; it consumes only `TYPES`, `candidates` and optional pure `makeItem`.

## Verification

Run `node generator-module-tests.js` from the repository root. The test suite verifies all 35 families at all three levels (105 calls), JSON serialization, exactly four unique options, correct-answer inclusion, required output fields, hash stability and absence of browser/storage globals in the module source.

Expected output: 105 successful generation cases, 0 contract failures, 0 storage/UI dependency matches.


## Within-level difficulty score (Wave 2 / Point 3)

Every provider now attaches a `difficulty` object to issued tasks:
`{ score, rank, total }`.

The score is deterministic and derived from task parameters:
- **35% parameter magnitude:** mean `log(1 + |parameter value|)` for relevant numeric parameters; metadata such as level, wording selector and loop indexes is excluded.
- **35% distractor proximity:** normalized distance from the correct numeric answer to its nearest numeric distractor; closer distractors increase difficulty.
- **30% rule depth:** explicit steps, transformation-chain length, pattern period/length and number of components, where present.

For each family and level, raw feature values are min-max ranked to a 0–100 within-level percentile. That percentile is mapped into a continuous level band: L1 = 0–33, L2 = 33–67, L3 = 67–100. The issue selector sorts all unused candidates by this score before choosing one. Thus a learner progresses from lower to higher difficulty within a level, and the level bands meet without a reset or gap.

The score is a transparent heuristic for adaptive ordering, not a psychometrically calibrated measure of item difficulty.
