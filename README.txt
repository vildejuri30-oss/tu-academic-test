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
Added: 3×3 matrices, transformation analogies, feature sequences, paper folding, symmetry, underdetermined patterns.\n\nWave 1 curriculum generator is integrated from curriculum-generator.js: percentages, reverse percentages, percent changes, sequential percentages, ratios, scale, motion (meeting / catch-up / river), average speed, joint work, numeric sequences. See TEMPLATE_CATALOG.md for parameter counts and three Estonian example phrasings per template.

Quality checks
- Each family/level is enumerated from parameter templates and hashed.
- Each current family/level has at least 150 parameter combinations.
- Four answer choices are validated to contain exactly one correct value.
- Issued-task hashes are checked against the learner journal before issue.
- Matrix/analogy rule-prediction selection is stored separately as conceptError metadata.

Limitations / next work
- Matrix and analogy visual logic is a first procedural implementation and requires expert content review before exam-grade use.\n- Wave 1 arithmetic templates pass structural option validation, but need a separate mathematical-content audit and level calibration before exam-grade use.
- Paper-fold answer diagrams use a constrained fold/cut parameter model; broaden geometric simulation before claiming full spatial-folding coverage.
- Feature-sequence templates emphasize rotation and feature-state combinations; independent multi-feature progression needs further refinement.
- Symmetry counts for compound figures need formal geometric validation.
- Calibrate “cannot determine” frequency to approximately 1/15 in mixed mode.
- Full interactive SVG answer renderings and complete Estonian glossary remain future work.

Deployment
Upload all files to the repository root on GitHub Pages (HTTPS).
Never upload exported learner JSON backups to this public repository.
