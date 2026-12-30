TÜ Academic Test — PWA foundation v0.3.1

Manual update flow
- The app does not automatically activate a new service worker.
- Open System and press “Проверить и обновить”.
- The app checks GitHub Pages, downloads the new app shell, waits for installation, activates the worker, then reloads.
- If no update exists, the current app stays open.

Learner data protection
- Learner data remains in localStorage key tu-academic-test-data-v1.
- The service worker only manages the app-shell Cache Storage. It does not clear localStorage or IndexedDB.
- Old app-shell caches are removed only after the new worker activates.
- Export a backup before a major schema change or device migration.

Files: index.html, generator.js, sw.js, manifest.webmanifest, version.json, icon.svg.
Deploy all files to the repository root on GitHub Pages (HTTPS).
