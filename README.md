# ENDY Semantic Resolver — Resolver Lab 0.2 (experimental)
2026-12-06. Isolated text-only lab; no production Studio, bridge or catalog changes.
## First Perchance test
1. Create a **new separate** generator at https://perchance.org/new, do not edit Vision or Image.
2. Replace its Lists editor with `native/lists.txt`.
3. Replace its HTML editor with `native/html.txt` (copy the entire raw file).
4. Save/reload the generator. Load S01 fixture to test the manual path. Then click Resolve with the same S01 source and Natural mode to request real AI. Check the status, raw response, and all fragment assignments. The fixture is NOT AI output.
5. Approve only after review, then export Card and save the review report. Do not send to the existing Character preset importer.
No GitHub Pages needed: the native HTML is self-contained, and Perchance supplies root.ai via its ai-text-plugin. Its script is URI-encoded to avoid Perchance interpreting bracket expressions; the readable source is in core/ and lab/.
## Local test
Open `lab/index.html` in a browser to exercise S01/manual, tags and Card bypass without AI. Run `node tests/test.cjs` for deterministic checks. No dependencies.
## Contract
Reuses the original natural-only Card 1.0 factory from Vision Card Lab experimental, blob 8fe8cb972f28ace39b5dc258c92459ddd3ff25b5, extracted before UI installation. The resolver is a browser port of PoC 0.1. Exact source coverage and known paths/IDs are validated; they do not prove semantic correctness. Preserve source, raw response, and excluded fragments in the review report. Unresolved data blocks export unless explicitly retained in additionalText. Multiple subjects require manual review; no slot mapping. Demo library is not the live catalog. Matching is a candidate only, never changes Card fields. Mixed goes to semantic classification without catalog matching. Simple Tags supports one explicitly selected subject or none; complex tags use Mixed. The first release creates new Cards or bypasses valid Cards; no merge or Apply. JSON is reserialized, data not rewritten on bypass. No automatic repair. Limit per natural field remains 1000 characters.
## Tests
18/18 synthetic checks passed in JS runtime before commit.
Perchance inference, sandbox compatibility, browser interaction and live library adapters remain untested. C01–C12 remain open. No claims of live semantic accuracy.
