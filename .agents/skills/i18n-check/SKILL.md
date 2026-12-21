---
name: i18n-check
description: Review Serbian Latin and English parity in Offsite Backup copy, package terms, navigation and inquiry flows.
---

Compare requested sections or both complete locales by default. Review without editing unless asked.

- Match `src/content/sr.ts` and `src/content/en.ts` by meaning and keys against `src/content/types.ts`. Run `npm run check` with the project Node version for structural checks.
- Cross-check prices, capacities, setup, recovery fees and feature flags against `src/content/packages.ts`. Compare retention, units, exceptions, FAQ and contact details separately. Preserve natural local phrasing and number formats.
- Check Serbian Latin diacritics, untranslated strings, placeholders, hardcoded component text, accessible names, validation messages, errors and success states.
- For rendered checks use a current local preview of `/` and `/en/` under the configured base. Check language switching, document language, mobile wrapping, CTA destinations and selected inquiry options. Use mocked submissions only.

Report mismatches by file and key or route, with impact and suggested correction. Separate source findings from rendered checks and flag missing business decisions.
