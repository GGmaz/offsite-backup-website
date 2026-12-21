---
name: verify
description: Verify Offsite Backup website changes with targeted local checks or a full release regression run.
---

Use the requested scope or inspect staged, unstaged and untracked files. With no target or diff, run a baseline Astro check and label its limits. Use the Node version in `.nvmrc` from the repository root.

- For documentation, inspect links and instructions and run `git diff --check`. Validate changed skills separately.
- For source changes run `npm run check`. Compare localized changes using `../i18n-check/SKILL.md`.
- For layout, navigation or pricing select relevant cases with `npm test -- tests/site.spec.ts -g "<pattern>"`. Inspect affected pages on desktop and phone.
- For forms run `npm test -- tests/contact.spec.ts` using existing mocks. Include site tests for inquiry links. Never send live inquiries during verification.
- For export changes run `npm run test:pages` and inspect generated routes and assets. Full release checks include Astro checks, export tests, a fresh build and the entire `npm test` suite.

Before production browser checks build current sources with `npm run build`. This rewrites tracked root files and removes stale exports. Prefer an isolated copy of the current tree for verification alone. Inspect status and `.pages-files.json` first, preserve unrelated work and review any resulting diff. Use a free local port via `PLAYWRIGHT_BASE_URL` to avoid reusing an unrelated server. For performance checks run `npm run audit` against a fresh production preview on port 4321.

Report scope, failures, skipped checks and unexpected file changes briefly. Do not stage, commit or publish.
