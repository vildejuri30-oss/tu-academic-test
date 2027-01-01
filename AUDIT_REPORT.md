# Исторический технический аудит — TÜ Academic Test v0.4.25 (30.12.2026)

> **ВАЖНО: этот верхний блок — архивный снимок генераторов v0.4.25, а не действующая таблица ёмкостей.** Его значения нельзя использовать для описания текущего кода ветки `feature/attempt-review-statistics`. Актуальная семантическая ёмкость текущей ветки зафиксирована в [`GENERATOR_EVIDENCE.md`](./GENERATOR_EVIDENCE.md) и воспроизводится через [`generator-evidence-tests.html`](./generator-evidence-tests.html). На историческом коммите `1867077` отражения составляли 440 семантических заданий (40/160/240), симметрия — 27 (9/9/9). После расширения в v0.4.92 текущие значения ветки — 2 304 отражения и 360 композиций симметрии; 108 и 900 в старых материалах не являются текущей семантической ёмкостью.

Дата исходного аудита: 2026-12-30  
Статус исходного снимка: **архив; не использовать как описание текущей версии**

## Состав активного академического тестового набора

В приложении подключены три активных параметрических модуля:

- `generator.js` — 14 визуально-пространственных семейств M03.
- `curriculum-generator.js` — 12 математических семейств.
- `advanced-generator.js` — 9 семейств вероятности, анализа данных и логики.

Итого: **35 активных академических семейств**. Эстонская грамматика и лексика исключены из текущего тестового набора и смешанного режима. Файл `language-generator.js` сохранён в репозитории как исторический материал, но не загружается приложением. Текст заданий при этом остаётся на эстонском языке.

Задания не хранятся готовым банком. При выдаче они создаются из параметров, а журналы хранят хеши уже выданных задач и результаты пользователя.

## Пространство M03

| Шаблон | L1 | L2 | L3 |
|---|---:|---:|---:|
| Последовательности | 192 | 288 | 384 |
| Повороты | 160 | 288 | 1 344 |
| Отражения | 160 | 192 | 384 |
| Подсчёт сторон/элементов | 252 | 882 | 432 |
| Лишняя фигура | 1 152 | 1 536 | 2 688 |
| Составные треугольники/прямоугольники | 210 | 402 | 618 |
| Развёртки куба — противоположные грани | 198 | 594 | 1 188 |
| Невозможный куб | 396 | 1 188 | 2 376 |
| Матрицы 3×3 | 480 | 720 | 1 440 |
| Аналогии преобразований | 2 304 | 5 760 | 25 344 |
| Последовательности признаков | 180 | 216 | 1 296 |
| Складывание бумаги | 576 | 720 | 972 |
| Симметрия | 252 | 288 | 360 |
| Недостаточно данных | 228 | 342 | 684 |

## Пространство математики

| Шаблон | L1 | L2 | L3 |
|---|---:|---:|---:|
| Проценты от числа | 441 | 441 | 441 |
| Число по проценту | 180 | 216 | 288 |
| Процентное изменение | 231 | 519 | 519 |
| Последовательные проценты | 153 | 369 | 369 |
| Отношения | 576 | 576 | 576 |
| Масштаб | 192 | 192 | 192 |
| Движение | 5 196 | 8 604 | 9 471 |
| Средняя скорость | 246 | 246 | 246 |
| Совместная работа | 168 | 270 | 270 |
| Смеси | 3 420 | 3 420 | 3 420 |
| Числовые последовательности | 510 | 840 | 360 |
| Лишнее число | 1 995 | 570 | 1 995 |

## Пространство данных и логики

| Шаблон | L1 | L2 | L3 |
|---|---:|---:|---:|
| Делимость, НОД/НОК и остатки | 1 908 | 2 259 | 2 799 |
| Вероятность шаров | 192 | 168 | 468 |
| Монеты и кубики | 195 | 276 | 354 |
| Площади на клетчатой бумаге | 5 460 | 3 864 | 9 324 |
| Чтение графиков | 19 683 | 19 683 | 19 683 |
| Верные утверждения по графику | 5 040 | 5 040 | 5 040 |
| Логические высказывания и отрицания | 180 | 180 | 360 |
| Соответствия с решателем | 288 | 288 | 288 |
| Порядок | 288 | 1 440 | 4 320 |

## Эстонский язык

| Шаблон | L1 | L2 | L3 |
|---|---:|---:|---:|
| Падежные формы | 450 | 675 | 1 425 |
| Числительные | 198 | 612 | 654 |

## Проверки, выполненные на уровне кода

- Синтаксис четырёх генераторов и встроенного скрипта приложения проверен.
- Все 37 семейств проверены на каждом уровне: минимум 150 семантически уникальных заданий.
- Проверены четыре уникальных варианта ответа и ровно один правильный.
- Семантические дубликаты внутри пространств отфильтровываются.
- M03 использует семантический хеш, чтобы не выдавать ту же задачу повторно при переходе между уровнями; старые хеши параметров сохраняются для совместимости с историей.
- Для графических утверждений проверено наличие уникального максимума и одного истинного варианта.
- Для задач на соответствия внутренний перебор подтверждает ровно одно решение; на уровнях 1/3 используются 3 подсказки, на уровне 2 — 4.
- Алгоритм развёрток перебирает свободные гексомино и оставляет 11 сеток с шестью уникальными нормалями граней.
- Для M03 Prediction Gate ошибка классификации правила хранится отдельно от ошибки ответа. Повторное закрепление требует 2 правильных предсказаний на новых заданиях того же правила.
- Для каждого генератора проверена выдача 100 новых задач без дублирования; на контрольной выборке каждого генератора позиции A–D распределились строго 25/25/25/25.
- Кандидатные пространства и хеши кэшируются, чтобы не пересобирать десятки тысяч комбинаций при каждом следующем вопросе.
- Практика продолжается сериями без возврата в меню: после последнего вопроса серии следующая партия создаётся автоматически по нажатию «Следующее задание».
- Кнопка «Tõlge» показывает русский глоссарий терминов для всех семейств; параллельный перевод не выводится в самом условии.
- В PWA и Service Worker подключены все четыре файла генераторов.
- Версия приложения, Service Worker и `version.json` согласованы: `0.4.0`.
- Ключ локальных данных сохранён: `tu-academic-test-data-v1`.

## Ограничения до окончательного принятия

1. **Реальный iPhone Safari не проверен.** Проверка выше — статическая и программная; она не заменяет тест на устройстве, включая нажатия, масштаб SVG, офлайн-запуск и обновление PWA.
2. **Матрицы и аналогии требуют предметной проверки.** Генератор задаёт формальные правила и визуальные варианты, но эксперт должен проверить качество и естественность экзаменационных задач.
3. **Складывание бумаги ограничено одной/двумя ортогональными или диагональной складками.** Это не универсальный симулятор оригами.
4. **Эстонская морфология покрывает nimetav, omastav и osastav; уровень 3 добавляет inessive и elative для десяти пространственных парадигм. Остальные местные падежи и формы множественного числа ещё не включены.** Остальные местные и пространственные падежи и формы множественного числа ещё не включены.
5. Это авторская тренировочная система, а не официальный банк заданий TÜ. Количественная уникальность не означает автоматического подтверждения соответствия реальному экзамену.

## Архитектура и данные

- Ученические данные остаются локально в браузере.
- Серверных аккаунтов, аналитики и сторонних CDN нет.
- GitHub Pages используется для статических файлов приложения.
- Обновление запускается вручную.
- Резервная копия остаётся отдельной от публичного репозитория.

**Решение:** v0.4.0 можно считать технически собранным кандидатом на релиз. Финальное принятие — после проверки интерфейса и реальной практики на iPhone Safari и экспертной проверки содержания.


## M03 matrix generator — corrected in v0.4.2

The former placeholder matrix family was replaced. The new 3×3 construction is:

`a  b  op(a,b)
c  d  op(c,d)
op(a,c)  op(b,d)  ?`

The missing bottom-right cell is constrained independently by its row and its column. The four available operations are `Ühendamine`, `Eemaldamine`, `Pööramine` and `Täidise muutmine`. Union and removal use four SVG components (circle, square, triangle, diamond); removal is symmetric difference, so shared parts disappear. Rotation uses the 0°/90°/180°/270° cycle. Fill uses a four-colour SVG cycle. All answer choices are SVG drawings.

### Three deterministic acceptance examples

**Example 1 — Ühendamine**

- Given matrix (component masks):
  `1  1  1`
  `1  2  3`
  `1  3  ?`
- Mask 1 = circle; mask 2 = square; mask 3 = circle + square.
- Rule: bitwise union. Row 1: 1 OR 1 = 1. Row 2: 1 OR 2 = 3. Column 1: 1 OR 1 = 1. Column 2: 1 OR 2 = 3. Therefore bottom-right = 1 OR 3 = **3** (circle + square).
- Distractors: **2** removes the shared circle instead of uniting; **1** omits the square; **7** adds an unrelated triangle.

**Example 2 — Eemaldamine**

- Given matrix:
  `1  2  3`
  `3  5  6`
  `2  7  ?`
- Rule: symmetric difference (shared components cancel). Row 1: 1 XOR 2 = 3. Row 2: 3 XOR 5 = 6. Column 1: 1 XOR 3 = 2. Column 2: 2 XOR 5 = 7. Therefore bottom-right = 2 XOR 7 = **5** (circle + triangle).
- Distractors: **7** incorrectly keeps the common square; **4** omits the circle; **1** omits the triangle.

**Example 3 — Pööramine**

- Given matrix (angle indices 0=0°, 1=90°, 2=180°, 3=270°):
  `0  1  1`
  `2  3  1`
  `2  0  ?`
- Rule: add the two angle indices modulo 4. Row 1: 0+1=1. Row 2: 2+3=1 (mod 4). Column 1: 0+2=2. Column 2: 1+3=0 (mod 4). Therefore bottom-right = 2+0 = **2**, an arrow at 180°.
- Distractors: **3** is 270° (one quarter-turn too far); **0** is 0°; **1** is 90°.

**Fill operation check:** the same four-position arithmetic is used on the SVG fill cycle. For seed 0,1,2,3 the matrix is `0 1 1 / 2 3 1 / 2 0 ?`; the answer is fill index **2**. The options are rendered as four different SVG fills, not text codes.

### Parameter-space enumeration

The generator enumerates seed values [1,2,3,4,5,8] for component operations and [0,1,2,3] for rotation/fill, with three Estonian prompt variants. Component-mask operations have no redundant shape parameter because their four components are fixed SVG primitives. Rotation uses one asymmetric arrow so 0°/90°/180°/270° remain four visibly distinct SVGs. A deterministic enumeration of the exact current loop constraints yields the following unique parameter candidates (each tuple includes rule, shape, four seed values and prompt variant):

| Difficulty | Candidate count |
|---|---:|
| Level 1 | 9,180 |
| Level 2 | 9,858 |
| Level 3 | 11,214 |

These are exact parameter-tuple counts from the current enumerator, not counts measured by running the browser UI and not a claim that every task has been independently expert-reviewed. Browser runtime and iPhone Safari acceptance remain outstanding. The matrix Prediction Gate is shown before the SVG options and records the selected rule identifier separately from the answer.


### SVG distinctness safeguard

Rotation matrices now use an asymmetric arrow at every difficulty level. Symmetric shapes such as squares can render identically after quarter-turn rotations, which would create visually duplicated answer options even when the internal angle values differ. This restriction prevents that specific ambiguity.

The parameter count excludes redundant shape labels for union/removal: those operations always draw the same fixed component vocabulary, so enumerating a separate base-shape name would create visually identical duplicates.


### Visual matrix count versus prompt variants

The parameter totals above include three alternate Estonian prompt phrasings for each visual matrix. Counting each visual matrix only once (excluding the wording variant) gives:

| Difficulty | Ühendamine | Eemaldamine | Pööramine | Täidise muutmine | Unique visual matrices |
|---|---:|---:|---:|---:|---:|
| Level 1 | 1,050 | 1,106 | 226 | 678 | **3,060** |
| Level 2 | 1,050 | 1,106 | 226 | 904 | **3,286** |
| Level 3 | 1,050 | 1,106 | 226 | 1,356 | **3,738** |

Thus the answer to “how many unique matrices?” is 3,060 / 3,286 / 3,738 visual matrix structures at levels 1–3. The larger parameter totals are exactly three times these counts because they include three different prompt phrasings. These counts are from direct enumeration of the generator's current loops and filters, not a browser-executed stress test.


## Generator regression run — 2026-12-30

A separate JavaScript execution of the current committed generator sources was run with isolated in-memory data objects. Results:

- M03 visual generator: 14 types × 3 levels × 3 sampled candidates = 126 sampled items passed core answer/options/explanation checks.
- Mathematics curriculum: 12 types × 3 levels = 36 generated items passed.
- Advanced reasoning: 9 types × 3 levels = 27 generated items passed.
- Estonian language: 2 types × 3 levels = 6 generated items passed.
- Total: 195 generated or sampled items passed the implemented structural checks.

The regression page `matrix-tests.html` was expanded into a cross-generator suite. It tests representative items from each family and level, including four-option uniqueness, correct-answer placement, explanations, raw distractor uniqueness, and SVG presence for matrix options. The page uses fresh in-memory objects and does not access learner localStorage.

**Scope limitation:** this is a code-level regression run, not visual inspection in Safari, not a proof of mathematical/pedagogical correctness for every parameter combination, and not an official TÜ exam validation. M03 sampling uses first, middle, and last candidate for each type/level; it does not exhaustively validate every visual template.


## Follow-up content audit — ordering tasks

A defect was found in the `order` reasoning family: difficulty levels 2 and 3 introduced five or six people, but the question only stated three comparisons among the first four. The extra people were therefore not constrained, so the requested age rank could not be deduced uniquely.

Fixed in `advanced-generator.js`: the comparison chain now covers every person (n−1 comparisons), the requested rank labels are generated for the full group of 4/5/6 people, and the explanation reflects the complete chain. The regression page now exhaustively checks all generated ordering candidates at all three levels for complete person coverage and n−1 relations. The fix affects only future generated tasks; learner history and stored results are unchanged.


Exhaustive enumeration counts for the corrected ordering family: L1 = 288, L2 = 1,800, L3 = 12,960; total = **15,048 candidates** checked. Every candidate contains all people in its prompt and exactly n−1 adjacent comparisons.


## PWA update policy correction — v0.4.7

Restored the agreed manual-update policy. Service Worker installation no longer calls `skipWaiting()`; a waiting worker is activated only after the user presses the in-app update control and the page sends `SKIP_WAITING`. Removed the global `controllerchange` auto-reload listener. Cache cleanup and `clients.claim()` remain in the activation event, which runs only after activation has been explicitly requested for an update. The learner data key and schema are unchanged.

## Independent mathematics formula audit — 2026-12-30

An independent checker recalculated each candidate answer from its stored parameters using separate formulas, rather than trusting the generator's answer expression. All 12 mathematics families passed at all three difficulty levels: **47,718 candidate answers checked; 0 formula mismatches**. Coverage included percentages, reverse percentages, percentage changes, sequential changes, ratios, scale, motion (meeting/catch-up/river), equal-distance average speed, joint work, mixtures, numeric sequences, and odd-one-out sequences. This verifies answer arithmetic against the encoded parameters; it does not establish that every natural-language prompt is pedagogically optimal or that the displayed UI is correct.


## Advanced-generator formula and premise audit — 2026-12-30

Independent recalculation of the arithmetic answer families passed for divisibility (LCM/GCD/remainders), probability, coin/dice probability, grid area, and data-graph reading across all levels. No arithmetic mismatches were found in the candidate pools. Graph assertions, logic statements, matching, and ordering require semantic validation rather than numeric formula comparison.

A factual taxonomy error was found in the logic-statement premise vocabulary: the set `imetajad → koerad → loomad` stated that all mammals are dogs. Reversed the first two categories to `koerad → imetajad → loomad`, preserving valid syllogistic structure while making the premises factually sound. Existing learner records remain untouched; only future generated prompts change.


The advanced arithmetic cross-check covered **86,316 candidate answers**: divisibility 6,966; probability 828; coin/dice probability 825; grid area 18,648; and data-graph arithmetic 59,049. All independently recalculated values matched. This excludes semantic families (graph assertions, syllogisms, matching, and ordering), which are tested with family-specific logic instead.


## Further semantic audit — shuffle and Estonian numerals

Two additional defects were found and corrected:

1. In `advanced-generator.js`, the Fisher–Yates shuffle copied the input array but swapped elements in the original array, then returned the untouched copy. This silently disabled randomization for advanced candidate selection and option ordering. The swaps now correctly operate on the copied array. The correct-position contract remains intact.
2. The Estonian number-word composer handled exactly 1,000 as a special case but generated malformed distractors for values above 1,000 (for example, 1,001 and 1,010). It now composes supported values through 1,999 using the thousands prefix `tuhat`.

Validation after the fixes: 654 level-3 numeral candidates contained no malformed `undefined` distractors; boundary forms 100, 101, 110, 125, 999, 1,000, 1,001 and 1,010 were checked. Semantic checks covered 15,120 graph-assertion candidates (exactly one matching true statement), 864 matching candidates (exactly one solution), and 720 syllogism candidates. Twenty randomized advanced items preserved the four-option/correct-position contract.

The fixes affect future generated tasks only; the local learner data key and schema are unchanged.


## Estonian case-context review — v0.4.10

The case-form generator previously combined a broad noun list with generic sentence fragments, producing several grammatically possible but semantically awkward combinations (for example, an object's or person's noun inserted into contexts such as a lid, door, or price). The sentence templates were narrowed to reusable, broadly compatible contexts for nominative, genitive, partitive, inessive and elative forms. The morphology paradigms and supported case scope were not expanded.

Regression validation checked all **1,425 level-3 case-form candidates**: nominative 375, genitive 375, partitive 375, inessive 150 and elative 150. Every generated sentence matched one of the controlled templates; each candidate retained one answer and three distinct distractors. The diagnostic script passed syntax validation. This is a controlled-template and structural check, not a native-speaker review of every lexical combination or a real-device UI test.


## M03 underdetermined distractor correction — v0.4.11

Running the complete regression page in an isolated JavaScript/DOM harness exposed one candidate-level issue in the `underdetermined` family: the raw candidate's distractor list redundantly contained its own correct answer (`undetermined`). The final item builder filtered this value before display, so the learner-facing four-option item was already correct; nevertheless, the raw candidate violated the generator contract and failed the regression assertion. Removed the redundant value at the source. After correction, the complete diagnostic suite passed **10/10 suites**: M03 sample checks (126 items), mathematics (36), advanced reasoning (27), full ordering enumeration (15,048), logic vocabulary (720), numeral boundaries, all 1,425 case-context candidates, randomized option placement (32), language generator smoke tests, and no-persistent-storage check. The suite remains a code-level harness, not a visual browser or iPhone Safari acceptance test.


