TÜ Academic Test — PWA v0.4.25

Current active test scope
- 35 parametric academic test families:
  - 14 visual and spatial reasoning families (M03Generator).
  - 12 mathematics families (TUCurriculumGenerator).
  - 9 advanced reasoning, probability, data and logic families (TUAdvancedGenerator).
- Mixed mode samples only these 35 active academic families.
- Estonian-language exercises are not part of the current academic test set. The former language-generator.js source is retained in the repository as legacy material, but is no longer loaded by the app, exposed in the selector, cached by the service worker, or included in mixed mode.
- Question prompts remain in Estonian; this is distinct from testing Estonian grammar as a subject.

Architecture and learner data
- Parametric generation only. Tasks are assembled at issue time by the active generator modules.
- No prewritten question bank is bundled or accumulated.
- Persistent learner data remains in localStorage key tu-academic-test-data-v1.
- Generator journals store issued parameter hashes; attempts and error records are learner data.
- The service worker manages the app shell only and never clears learner localStorage.
- Updates are manual and require the learner to use the in-app update control.
- Data schema remains version 1; this scope correction does not reset or migrate learner records.

Active generator modules
- generator.js — 14 visual/spatial reasoning families.
- curriculum-generator.js — 12 mathematics families.
- advanced-generator.js — 9 probability, data and advanced-logic families.

Validation boundaries
- Structural and arithmetic regression checks do not replace expert review of reasoning validity, task wording, semantic uniqueness, SVG rendering, or real-device acceptance.
- The app is a preparation tool, not an official TÜ question bank or an official exam simulation.

Deployment
Upload the app-shell files to the repository root on GitHub Pages (HTTPS).
Never upload exported learner JSON backups to this public repository.
