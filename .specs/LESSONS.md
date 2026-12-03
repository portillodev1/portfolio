# LESSONS - auto-maintained by scripts/lessons.py

> Machine-owned. Do NOT hand-edit. Changes are overwritten on the next `lessons.py` write.
> Canonical state lives in `.specs/lessons.json`. Edit lessons only via the script.
> promote_threshold=2 distinct features · window_days=45 · quarantine_threshold=2

## Confirmed (load these at Specify/Design)

Corroborated across multiple features. Safe to apply as guidance.

### L-009 - Turn every confirmed Assumptions-table decision (size, spacing, typography) into an AC with an assertion; an assumption without an AC is never tested
- signal: `surviving_mutant` · recurrence: 2 feature(s) · scope: `spec-assumptions` · harmful: 0
- features: sobre, experiencia
- evidence: M6 src/components/About.astro:52 (padding-block) (spec-assumptions) (+2 more)
- last seen: 2026-12-03T03:38:08Z

## Candidates (under observation - do NOT load as guidance yet)

Seen once or not yet corroborated. Tracked, not trusted.

### L-001 - Assert strict-schema rejection of unknown keys at the root and at each nested object level, not at a single sample path
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `content-schema` · harmful: 0
- features: bootstrap
- evidence: validation.md M07b/M07c; src/lib/content.ts:48,50; tests/unit/content.test.ts:24-28 (content-schema)
- last seen: 2026-12-02T18:53:07Z

### L-002 - When an AC applies to every key of a schema block, parametrize the missing-key test over all keys instead of one representative
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `content-schema` · harmful: 0
- features: fundacao-ui
- evidence: M19 tests/unit/content.test.ts:24 (UI-09) (content-schema)
- last seen: 2026-12-02T20:29:22Z

### L-003 - Pin spec-defined microcopy literals in one test against content.json; tests that read labels from content.json cannot detect copy drift
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `content-copy` · harmful: 0
- features: fundacao-ui
- evidence: M24 tests/e2e/navbar.spec.ts:84 (UI-16) (content-copy)
- last seen: 2026-12-02T20:29:22Z

### L-004 - Touch-target checks must also run with collapsible panels open, since hidden elements are skipped
- signal: `spec_precision_gap` · recurrence: 1 feature(s) · scope: `e2e-a11y` · harmful: 0
- features: fundacao-ui
- evidence: tests/e2e/a11y.spec.ts:83 (UI-23) (e2e-a11y)
- last seen: 2026-12-02T20:29:22Z

### L-005 - Assert child-component content on the assembled page too, since unit tests of the child cannot catch wrong prop wiring or transformation in the parent
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `composition` · harmful: 0
- features: hero
- evidence: validation.md M11/M21; src/components/Hero.astro:48; tests/e2e/hero.spec.ts (HERO-08, HERO-10) (composition)
- last seen: 2026-12-02T21:10:32Z

### L-006 - Cover each conditional rendering branch at the component layer, not only in the helper that feeds it
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `composition` · harmful: 0
- features: hero
- evidence: validation.md M04; src/components/Hero.astro:24-27 (HERO-04) (composition)
- last seen: 2026-12-02T21:10:32Z

### L-007 - When the spec says first occurrence, test with input that has more than one occurrence
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `pure-functions` · harmful: 0
- features: hero
- evidence: validation.md M01; tests/unit/heading.test.ts:5-20 (HERO-04) (pure-functions)
- last seen: 2026-12-02T21:10:32Z

### L-008 - Assert the spec-named variant of a child component, not only its visible text
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `composition` · harmful: 0
- features: hero
- evidence: validation.md M22; tests/e2e/hero.spec.ts:25 (HERO-01) (composition)
- last seen: 2026-12-02T21:10:32Z

### L-010 - When the design fixes an exact size, write the AC as an exact value and assert equality, not an upper bound
- signal: `spec_precision_gap` · recurrence: 1 feature(s) · scope: `e2e-layout` · harmful: 0
- features: sobre
- evidence: SOBRE-03 tests/e2e/sobre.spec.ts:51 (M9) (e2e-layout)
- last seen: 2026-12-03T02:59:47Z

### L-011 - When specifying a component, turn every size and gap its design handoff section fixes into an AC; a handoff value left out of the spec is never tested
- signal: `spec_precision_gap` · recurrence: 1 feature(s) · scope: `spec-design-handoff` · harmful: 0
- features: experiencia
- evidence: M16 src/components/ExperienceEntry.astro:63 (header gap 8px from docs/design/components-blocks.md) (spec-design-handoff)
- last seen: 2026-12-03T03:38:08Z

### L-012 - When an AC holds at every width, assert it at both the mobile and desktop viewports, not only the default one
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `e2e-layout` · harmful: 0
- features: experiencia
- evidence: M17b tests/e2e/experiencia.spec.ts:406 (EXP-29 only at 1440px; mobile-only border survived) (e2e-layout)
- last seen: 2026-12-03T03:45:48Z

### L-013 - When an AC shows several elements, assert toBeVisible on every one of them, not on a subset; text and class asserts pass on hidden elements
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `e2e-visibility` · harmful: 0
- features: experiencia
- evidence: V6 tests/e2e/experiencia.spec.ts:194 (EXP-16 dt without toBeVisible; dt hidden on mobile survived) (e2e-visibility)
- last seen: 2026-12-03T03:58:04Z

### L-014 - When real content has a single item, test list order and per-position ids in the composing component with at least two items
- signal: `surviving_mutant` · recurrence: 1 feature(s) · scope: `composition` · harmful: 0
- features: projetos
- evidence: validation.md M14/M15; src/components/Projects.astro:24-25; tests/unit/components/Projects.test.ts (PROJ-03, PROJ-12) (composition)
- last seen: 2026-12-03T14:49:24Z

### L-015 - Specify the observable hit-area behaviour, not the pseudo-element, and check which pseudo-elements the reused component already uses
- signal: `spec_deviation` · recurrence: 1 feature(s) · scope: `spec-css` · harmful: 0
- features: projetos
- evidence: SPEC_DEVIATION src/components/ProjectCard.astro:110-113 (PROJ-16) (spec-css)
- last seen: 2026-12-03T14:49:24Z

## Quarantined (failed when applied - ignore)

A confirmed lesson that recurred alongside failure. Kept for the maintainer to review.

_none_