## Exhaustive Estonian numeral composition — v0.4.12

The numeral composer now explicitly accepts only integer values from 1 through 1,999; unsupported inputs return an empty string instead of indexing outside the word tables. The regression suite independently parses the generated word tokens back into a numeric value and checks every integer from 1 to 1,999. All 1,999 values round-tripped correctly. It also checks that zero and 2,000 are rejected and that every level-3 numeral candidate has four unique answer/distractor values. The full cross-generator suite passed **10/10** after this change. This verifies the supported cardinal-number composition range; it does not claim coverage of ordinal numbers, inflected numeral phrases, dates, currency expressions, or number agreement in noun phrases.


## Estonian case-form distractor integrity — v0.4.13

A deeper inspection of all generated case-form candidates found a content defect that the previous structural checks missed: when a noun supplied fewer than three distinct alternative forms, the generic fallback fabricated strings by appending endings (for example, `raamatsse`). These were not validated Estonian inflections. The fallback is no longer used for case-form candidates. Distractors are now selected from attested forms present in the generator's noun paradigms, and the location paradigms are exposed to the diagnostic suite for explicit validation.

All **1,425 level-3 case-form candidates** were checked: each has three distinct distractors drawn from the lexicon's recorded paradigms, with no fabricated suffix strings. The full regression suite passed **10/10** after the change. Note that distractors drawn from other nouns' paradigms are lexically attested forms but may be semantically unrelated to the target noun; this is a controlled candidate pool, not a complete native-speaker validation of distractor quality or of every sentence's naturalness.


## Estonian numeral distractor integrity — v0.4.14

A complete scan of all numeral candidates exposed a boundary defect not covered by the earlier level-3-only uniqueness check. For the value 1, the reverse-direction task had only two distinct valid numeric distractors after duplicate filtering; the generic fallback fabricated the third option as `1sse`. The language generator's generic fallback was removed: if a language candidate cannot provide three distinct distractors, generation now fails explicitly instead of inventing a string. Numeral distractors are selected from nearby integers within the supported 1–1,999 range.

Regression coverage now checks every numeral candidate at all three levels and both directions. All **1,464 numeral candidates** passed; every word-form option parses to an integer from 1 through 1,999, every numeric option is an integer in that range, and all four options are distinct. A separate scan found **0 malformed numeral candidates**. The full cross-generator regression suite passed **10/10**. The change does not expand the numeral curriculum into ordinals or inflected numeral phrases.


## Location-case sentence semantics — v0.4.15

A review against EKI's lexical guidance identified a misleading inessive prompt: `Ma peitun ___` was grouped with inessive contexts, although the destination sense of `peituma` is illustrated with a `kuhu` complement (for example, `Päike peitus pilve taha`). The generator now uses `Ma elan ___` as the fifth inessive context instead. The redundant elative phrase `Ma liigun välja ___` was replaced with `Ma väljun ___`, preserving a clear source/location complement pattern. The regression test now explicitly guards against reintroducing `Ma peitun` in the inessive set and checks every phrase against the controlled template list.

All **1,425 level-3 case-form candidates** were regenerated and checked; all five inessive and five elative contexts match the approved lists. The complete cross-generator suite passed **10/10**. The EKI entry notes that `peituma` has distinct senses: a destination sense (`kuhu`) and a state/content sense (`milles`); the change removes the ambiguity from this particular exercise rather than claiming that every use of `peituma` excludes inessive complements.

Source: EKI, `Rektsioon` (11 September 2024) and EKI Basic Vocabulary Dictionary, `peituma`. See links in the release notes.


## Estonian object-case contrast audit — v0.4.16

Added a separate `object-case` generator family based on EKI's distinction between `osasihitis` and `täissihitis`. The controlled examples cover: (1) unbounded/unspecified eating with `putru` (partitive); (2) resultative affirmative whole-object eating with `pudru ära` (genitive full object); (3) negation with `putru` (partitive); (4) imperative full object `leib` in nominative; and (5) the partitive verb `alustama` with `koosolekut`, which remains partitive even when the action is completed. Three instruction phrasings are generated per contrast. Levels 1–3 progressively expose 2, 4 and 5 contrast types.

The new family uses a narrow, explicitly curated contrast set rather than inferring object case from the existing noun paradigms. Distractors are genuine inflected forms for the same lexical target (including nominative, genitive, partitive and comitative forms); they are structurally distinct and intentionally illustrate non-object or competing case forms. The set does not yet cover plural objects, impersonal constructions, da-infinitive complements, the `mitte .. vaid` exception, or weak partitive verbs with special resultative constructions.

