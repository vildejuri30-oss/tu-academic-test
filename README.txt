TÜ Academic Test PWA — Foundation v0.2.0

WHAT IS INCLUDED
- Light academic UI, responsive for iPhone.
- Navigation: Home, Modules, Tests, Statistics, System.
- Version label and manual update check.
- Service Worker update flow: new worker waits until user presses Update.
- Cache versioning; old app-shell caches are removed after activation.
- Local backup export/import (JSON).
- Initial known checkpoints M01/M02/M03 as project context, not fabricated test records.

IMPORTANT LIMITATIONS
- This is a deployable PWA foundation, not the completed learning platform.
- Real question bank, full 24-week/96-lesson content, and authoritative attempt ledger still need to be migrated.
- Local backup currently exports the app data namespace. It cannot magically reconstruct all past attempts that are not present in the app storage.
- Remote update checks work only after HTTPS deployment. Opening index.html directly from the file system does not support Service Worker.
- Do not publish a new release by overwriting files without incrementing VERSION in sw.js, APP_VERSION in index.html, and version.json.

DEPLOY
1. Create a GitHub repository for this project.
2. Upload all files from this folder to the repository root.
3. In repository Settings -> Pages, publish from main branch / root.
4. Open the resulting HTTPS address in Safari on iPhone.
5. Share -> Add to Home Screen.

RELEASE PROCESS
1. Increment version in index.html (APP_VERSION and visible label), sw.js (VERSION), version.json, and footer.
2. Update files and commit/push to the published branch.
3. On next launch or manual check, PWA downloads the new service worker.
4. User sees “Доступно обновление” and presses “Обновить”.
5. New worker activates; app reloads. Data is stored separately in localStorage and is not cleared by cache cleanup.
6. Before structural data migrations, export a JSON backup.

DATA SAFETY
- App data key: tu-academic-test-data-v1
- Export backup from Statistics or System.
- Import replaces local app data after confirmation.
- Keep a copy of the JSON backup outside the phone.
