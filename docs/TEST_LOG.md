# Resolver Lab 0.2 — 2026-12-06

- PASS: S01 exact hair
- PASS: S01 target isolation
- PASS: S01 complete source coverage
- PASS: S01 explicit approval
- PASS: source mutation blocked
- PASS: invalid subject binding blocked
- PASS: unknown extension bypass
- PASS: invalid Card blocked
- PASS: exact alias + unmatched
- PASS: unresolved export blocked
- PASS: explicit unresolved retention
- PASS: ambiguous matches not applied
- PASS: natural no match
- PASS: zero subjects
- PASS: distinct subject ownership
- PASS: complex tags rejected
- PASS: field limit no truncation
- PASS: fenced proposal accepted

Manual S01 fixture, not model output. Live Perchance, browser, catalog and C01–C12 not run.

## 2026-12-06 — User live S01 (0.2)
- PASS: native lab start, manual fixture review, target projection and review report (user supplied report).
- PASS: text inference returned parseable JSON and complete exact source coverage.
- FAIL S01-A01: global scene.environment.description bound to subject_01. Validator blocked with Invalid subject binding: scene.environment.description.
- Semantic defects: "A young woman " assigned to role rather than classification; pose/environment/time combined in one fragment. Preserve raw response below.
- PASS: user corrected proposal manually, validation passed, exported Card supplied: schemaVersion 1, protocolVersion 1.0, subject_01, classification and hair only, remaining descriptions empty. No receiver test.
```json
{
  "subjects": [
    "subject_01"
  ],
  "segments": [
    {
      "text": "A young woman ",
      "path": "role",
      "subjectId": "subject_01"
    },
    {
      "text": "with honey-blonde hair, darker roots and finely layered strands loosely gathered into a low ponytail. ",
      "path": "character.attributes.hair",
      "subjectId": "subject_01"
    },
    {
      "text": "She wears an ivory silk blouse with embroidered cuffs, ",
      "path": "outfit.attributes.description",
      "subjectId": "subject_01"
    },
    {
      "text": "standing on a snowy mountain pass at sunset. ",
      "path": "scene.environment.description",
      "subjectId": "subject_01"
    },
    {
      "text": "Franco-Belgian comic art, rich cel shading.",
      "path": "style.description",
      "subjectId": null
    }
  ]
}
```
## 0.2.1
Prompt-only revision with distinct examples; validator unchanged. 24/24 synthetic checks passed. No live AI or browser tested.
- PASS S01 exact hair
- PASS S01 target isolation
- PASS S01 complete source coverage
- PASS S01 explicit approval
- PASS source mutation blocked
- PASS invalid subject binding blocked
- PASS unknown extension bypass
- PASS invalid Card blocked
- PASS exact alias + unmatched
- PASS unresolved export blocked
- PASS explicit unresolved retention
- PASS ambiguous matches not applied
- PASS natural no match
- PASS zero subjects
- PASS distinct subject ownership
- PASS complex tags rejected
- PASS field limit no truncation
- PASS fenced proposal accepted
- PASS S01-A01 exact observed source coverage
- PASS S01-A01 exact observed AI response rejected
- PASS global binding rejects omitted ID
- PASS global binding rejects string null
- PASS all prompt examples preserve source and validate
- PASS prompt distinguishes global and subject paths
Live retest of 0.2.1 pending. Card C01–C12 remain open.