EKI sources: [Osasihitis ja täissihitis](https://teatmik.eki.ee/teatmik/osasihitis-ja-taissihitis/), [Tegusõna ja sihitise seos](https://teatmik.eki.ee/teatmik/tegusona-ja-sihitise-seos/), and [Alustamisest ja algatamisest](https://keeleabi.eki.ee/index.php?id=374&leht=0). This is a focused training subset, not a complete object-case grammar or native-speaker review of every possible construction.

Regression coverage now includes 33 controlled object-case candidates across levels (6 + 12 + 15), checking exact target forms, source-backed sentence contrasts, unique options, negation, imperative nominative and the partitive verb `alustama`. The full isolated JavaScript/DOM-harness regression suite passed **11/11 checks** after the change. The learner data schema and localStorage key are unchanged.


## Extended Estonian object-case contrasts — v0.4.17

Expanded the controlled `object-case` family using the exact EKI examples for the nominative full-object conditions and the negative `mitte .. vaid` exception. New contrasts:
- Plural full object: `Ema saatis lapsed kooli` (nominative plural).
- Impersonal predicate: `Koosolekul tehti ettepanek` (nominative full object).
- Object extending a `da`-infinitive: `Pere tegi otsuse kutsikas võtta` (the infinitive's object is nominative; the main predicate's object is `otsuse`).
- Contrasting syntactic attachment: `Pere otsustas kutsika võtta` (the object of the `da`-infinitive construction is genitive here).
- The negative contrastive construction: `Ta ei leidnud mitte võtit, vaid rahakoti`, where EKI explicitly allows a full object after `vaid` despite negation.

Levels now expose 2, 5 and 10 contexts, each with three instruction phrasings, giving 6 / 15 / 30 candidate items. The regression test checks all 51 candidates, exact target forms, sentence templates, unique options and the rule-specific contrasts. This is still a bounded example-based set, not a productive morphology engine for arbitrary plural nouns or a comprehensive treatment of all object exceptions. In particular, pronoun object variants, numerals and measure phrases, temporary-result alternations, and weak partitive verbs remain outside this generator.

Sources: EKI, [Täissihitise kääne](https://teatmik.eki.ee/teatmik/taissihitise-kaane/) (plural, impersonal and `da`-infinitive conditions); [Osasihitis ja täissihitis](https://teatmik.eki.ee/teatmik/osasihitis-ja-taissihitis/) (`mitte .. vaid` exception); [Erandlikke sihitise kasutusi](https://teatmik.eki.ee/teatmik/erandlikke-sihitise-kasutusi/) (additional exceptions).



## EKI object-case exceptions and weak partitive verbs — v0.4.18

Extended the controlled `object-case` family with source-backed examples while deliberately excluding alternatives that EKI accepts in parallel:

- Pronoun: `Mind viidi linna vaatama` tests the partitive form `mind` in the impersonal construction. The alternative forms `sinu ~ su ~ sind` and `enda ~ ennast ~ end` were not made single-answer questions because EKI explicitly accepts parallel forms.
- Numeral phrases: `Ema saatis kaks last kooli` and `Ta sõi kaks pirukat korraga` test a nominative full-object phrase whose noun component is morphologically partitive (`last`, `pirukat`).
- Measure phrase: `Ostsin terve liitri piima` tests genitive `liitri`; the modifier `terve` rules out the nominative alternative that EKI allows only in restricted unmodified measure phrases.
- Weak partitive verbs: `Poiss õppis luuletuse ära`, `Aitasin sõbra püsti` and `King hõõrus jala katki` test full objects licensed by resultative adverbial material / `ära`.

Temporary-result alternations such as `laena mulle seda raamatut ~ see raamat`, `keerame lehte ~ lehe` and `tõstsid kätt ~ käe` remain excluded: EKI accepts both forms, so they do not support a unique-answer item without additional meaning context. Unmodified measure phrases such as `liiter piima` are also excluded as single-answer prompts because EKI describes nominative as permissible, though less preferred. Pronoun alternatives `sina ~ su ~ sind` and `enda ~ ennast ~ end` are likewise intentionally not tested as one-answer contrasts.

The family now exposes 2, 8 and 17 contexts at levels 1–3, producing 6, 24 and 51 candidate items respectively (81 total across the three pools; level pools overlap by design). Regression checks verify exact target forms, sentence templates, option uniqueness and the new rule-specific contrasts. The full isolated JavaScript/DOM-harness regression suite passed **11/11 checks** after the change, including all 81 object-case candidate instances across the three level pools. This is a curated training subset, not a complete pronoun/number/measure morphology engine or native-speaker review.

Sources: EKI, [Erandlikke sihitise kasutusi](https://teatmik.eki.ee/teatmik/erandlikke-sihitise-kasutusi/); [Täissihitise kääne](https://teatmik.eki.ee/teatmik/taissihitise-kaane/); [Tegusõna ja sihitise seos](https://teatmik.eki.ee/teatmik/tegusona-ja-sihitise-seos/); [Osasihitis ja täissihitis](https://teatmik.eki.ee/teatmik/osasihitis-ja-taissihitis/).


## EKI object-case: pronoun kõik, quantity expressions, naming and direct commands — v0.4.19

Added controlled contrasts from EKI's exception guidance:

- `Teeme kõik homseks valmis` and `Panin kõik sokid kuivama`: `kõik` is always nominative as a full object.
- `Osta üks jäätis!` versus `Ostsin ühe jäätise`: the singular cardinal `üks` follows the ordinary full-object case rule, so imperative nominative contrasts with indicative genitive.
- `Kuulaja esitas mitu küsimust` and `Kutsusime kümmekond külalist`: `mitu` and approximate-quantity `kümmekond` are nominative as the head of a full-object phrase; the following noun is partitive.
- `Paar raamatut` tests numeral-like `paar` (about two). `Kõndisime terve tosina kilomeetreid` tests a modified quantity noun; the modifier `terve` rules out the nominative variant.
- `Vanemad panid pojale nimeks Toomas`: a proper name used as a name complement/object is normally nominative.
- `Palume kaasa võtta isikut tõendav dokument`: a direct request/command with a `da`-infinitive takes a nominative full object.

The regression test also checks the contrasting `üks` patterns and the modified `tosin` quantity noun explicitly. A potentially ambiguous `paar kingi` distractor was rejected because it can also be interpreted as a numeral phrase; the modified `terve tosina` context is used instead. Ambiguous forms remain excluded: `pool ~ poole`, temporary-result alternations, and reported commands where EKI accepts both nominative and genitive. The third-person pronoun variants `tema ~ ta` are not tested as a single-answer choice.

Level pools now expose 2, 8 and 27 contexts (6, 24 and 81 generated items per level). These are overlapping cumulative pools, not 111 distinct items. All examples are curated from EKI's published descriptions; this is not a general-purpose Estonian object-case parser or native-speaker review of every distractor.

Sources: EKI, [Erandlikke sihitise kasutusi](https://teatmik.eki.ee/teatmik/erandlikke-sihitise-kasutusi/) (pronouns, numerals, quantity nouns, naming, direct commands); [Täissihitise kääne](https://teatmik.eki.ee/teatmik/taissihitise-kaane/) (full-object case conditions); [Tegusõna ja sihitise seos](https://teatmik.eki.ee/teatmik/tegusona-ja-sihitise-seos/) (weak partitive verbs).

User acceptance note: on 2026-12-30 the user reported that the v0.4.18 PWA worked on iPhone. This is user-reported device acceptance, not a test performed by the development harness.


## Mixed-case object coordination audit — v0.4.20

Added a controlled advanced-level set based on EKI's article **Eri käändes sihitised ühes lauses**. The new examples test that each object in one coordinated sentence follows its own governing condition, rather than forcing all objects into one case:

- `Õhtul pakume klaasikese veini ja meelelahutust`: a bounded whole/measure phrase alongside an unbounded partitive object.
- `Võtan kaasa magamiskoti, toidunõud, toitu ja jooke`: singular genitive full object, plural nominative full object, and indefinite partitive objects in one list.
- `Sportlane lõpetas võistlemise ja alustas treeneritööd`: contrast between a resultative full object with `lõpetama` and the obligatory partitive object of `alustama`.
- `Komisjon kinnitas esimehe kandidaatideks Mari Maasika ja varasemad esimehed`: singular genitive and plural nominative full objects together.
- `Kihutaja pani ohtu teised liiklejad, oma kaaslase ja iseennast`: plural nominative, singular genitive and pronoun partitive objects together.

Each target is isolated as one blank while the other objects remain visible. The new examples are added to level 3 only; levels 1 and 2 retain their existing scope. Level 3 now contains 37 contexts and 111 candidates (three instruction phrasings per context). Regression checks verify all target forms, candidate counts, sentence templates, distinct options, and selected cross-object contrasts.

This is a curated set based on EKI examples, not a general parser for coordinated objects or a native-speaker review of every possible sentence. No learner data is migrated or reset.

Source: EKI, [Eri käändes sihitised ühes lauses](https://teatmik.eki.ee/teatmik/eri-kaandes-sihitised-uhes-lauses/).


## Adjective agreement and clause attachment audit — v0.4.21

Added eight advanced object-case contexts grounded in EKI's guidance on adjective agreement and full-object case:

- `põneva raamatu`: singular genitive full object with agreeing adjective.
- `põnevat raamatut`: partitive object in a durative reading, with both words in the partitive.
- `uut autot`: negative clause; adjective and noun both partitive.
- `uued naabrid`: plural nominative full object; adjective agrees in number and case.
- `tegi otsuse uus maja ehitada` versus `otsustas uue maja ehitada`: distinguishes the object of the `da`-infinitive from the object governed by the main verb.
- `Palun esitada uus avaldus`: direct request with a `da`-infinitive and nominative full object.
- `ei lugenud põnevat raamatut läbi`: negative object remains partitive despite the resultative particle.

The regression suite checks exact phrase forms and full sentence templates, plus all three level-pool counts. The new contexts are L3-only. The level-3 pool now contains 45 contexts / 135 candidates; L1 and L2 remain 6 and 24. This is a curated set, not a complete noun-phrase inflector: the adjective-agreement source explicitly documents exceptions (e.g. indeclinable adjectives and non-agreeing past participles), which are not generalized by this generator.

Sources: EKI, [Omadussõnalise täiendi ühildumine](https://teatmik.eki.ee/teatmik/omadussonalise-taiendi-uhildumine/); [Täissihitise kääne](https://teatmik.eki.ee/teatmik/taissihitise-kaane/); [Erandlikke sihitise kasutusi](https://teatmik.eki.ee/teatmik/erandlikke-sihitise-kasutusi/); [Osasihitis ja täissihitis](https://teatmik.eki.ee/teatmik/osasihitise-ja-taissihitise/).


## Verb government (rektsioon) — v0.4.22

Added a separate `rektsioon` generator family with 16 curated EKI-based contexts. Coverage includes:

- case government: `huvituma millest` (elative), `tuginema millele` (allative), `põhinema millel` (adessive);
- postpositional government: `lootma sinu peale`;
- lexical contrasts: `teavitama sind` vs `teatama sulle`; `mõistma sind` vs `saama sinust aru`; `juhendama õpilasi` vs `andma õpilastele nõu`;
- meaning-dependent verb patterns: `esinema ettekandega` vs `esinema eraisikuna`;
- event-type government: `osalema projektis` vs `osalema võistlusel`; `registreeruma programmi` vs `registreeruma kursusele`.

The family has 4, 10 and 16 contexts at L1–L3, yielding 12, 30 and 48 candidate prompts. The pools are cumulative. The new family is exposed in the Estonian language selector and automatically participates in mixed mode through `TULanguageGenerator.TYPES`.

Important exclusions: EKI documents accepted alternations such as `alustama tundi ~ tunniga`, `arvestama ettepanekuid ~ ettepanekutega`, `klõpsama nuppu ~ nupul ~ nupule`, and `kokku leppima vormi ja sisu ~ vormis ja sisus`. These are not treated as wrong-answer pairs. Similar place-case variation and style-sensitive alternatives are excluded from single-answer tests. The examples are a curated subset, not an exhaustive rektsioon dictionary or native-speaker review.

Source: EKI, [Rektsioon](https://teatmik.eki.ee/teatmik/rektsioon/).


## Rektsioon generator expansion and category audit — v0.4.23

Expanded the curated lexicon from 16 to 32 contexts (96 L3 candidates). Additions cover verb government (`jaotama rühmadesse`, `kartma pimedust`, `uskuma sinusse`, `sõltuma sinust`, `loobuma võimalusest`, `rääkima oma tööst`, `mõtlema tulevikule`, `vastama küsimusele`, `valmistuma eksamiks`), noun government (`õigustega kaasnevad kohustused`, `edu spordis`), adjective government (`lumest puhas`, `tulemusega rahul`, `kunstist huvitatud`), adverb government (`kodust kaugel`), and postpositional government (`külgetõmme tema vastu`).

Level pools: L1 4 contexts / 12 prompts; L2 10 / 30; L3 32 / 96. Each context has three distinct instruction phrasings. Existing L1/L2 content is unchanged. Regression checks verify all new target forms and sentence templates, level counts, exactly three phrasings per context, option uniqueness and existing contrast cases.

EKI distinguishes governing-word classes (verb, noun, adjective, adverb, postposition) and explicitly recognizes meaning-dependent and variant patterns. Accepted alternatives such as `klõpsama nuppu/nupul/nupule`, `alustama tundi/tunniga`, `arvestama ettepanekuid/ettepanekutega`, and `osalema arutelus/arutelul` remain excluded from single-answer distractors.

Source: EKI, [Rektsioon](https://teatmik.eki.ee/teatmik/rektsioon/).


## Infinitive and subordinate-clause government — v0.4.24

Expanded the L3 rektsioon pool from 32 to 48 distinct contexts. Added eight infinitive-governance contrasts: `hakkama + ma`, `püüdma + da`, `võima + da`, `jääma + ma`, `minema + ma`, `soovima + da`, `otsustama + da`, and `keelduma + mast`. Added eight subordinate-clause complements: `teatama, et`; `küsima, kas`; `selgitama, miks`; `teadma, millal`; `uurima, kuidas`; `küsima, kuhu`; `mäletama, kuidas`; `lootma, et`.

Pools: L1 12, L2 30, L3 144 candidates; L3 contains 48 distinct contexts × 3 phrasings. Existing lower-level coverage remains unchanged. Regression suite verifies every target, sentence frame, option uniqueness, pool sizes and exactly three phrasings per context. This is a curated set, not an exhaustive grammar model.

Source: EKI, [Rektsioon](https://teatmik.eki.ee/teatmik/rektsioon/), which distinguishes verb-form and subordinate-clause government and gives `Palusime esinema tuntud kirjaniku` and `Korraldajad teatasid, et üritus jääb ära` as examples.


## Active academic scope correction — v0.4.25

The current TÜ Academic Test set contains exactly 35 active generator families: 14 visual/spatial reasoning, 12 mathematics, and 9 advanced reasoning/data/logic. The Estonian-language generator is legacy material and is excluded from the selector and mixed-mode sampling. Its source file remains in the repository but is no longer loaded by the app or precached by the service worker. This does not change the learner-data key or schema and does not delete historical learner records.

The mixed-mode pool and explicit type dispatcher were aligned with the three active modules. Unknown or retired generator types now fail explicitly instead of falling through to an unrelated generator.

## Review and statistics implementation — v0.4.26

The former review placeholder now renders incorrect answers and Prediction Gate rule errors from the existing attempts history. For new error records, answer values and SVG option snapshots are stored only when the answer is incorrect or the Prediction Gate selection is wrong; this avoids storing SVG markup for every correct attempt. Historical attempts without snapshots remain visible with an explicit limitation notice. The statistics screen now calculates attempt count, answer accuracy, wrong answers, concept errors, per-family results and recent attempts from local learner data. Archived language-generator attempts remain in storage but are excluded from current academic-set accuracy. The localStorage key and schema version remain unchanged.


## Mixed-difficulty generation correction — v0.4.27

A regression probe of all 35 active generator families at the UI's mixed-difficulty setting (level 0) found that the mathematics family `numeric-sequence` had no candidates because its candidate builder only defines levels 1–3. The mathematics and advanced-reasoning dispatchers now normalize level 0 to a concrete random level from 1–3 before candidate enumeration and record the actual generated level in the journal. Visual reasoning already enumerates all three levels for level 0. Validation is required across all 35 families at level 0 as well as fixed levels 1–3.


## Exhaustive answer-option integrity scan — v0.4.27

Enumerated all 253,064 candidate items across the 35 active generator families and all three fixed difficulty levels. Each candidate was checked for exactly four answer options, four distinct option values, and exactly one occurrence of the keyed correct answer. All 253,064 candidates passed; no structural option-set failures were found. This is an exhaustive structural scan of the current candidate pools, not an expert proof that every verbal or visual rule is unambiguous or pedagogically valid.


## Approved curriculum and progress-state audit — v0.4.28

The PWA previously hardcoded M01 and M02 as completed and M03 as in progress. These statuses were not derived from learner records and did not have a reliable completion source. The UI now removes those claims and displays the approved high-level structure: 24 weeks, 96 lessons, six modules, four lessons per week — mathematics, data analysis, flat patterns, spatial reasoning, complex tasks, and exam practice. The complete lesson-by-lesson calendar and personal lesson-progress synchronization are not present in the repository and remain unintegrated. Generator practice results are kept distinct from curriculum lesson completion. No lesson is marked complete by inference.


## Active review queue isolation — v0.4.29

The review screen can retain old attempts from the archived language generator for historical visibility, but those records are not actionable in the current test set. Active pending counts and queue badges now include only the 35 current academic families; archived language-generator records are labelled as archived history and are excluded from active queue totals. Learner history remains intact.


## Prompt-answer consistency fixes — v0.4.30

A new audit compared complete prompt renderings across candidate pools and found under-specified or hidden-parameter cases. Corrections: (1) sequence tasks could show the same three initial figures for a 3-shape and 4-shape repeating pattern while assigning different next figures; generation now requires at least one complete pattern cycle to be visible; (2) featureSvg's scaling helper replaced rather than composed with the existing transform, hiding rotation changes; scaling now preserves the original transform; (3) paper-fold prompts always drew a red circle even when the answer encoded a square or triangular cut; the prompt now renders the actual cut shape; (4) one meeting-motion prompt omitted both speeds; they are now included; (5) two probability prompt variants omitted urn composition; red and blue counts are now included. These corrections preserve the existing learner-data key/schema and the 35-family active pool. A fresh complete-item conflict scan is required before merge.


## Cross-level semantic duplicate protection — v0.4.31

A complete-item scan found that mathematically or visually identical tasks could occur in more than one difficulty level. M03 already records a semantic hash; the mathematics and advanced-reasoning journals now also record an additive semantic hash of prompt, correct answer, and sorted distractors, and generation excludes both prior parameter hashes and prior semantic hashes across levels. Existing journal entries remain compatible because the existing `hash` field is unchanged; the new `semanticHash` field is additive. Probability phrasing now consistently includes red/blue counts in every variant. Learner-data key and schema remain unchanged.


## Difficulty-level coverage audit — v0.4.31 (open blocker)

Comparing complete rendered items (prompt + correct answer + distractors) across L1, L2 and L3 found five mathematics families with identical candidate pools at all three levels: `percent` (441 unique items per level), `ratio` (576), `scale` (192), `average-speed` (246), and `mixture` (3,420). Their `level` metadata currently changes while the actual item pool does not. These families therefore do not provide a defensible L1→L2→L3 progression and must not be represented as difficulty-calibrated. This is an open release blocker. The next correction must introduce genuinely distinct complexity bands or explicitly restrict those families to one supported level; it must not merely relabel identical candidates. Other families also have partial overlaps between levels; overlap alone is not a defect if the higher-level pool adds genuinely more complex tasks, but each family requires a separate complexity review.


## Numeric difficulty-band correction — v0.4.32

The five mathematics families that had identical candidate pools at L1–L3 now use disjoint parameter bands by level: percent magnitudes and rates, ratio totals/parts, map scales/distances, average-speed operand ranges, and mixture volumes/concentrations. This removes exact pool identity and reduces accidental repetition across levels. The change is explicitly a numerical-load distinction only; it is not a psychometric calibration or a claim that every L3 item is conceptually harder than every L2 item. Further expert review is required for complexity progression and answer quality.


## v0.4.32 post-correction validation

After separating the parameter bands for percent, ratio, scale, average-speed, and mixture, all 35 active families have non-empty candidate pools at L1, L2, and L3. Re-enumeration checked 239,978 candidates: zero empty level pools, zero answer-option contract failures, and zero complete-prompt/option-set answer conflicts. Every family generated successfully at fixed levels 1–3 and mixed level 0. No family now has identical complete candidate pools across all three levels. This verifies pool differentiation and structural consistency; it does not establish psychometric calibration or prove that every individual L3 task is harder than every L2 task.


## Final mixed-generation smoke test — v0.4.32

Five sequential mixed-mode tasks were generated for each of the 35 active families (175 tasks total). Every task had four distinct options, a valid keyed answer position, an actual recorded level from L1–L3, and no repeated semantic hash within its five-task family batch. All 175 passed. The inline application script, all three active generator modules, and service worker pass JavaScript syntax compilation; HTML IDs are unique; the active app shell does not load or cache the retired language generator; localStorage key and schema version remain unchanged.


## Expert prompt audit — v0.4.33

A targeted semantic review of motion and probability prompts found two wording defects that could weaken test validity:

- In the catch-up motion family, two of the three prompt phrasings supplied the initial distance and both speeds but did not explicitly state that the movers travel in the same direction or that the faster mover starts behind. The generator's solution formula assumes exactly those conditions. All three catch-up phrasings now state the direction and starting arrangement explicitly; the arithmetic and answer key are unchanged.
- One exact-coin-probability prompt used the ungrammatical Estonian wording “Mitu tõenäosus”. It now asks “Kui suur on tõenäosus”. The mathematical task and answer are unchanged.

This is a focused manual prompt audit, not a complete native-speaker review or proof of difficulty calibration. The next audit pass must continue across all remaining families, especially verbal assumptions, diagram-to-answer correspondence, and distractor plausibility.


### v0.4.33 regression recheck

After the wording changes, all three generator modules and the service worker passed JavaScript syntax compilation; the inline application script also passed compilation. All 105 family/level pools (35 families × three levels) were re-enumerated: 239,978 candidates, zero empty pools, and zero distractor-contract failures (exactly three distinct distractors, none equal to the keyed answer). All 3,408 catch-up motion candidates explicitly state same-direction travel and that the faster mover starts behind. The version metadata, visible HTML version labels, and service-worker cache identifier are aligned at v0.4.33. This recheck is structural and targeted; it is not a full expert or device acceptance review.


## M03 visual geometry and symmetry consistency audit — v0.4.34

A targeted cross-check of symmetry answer keys against the actual SVG geometry found three substantive mismatches:

- The shape called a triangle was isosceles in the SVG, while the symmetry family keyed it as having three axes (equilateral). Its vertices are now rendered as an equilateral triangle, making the three-axis answer valid.
- The heptagon SVG was an irregular seven-sided polygon, but the symmetry family keyed it as a regular heptagon with seven axes. The answer key is now zero axes, matching the actual irregular outline.
- The octagon outline was a square with clipped corners, which did not have the eight axes claimed by the key. Its SVG is now a regular octagon with eight axes.

Regression check: all 360 L3 symmetry candidates were regenerated; all 10 shape categories map to the corrected expected axis count, with zero answer-key mismatches. The change is limited to SVG geometry and the heptagon symmetry key; the candidate structure and learner-data schema are unchanged.

This is a geometry/answer consistency check for the symmetry family only. Other visual families still require independent rendering and semantic review, including cube-net orientation, paper-fold diagrams, composite counting diagrams, and matrix-rule consistency.


## M03 odd-one-out semantic category audit — v0.4.35

A review of the visual feature categories found that the odd-one-out templates contained two classification errors:

- The `diamond` SVG is a rotated square and therefore has right angles. It was incorrectly included among shapes described as having no right angles. It has been removed from that group.
- The `arrow` SVG has a vertical symmetry axis. It was incorrectly included among shapes described as having no symmetry axes. It has been replaced by the irregular `hept` outline in that group.

Regression validation enumerated 5,376 odd-one-out candidates across L1–L3 and checked the selected odd shape against the relevant feature category (side count, presence of symmetry, right-angle presence, and closed/open status). Zero category inconsistencies were found. This complements the v0.4.34 symmetry geometry corrections. Other M03 families remain subject to visual and semantic review.


## Composite-counting SVG viewport audit — v0.4.36

A viewport-bound check found that the largest L3 rectangular grids could extend below the fixed 120-unit SVG viewport. The 180° rotation was also performed around a fixed point rather than the actual grid centre. The rectangular diagram now sizes its viewport from grid height and rotates around its own centre. The triangular-grid diagram now uses a square viewport and a centred rotation origin so the largest L3 grid remains visible at all four rotations.

Regression validation enumerated 1,230 composite-counting candidates (930 rectangular-grid and 300 triangular-grid items). All rectangle bounds and all rotated triangle vertices remain inside their SVG viewports; zero clipping-bound failures were found. This verifies geometric bounds, not a full visual review on iPhone Safari.


### v0.4.36 full generator regression recheck

After the geometry/category and viewport fixes, all three active generator modules, the service worker, and the inline application script passed syntax compilation. All 105 family/level pools were re-enumerated: 239,978 candidates, zero empty pools, and zero distractor-contract failures. The 360 symmetry candidates and 5,376 odd-one-out candidates passed their targeted semantic checks. The 1,230 composite-counting candidates passed viewport-bound checks. Version metadata, visible HTML labels, and service-worker cache are aligned at v0.4.36; the active HTML does not load the archived language generator. Learner storage key and schema remain unchanged.


### Additional M03 folding and cube-net solver regression — v0.4.36

Independent recomputation of the cube-fold orientation model confirmed all 11 valid cube nets. Across 1,980 opposite-face questions, every keyed answer matched the face with the opposite normal vector. Across 3,960 impossible-corner questions, every keyed triple contained an opposite-face pair and none of the three distractor triples did. No answer-key failures were found.

The paper-fold generator was independently checked against its coordinate-reflection rules for vertical, horizontal, two-axis, and diagonal folds. All 2,268 candidates matched the independently recomputed reflected cut coordinates, and every item had four distinct options. No coordinate or option-set failures were found.

These are algorithmic regression checks of the fold models. They do not replace rendering inspection on an actual iPhone screen.


### Independent arithmetic answer-key audit — v0.4.36

The mathematical generator's answer keys were independently recomputed from each candidate's source parameters across all 12 families and L1–L3: 34,368 candidates checked, zero formula mismatches. The advanced probability/data/logic generator's numeric answer keys were independently recomputed for divisibility, probability, dice/coin probability, grid area, graph reading, matching and ordering: 118,068 candidates checked, zero formula mismatches. Graph-assertion candidates were also checked to ensure the keyed answer is the unique-maximum statement. This confirms arithmetic/key consistency for the tested families; it does not certify the pedagogical quality of every distractor or every verbal syllogism.


### App-version constant consistency — v0.4.36

A final release-metadata sweep found that the internal `APP_VERSION` constant in the inline app script had remained at 0.4.32 while the visible labels, service-worker cache and version.json had advanced. The internal constant is now aligned to 0.4.36. This is required because the app's update/version comparison logic reads the internal constant; changing only visible labels would leave update detection inconsistent.


## Logical reasoning and visual analogy semantic audit — v0.4.37

Two task-design defects were found and corrected:

- The logical-statement generator reused generic inference wording for variants that ask for the exact negation of a universal or existential statement. Those prompts now explicitly ask for the logically exact negation.
- Two disjoint-class syllogism templates were populated with real-world category names whose everyday meanings could contradict the premises (for example, nested natural categories paired with an artificial disjointness claim). These two templates now use abstract A/B/C groups, leaving the formal inference structure intact without importing contradictory world knowledge.
- The visual analogy generator previously used symmetric shapes such as squares, regular polygons and arrows. For those figures, distinct transformations can produce identical or equivalent visual outputs, making the requested transformation underdetermined. The generator now uses only the asymmetric L-shaped and irregular polygon figures for this task family.

Regression validation:
- 549 deduplicated logic-statement candidates generated across L1–L3.
- 584 finite truth-table models (domain sizes 1–3) checked for the four inference forms: zero entailment counterexamples.
- Exact-negation equivalence checked for both negation forms across the same models: zero failures.
- 1,152 visual analogy candidates generated across L1–L3.
- Rotation, vertical reflection and horizontal reflection signatures compared for both allowed figures at all four source orientations: zero transformation collisions.

These checks validate the formal rules and distinguishability of the generated transformations. They do not replace expert review of language level, distractor quality or exam alignment.


### v0.4.37 full active-pool regression recheck

After restricting analogy figures and correcting logic prompts, all three active generator modules, service worker, and inline app script passed JavaScript syntax compilation. All 105 family/level pools were re-enumerated: 207,551 candidates, zero empty pools and zero distractor-contract failures. The lower total versus v0.4.36 is expected: the analogy family now uses only the two asymmetric shapes that make the requested transformations distinguishable. Version metadata, internal app constant, visible labels and service-worker cache are aligned at v0.4.37. The active HTML still does not load the archived language generator; learner storage key and schema remain unchanged.


## Ordering-reasoning clue presentation audit — v0.4.38

The ordering family previously presented every adjacent comparison in the exact same order as the final ranking (for example, first person older than second, second older than third, and so on). Although the comparisons logically determined the answer, their presentation disclosed the complete order and reduced the task to reading rather than reasoning. The comparisons are now rotated into a different order for every candidate, and the offset is guaranteed nonzero so the clue list is never shown in the answer sequence.

Regression validation checked all 15,048 ordering candidates across L1–L3: zero clue-order construction failures, zero cases displaying the comparisons in answer order, and zero answer/option integrity failures. Difficulty still increases primarily through the number of people (4/5/6); this is not psychometric calibration.


## Probability distractor validity audit — v0.4.39

A value-range scan of the probability families found that some generated distractors were mathematically impossible as probabilities. Examples included ratios such as red/blue counts greater than 1 and a coin-probability distractor derived by dividing a combination count by the number of tosses, also producing values above 1. Such options are implausible and can reveal the correct answer without solving the task.

The advanced generator now filters probability distractors to the closed interval [0,1], compares their numeric values rather than their fraction strings, and fills missing options from bounded alternative fractions. The fix applies to both probability and dice-probability families.

Regression validation across L1–L3:
- 1,653 probability items checked.
- Zero answer/distractor values outside [0,1].
- Zero numeric-value duplicates among the four options.
- Zero distractor shortages.
- Full active-pool scan: 105 pools, 207,551 candidates, zero empty pools and zero answer-option contract failures.

This validates probability-option plausibility by range and uniqueness. It does not prove that each distractor represents a distinct misconception or is optimally calibrated.

## Visual analogy response-format consistency — v0.4.39

The third analogy prompt variant previously asked the learner to name the transformation, while the answer choices rendered the resulting transformed figures. The prompt now asks the learner to select the resulting figure, matching the actual visual option format. All three analogy prompt variants now request the same response type.


## Nonnegative mathematics distractor audit — v0.4.40

A full scan of mathematical candidate options found impossible negative distractors in otherwise nonnegative motion-distance questions. These arose when the generic distractor fallback subtracted from a correct answer of zero. The same scan also identified a percentage-change distractor based on adding/subtracting percentage points as an absolute amount; for some valid decreases this produced a negative value.

Corrections:
- Percentage-change distractors now use the opposite-direction change, a doubled percentage change, and the unchanged starting value. These remain meaningful nonnegative comparison errors.
- The generic numeric fallback clamps generated distractors to zero or above, preventing negative options for nonnegative answer domains.

Regression validation across all 12 mathematics families and L1–L3:
- 34,368 candidates checked.
- Zero negative numeric answers or distractors.
- Zero duplicate numeric option values among four choices.

The scan checks numeric domain plausibility and option uniqueness. It does not establish that each distractor is a high-quality representation of a learner misconception.


## Matrix rotation visual-uniqueness audit — v0.4.41

A visual-semantic review found that the matrix rotation rule used the vertically symmetric arrow silhouette. Its 0° and 180° states render identically, as do its 90° and 270° states. The generator encoded four distinct rotation indices, but the learner could not distinguish all four answer states from the diagram. The rotation matrix now uses the asymmetric L-shaped figure, whose quarter-turn states are visually distinguishable.

Validation scope: source-level correction confirmed in the matrix shape selector. A full generated-item/rendered-SVG collision scan and real-device visual acceptance remain required before release. No answer-generation arithmetic, active family list, learner-data key, or schema was changed.


## Data-graph chart-reading validity — v0.4.42

A review found that data-graph and graph-assertion items printed every plotted value directly beside bars/points and in the pie-chart legend. This bypassed graph-reading skills: learners could answer by copying labels without reading a scale. The pie-chart mode also asked for exact raw values without a clearly useful scale.

Changes:
- Bar and line charts now use a visible vertical axis with labelled 0, 2, 4, 6, 8, 10 ticks and grid lines.
- Numeric labels were removed from individual bars and points; learners must read the plotted position against the axis.
- The upper difficulty levels now use line charts instead of raw-value-labelled pie charts, keeping exact-value, range and sum questions interpretable on a common scale.

Validation:
- SVG coordinate mapping uses the same fixed 0–10 scale for both chart types; values 2–10 map consistently to grid positions.
- All generated data values remain within the displayed scale.
- This fixes answer leakage in chart presentation; visual legibility on actual iPhone Safari remains a separate release check.


## Visual transformation validity and fresh regression — v0.4.43

A new rendered-geometry audit found that the rotation and reflection families still admitted symmetric source figures. Different encoded answers could therefore produce visually equivalent outcomes (for example, a square under quarter-turns, or a figure whose reflection axis is itself a symmetry axis). This was a task-validity defect not covered by the earlier option-count checks.

Corrections in `generator.js`:
- Rotation tasks now use only the asymmetric L-shaped and irregular silhouettes at all levels.
- Reflection tasks now use only those two silhouettes, avoiding built-in reflection axes and half-turn symmetry.
- Rotation-bearing feature-sequence levels use the same asymmetric silhouettes. The fill-only level retains its broader shape set because it does not ask the learner to distinguish rotations.

Fresh validation after the correction:
- All 35 active families × 3 levels = 105 candidate pools were regenerated: 204,195 candidates total, zero empty pools, zero four-option contract failures, and zero duplicate complete candidate semantics within a pool.
- All active JavaScript files (`generator.js`, `curriculum-generator.js`, `advanced-generator.js`, `sw.js`) and the inline application script passed syntax compilation.
- Rotation keys: zero failures across all generated rotation candidates.
- Reflection keys and option sets: zero failures across all generated reflection candidates.
- Feature-sequence keys: zero failures across all generated feature-sequence candidates.
- Paper-fold coordinates and four-option uniqueness: zero failures across all 2,268 candidates.
- Matrix arithmetic and option uniqueness: zero failures across all 30,252 candidates.
- Odd-one-out feature classification and keyed position: zero failures across all 5,376 candidates.
- Independent point-set geometry checks: both allowed silhouettes produce eight distinct 45° rotation states and four distinct reflection answer states at each of the four source orientations.

### Version consistency correction — v0.4.43

The post-v0.4.42 source audit found stale visible version labels in `index.html`: the page title/header/footer still displayed v0.4.40, the settings label displayed 0.4.32, while the internal constant had already advanced. This could mislead users and interfere with update diagnostics.

The title, header, settings label, footer, internal `APP_VERSION`, `version.json`, and service-worker cache identifier are now aligned at v0.4.43. The localStorage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` remain unchanged.

Limitations: these are code-level and algorithmic regressions. Real iPhone Safari acceptance, native-speaker review, expert assessment of distractor quality, and psychometric difficulty calibration remain open release gates.


## Paper-fold cut-orientation validity — v0.4.44

A further semantic review of the paper-fold family found that triangular cuts were represented only by their centre coordinates. The answer renderer drew every reflected triangle with the same upright orientation, even when reflection across a horizontal or diagonal fold should change its orientation. That made the visual result physically inaccurate. The double-fold parameter space also allowed cuts to lie directly on either fold axis, creating duplicate reflected coordinates.

Corrections:
- Removed triangular cut markers from this family until orientation is represented explicitly. The active cut types are now circular holes and squares, both invariant under the supported reflections.
- Excluded double-fold positions on either fold axis, so each cut produces four distinct reflected locations.

Fresh v0.4.44 regression:
- 105 candidate pools across 35 active families × L1–L3.
- 203,439 candidates; zero empty pools and zero four-option contract failures.
- Paper-fold: 1,512 candidates; zero coordinate/key mismatches, zero duplicate reflected positions, and no unsupported cut types.
- 192 double-fold candidates; every item has four distinct reflected locations.
- All active generator scripts, service worker, and inline application script pass syntax compilation.
- `index.html`, `version.json`, service-worker cache, and internal `APP_VERSION` are aligned at v0.4.44.

This intentionally reduces paper-fold visual variety in exchange for physically correct transformations. Triangle cuts can be reintroduced only with orientation-aware encoding and rendering. iPhone Safari acceptance remains outstanding.


## Matching-task answer-leakage audit — v0.4.45

A targeted review found that the matching generator selected one clue set per city assignment and reused it for all four questions. In 426 of 864 generated items, the clue set directly stated the requested person-city pair. The formal solution was unique, but the question could be answered by copying a clue instead of solving the matching problem.

Correction:
- Clue selection now occurs separately for each requested city.
- The selected clue set must uniquely determine the complete assignment.
- A positive clue stating the exact requested person-city pair is prohibited.
- Existing difficulty-specific clue counts are retained (L1: 3 clues; L2: 4; L3: 3 or 4).

Fresh validation:
- All 864 matching candidates were regenerated and checked.
- Direct positive answer clues: 0.
- Non-unique solution sets: 0.
- Four-option contract failures: 0.
- Across the full active pool: 105 family/level pools, 203,439 candidates, zero empty pools, zero option-contract failures, and zero duplicate complete candidate semantics within a pool.
- Probability families: 1,653 candidates, zero values outside [0,1], zero numeric duplicates.
- All active JavaScript modules, service worker, and inline application script passed syntax compilation.
- `APP_VERSION`, visible HTML labels, `version.json`, and service-worker cache are aligned at v0.4.45. The learner storage key and schema remain unchanged.

This correction removes a direct-answer shortcut. It does not by itself establish psychometric difficulty or guarantee that all clue combinations require equally deep reasoning.


## Matching-task level progression and clue leakage — v0.4.46

The v0.4.45 target-specific clue fix removed direct-answer leakage, but a follow-up level audit found that L3 still selected three clues before trying four. Its clue-count distribution was therefore identical to L1 (three clues), despite being labelled the highest level.

Correction:
- L1 retains four people/four cities with three clues.
- L2 retains four people/four cities with four clues.
- L3 now uses five people/five cities and four positive matches for the other four people. The requested person-city pair is not stated; the learner must infer the remaining assignment from the one-to-one condition.
- L3 answer distractors rotate across all five names so no person is permanently excluded from the visible option set.

Validation:
- Matching candidates: L1 288, L2 288, L3 1,800 (five assignments × five target cities × three prompt phrasings).
- All 2,376 matching candidates have unique complete solutions.
- Direct positive clue for the requested pair: 0.
- Option-contract failures: 0; all five names appear across the L3 distractor pool.
- Full active-pool regression: 105 pools, 204,951 candidates, zero empty pools, zero option-contract failures, and zero duplicate complete candidate semantics within a pool.
- All active generator scripts, service worker, and inline application script pass syntax compilation.
- `APP_VERSION`, visible HTML labels, `version.json`, and service-worker cache are aligned at v0.4.46; learner data key and schema remain unchanged.

This creates a clearer structural progression in matching-task scope (4×4 → 5×5), not a psychometric calibration. The L3 clue construction is a deduction by elimination and should still receive expert review for exam realism.


## Single-valid-answer audit for syllogism distractors — v0.4.47

A finite-model audit of the six logic-statement forms found that some distractors could also be true under valid premises. The answer key was sound, but the multiple-choice item did not always have exactly one defensible answer. This was especially visible with empty-set/vacuous-truth cases and with the existential syllogism.

Corrections:
- Transitive inclusion and disjointness forms now use distractors that contradict the premises directly.
- The existential inclusion form explicitly includes a non-inclusion witness, so the distractor claiming that all A belong to C is necessarily false while the valid conclusion remains that some A belong to C.
- Disjointness distractors use existential claims contradicted by the stated premises, avoiding conclusions that become vacuously true when a category is empty.
- Exact-negation forms retain their formal complements.

Formal validation over all subsets of a three-element domain:
- Variants 0–3: 286 premise-satisfying model cases across the four forms; zero answer counterexamples and zero cases where any distractor was true.
- Exact-negation forms: zero failures of the complement identity across all tested A/B subsets.
- Generated option sets: zero duplicate or answer-collision failures.

Full active-pool regression:
- 105 family/level pools; 204,951 candidates.
- Zero empty pools, zero four-option contract failures, and zero duplicate complete candidate semantics within a pool.
- Active generator scripts, service worker, and inline application script pass syntax compilation.
- App version metadata aligned at v0.4.47.
- Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged; archived language generator is not loaded by the active app.

The formal check establishes single-answer validity for the tested finite-model semantics. It does not assess natural-language ambiguity, curriculum alignment, or psychometric difficulty.


## Spatial counting and underdetermined-question semantics — v0.4.48

A targeted spatial-generator review found two defects:

1. The heptagon was correctly drawn as a seven-sided polygon but `polygonSides.hept` was set to 0. This corrupted side-count questions and any aggregate side totals that included a heptagon.
2. The underdetermined family asked whether the next figure was uniquely determined, but its correct answer was the English token `undetermined` while the distractors were numeric angles. The answer set did not match the yes/no question.

Corrections:
- Set the heptagon side count to 7.
- Reframed all three underdetermined prompts specifically around whether the next rotation angle can be uniquely determined.
- The keyed answer is now `Ei` (No), with three affirmative angle claims as distractors: 90°, 180°, and 270°.

Validation:
- All 36 L1 heptagon counting candidates now key to 7.
- All 1,254 underdetermined candidates have the expected Estonian yes/no key, three angle-based distractors, and a prompt that explicitly asks about the next rotation.
- Composite rectangle-counting: 930 candidates; zero formula/key mismatches.
- Composite triangle-counting: 300 candidates; zero formula/key mismatches.
- Full active-pool regression: 105 pools, 204,951 candidates, zero empty pools, zero four-option contract failures, and zero duplicate complete candidate semantics within a pool.
- All active JavaScript modules, service worker, and inline application script pass syntax compilation.
- `APP_VERSION`, visible HTML labels, `version.json`, and service-worker cache are aligned at v0.4.48.
- Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged; archived language generator is not loaded by the active app.

These checks validate the corrected answer semantics and the two composite-count formulas at the generated-parameter level. Visual legibility and user comprehension still require real-device and expert review.


## Symmetry geometry and aggregate side-count audit — v0.4.49

A geometry-level review found that several symmetry answer keys described regular polygons, while the actual SVG silhouettes were not regular:
- The triangle is isosceles, so it has 1 reflection axis, not 3.
- The pentagon is symmetric about one axis, not regular with 5 axes.
- The drawn hexagon has horizontal and vertical reflection axes (2), not 6.

The symmetry key map now reflects the rendered silhouettes: triangle 1, square 4, diamond 2, rectangle 2, pentagon 1, hexagon 2, heptagon 0, octagon 8, arrow 1, irregular polygon 0.

A separate level-2 counting audit found that the prompt asks for the sum of all polygon sides, but the four-shape case subtracted 2 from the total without any shared-edge geometry in the diagram. The answer now uses the direct sum of the sides of all displayed shapes.

Validation:
- 900 generated symmetry items across L1–L3: zero answer-key mismatches against the rendered shape definitions.
- 441 level-2 aggregate side-count items: zero formula/key mismatches against the displayed polygon list.
- 1,980 cube-net candidates across L1–L3: all labels remain six distinct face identifiers.
- Full active-pool regression: 105 pools, 204,951 candidates, zero empty pools, zero four-option contract failures, and zero duplicate complete candidate semantics within a pool.
- All active JavaScript modules, service worker, and inline application script pass syntax compilation.
- `APP_VERSION`, visible HTML labels, `version.json`, and service-worker cache are aligned at v0.4.49.
- Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

This audit corrects the key-to-rendered-geometry mismatch. It does not substitute for visual review on iPhone Safari or external expert review of task quality.


## Cross-level semantic overlap audit — v0.4.49 (finding; remediation pending)

A comparison of complete generated items (question markup, answer, and sorted answer choices) across L1/L2/L3 found that several families reuse identical items across levels. This is a curriculum-validity issue: different level labels do not establish increasing cognitive demand.

Measured overlap counts (L1↔L2, L2↔L3, L1↔L3):
- rotation: 64 / 96 / 64
- reflection: 64 / 64 / 64
- odd-one-out: 0 / 1,536 / 1,152
- composite-counting: 210 / 366 / 174
- cube-net: 198 / 594 / 198
- cube-net-validity: 396 / 1,188 / 396
- matrix: 9,180 / 9,858 / 9,180
- analogy: 384 / 384 / 384
- paper-fold: 384 / 480 / 384
- symmetry: 252 / 288 / 252
- underdetermined: 228 / 342 / 228

No cross-level overlap was found in feature-sequence or sequence in this comparison. The overlap metric deliberately compares rendered question content, correct answer, and answer choices, while excluding level metadata and internal parameter labels.

Important interpretation:
- A nonzero overlap does not by itself prove that every repeated item is invalid; some skill families may intentionally reuse a rule at different difficulty levels.
- However, complete overlap of the entire analogy pool, the reflection pool, and all L1 matrix candidates in higher levels is strong evidence that the present level labels do not consistently represent a controlled difficulty progression.
- Do not claim psychometric calibration or validated L1/L2/L3 progression on the basis of pool sizes or formula checks.

Remediation required before claiming level calibration:
1. Define explicit cognitive-demand specifications for L1, L2, and L3 per family (e.g. number of simultaneous rules, transformation composition, distractor proximity, number of relevant visual elements, and reasoning steps).
2. Generate level-specific parameter spaces from those specifications, not merely larger candidate pools.
3. Re-run semantic overlap checks and document intentional exceptions.
4. Conduct expert content review and pilot testing; code-level checks alone cannot establish empirical difficulty.

No application source or version metadata was changed for this finding. The app remains v0.4.49; this entry records an audit limitation rather than presenting an unvalidated quick patch as a fix.


## Cross-level overlap remediation — v0.4.50

The initial overlap finding was remediated for three spatial families without changing the learner-data schema:

- Matrix union/remove tasks now use disjoint component-mask bands by level: L1 single-component masks, L2 two-component masks, L3 three/four-component masks.
- Matrix fill tasks use disjoint shape sets by level.
- Matrix rotation tasks use different asymmetric silhouettes by level.
- Standalone rotation tasks use disjoint angle sets across levels.
- Reflection tasks use disjoint starting orientations across levels.

Semantic comparison of complete rendered prompt, answer, and sorted choices now reports:
- Matrix: L1/L2 = 0, L2/L3 = 0, L1/L3 = 0 (3,042 / 9,738 / 5,586 candidates).
- Rotation: 0 / 0 / 0 (64 / 128 / 256 candidates).
- Reflection: 0 / 0 / 0 (16 / 16 / 32 candidates).

Full regression across all three active generators:
- 105 pools, 193,001 candidates.
- Zero empty pools.
- Zero four-option contract failures.
- Zero duplicate complete candidate semantics within a pool.
- Active generator files, service worker, and inline application script pass syntax compilation.
- `APP_VERSION`, `version.json`, visible HTML labels, and service-worker cache are aligned at v0.4.50.
- Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Limitations:
- This patch removes exact cross-level item reuse in matrix, rotation, and reflection; it does not by itself prove a psychometrically valid monotonic difficulty progression.
- Analogy remains unresolved: its three level pools still share the same task content. A proper redesign must introduce genuinely compositional transformations rather than only changing metadata or superficial parameters.
- Other families identified in the earlier overlap audit remain to be reviewed individually.
- Expert review, pilot testing, and real-device iPhone Safari verification remain outstanding.


## Analogy transformation progression — v0.4.51

The analogy family previously used the same single-operation transform pool at all three difficulty levels. It now uses explicit compositions:
- L1: one transformation (90° rotation, vertical reflection, horizontal reflection, or dark fill).
- L2: two or three coordinated operations, including spatial transformation plus fill.
- L3: three or four coordinated operations, combining rotation, one or both reflections, and fill.

The prompt shows A → B as the worked transformation and asks the learner to apply the same transformation set to C. Answer choices are transformation compositions and the option renderer applies each composition to the C silhouette.

Validation:
- 384 candidates at each level.
- Complete semantic overlap (rendered question, answer, choices) across L1/L2/L3: zero for all three level pairs.
- Every candidate has exactly four distinct answer values (one key + three distractors).
- Full active-generator regression: 105 pools, 193,001 candidates, zero empty pools, zero answer-option contract failures, zero duplicate complete candidate semantics within a pool.
- Active generator files, service worker, and inline application script pass syntax compilation.
- Version metadata aligned at v0.4.51.
- Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Caveat: this establishes structural separation and compositional task demands in the generator. It is not empirical evidence of psychometric difficulty ordering. The actual rendered option images still require visual review and pilot testing.


## Cube-net progression and validity audit — v0.4.52

The `cube-net` and `cube-net-validity` families previously used nested pools: every L1 item also appeared at L2/L3, and every L2 item appeared at L3. The pools are now separated by the branching topology of the unfolded net:
- L1: nets with zero branching cells (4 net topologies).
- L2: nets with exactly one branching cell (5 net topologies).
- L3: nets with two or more branching cells (2 net topologies).

Label shifts are also level-specific: L1 uses shift 0; L2 uses shifts 1, 3, 5; L3 uses all six shifts. The validity-family diagram no longer highlights an unrelated face.

Validation:
- `cube-net`: 72 / 324 / 108 candidates at L1/L2/L3; zero complete semantic overlaps between any level pair.
- `cube-net-validity`: 144 / 648 / 216 candidates; zero complete semantic overlaps between any level pair.
- Independent orientation recomputation: 504 marked-face opposite-face questions, zero key errors.
- Independent opposite-pair validation: 1,008 impossible/possible triple tasks, zero incorrect keys or distractors.
- Full active-generator regression: 105 pools, 188,573 candidates, zero empty pools, zero four-option contract failures, zero complete semantic duplicates within pools.
- Active generator files, service worker, and inline application script pass syntax compilation.
- Version metadata aligned at v0.4.52. Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Caveat: branching count is a structural proxy for net topology, not a psychometrically validated difficulty scale. L3 has fewer distinct net topologies; additional expert review and learner pilot data are still needed to establish whether this progression is appropriately calibrated.


## Composite counting progression — v0.4.53

The `composite-counting` family previously used nested dimension ranges, causing exact item reuse across levels. It now has disjoint parameter ranges:
- L1: rectangular grids 2–4 by 2–4; triangular grids n=2–4.
- L2: rectangular grids 5–7 by 5–7; triangular grids n=5–8.
- L3: rectangular grids 8–10 by 8–10; triangular grids n=9–15.

Distractors were changed from generic adjacent values to diagnostic alternatives:
- Rectangle tasks include the unit-cell count, an off-by-one result, and an overcount based on grid dimensions.
- Triangle tasks include the small-triangle count, an off-by-one result, and a dimension-based overcount.

Validation:
- Candidate counts: 90 / 102 / 138 at L1/L2/L3.
- Complete semantic overlap across level pairs: zero.
- Independent formula recomputation across every candidate: zero key mismatches.
- Every candidate has four distinct answer values.
- Full active-generator regression: 105 pools, 187,673 candidates, zero empty pools, zero answer-option contract failures, zero complete semantic duplicates within pools.
- Active generator files, service worker, and inline application script pass syntax compilation.
- Version metadata aligned at v0.4.53. Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Caveat: the new progression removes exact repeats and increases grid size/partition count, but much of the added difficulty is quantitative visual load. It is not evidence of psychometric calibration; expert review should confirm the upper levels remain readable on mobile screens.


## Paper-fold task redesign — v0.4.54

The previous paper-fold family displayed a sheet with crease lines and a single cut, but its geometry did not consistently represent the folded packet. It also used a shifted-coordinate distractor that could be difficult to interpret. The family now explicitly displays the folded packet and applies the correct reflection model:
- L1: one vertical fold, one cut; unfolding produces two symmetric cut positions.
- L2: vertical then horizontal fold, one cut; unfolding produces four symmetric positions.
- L3: vertical then horizontal fold, two distinct cuts; unfolding produces eight positions.

The folded-state illustration shows the reduced packet region and cut locations. Answer options render the fully unfolded sheet. Distractors represent missing reflected copies, incomplete unfolding, or displaced cut locations.

Validation:
- Candidate counts: 90 / 96 / 288 at L1/L2/L3.
- Complete semantic overlap across level pairs: zero.
- Expected unique cut positions per item: 2 / 4 / 8; checked across all candidates with zero geometry-count mismatches.
- Every item has exactly four distinct answer values and three distractors.
- Full active-generator regression: 105 pools, 186,635 candidates, zero empty pools, zero answer-option contract failures, zero complete semantic duplicates within pools.
- Active generator files, service worker, and inline application script pass syntax compilation.
- Version metadata aligned at v0.4.54. Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Caveat: the fold model is limited to axis-aligned vertical/horizontal half-folds. It does not yet test diagonal or arbitrary-angle folds. Visual QA on a real mobile browser and learner pilot testing remain outstanding.


## Symmetry geometry keys and level separation — v0.4.55

A fresh geometry review found that the previous symmetry key map did not match the actual SVG silhouettes:
- The rendered triangle is equilateral (3 axes), not isosceles (1).
- The rendered pentagon is regular (5 axes), not single-axis (1).
- The rendered hexagon is regular (6 axes), not two-axis (2).
- Square (4), rectangle (2), rhombus/diamond (2), irregular heptagon (0), regular octagon (8), vertical arrow (1), and irregular polygon (0) retain their geometry-derived counts.

Corrections:
- Updated the answer-key map to match the rendered SVG geometry.
- Split the pools into disjoint silhouette sets: L1 triangle/square/rectangle; L2 diamond/pentagon/hexagon; L3 heptagon/octagon/arrow/irregular polygon. This removes exact complete-item reuse between levels.
- Kept 12 display orientations and three prompt phrasings per silhouette. Rotation changes axis orientation, not axis count.

Structural validation:
- Expected candidate counts: L1 108, L2 108, L3 144.
- Expected answer keys by silhouette: tri 3; square 4; rect 2; diamond 2; pent 5; hex 6; hept 0; oct 8; arrow 1; asym 0.
- Complete semantic overlap across L1/L2, L2/L3, and L1/L3: 0 by construction because the silhouette sets are disjoint.
- Learner storage key and schema remain unchanged.

Limitations: this is a geometry/key correction and level-pool separation, not psychometric calibration. The visual appearance and legibility of the rotated SVGs still require real-device review; empirical difficulty ordering requires expert review and learner pilot data.


## v0.4.56 — odd-one-out cognitive progression

The prior odd-one-out pools reused the same criteria at L1/L2/L3, so several complete tasks repeated across levels. L3 also did not introduce a higher-order rule. The family now has a distinct criterion allocation:
- L1: single-feature classification by side count or open/closed status.
- L2: single-feature classification by reflection symmetry or right-angle presence.
- L3: a two-condition conjunction — the matching group must be both a quadrilateral and reflection-symmetric. This requires checking two properties rather than one.

Validation:
- Candidate counts: L1 1,152; L2 1,536; L3 96.
- Every candidate's designated odd item belongs to the criterion's out-group; all three remaining items belong to the common group: 0 violations.
- Exact cross-level semantic overlap: 0 for L1/L2, L2/L3 and L1/L3.
- Four distinct answer options and one keyed position per item: 0 contract failures.
- Duplicate complete semantics within each level pool: 0.

The conjunction at L3 is a meaningful structural increase in rule complexity, but it is not psychometric calibration. The SVG silhouettes and their visual interpretation still need expert review and real-device validation.


## v0.4.57 — underdetermined rotation: evidence sufficiency and rule consistency

The previous family always keyed the answer as “Ei” and stated that the next-step rule was not specified. That made the task trivial: it measured recognition of missing instructions rather than whether the displayed evidence was sufficient. The rotation angle was generated internally but was not part of a defined learner-visible rule.

Redesign:
- The prompt now explicitly states: every step rotates the same figure by the same angle.
- An asymmetric silhouette is used so distinct orientations remain visually distinguishable.
- L1 shows one orientation and no observed transition: the repeated angle cannot be inferred, so the answer is “Ei”.
- L2 shows two orientations: the single observed transition determines the constant angle, so the next rotation is uniquely determined (90°, 180° or 270°).
- L3 shows three orientations: if both observed transitions match, the next rotation is determined; if they differ, the stated constant-step rule is contradicted and the answer is “Ei”.
- The answer pool now includes both “Jah” and “Ei”; explanations state why the evidence is or is not sufficient.

Validation:
- Candidate counts: L1 24; L2 72; L3 216.
- Answer distribution: L1 24 “Ei”; L2 72 “Jah”; L3 72 “Jah” and 144 “Ei”.
- Four distinct answer values (one key + three distractors): 0 contract failures.
- Duplicate complete semantics within each level: 0.
- Exact semantic overlap across L1/L2, L2/L3 and L1/L3: 0.
- Executed generator syntax compilation and enumerated all 42 M03 pools: 28,784 candidates, zero empty pools, zero four-option contract failures, and zero within-pool complete duplicates.
- The independent check validates the implemented rule model and key logic. It is not psychometric calibration; expert review and learner pilot testing remain necessary.
- Version labels, APP_VERSION, version.json and service-worker cache are aligned at v0.4.57. Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining release gates: the full 35-family cross-generator regression is not rerun by this focused M03 pass; no CI result is inferred. Real iPhone Safari visual/interaction/offline acceptance, expert review and pilot testing remain outstanding.


## v0.4.58 — advanced logic and data-graph level progression

Audit found exact cross-level reuse in two advanced families:
- `logic-statements`: L1/L2 shared 60 complete items; L2/L3 shared 123; L1/L3 shared 180.
- `data-graph`: L2 and L3 were identical across all 19,683 complete items. L1/L2 were separated only by chart rendering.

Corrections:
- `logic-statements` now allocates disjoint reasoning forms: L1 uses universal transitivity and negating a universal statement; L2 uses class exclusion and negating an existential statement; L3 uses particular-existence inference and nested class exclusion.
- `data-graph` L1 retains direct bar-chart reading; L2 uses line-chart reading, range and total; L3 now asks for arithmetic mean and median from the four plotted values. L3 no longer repeats L2's question templates.

Validation:
- `logic-statements` candidates: 120 / 63 / 63; exact semantic overlap across all level pairs: 0.
- `data-graph` candidates: 19,683 / 19,683 / 13,122; exact semantic overlap across all level pairs: 0.
- All 27 advanced-generator pools enumerated: 112,545 candidates; zero empty pools, zero four-option contract failures, zero complete duplicates within pools.
- The generator's option contracts and semantic uniqueness were checked exhaustively. Formula review confirms mean = sum/4 and median = average of the two middle sorted values.
- `APP_VERSION`, visible labels, `version.json` and service-worker cache aligned at v0.4.58. Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Limitations: this is a structural level-progression audit, not psychometric calibration. The remaining advanced families still require overlap and construct-validity review. iPhone Safari, expert review and learner pilot testing remain outstanding.


## v0.4.59 — divisibility construct and level progression

Redesigned `divisibility` because its previous L1/L2/L3 pools reused GCD/LCM/remainder templates, with L1 recurring in higher levels.

- L1: direct divisibility decisions using rules for 2, 3, 5, 9 and 10.
- L2: GCD and LCM calculations in direct and practical equal-group / recurring-schedule contexts.
- L3: combined modular-remainder constraints with a lower bound; the learner must satisfy two congruences simultaneously and select the least admissible integer.
- Candidate counts: L1 13500; L2 576; L3 5832.
- Exact rendered semantic overlap across L1/L2, L2/L3 and L1/L3: 0 / 0 / 0.
- Independent key recomputation: 19908 items; key mismatches: 0.
- All 27 advanced pools enumerated: 125487 candidates; zero empty pools, zero four-option contract failures, zero within-pool complete duplicates. Cross-level overlap was audited specifically for `divisibility` only.
- Advanced generator, inline app scripts and service worker syntax compilation passed. This is structural construct progression, not psychometric calibration; expert review and learner pilot testing remain necessary.
- `APP_VERSION`, visible labels, `version.json` and service-worker cache aligned at v0.4.59. Learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining gates: full 105-pool cross-generator regression, CI, real iPhone Safari acceptance, expert review and pilot testing are not claimed by this focused audit.


## v0.4.60 — probability event-structure progression

Redesigned `probability` after detecting cross-level reuse. Levels now represent distinct probability constructs rather than repeating single-draw and two-draw templates.

- L1: one draw, direct favorable-outcomes / total-outcomes probability.
- L2: two sequential draws without replacement; multiply conditional probabilities for two red outcomes.
- L3: three draws without replacement; probability of at least one red, solved with the complement event (all three blue) and combinations.
- Candidate counts: L1 432; L2 270; L3 270.
- Exact rendered semantic overlap: 0 across L1/L2, L2/L3 and L1/L3.
- Independent formula recomputation: 972 candidates; key mismatches: 0.
- All 27 advanced pools enumerated: 125631 candidates; zero empty pools, four-option contract failures, and within-pool complete duplicates. Cross-level overlap is claimed specifically for `probability` only in this pass.
- Advanced generator, inline app scripts and service worker syntax compilation passed. Version metadata aligned at v0.4.60; learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining gates: full 105-pool cross-generator regression, CI, real iPhone Safari acceptance, expert review and pilot testing are not claimed by this focused audit. Structural progression is not psychometric calibration.


## v0.4.61 — dice probability event and sample-space progression

Rebuilt `dice-probability` after finding that cumulative coin-toss pools and expanding target ranges did not establish distinct level constructs.

- L1: one die; direct threshold event (result greater than a stated value), with sample space varying by die size.
- L2: two independent dice; count ordered pairs whose sum equals a target.
- L3: repeated independent rolls; probability of at least one maximum face, solved using the complement event and exponentiation.
- Candidate counts: L1 162; L2 156; L3 45.
- Exact rendered semantic overlap: 0 across all level pairs.
- Independent formula recomputation: 363 candidates; key mismatches: 0.
- All 27 advanced pools enumerated: 125169 candidates; zero empty pools, four-option contract failures, and within-pool complete duplicates. Cross-level overlap is claimed specifically for `dice-probability` only in this pass.
- Advanced generator, inline app scripts and service worker syntax compilation passed. Version metadata aligned at v0.4.61; learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining gates: full 105-pool cross-generator regression, CI, real iPhone Safari acceptance, expert review and pilot testing are not claimed. Structural progression is not psychometric calibration.


## v0.4.62 — grid-area geometric construct progression

Rebuilt `grid-area`: the previous level split (rectangle vs triangle vs mixed) allowed L3 to reuse the L1/L2 visual construct without adding a coherent combined operation.

- L1: subtract one rectangular cut-out from a rectangular grid.
- L2: subtract one right-triangular cut-out; area uses base × height / 2.
- L3: subtract two right-triangular cut-outs at opposite corners; compute both triangle areas and subtract their sum.
- Candidate counts: 1820 / 1288 / 1820.
- Exact rendered semantic overlap: 0 across all level pairs.
- Independent formula/geometry recomputation: 4928 candidates; answer mismatches 0; compound-cut formula mismatches 0.
- All 27 advanced pools enumerated: 111449 candidates; zero empty pools, four-option contract failures, or within-pool complete duplicates. Cross-level overlap is claimed specifically for `grid-area` only in this pass.
- Advanced generator, inline app scripts and service worker syntax compilation passed. Version metadata aligned at v0.4.62; learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining gates: full 105-pool cross-generator regression, CI, real iPhone Safari acceptance, expert review and pilot testing are not claimed. Structural progression is not psychometric calibration.


## v0.4.63 — data-graph analytical construct progression

Rebuilt `data-graph`: the previous L1/L2 pools both asked value lookup, range and total; merely changing bar/line rendering did not establish a distinct skill. L3 already used mean/median but shared the line-chart presentation.

- L1: read one specified period's value from a bar chart.
- L2: calculate signed change between consecutive periods from a line chart (later value minus earlier value); positive and negative changes are both possible.
- L3: calculate the arithmetic mean or median of four plotted values.
- Candidate counts: 6561 / 19683 / 13122.
- Exact rendered semantic overlap: 0 across all level pairs.
- Independent recomputation of all 39366 answer keys: 0 mismatches.
- All 27 advanced pools enumerated: 98327 candidates; zero empty pools, four-option contract failures, or within-pool complete duplicates. Cross-level overlap is claimed specifically for `data-graph` only in this pass.
- Advanced generator, inline app scripts and service worker syntax compilation passed. Version metadata aligned at v0.4.63; learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining gates: full 105-pool cross-generator regression, CI, real iPhone Safari acceptance, expert review and pilot testing are not claimed. Structural progression is not psychometric calibration.


## v0.4.64 — graph-assertion uniqueness and analytical progression

Rebuilt `graph-assertion`. The previous generator always used the same maximum-period claim as its correct answer and constructed distractors by offsetting values; it did not provide a level-specific analytical progression.

- L1: identify which of four periods has the unique maximum value; the four options name the candidate maximum period.
- L2: identify the adjacent period pair with the uniquely largest absolute change. Ambiguous ties are excluded from the candidate pool; the fourth distractor asserts all changes are equal.
- L3: compare the sum of periods A+B with C+D; distractors represent the other two comparisons and an incorrect numeric sum.
- Candidate counts: 5040 / 4434 / 5040.
- Exact rendered semantic overlap: 0 across all level pairs.
- Independent truth-condition checks across 14514 candidates: exactly one supported answer per item; semantic/option errors 0.
- All 27 advanced pools enumerated: 97721 candidates; zero empty pools, four-option contract failures, or within-pool complete duplicates. Cross-level overlap is claimed specifically for `graph-assertion` only in this pass.
- Advanced generator, inline app scripts and service worker syntax compilation passed. Version metadata aligned at v0.4.64; learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining gates: full 105-pool cross-generator regression, CI, real iPhone Safari acceptance, expert review and pilot testing are not claimed. Structural progression is not psychometric calibration.


## v0.4.65 — logic-statements finite-model and wording audit

Audited all six reasoning forms (variants 0–5) and the 20 category-label sets. Two quality defects were corrected:
- Variant 0 explanation incorrectly claimed that the premises establish the existence of the named categories. They do not; the transitive universal conclusion remains valid even when one or more classes are empty. The explanation now states this explicitly.
- Variant 2 distractor `Kõik B ei ole C` was linguistically ambiguous between “not all B are C” and “no B are C”. Replaced it with the explicit existential statement “At least one B is not C”.

Finite-model verification for variants 0–3 enumerated every interpretation of three predicates over domains of size 1, 2 and 3 (512? not a pooled random sample; exhaustive per domain). In each non-empty-premise model class exactly the intended conclusion is entailed; no distractor is entailed. Variant 2 correctly has no satisfying model for a one-element domain because its premises require both an A∩B∩C witness and an A\C witness; domains of size 2 and 3 have 2 and 30 satisfying models respectively. Empty-class cases were retained for the universal forms.
- Exact rendered semantic overlap: 0 across all level pairs. Candidate counts unchanged: 120 / 63 / 63.
- All 246 rendered logic items have four distinct options.
- All 27 advanced pools enumerated: 97721 candidates; zero empty pools, four-option contract failures, or within-pool complete duplicates. Cross-level overlap is claimed specifically for `logic-statements` only in this pass.
- Advanced generator, inline app scripts and service worker syntax compilation passed. Version metadata aligned at v0.4.65; learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining gates: full 105-pool cross-generator regression, CI, real iPhone Safari acceptance, expert review and pilot testing are not claimed. Structural progression is not psychometric calibration.


## v0.4.66 — matching uniqueness and clue-leakage audit

The previous L3 matching generator supplied four positive assignments for the other four people. That made the target a trivial leftover rather than a genuine deduction. Reworked L3 to use five people/five cities and a mixed set of exclusion/assignment clues, requiring at least two explicit negative clues and never stating the target person's target-city pair.

- L1: four-way assignment, exactly 3 clues; every candidate has exactly one valid permutation.
- L2: four-way assignment, exactly 4 clues; every candidate has exactly one valid permutation.
- L3: five-way assignment, 3–6 clues; at least 2 exclusion clues, no direct target assignment, exactly one valid permutation.
- Candidate counts: 288 / 288 / 1800.
- Independent exhaustive permutation solver: 2376 candidates checked; solution-count/answer mismatches 0.
- Exact rendered semantic overlap: 0 across all level pairs; every item has four distinct answer options.
- All 27 advanced pools enumerated: 97721 candidates; zero empty pools, four-option contract failures, or within-pool complete duplicates. Cross-level overlap is claimed specifically for `matching` only in this pass.
- Advanced generator, inline app scripts and service worker syntax compilation passed. Version metadata aligned at v0.4.66; learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining gates: full 105-pool cross-generator regression, CI, real iPhone Safari acceptance, expert review and pilot testing are not claimed. Structural progression is not psychometric calibration.


## v0.4.67 — order transitivity and constraint-graph progression

The previous generator exposed a complete adjacent comparison chain at every level; clue order was shuffled, but the reasoning structure remained a directly reconstructable total chain. Rebuilt the family around comparison-graph topology and only emits items where the queried rank is uniquely determined.
- L1: four people, three-edge chain; infer the full order by transitivity.
- L2: five people, four-edge branching comparison tree; only uniquely determined queried ranks are retained (other ranks may remain ambiguous).
- L3: six people, branching comparisons plus a redundant long-range consistency relation; only uniquely determined queried ranks are retained.
- Candidate counts: 288 / 360 / 4320.
- Independent exhaustive permutation solver: 4968 emitted candidates checked; queried-rank ambiguity/answer mismatches 0. In 4680 items, more than one full order remains possible, but the requested rank is identical in every satisfying order by design.
- Exact rendered semantic overlap: 0 across all level pairs; every item has four distinct answer options.
- All 27 advanced pools enumerated: 87641 candidates; zero empty pools, four-option contract failures, or within-pool complete duplicates. Cross-level overlap is claimed specifically for `order` only in this pass.
- Advanced generator, inline app scripts and service worker syntax compilation passed. Version metadata aligned at v0.4.67; learner storage key `tu-academic-test-data-v1` and schema version 1 remain unchanged.

Remaining gates: full 105-pool cross-generator regression, CI, real iPhone Safari acceptance, expert review and pilot testing are not claimed. Structural progression is not psychometric calibration.


## v0.4.68 — reflection parameter-space expansion

Addressed the highest-priority reflection capacity issue. Previously the family used only two silhouettes and bound the starting orientation to the difficulty level, yielding a very small pool.

- Expanded from 2 to 5 asymmetric silhouettes (added 3 distinct irregular polygon shapes).
- Starting orientation is now a parameter at every level: L1 uses 90° increments; L2 uses 45° increments on a half-step offset grid; L3 uses 30° increments on a separate offset grid. Offset grids keep semantic tasks disjoint across levels.
- Reflection axes: L1 horizontal/vertical; L2/L3 horizontal, vertical and both diagonal axes (0°, 45°, 90°, 135°).
- The axis is drawn directly on the source diagram. Reflection output options use a general-angle reflection transform, not only horizontal/vertical flips.
- Wording rotates across items but does not multiply semantic capacity.
- Candidate counts: 40 / 160 / 240; 440 semantic tasks total.
- Exact semantic overlap across levels: 0. Four visual answer options verified distinct for every reflection item; all question diagrams contain the axis marker.
- Full M03 generator regression: 29160 candidates across 42 pools; empty pools 0, within-pool complete duplicates 0, four-option contract failures 0.
- Generator, inline app scripts and Service Worker syntax compilation passed. Version metadata aligned at v0.4.68; learner storage key and schema unchanged.

This expands parameter capacity; it is not evidence of psychometric calibration. Remaining review items in the user's list are not yet implemented.


## v0.4.69 — composite symmetry tasks

Rebuilt the symmetry family to remove fake diversity from rotating the same single polygon and repeating phrasing variants.

- Every item now uses a composite figure made from multiple asymmetric polygon components; L1/L2/L3 increase the number of component motifs and structural complexity.
- The correct number of reflection axes is computed from the actual polygon-edge geometry: all 0–179° candidate axes are tested against the complete edge set. It is not read from a shape-name lookup table.
- Each level contains all three outcomes (0, 1, and 2 axes), so the answer is not inferable from level alone.
- 12 construction variants per axis-count target produce 36 tasks per level / 108 total. Variants rotate the complete composition and vary the asymmetric motif; wording variants do not multiply capacity.
- Per-level candidate counts: 36 / 36 / 36. Axis-count distributions: L1: 0, 1, 2; L2: 0, 1, 2; L3: 0, 1, 2.
- Geometry-derived key checks: 0 target/count mismatches. Cross-level parameter-semantic overlap: 0 / 0 / 0; exact rendered SVG overlap: 0 / 0 / 0.
- Full M03 regression: 28908 candidates across 42 pools; empty pools 0, within-pool complete duplicates 0, four-option contract failures 0.
- Generator, inline app scripts and Service Worker syntax compilation passed. Version metadata aligned at v0.4.69; learner storage key and schema unchanged.

The geometry checker validates reflection symmetry of the generated polygon-edge sets at integer-degree axes. This is a structural generator check, not psychometric calibration or expert review. Remaining findings from the user's audit are not yet implemented.


## v0.4.70 — underdetermined answer-pattern leakage removed

Previously the family encoded answer by level: L1 always returned "Ei" and L2 always returned "Jah". The generator now mixes evidence states within every level.

- Every level contains insufficient evidence (one visible orientation), inferable evidence (one observed transition under the stated constant-step rule), and contradictory evidence (two observed transitions with different angles).
- L3 also includes consistent two-transition cases.
- Angle vocabularies are level-specific: L1 90°/180°; L2 60°/120°; L3 45°/135°/225°/315°. This retains a level progression while ensuring the answer is not determined by the level.
- Candidate counts: 68 / 64 / 360.
- Answer distribution (Ei / inferable yes): 44 / 24; 40 / 24; 168 / 192.
- Within-level case counts: insufficient=20, inferable=24, contradictory=24; insufficient=16, inferable=24, contradictory=24; insufficient=72, inferable=96, contradictory=96, consistent=96.
- Cross-level semantic overlap: 0 / 0 / 0. All candidates have exactly three unique distractors and four distinct total answer values.
- Full M03 regression: 29088 candidates across 42 pools; empty pools 0, within-pool complete duplicates 0, option-contract failures 0.
- Generator, inline app scripts and Service Worker syntax compilation passed. Version metadata aligned at v0.4.70; learner storage key and schema unchanged.

The family still uses a rotation-sequence construct; the update removes answer-by-level leakage but is not psychometric calibration. Remaining audit findings are not yet implemented.


## v0.4.71 — fractional numeric outcomes in curriculum generators

Removed integer-only candidate rejection from the targeted numeric families. Valid non-integer answers are now retained and formatted to two decimal places where needed.

- Families updated: percent, percent-change, sequential-percent, ratio, river travel-time cases in motion, average-speed, and mixture.
- Candidate counts by level (L1 / L2 / L3): percent 60/90/108; percent-change 288/576/576; sequential-percent 189/480/480; ratio 90/180/180; motion 5196/8604/11004; average-speed 90/90/126; mixture 405/756/540.
- Decimal-answer candidates in the targeted families, summed over all levels: 3285.
- Independent formula recomputation passed for 7704 generated candidates across the seven target families; mismatches 0.
- Full curriculum-generator regression: 37866 candidates across 36 pools; empty pools 0, within-pool complete duplicates 0, four-option contract failures 0.
- Generator, inline app scripts and Service Worker syntax compilation passed. Version metadata aligned at v0.4.71; learner storage key and schema unchanged.

Decimal formatting is limited to two decimal places for numeric outcomes. This expands valid parameter coverage; it is not psychometric calibration. The generic fallback distractor behavior is a separate audit item and remains for the next step.


## v0.4.72 — misconception-based distractors for quantitative families

Replaced the answer±1/2 filler strategy for seven high-use curriculum families with distractors derived from common incorrect operations.

- Percent: omitted division by 100, complement instead of requested percentage, percentage-point addition, and rate perturbation.
- Percent change: reversed direction, doubled rate, unchanged base, and adding percentage points as units.
- Sequential percent: ignoring one/both stages, combining rates additively, or applying a single stage only.
- Ratio: selecting the other share, taking one unit-part only, or dividing by the wrong ratio component.
- Average speed: arithmetic mean, endpoint speeds, omitted factor 2, and denominator perturbation.
- Mixture: unweighted mean, selecting an ingredient concentration, reversing volume weights, and partial interpolation.
- Motion: wrong relative-speed operation, reversed sign, ignored elapsed time, omitted/duplicated factor, or missing parentheses in river-speed calculations.
- Targeted families: 30108 candidates across 21 pools; all have exactly three unique numeric distractors plus the correct answer. Invalid/duplicate option sets: 0.
- Full curriculum-generator regression: 37866 candidates across 36 pools; empty pools 0, within-pool complete duplicates 0, four-option contract failures 0.
- Generator, inline app scripts and Service Worker syntax compilation passed. Version metadata aligned at v0.4.72; learner storage key and schema unchanged.

This change replaces generic numerical fillers only for the seven audited families. Other curriculum families still use the legacy fallback pending their own explicit error-model review. Distractor plausibility is a construct-design improvement, not evidence of psychometric calibration.


## v0.4.73 — semantic capacity separated from wording variants (audit finding #6)

The curriculum generator previously counted each phrasing variant as a separate capacity unit. Candidate pools retain their authored wording variants for display, but capacity and exhaustion now operate on normalized semantic parameters.

- Added `semanticParams()`: removes `phr` from all families and removes `variant` for `numeric-sequence`, where it is only the prompt wording selector; sequence structure remains represented by kind and mathematical parameters.
- `capacity()` now exposes `total` (rendered prompts), `unique` / `semanticTasks` (actual parameterized tasks), `promptVariants`, and `maxVariantsPerTask` separately.
- Generator journal parameter hashes now use normalized semantic parameters, preventing the same mathematical task from being reissued merely under another wording. Semantic hashes also include normalized parameters.
- Across 36 pools: rendered prompts 37866; semantic tasks 12652; additional wording variants 25214. Thus the raw prompt count is not presented as semantic capacity.
- Family-level semantic capacities (L1/L2/L3): percent: 20/30/36; reverse-percent: 60/72/96; percent-change: 96/192/192; sequential-percent: 63/160/160; ratio: 30/60/60; scale: 9/15/8; motion: 1732/2868/3668; average-speed: 30/30/42; work: 56/90/90; mixture: 135/252/180; numeric-sequence: 200/280/120; numeric-odd: 665/190/665.
- All 20 consecutive generated percent tasks had distinct normalized parameter signatures; repeated wording variants did not bypass the journal.
- Full curriculum-generator regression: 37866 rendered candidates across 36 pools; empty pools 0, within-pool complete duplicates 0, four-option contract failures 0.
- Generator, inline app scripts and Service Worker syntax compilation passed. Version metadata aligned at v0.4.73; learner storage key and schema unchanged.

Existing journal records retain their historical hashes and are not rewritten; the new normalized signature governs newly issued tasks. The separate semantic-vs-wording distinction does not itself increase the mathematical problem space.


## v0.4.74 — minimal-clue reasoning for order and matching (audit finding #7)

Rebuilt `order` and `matching` around a shared consistency solver that selects clues until the requested inference is unique, then removes redundant clues.

- `order`: clues compare the requested person only against the other people. The asked-for rank is uniquely determined, while the relative order of all other people remains unresolved. Candidate counts L1/L2/L3: 288/1800/12960. Clue counts: 3-3/4-4/5-5. Unique full-order solutions: 0 at every level.
- `matching`: all levels use the solver to find a consistent clue set with one complete assignment; redundant clues are removed. L3 retains at least two negative (exclusion) clues. Candidate counts L1/L2/L3: 288/288/1800; clue ranges: 3-3/3-3/5-6; L3 negative-clue minimum: 2.
- Independent re-solving: zero non-unique or incorrect targets across all 17424 generated candidates.
- Full advanced-generator regression: 97721 candidates across 27 pools; empty pools 0, within-pool complete duplicates 0, four-option contract failures 0.
- Generator, inline app scripts and Service Worker syntax compilation passed. Version metadata aligned at v0.4.74; learner storage key and schema unchanged.

The solver greedily selects a clue that most reduces valid solutions, then removes redundant clues. Sets are irredundant under single-clue removal; global minimum-cardinality is not claimed. Structural validation is not psychometric calibration.


## v0.4.75 — data-graph coverage expansion (audit finding #8)

Rebuilt the three data-graph levels around distinct reading and analysis constructs:
- L1: four-period bar chart, axis scale ×10, direct value reading. Candidate count 26244.
- L2: two simultaneous line series, scale ×100; compare the change in one series with the change in the other between adjacent periods. Candidate count 4080.
- L3: pie chart with four categories and scale ×1000; estimate one category's percentage share, rounded to the nearest 5 percentage points. Legend shows scaled quantities and approximate shares. Candidate count 2401.
- Independently recomputed answer keys: mismatch count 0 at all levels.
- Full advanced-generator regression: 91080 candidates across 27 pools; empty pools 0, within-pool complete duplicates 0, four-option contract failures 0.
- Generator, inline app scripts and Service Worker syntax compilation passed. Version v0.4.75; learner storage key and schema unchanged.

The expanded chart families are structurally differentiated; this is not psychometric calibration. Approximate pie-chart answers are explicitly rounded to 5 percentage points.

 
## v0.4.76 — overlapping compound figures in introductory counting (audit finding #9)

Expanded M03 `counting` L1 beyond isolated polygon cards:
- Retained 252 single-polygon prompt variants.
- Added 112 compound configurations: 28 two-polygon combinations and 84 three-polygon combinations. Three prompt phrasings per configuration add 336 rendered candidates.
- The component polygons overlap visually. The question asks for the sum of their original side counts; intersection points do not split original sides. Explanations name each component and show the arithmetic sum.
- Compound candidates: 336; independently recomputed side-sum mismatches 0; malformed/duplicate answer options 0.
- Full M03 regression: 29424 candidates across 42 pools; empty pools 0, within-pool complete duplicates 0, four-option contract failures 0.
- Generator, inline app scripts and Service Worker syntax compilation passed. Version v0.4.76; learner storage key and schema unchanged.

This expands L1 from isolated shape recognition to basic decomposition and additive counting. It does not claim psychometric calibration.


## v0.4.77 — parameterized M03 explanations (audit finding #10)

Replaced generic feedback with task-specific reasoning across 17 explanation branches:
- Sequence, rotation and reflection: actual pattern, starting angle, rotation, mirror axis and computed result.
- Counting: polygon name and side count; compound component sums; actual intersection/segment/element counts.
- Composite counting: grid dimensions substituted into the rectangle formula; subdivision count substituted into the triangle formula.
- Cube nets: marked face, opposite face and opposing normals; invalid triples identify the forbidden opposite-face pair.
- Matrix: generated values substituted into the exact operation (bitwise union, XOR, or modulo-4 arithmetic).
- Analogy and feature sequences: concrete transformation set and next feature state.
- Paper folding: original cut coordinates and unfolded unique coordinates.
- Symmetry: component count and detected axis angles.

Validation: 29,424 candidates across 42 M03 pools; all 29,424 passed makeItem construction. Empty pools 0; complete within-pool duplicates 0; four-option contract failures 0; missing/empty/undefined/NaN explanations 0. Generator, inline scripts, Service Worker syntax and version JSON validated. Version v0.4.77. Learner storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged.

This is deterministic generator validation, not expert pedagogical review or psychometric calibration. CI and real iPhone Safari acceptance are not claimed.


## v0.4.78 — targeted feedback for wrong M03 options

Added `M03Generator.explainDistractor(item, selected)` and connected it to the generated-task feedback and saved attempt review:
- Rotation: detects reverse-direction answers and answers that ignore the starting orientation.
- Reflection: distinguishes no reflection, a 180° rotation, and reflection across the wrong axis.
- Counting: detects omission of one component, counting only one polygon, and off-by-one contour counts.
- Composite rectangle counting: distinguishes counting unit cells from counting all rectangles.
- Matrix: substitutes generated values into the rule and shows the intermediate results.
- Sequence and analogy: identifies the violated cycle or incomplete transformation chain.
- Other M03 families receive a safe fallback tied to the stored task explanation.

Wrong-answer feedback is shown immediately and persisted as `misconceptionFeedback` for later review. Historical attempts remain compatible; absent field means no targeted diagnosis was saved.

Validation:
- 29,424 candidates across 42 M03 pools.
- All 29,424 candidates constructed with `makeItem`.
- All incorrect options across the candidate set passed the non-empty/no-undefined/no-NaN feedback check.
- Empty pools 0; complete within-pool duplicates 0; four-option contract failures 0.
- Generator, inline app scripts and Service Worker syntax validated.
- Version v0.4.78. Learner storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged.

Coverage is targeted, not a fully validated cognitive diagnosis: some families still use a rule-linked fallback. No expert review, psychometric calibration, CI pass or real iPhone Safari acceptance is claimed.


## v0.4.78 — targeted feedback for wrong M03 options

Added `M03Generator.explainDistractor(item, selected)` and connected it to generated-task feedback and saved attempt review:
- Rotation: detects reverse-direction answers and answers that ignore starting orientation.
- Reflection: distinguishes no reflection, a 180° rotation, and reflection across the wrong axis.
- Counting: detects omission of one component, counting only one polygon, and off-by-one contour counts.
- Composite rectangle counting: distinguishes counting unit cells from counting all rectangles.
- Matrix: substitutes generated values into the rule and shows intermediate results.
- Sequence and analogy: identifies the violated cycle or incomplete transformation chain.
- Other M03 families use a safe fallback tied to the stored task explanation.

Wrong-answer feedback appears immediately and is persisted as `misconceptionFeedback` for later review. Historical attempts remain compatible; absent field means no targeted diagnosis was saved.

Validation: 29,424 candidates across 42 M03 pools; all 29,424 constructed with `makeItem`; all incorrect options passed non-empty/no-undefined/no-NaN feedback checks. Empty pools 0; complete within-pool duplicates 0; four-option contract failures 0. Generator, inline app scripts and Service Worker syntax validated. Version v0.4.78. Learner storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged.

Coverage is targeted, not a fully validated cognitive diagnosis: some families still use a rule-linked fallback. No expert review, psychometric calibration, CI pass or real iPhone Safari acceptance is claimed.


## v0.4.79 — misconception-specific feedback for curriculum mathematics

Added `TUCurriculumGenerator.explainDistractor(item, selected)` and routed incorrect curriculum answers through it. The explanation is saved in `misconceptionFeedback`, shown immediately after submission, and shown again in error review.

Targeted misconception checks cover:
- Percent of a number: omitted division by 100, complement percentage, adding percentage points.
- Reverse percent: returning the known part instead of the whole, complementary percentage.
- Percent change: reversing increase/decrease, applying the rate twice, ignoring the change.
- Sequential percent changes: treating sequential changes as one net percentage, assuming cancellation, omitting a step.
- Ratios: swapping requested parts, stopping at one ratio unit, wrong ratio formula.
- Scale: cm/mm/m conversion errors and scale interpretation.
- Motion: adding instead of subtracting relative speed (and vice versa), omitting river current.
- Average speed: arithmetic mean instead of harmonic mean for equal distances, selecting only one segment speed.
- Work rate: counting only one worker or confusing duration with hourly work rate.
- Mixtures: unweighted mean and omission of one solution.

Numeric-sequence families retain a task-linked fallback and are not claimed as misconception-classified.

Validation: 37,866 generated curriculum candidates across 36 type/level pools; all pools non-empty; complete within-pool duplicates 0; four-option distinctness failures 0; incorrect-option feedback empty/undefined/NaN failures 0. Curriculum generator, inline scripts, Service Worker syntax and version JSON validated. Version v0.4.79. Learner storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged.

This is deterministic mapping from distractor values to likely calculation errors, not a confirmed diagnosis of a learner's mental process. No expert review, psychometric calibration, CI pass or real iPhone Safari acceptance is claimed.


## v0.4.80 — advanced reasoning feedback

Added `TUAdvancedGenerator.explainDistractor(item, selected)` and integrated it into the generated-answer feedback dispatcher. Advanced-family explanations now identify the relevant reasoning step for:
- Probability: favorable outcomes, dependent draws without replacement, complementary events and combinations.
- Dice probability: strict threshold boundaries, ordered-pair sample spaces for two dice, complementary events over repeated independent rolls.
- Divisibility: divisibility tests, GCD/LCM distinction and simultaneous remainder constraints.
- Data graphs: reading axis scale, comparing two series' changes, estimating a category's share of the total.
- Graph assertions: maximum value, largest absolute consecutive change and pair-sum comparison.
- Logic statements: transitivity, set exclusion, existential inference and negation of universal/existential claims.
- Matching and ordering: checking all clues and retaining only a unique consistent arrangement.

Validation: 91,080 generated candidates across 27 advanced pools; empty pools 0; complete within-pool duplicates 0; four-option distinctness failures 0; empty/undefined/NaN feedback failures 0. Advanced generator, inline app scripts, Service Worker syntax and version JSON validated. Version v0.4.80; storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged.

Feedback is a deterministic interpretation of distractor choice, not a confirmed diagnosis of a learner's thought process. No expert review, psychometric calibration, CI pass or real iPhone Safari acceptance is claimed.


## v0.4.81 — motion progression and cross-level overlap audit

A complete exact rendered-semantic comparison was run across all 105 active generator pools (158,370 candidates). It found cross-level exact overlaps in seven families:
- `reverse-percent`: L1/L2 180, L1/L3 180, L2/L3 216.
- `percent-change`: 252, 252, 576.
- `sequential-percent`: 162, 162, 480.
- `motion`: 5,196, 5,196, 8,604.
- `work`: 168, 168, 270.
- `matching`: 288, 0, 0.
- `underdetermined`: 2, 0, 0.

The `motion` family was corrected in this pass to make level constructs mutually exclusive:
- L1: two objects moving toward each other (closing distance).
- L2: same-direction catch-up with a faster object behind.
- L3: river current, with downstream and upstream speed composition.

Motion pool counts after correction: L1 5,196; L2 3,408; L3 2,400. Exact rendered overlap across L1/L2/L3: 0/0/0. Independent formula check: 0 mismatches beyond the generator's two-decimal rounding tolerance (0.0051); option contract errors 0; within-level complete duplicates 0.

The other six families remain flagged for follow-up remediation; this commit does not claim the whole curriculum has clean cross-level separation. This is structural construct progression, not psychometric calibration.

Version v0.4.81. Storage key `tu-academic-test-data-v1` and schema `minimumDataSchema: 1` unchanged.

### v0.4.81 regression count correction
After separating motion constructs, the latest 105-pool regression contains **144,570** candidates (not 158,370; that was the pre-change count). Empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0. The earlier 158,370 figure remains the baseline count before the motion pool was reduced.


## v0.4.82 — reverse-percent construct progression

Rebuilt `reverse-percent` with three distinct constructs:
- L1: recover a whole from a known percentage part.
- L2: recover the original value after one percentage increase or discount (invert one multiplicative factor).
- L3: recover the original value after two sequential percentage changes (invert two multiplicative factors in reverse order).

Pool counts: 120 / 360 / 600. Exact rendered cross-level overlap: 0/0/0. Independent formula verification: 0 mismatches (tolerance 0.0051 for two-decimal rounding); four-option distinctness failures 0; within-pool complete duplicates 0; feedback empty/undefined/NaN failures 0.

Full 105-pool regression after the change: 144966 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0. Exact cross-level overlap remains in 5 other families: underdetermined (2/0/0), percent-change (252/252/576), sequential-percent (162/162/480), work (168/168/270), matching (288/0/0). These are not claimed fixed in this pass.

Version v0.4.82. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. Structural progression only; no psychometric calibration, expert review, CI pass or iPhone Safari acceptance claimed.


## v0.4.83 — percent-change construct progression

Rebuilt `percent-change` into three distinct mathematical demands:
- L1: calculate the absolute size of a percentage change (change amount only).
- L2: calculate the resulting value after one increase or decrease.
- L3: recover the percentage rate from the original and changed values (relative change).

Candidate counts: 470 / 480 / 420. Exact rendered cross-level overlap: 0/0/0. Independent formula verification: 0 mismatches (0.0051 rounding tolerance); four-option distinctness failures 0; within-pool complete duplicates 0; feedback errors 0; negative distractors 0. L3 distractors use rate-scale quantities, not unrelated absolute-value distractors.

Full 105-pool regression: 144,896 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0. Remaining exact cross-level overlap families: underdetermined (2/0/0), sequential-percent (162/162/480), work (168/168/270), matching (288/0/0). These remain open and are not claimed fixed.

Version v0.4.83. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. Structural progression only; no psychometric calibration, expert review, CI pass or iPhone Safari acceptance claimed.


## v0.4.84 — sequential-percent construct progression

Rebuilt `sequential-percent` into three distinct mathematical demands:
- L1: calculate the final value after two consecutive increases.
- L2: calculate the final value after an increase followed by a decrease, applying the second percentage to the changed base.
- L3: calculate the equivalent single net percentage rate from the two sequential changes.

Candidate counts: 480 / 1,080 / 756. Exact rendered cross-level overlap: 0/0/0. Independent formula verification: 0 mismatches (0.0051 rounding tolerance); four-option distinctness failures 0; within-pool complete duplicates 0; feedback errors 0. Distractors are generated from construct-specific misconceptions (adding rates, omitting a step, applying the second rate to the original base, reversing net direction). Signed percentage-rate alternatives in L3 are intentional: a negative rate can be the correct net result or a meaningful direction-error distractor.

Full 105-pool regression: 146,063 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0. Remaining exact cross-level overlap families: underdetermined (2/0/0), work (168/168/270), matching (288/0/0). These remain open and are not claimed fixed.

Version v0.4.84. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. Structural progression only; no psychometric calibration, expert review, CI pass or iPhone Safari acceptance claimed.


## v0.4.85 — work-rate construct progression

Rebuilt `work` into three distinct work-rate tasks:
- L1: combine two workers' hourly work rates (exact fractional output).
- L2: worker A works alone first; worker B joins; calculate total elapsed time.
- L3: both work together first; worker A leaves; worker B completes the remaining work.

Candidate counts: 270 / 729 / 600. Exact rendered cross-level overlap: 0/0/0. Independent formula verification: 0 mismatches (0.0051 tolerance for displayed decimals; exact fractions parsed for L1); four-option distinctness failures 0; within-pool complete duplicates 0; feedback errors 0.

Full 105-pool regression: 146954 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0. Remaining exact cross-level overlap families: underdetermined (2/0/0), matching (288/0/0). These remain open and are not claimed fixed.

Version v0.4.85. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. Structural progression only; no psychometric calibration, expert review, CI pass or iPhone Safari acceptance claimed.


## v0.4.86 — matching clue-logic progression

Reworked `matching` so levels differ in both clue logic and assignment-space size:
- L1: 4 people / 4 cities; positive assignment clues only. Learner deduces the remaining resident by one-to-one elimination.
- L2: 4 people / 4 cities; at least two negative exclusion clues, alongside positive clues.
- L3: 5 people / 5 cities; at least three negative exclusion clues, alongside positive clues.

Candidate counts: 288 / 288 / 1,800. Exact rendered cross-level overlap: 0/0/0. Every generated clue set was independently checked by brute-force enumeration of all city permutations: unique full solution 100%; target answer correct 100%; ambiguity 0. Four-option distinctness failures 0; within-pool complete duplicates 0; feedback errors 0.

Full 105-pool regression: 146954 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0. Remaining exact cross-level overlap: `underdetermined` (2/0/0). This family remains open.

Version v0.4.86. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. Structural progression only; no psychometric calibration, expert review, CI pass or iPhone Safari acceptance claimed.


## v0.4.87 — underdetermined cross-level overlap closure

Reviewed `underdetermined` and retained mixed answer logic within every level:
- L1: insufficient evidence, one-step inferable evidence, and contradictory two-step evidence; candidate angle vocabulary 90° / 180°.
- L2: same three evidence states with a distinct angle vocabulary 60° / 120° and non-overlapping initial orientations.
- L3: insufficient, inferable, contradictory, and consistent two-step evidence; expanded angle vocabulary 45° / 135° / 225° / 315°.

L2 initial orientations were adjusted to remove two exact rendered duplicates with L1. Candidate counts: 68 / 64 / 360. Exact rendered cross-level overlap: 0/0/0. Every level contains both "Ei" and "Jah" answers. Key consistency errors 0; four-option distinctness failures 0; within-pool complete duplicates 0; feedback errors 0.

Full 105-pool regression: 146,954 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0; exact cross-level overlaps across all 35 families 0.

Version v0.4.87. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. This closes the measured exact rendered overlap found in this regression, not a general psychometric validation. No psychometric calibration, expert review, CI pass or iPhone Safari acceptance claimed.


## v0.4.88 — data-graph SVG rendering correction

Found a rendering defect in the bar-chart renderer: the inner array of SVG `<rect>` elements used default `Array.join()`, inserting literal commas between adjacent bars. Changed it to `join('')`.

Focused verification across all `data-graph` levels:
- Candidate counts: 26,244 / 4,080 / 2,401.
- Rendered SVGs inspected: 32,725.
- Stray comma separators between bar rectangles: 0.
- Independent answer recomputation mismatches: 0.
- Four-option distinctness failures: 0.
- Within-pool complete duplicates: 0.
- Feedback errors: 0.

Full 105-pool regression: 146,954 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0; exact cross-level overlap across all families 0.

Version v0.4.88. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. This is a targeted SVG rendering correction, not a full visual/accessibility or psychometric validation. No CI pass or iPhone Safari acceptance claimed.


## v0.4.89 — grid-area geometry and graph-assertion audit

### grid-area
Found a geometric validity defect in L3: two removed right triangles placed at opposite corners could overlap when both cutout dimensions exceeded half the corresponding rectangle dimensions. The old formula subtracted the sum of both triangle areas, while the SVG rendered their overlapping union only once. This made the keyed area too small for 240 generated candidates.

Added a non-overlap constraint: the two cutouts may not overlap in both dimensions. Recomputed all L3 keys against the visible geometry.

Candidate counts after correction: 1,820 / 1,288 / 1,580. Independent area mismatches 0; overlapping cutouts 0; four-option distinctness failures 0; exact rendered cross-level overlap 0/0/0.

### graph-assertion
Independently recomputed all answer claims:
- L1 maximum-period statement: 5,040 candidates, 0 key mismatches.
- L2 largest absolute consecutive change: 4,434 candidates, 0 key mismatches.
- L3 comparison of pair sums: 5,040 candidates, 0 key mismatches.
- Option distinctness failures 0; within-pool complete duplicates 0; feedback errors 0; cross-level overlap 0/0/0.

Full 105-pool regression: 146,714 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0; exact cross-level overlap across all families 0.

Version v0.4.89. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. This corrects the discovered geometric inconsistency; no psychometric calibration, expert review, CI pass or iPhone Safari acceptance claimed.


## v0.4.90 — categorical logic wording and order-constraint audit

### logic-statements
Corrected grammatically invalid negative categorical constructions such as `Ükski koerad` by expressing the negations in neutral A/B set language (`A-rühma objekt`, `A- ja B-rühmal ei ole ühist elementi`). This keeps the formal meaning independent of Estonian noun inflection.

Candidate counts: 120 / 63 / 63. Exact rendered cross-level overlap: 0/0/0. All six logical templates were checked for satisfiable models over a finite 3-object universe; no template had zero satisfying models. Option distinctness failures 0; within-pool complete duplicates 0; feedback errors 0. Formal construct mapping:
- L1: universal transitivity and negation of universal inclusion.
- L2: subset plus disjointness and negation of existential intersection.
- L3: existential inclusion with explicit counterexample to universal inclusion, and disjointness transfer.

### order
Independently enumerated all permutations for every generated item and applied its directed older-than constraints. Candidate counts: 288 / 1,800 / 12,960. Every item has exactly one possible person at the queried rank; independently recovered answer mismatches 0; exact rendered cross-level overlap 0/0/0. Option distinctness failures 0; within-pool complete duplicates 0; feedback errors 0.

Full 105-pool regression: 146,714 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0; exact cross-level overlap across all families 0.

Version v0.4.90. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. The finite-model satisfiability check is not a full formal proof or psychometric validation. No CI pass or iPhone Safari acceptance claimed.


## v0.4.91 — motion distractor quality audit

Rebuilt `motion` answer choices from task-specific misconception models rather than arbitrary answer ± 1 / ± 2 offsets:
- Meeting: increasing the gap, subtracting instead of adding speeds, ignoring motion, or counting only one traveller.
- Catch-up: increasing the gap, adding instead of subtracting speeds, or ignoring motion.
- River travel: reversing current direction, ignoring current, misapplying operation order, using a false average-speed model, or using only half the current speed.

Fixed explanation matching to respect the displayed numeric precision (0.0051 tolerance), and filtered non-finite derived values such as `Infinity` when equal boat/current speeds make a wrong-direction formula undefined.

Motion candidates: 5,196 / 3,408 / 2,400 (11,004 total). Distractor explanations checked: 33,012; unclassified 0; independent answer formula mismatches 0; four-option distinctness failures 0; non-finite options 0; within-pool complete duplicates 0.

Full 105-pool regression: 146714 candidates; empty pools 0; within-pool complete duplicates 0; four-option distinctness failures 0; feedback errors 0; exact cross-level overlap families 0. No exact cross-level overlaps found.

Version v0.4.91. Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. This pass specifically audits `motion`; it does not certify every mathematical distractor family. No psychometric calibration, CI pass or iPhone Safari acceptance claimed.


## Current generator acceptance queue — v0.4.92 (2027-01-01)

- The opening v0.4.25 tables above are explicitly historical and must not be used as current capacity data. The current source of truth is [GENERATOR_EVIDENCE.md](./GENERATOR_EVIDENCE.md), reproduced by [generator-evidence-tests.html](./generator-evidence-tests.html).
- Reflection: 2,304 semantic tasks (384 / 768 / 1,152); exhaustive SVG transform verification: 2,304 checked, 0 defects, 0 visually colliding option sets.
- Symmetry: 360 semantic compositions (120 / 120 / 120) after canonicalization of translation, rotation, reflection, polygon start vertex and component order; 360 raw candidates equal 360 canonical compositions. Exhaustive axis verification: 360 checked, 64,800 axis hypotheses, 0 defects.
- Reflection target (at least 1,000) and symmetry target (at least 300) met by the branch code-level count; outside acceptance and browser execution remain pending.
- App version metadata aligned to v0.4.92; minimumDataSchema remains 1 and learner storage key remains tu-academic-test-data-v1.
- Merge: PR #1 merged as `b52a6ef065fc2ffc1786e637f38ed6b6120ea41c`; PR #2 merged into `main` as `b08bd68522748b0dfa324755d0461195431df0b7`.
- Final publication source commit after app-version metadata correction: `c1a30709239f6c66be6972b6c6c9e8bfdbc9c1db`; GitHub Pages workflow run #336 completed successfully (build, report-build-status and deploy all successful). Published site URL reported by the deploy job: `https://vildejuri30-oss.github.io/tu-academic-test/`.
- Static runtime smoke checks against the merged main sources: 35/35 generator families generated a four-option item with exactly one correct option; reflection 2,304/2,304 checked with 0 defects and 0 visual option collisions; symmetry 360/360 checked across 64,800 axis hypotheses with 0 defects. Statistics and review rendering functions were executed against controlled sample attempt data: active attempts 2, accuracy 50%, incorrect 1, concept error 1; review listed 3 error records including 1 archived record and 2 active pending items.
- Limitation: the public Pages URL could not be opened in the available browser environment, and no connected browser context was available. Therefore the successful Pages deployment and source-level smoke tests are confirmed, but direct visual interaction testing of the live UI is not claimed.

## Wave 2 — item 5: mixed stream (in progress)
- The current official Tartu University description defines three task domains: information retrieval from diagrams/tables/maps, spatial and plane-figure regularities, and mathematical problem solving. It does **not** publish a fixed percentage blueprint. The official sample-task answer key contains 4 diagram/table/map items, 6 mathematics items and 4 spatial-reasoning items; this implementation therefore uses the sample's 4:6:4 ratio (reduced to 2:3:2) as a transparent practice approximation, not as a claim about the confidential/live adaptive bank.
- Family allocation: 36/36 active generator families assigned exactly once: data 2, mathematics 19 (including formal logic/relation families), figures 15. Overlap 0, unassigned families 0.
- Mixed scheduler: randomized order within each 7-item weighted cycle (2 data, 3 mathematics, 2 figures); incomplete final cycle uses largest-remainder allocation. No block label or family label is rendered.
- Mixed-mode UI uses the same four-option answer grid for every family; the special rule-prediction subpanel is retained only in explicitly selected single-family mode.
- Added `mixed-mode-tests.js`; CI runs the block-allocation and uniform-card contract tests. Tested batch lengths: 5, 7, 10, 14, 21, 40; 100 randomized schedules per length. Each block's count stays within 1 item of its target share.
- Source: Tartu University official test description and official sample answer key (4/6/4): https://ut.ee/et/akadeemiline-test and https://ut.ee/sites/default/files/2023-02/Akadeemilise%20testi%20n%C3%A4idis%C3%BClesanded_vastused.pdf
- Status: implementation and CI verification pending final green run; no publication or main-branch change.

## Wave 2 — item 6: fixed D0 diagnostic set (v0.4.96)
- Added `diagnostic-d0.json` and browser module `diagnostic-d0.js`.
- Fixed set size: 36 tasks, one per each of the 36 active generator families.
- Block coverage: data/diagrams 2; mathematics and logic 19; spatial/figures 15. Level balance: L1 12, L2 12, L3 12.
- D0 semantic hashes: 36/36 unique. Each task carries family, block, level, prompt, four unique answer options, correct answer, explanation, parameters and semantic/parameter hashes.
- All D0 semantic and parameter hashes are reserved in `diagnosticReservedHashes`; all three generator modules exclude them from training issuance. Diagnostic attempts are stored separately in `diagnosticAttempts`, tagged by session, block, family and semantic hash, and do not enter ordinary training attempts/error queues.
- D0 mode uses the existing answer card, disables matrix/analogy prediction-gate scoring for this diagnostic session, and reports total and per-block results at completion.
- Added `diagnostic-d0-tests.js`; CI checks all 36 families, 4-option contract, unique D0 hashes and that normal generation does not issue reserved hashes.
- Storage key remains `tu-academic-test-data-v1`; `minimumDataSchema` remains 1.
- Acceptance status: pending CI run after final commit; no claim of external review or published-site validation.


## Wave 2 — item 7: matrix rule progression (v0.4.99)
- Expanded matrix operations from four to six:
  - L1: union (OR), symmetric difference (XOR), rotation, fill-index progression.
  - L2: adds intersection (AND).
  - L3: adds directed set difference A \\ B.
- The prediction gate exposes all six rule labels. Explanations define OR, XOR, AND and directed difference explicitly.
- Wording-only prompt variants were removed: the previous three phrasings generated duplicate semantic tasks. Only one wording is retained per parameter set.
- Unique candidate counts: L1 1,014; L2 3,870; L3 2,510; total 7,394.
- Per-level rule counts:
  - L1: union 168, XOR 168, rotation 226, fill 452.
  - L2: union 1,284, XOR 1,284, intersection 624, rotation 226, fill 452.
  - L3: union 564, XOR 620, intersection 564, directed difference 84, rotation 226, fill 452.
- Independent recomputation of every missing-cell answer: 7,394 checked, 0 mismatches.
- Four-option contract: 0 failures; within-level semantic duplicates: 0; exact cross-level semantic overlap: 0 / 0 / 0.
- Directed difference uses fixed operand order (A \\ B); it is distinct from symmetric difference.
- Storage key and schema unchanged (`tu-academic-test-data-v1`, `minimumDataSchema: 1`). Branch-only change; CI pending.

## Wave 2 — item 8: Sõnaveeb terminology review (v0.4.100)
- Added `TERMINOLOGY_AUDIT.md` with term sources, exact corrections and scope limitations.
- Corrected reverse percentage wording: `algarv` (prime number) → `algväärtus` (initial value) in generated questions and glossary.
- Corrected matrix question case: `maatriksi` → `maatriksit` after `täiendama`.
- Rewrote matrix rule labels and explanations in Estonian: union OR, symmetric difference XOR, intersection AND, directed set difference A \\ B.
- Replaced vague percentage-base and equal-outcome glossary phrases with precise Estonian wording.
- Added automated regression assertions for reverse-percent terminology, matrix feedback language and matrix question grammar.
- Consulted Sõnaveeb Mathematics and Data Analysis & Statistics term bases for `algväärtus`, `maatriks`, `peegeldus`, `sümmeetriatelg`, `aritmeetiline keskmine`, `mediaan`, chart terms, `vastandsündmus` and `tõenäosus`.
- Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged.
- CI is required before accepting this item; no deployment or merge performed.

## Wave 2 — item 9: canonical error bank compatibility (v0.4.101)
- Added portable `error-bank.js` API: `classify`, `normalizeTask`, `add`, `resolve`, `export`, `pending`.
- Export record shape is exactly `{task, studentAnswer, errorClass, semanticHash}`; export envelope includes schema 1, source and timestamp.
- Error classes: `concept` for Prediction Gate rule errors; `procedure` when generator feedback identifies a method/calculation misconception; `attention` as the fallback when no rule or procedural misconception is identified. This is a deterministic heuristic, not a clinical or psychometric diagnosis.
- Canonical semantic hashes and parameter hashes are exposed by all three generators.
- Queue entries deduplicate by semantic hash. A task is reissued from its saved task snapshot while pending. A wrong retry updates the same queue record; a correct response resolves and removes it from pending export.
- Added JSON export button in the error-review screen (`tu-error-bank.json`).
- Added `error-bank-tests.js`: checks 3 error classes, exact export fields, task deduplication, retry persistence, correct resolution, missing-hash rejection and semantic hashes from all 3 generator providers.
- Existing legacy `generatorErrors` / `generatorConceptErrors` retained for backward compatibility; new canonical bank is additive.
- Storage key `tu-academic-test-data-v1`; `minimumDataSchema: 1` unchanged.
- Branch-only; CI and external main-system import acceptance pending. No merge or deployment.

## Wave 2 — item 10: final acceptance harness correction (v0.4.103)
- First execution of `final-acceptance-audit.js` exposed a harness defect: requesting UI level 0 forced each provider to concatenate all levels into one large array and caused a Node stack overflow before family metrics could be collected.
- Corrected the audit to generate 200 sample tasks per family, cycling explicitly through L1/L2/L3; position balance tolerance set to a 25-count maximum spread over 200 attempts rather than an impossible near-perfect random bound.
- No generator semantics changed in this correction. Full CI rerun required before publishing final acceptance results.

## Wave 2 — item 10: large-pool assembly fix (v0.4.104)
- Final acceptance rerun revealed a real runtime limitation in `generator.js`: spreading a large candidate array into `Array.push(...items)` exceeded the JavaScript argument limit.
- Replaced spread insertion with iterative insertion. Candidate order and generator selection semantics are unchanged.
- This fix is required for large individual family pools; final acceptance rerun must confirm.

## Wave 2 — item 10: difficulty-rank caching (v0.4.105)
- The corrected final audit progressed beyond the previous spread-argument failure, but 200 generations per family repeatedly recalculated and sorted the same static difficulty ranking up to three times per issued task.
- Added a WeakMap cache keyed by the exact candidate-pool array. Each pool's difficulty ranking is now calculated once and reused for selection and returned rank/score.
- This is a semantics-preserving performance change; candidate ordering, difficulty scores and selected-task ordering are unchanged.
- Final acceptance rerun required.

## Wave 2 — item 10: final acceptance results
- Successful CI run: #53166807565, commit `47f7c4a8cd020b831cabb824ed0da6889959e90c`, version v0.4.104.
- 36/36 families passed; aggregate semantic capacity 672,004; minimum family capacity 4,500; maximum 95,040.
- Each family: 200/200 unique sampled tasks, 0 candidate defects, 0 generated option/key defects; correct answer positions A/B/C/D = 50/50/50/50.
- Exhaustion simulation: 36/36 families support 4,500 unique tasks (30 × 150); mixed pool 672,004; mixed unique stream 4,500/4,500; zero PARAMETER_SPACE_EXHAUSTED.
- Full per-family table and method limitations: `FINAL_ACCEPTANCE_RESULTS.md`.
- Note: the exhaustion audit is based on canonical finite-pool enumeration and unique index simulation; provider `generate()` is separately sampled 200 times per family. It is not 4,500 browser/UI calls.
- v0.4.105 only caches difficulty rankings; the v0.4.105 CI rerun is tracked separately before declaring the optimized head fully green.

## Wave 2 — final optimized-head confirmation (v0.4.105)
- Final CI run #53167654399: `success`, head `72a4030e4274ac68ba0836248cd890193c8dd192`.
- All workflow checks passed: generator module, mixed mode, D0, error bank, final acceptance audit and exhaustion audit.
- Final acceptance totals unchanged: 36/36 families; semantic capacity 672,004; 7,200/7,200 unique sample items; zero candidate/generated defects; 50 correct positions in each of A/B/C/D per family.
- Exhaustion: 36/36 families passed 4,500 unique tasks; mixed 4,500/4,500 unique; zero `PARAMETER_SPACE_EXHAUSTED`.
- Detailed report: `FINAL_ACCEPTANCE_RESULTS.md`, updated on v0.4.105 verification.
- Wave 2 item 10 is complete on the feature branch. External acceptance / migration decision remains outside this CI result.


## Wave 3 — Data package A (v0.4.107)
- Added four SVG-backed parametric data-literacy families: `truncated-axis`, `dual-axis`, `percent-point`, `scale-claim`.
- Integrated all four into the active selector, direct family training, mixed mode, portable generator API, service-worker cache and regression workflow. Active family count: 40 (15 M03 + 12 math + 9 advanced + 4 data package A).
- Level parameter domains are separated; exact rendered task signatures have zero cross-level overlap for all four new families. Each family has 1,500 candidates at each level, 4,500 total. The data-family audit verifies SVG evidence matches the stored parameters and answer, four unique answer choices, integer sample counts, no duplicate tasks, and 200 unique generated items per family.
- Data-package tests: PASS. Generator-module, mixed-mode, D0, error-bank, final acceptance and exhaustion tests: PASS on workflow run #53180195381 (head `892f9b1a21de83858e4e161528e9d36d9913795b`).
- Final acceptance: 40/40 families passed; 200/200 unique sampled tasks per family; zero candidate and generated-option defects; correct answer-position spread within the configured limit.
- Exhaustion simulation: 40/40 families support 4,500 unique tasks (30 × 150); mixed capacity 690,004; mixed unique stream 4,500/4,500; no `PARAMETER_SPACE_EXHAUSTED`.
- The new data package remains excluded from the fixed D0 diagnostic. No change to `tu-academic-test-data-v1` or `minimumDataSchema: 1`.
- These are structural, semantic-capacity and contract checks; they do not establish psychometric calibration, external exam equivalence, or a validated difficulty scale. No iPhone Safari manual acceptance is claimed.


## Wave 3 — Algebra package B (v0.4.108)
- Added four algebra families: `fraction-operations`, `linear-equations`, `power-laws`, `linear-inequalities`.
- Each family has 1,500 unique semantic tasks at each of three levels (4,500 per family); wording variants are not counted as separate semantic tasks.
- Level progression is based on mathematical construct: fraction-of-whole → recover-whole → nested fractions; one-step → two-step → variables on both sides; direct arithmetic with powers → product rule → power-of-power plus quotient; single strict bound → scaled inclusive bound → compound interval.
- Added family-specific misconception feedback and routed it into the app's existing wrong-answer remediation path.
- Integrated into direct family selection, mixed practice, provider API, service-worker cache, CI tests, final acceptance and exhaustion audit. Active family count: 44.
- Dedicated tests verify 1,500 semantic tasks per level, zero cross-level semantic overlap, 4 distinct answer choices, independently recomputed answers, generated answer positions and remediation feedback.
- CI workflow run #53186270730: PASS on head `77dbd080eb70f3e8428cc8718f124b7d5046afe9`. Data package, algebra package, generator module, mixed mode, D0, error bank, final acceptance and exhaustion checks all passed.
- Final acceptance: 44/44 families passed; mixed capacity 708,004; 4,500/4,500 unique mixed tasks issued.
- Exhaustion simulation: 44/44 families passed the 4,500-task / 30-day target; no exhaustion; mixed stream 4,500/4,500 unique.
- No changes to `tu-academic-test-data-v1` or `minimumDataSchema: 1`.
- Structural capacity and progression checks do not establish psychometric calibration, external exam equivalence or empirically validated difficulty. No manual iPhone Safari acceptance is claimed.


## Wave 3 — v0.4.109 dice probability construct audit

- Replaced the previous L3 repeated-maximum-roll task with a two-event intersection over ordered pairs from two fair dice: the sum must be divisible by a selected divisor AND at least one die must meet a selected threshold.
- Progression now separates L1 one-die threshold counting, L2 exact-sum counting over ordered two-die outcomes, and L3 a conjunction/intersection of two events.
- Added independent enumeration tests for every generated L1/L2/L3 item, four-option uniqueness and exact cross-level semantic overlap checks.
- Dedicated tests passed in CI workflow #53188858694 on code head `265581f09720a22498224c43d966cdc43081992f`; all workflow steps succeeded.
- Full final acceptance and exhaustion audits on that head: 44/44 families passed; mixed capacity 707,815; 4,500/4,500 unique mixed tasks issued; no family exhaustion at 4,500 tasks per 30 days.
- App and service-worker metadata advanced to v0.4.109 after that CI run; a new CI run is required to validate the metadata-updated head.
- Storage key `tu-academic-test-data-v1` and `minimumDataSchema: 1` unchanged. No psychometric calibration or iPhone Safari acceptance is claimed.


## Wave 3 — v0.4.110 data package B

- Added four new data-literacy families: `histogram`, `box-plot`, `scatter-correlation`, `stacked-composition`.
- Each family is designed for 1,500 semantic tasks at each of three levels; candidate capacity and uniqueness are enforced by the family test.
- All four render SVG directly from the same parameter values used by the answer calculation.
- Added independent checks for histogram frequencies/cumulative median class, five-number box-plot calculations, Pearson direction/strength and outlier residuals, and stacked-composition shares/differences.
- Added misconception-based distractors, difficulty ranks, issue journal and provider API integration.
- Added the four families to the official data block, mixed mode, final acceptance and exhaustion audit.
- This package expands the active family target from 44 to 48. CI validation is pending on the current head.
- Storage key `tu-academic-test-data-v1` and schema v1 unchanged.


## Wave 3 — v0.4.111 data package C (validation pending)

- Added `conditional-share`: 2×2 contingency tables, within-row vs within-column shares and percentage-point comparisons.
- Added `table-missing`: restore missing values, derive percentages and calculate a mean after reconstruction.
- Added `index-numbers`: base-year index 100, index-to-value, value-to-index and index-point changes.
- Added `map-reading`: scale-based straight-line distance, compass direction and grid rectangle area.
- SVG tables, index charts and grid maps are generated from the same parameters used by answer calculations.
- Added family-level tests for 1,500 tasks per level, answer recomputation, SVG/data correspondence, option uniqueness and cross-level overlap.
- Integrated four families into the data block, mixed mode, portable provider API, final acceptance and exhaustion audit. Active target is now 52 families.
- CI and the 52-family final acceptance/exhaustion audit are pending.
- Storage key `tu-academic-test-data-v1` and schema v1 unchanged.


## Wave 3 — v0.4.112 algebra package C (validation pending)

- Added four algebra families: `quadratic-equation`, `powers-roots`, `compound-interest`, and `age-system`.
- Existing `linear-equations` and `fraction-operations` remain in algebra package B; no existing accepted family was rewritten.
- Each new family targets 1,500 semantic tasks at each of three levels (4,500 per family).
- Tests independently recalculate quadratic roots/discriminants, power/root identities, simple vs compound interest and age-system solutions.
- Integrated into the portable generator API, official mathematics block, mixed mode, final acceptance and exhaustion audit.
- Active target: 56 families. CI and full 56-family audits pending.
- Storage key `tu-academic-test-data-v1` and schema v1 unchanged.

## Wave 3 — v0.4.114 spatial reasoning and answer-format contract (CI validation pending)

- Added five spatial families: `views`, `cube-rolling`, `painted-cube`, `hidden-figure`, and `coordinate-geometry`.
- `cube-rolling` now renders a six-face cross-shaped cube net. Each roll step is numbered on the SVG and connected in sequence; the question no longer exposes the path as a text-only direction string.
- Added shared `answer-format.js` at the application generation boundary. Direct tasks, mixed-mode tasks, and error-review retries pass through the same formatter.
- Numeric scalar options (including matching units and percentages) and coordinate-pair options use one precision per question, selected from the greatest precision present among the four options. Integer distractors are padded to that precision. Exact fractions and symbolic/text answers are preserved rather than converted to approximate decimals.
- Added permanent CI checks across every active provider family and level, including post-format option uniqueness, answer membership, scalar/coordinate precision, exact fraction preservation, and static assertions that mixed mode and retry mode use the shared formatter.
- The final acceptance sampler now audits formatted options as displayed by the app. Storage key `tu-academic-test-data-v1` and schema `minimumDataSchema: 1` are unchanged.
- Validation: pending current-head CI and full 61-family final-acceptance/exhaustion audit.

### Point 6 reporting requirement — dedicated acceptance row

| Control | Implementation | Permanent verification |
|---|---|---|
| **Global answer-format contract** | Implemented for all active families, direct mode, mixed mode, and error-review retries; one numeric precision per four-option task; exact fractions preserved. | `answer-format-tests.js` and `mixed-mode-tests.js` PASS; the 61-family acceptance and exhaustion audit subsequently completed PASS in CI run #53207280543. |

## Wave 3 — Point 6 final acceptance snapshot (v0.4.114)

| Metric | Result |
|---|---:|
| Active families (all providers) | 61 |
| Families passing final acceptance | 61 / 61 |
| Semantic capacity, summed across families | 784,315 |
| Smallest / largest family capacity | 4,500 / 95,040 |
| Families below the 4,500 target | 0 |
| Acceptance sample | 200 per family |
| Sampled tasks / unique semantic tasks | 12,200 / 12,200 |
| Candidate option/key defects | 0 |
| Generated option/key defects | 0 |
| Generated acceptance tasks | 12,200 |
| Correct-answer positions (A/B/C/D) | 3,050 / 3,050 / 3,050 / 3,050 |
| Exhaustion simulation per family | 61 / 61 passed; 4,500 unique issues each |
| Mixed-stream exhaustion simulation | 4,500 issued / 4,500 unique; no exhaustion |
| Global answer-format CI contract | PASS — separate control row below |

**Position methodology:** the final-acceptance table uses a balanced deterministic audit sample to check all four answer positions equally. Runtime generation shuffles answer options uniformly at random; the balanced table is not a claim that every runtime batch has exactly 25% per position.

**CI evidence:** GitHub Actions run [#53207280543](https://github.com/vildejuri30-oss/tu-academic-test/actions/runs/53207280543), commit `52c5df35765df587012a52bbc70abf91b72b899a`, completed successfully. All 13 test/audit scripts passed, including spatial SVG checks, answer formatting, mixed mode, final acceptance, and exhaustion.

### Dedicated answer-format acceptance row

| Control | Result |
|---|---|
| Shared formatting layer | `answer-format.js` |
| PWA integration | Direct, mixed, and error-review retry paths use the shared formatter |
| Numeric display | One precision across all four numeric options within each question; units retained |
| Exact values | Fractions and symbolic/text answers remain exact |
| Cross-family test | `answer-format-tests.js`: 61 families × 3 levels × 3 candidates = 549 candidate cases; PASS |
| Permanent CI enforcement | PASS — `answer-format-tests.js` plus mixed-mode integration assertions |

**Scope note:** the successful CI run is on code commit `52c5df3`; subsequent branch commits only updated the acceptance report. The current branch head is `dabe8ca65518bc0c0ce39c2436bcebb0068326b5`. No merge to `main` and no publication were performed; external acceptance remains the gate.
