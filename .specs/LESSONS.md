# LESSONS - auto-maintained by scripts/lessons.py

> Machine-owned. Do NOT hand-edit. Changes are overwritten on the next `lessons.py` write.
> Canonical state lives in `.specs/lessons.json`. Edit lessons only via the script.
> promote_threshold=2 distinct features · window_days=45 · quarantine_threshold=2

## Confirmed (load these at Specify/Design)

Corroborated across multiple features. Safe to apply as guidance.

_none_

## Candidates (under observation - do NOT load as guidance yet)

Seen once or not yet corroborated. Tracked, not trusted.

### L-001 - Assert strict-schema rejection of unknown keys at the root and at each nested object level, not at a single sample path
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `content-schema` · harmful: 0
- features: bootstrap
- evidence: validation.md M07b/M07c; src/lib/content.ts:48,50; tests/unit/content.test.ts:24-28 (content-schema)
- last seen: 2026-12-02T18:53:07Z

## Quarantined (failed when applied - ignore)

A confirmed lesson that recurred alongside failure. Kept for the maintainer to review.

_none_
