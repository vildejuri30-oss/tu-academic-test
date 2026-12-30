TÜ Academic Test — PWA v0.4.0

Architecture
- Parametric generation only. Tasks are assembled at issue time by generator.js.
- No prewritten question bank is bundled or accumulated.
- Persistent learner data remains in localStorage key tu-academic-test-data-v1.
- The generator journal stores issued parameter hashes; attempts and error records are learner data.
- The service worker manages app-shell cache only and never clears learner localStorage.
- Updates are manual: open System and press “Проверить и обновить”.

M03 generator families
Existing: shape sequences, rotation, reflection, element counting, odd-one-out.
Added: 3×3 matrices, transformation analogies, feature sequences, paper folding, symmetry, underdetermined patterns.

Wave 1 curriculum generator is integrated from curriculum-generator.js: percentages, reverse percentages, percent changes, sequential percentages, ratios, mixtures, scale, motion (meeting / catch-up / river), average speed, joint work, numeric sequences and odd-term sequences. Wave 2 is integrated from advanced-generator.js: divisibility/LCM/GCD/remainders, ball/coin/dice probability, grid areas with rectangular/triangular cutouts, bar/line/pie charts, graph assertions, syllogisms, solver-validated matching and ordering.

Language templates are integrated from language-generator.js: Estonian case forms are generated from noun paradigms and sentence roles (nominative, genitive, partitive, plus inessive/elative at level 3); numerals are composed algorithmically. M03 also includes generated cube nets, opposite-face identification, impossible-cube choices and composite triangle/rectangle counting. See TEMPLATE_CATALOG.md for parameter capacities and Estonian examples.

Quality checks
- Each family/level is enumerated from parameter templates and hashed.
- Each current family/level has at least 150 parameter combinations.
- Four answer choices are validated to contain exactly one correct value.
- Issued-task hashes are checked against the learner journal before issue.
- Matrix/analogy rule-prediction selection is stored separately as conceptError metadata.

Limitations / next work
- Matrix and analogy tasks use visible rule transformations and require an independent expert review before exam-grade use.
- The current generator families pass structural checks, but mathematical/linguistic examples and visual rendering still need on-device review before exam-grade acceptance.
- Wave 1 arithmetic templates now include weighted mixtures and odd-one-out number sequences. Fractional arithmetic is restricted to simple reduced fractions in probability tasks; percentage outputs are constrained to integer results. All current wave-1 templates have been structurally checked.
- Paper-fold answer diagrams reflect cut coordinates across one or two orthogonal folds. They are a constrained 2D model, not a full 3D origami simulator.
- Cube-net validity uses 3D face-normal propagation over generated hexominoes; the accepted net set is validated by six unique face normals.
- Feature-sequence templates now show rotation, fill-state, and combined progression with SVG answer options.
- Symmetry tasks use regular polygon/shape templates with explicit axis-count mappings.
- Calibrate “cannot determine” frequency to approximately 1/15 in mixed mode.
- Full interactive SVG answer renderings and complete Estonian glossary remain future work.

Deployment
Upload all files to the repository root on GitHub Pages (HTTPS).
Never upload exported learner JSON backups to this public repository.


Practice continues across batches without returning to the menu. Technical audit and per-level capacities: see AUDIT_REPORT.md. Template examples: see TEMPLATE_CATALOG.md.
