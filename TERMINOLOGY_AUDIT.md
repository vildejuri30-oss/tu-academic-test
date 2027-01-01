# Wave 2 — item 8: terminology review

**Branch:** `wave2/generator-module-api`  
**Version:** `0.4.100`  
**Scope:** mathematical and logical terminology in active question generators, explanations, Prediction Gate labels and the in-app term glossary. Archived language generator excluded.

## Sõnaveeb sources consulted

- Mathematics term base: https://sonaveeb.ee/ds/mat
- Data Analysis and Statistics terminology: https://sonaveeb.ee/ds/aso
- EKI guide to Sõnaveeb and its separate specialist dictionaries: https://eki.ee/teatmik/mis-on-sonaveeb/

Entries directly checked:
- `algväärtus` — Mathematics term base; initial value.
- `maatriks` — rectangular table with rows and columns.
- `peegeldus` — Mathematics term base; geometric reflection.
- `sümmeetriatelg` — line with respect to which a figure/body is symmetric.
- `aritmeetiline keskmine` — sum of values divided by the number of values.
- `mediaan` — central value of an ordered series.
- `diagramm`, `tulpdiagramm`, `sektordiagramm` — specialist definitions in the Data Analysis and Statistics terminology.
- `vastandsündmus` — event that occurs when the given event does not occur.
- `tõenäosus` — checked in EKI Combined Dictionary.

## Corrections made

| File | Before | After | Reason |
|---|---|---|---|
| `curriculum-generator.js` | `Leia algarv` | `Leia algväärtus` | `algarv` means a prime number, not the initial whole value. |
| `index.html` | `Baas` as percentage base | `Algväärtus` | Uses the Mathematics term-base entry for initial value. |
| `index.html` | `Algarv` in reverse-percent glossary | `Algväärtus` | Corrects the same mathematical concept in the help text. |
| `generator.js` | `Milline kujund täiendab maatriksi?` | `Milline kujund täiendab maatriksit?` | Correct partitive case after `täiendama`. |
| `generator.js` | Russian matrix explanations | Estonian explanations | Keeps generated mathematical feedback in the test language. |
| `generator.js`, `index.html` | Generic removal/intersection labels | `Sümmeetriline vahe (XOR)`, `Ühisosa (AND)`, `Hulkade vahe A \\ B` | Names the actual set operations and distinguishes symmetric from directed difference. |
| `index.html` | `Võrdvõimalikud tulemused` | `Sama tõenäosusega tulemused` | Replaced an opaque compound with an explicit, unambiguous definition. |
| `index.html` | `Baas` / `Ühine töö` glosses | `Algväärtus` / explanatory `Koostööülesanne` gloss | Removed a vague translation and described the rate-addition method directly. |

## Regression evidence

- The test suite now checks that reverse-percent prompts do not use `algarv`, and do use `algväärtus` or `tervik`.
- All generated matrix explanations are checked for Estonian-only text.
- Matrix prompts are checked for the corrected `maatriksit` form.
- All six matrix rules must be exposed as selectable Prediction Gate choices.
- Application storage key remains `tu-academic-test-data-v1`; `minimumDataSchema` remains `1`.

## Scope limitations

This pass verifies the active generator's mathematical/statistical terminology and the identified in-app glossary entries. It does not claim that every possible natural-language sentence has undergone a full native-speaker editorial review. Terms not independently established by the consulted Sõnaveeb entries were left unchanged unless a clear grammatical or conceptual defect was found.
