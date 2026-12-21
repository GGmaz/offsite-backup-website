---
name: launch-check
description: Assess Offsite Backup website readiness before publication, including release tests, business approvals and inquiry delivery.
---

Assess the current candidate without publishing or changing external services.

1. Compare README launch dependencies with current source and approvals. Check legal identity, pricing, retention, VAT, key custody, recovery terms, FAQ and privacy wording.
2. Apply `../verify/SKILL.md` in full release mode and `../i18n-check/SKILL.md` across both locales. Reuse current evidence for identical inputs. Treat dated results in VERIFICATION.md as historical.
3. Compare origin and base with the intended domain, public/CNAME and generated Pages output. Verify both routes, assets, contact links and inquiry choices.
4. Separate mocked form behavior from verified delivery. Check available evidence of endpoint configuration, recipient verification and inbox receipt for both languages, including quarantine issues. Leave unavailable evidence unconfirmed. Live submissions require separate explicit authorization. Redact personal data.

Give a readiness verdict with blockers, missing confirmations and next actions. Mark ready only when required checks and approvals have current evidence.
