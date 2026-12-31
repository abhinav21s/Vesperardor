# Vesperardor — Progress tracker

## Current state

**Working scale prototype, 2027-01-01.** Phase 0 remains open for art review. Foundation and navigation work below exercises the blockout under the first-session instructions. No production asset approvals or deployment.

## Milestone status

| Phase | State | Next evidence |
|---|---|---|
| 0 — Preproduction | Scale study ready for review | Concept/scale/asset availability review |
| 1 — Engine foundation | Prototype tested | Extend resource and fallback tests |
| 2 — Navigation/streaming | Two-chunk prototype tested | Curved junctions, eviction and device tests |
| 3 — Entrance vertical slice | Exterior and animation study in review | Actual walkthrough and measured profile |
| 4 — Population/creatures | Not started | Rig/animation and performance review |
| 5 — Living city | Not started | Connected district walk-through |
| 6 — Sanctuary/temple/palace | Not started | Visual/functional review |
| 7 — Hidden world/return | Not started | Two branch test and complete return |
| 8 — Release/refinement | Not started | Test matrix, provenance, profile, deployment |

## Next action

Review the scale and framing sheet below, refine the guardian silhouettes, approve material swatches and model turnarounds, then validate the first Blender-to-compressed-GLB export in place. Keep the polished slice gate open.

## Work log template (append per milestone/session)

- Date and phase:
- Scope and affected specs:
- Changed files / commit (if present):
- Actual implemented behavior:
- Assets created/imported, rights and inventory entries:
- Commands executed and actual outcomes:
- Visual review evidence (views, video/screenshots):
- Browser/device and actual measurements (p95 frametime, transfer, resolution, draw calls, memory estimates):
- Failed tests / untested cases / known flaws:
- Blockers and temporary proxies:
- Decisions recorded:
- Next action:
- Status: planned / in progress / blocked / verified / approved.

## Open dependencies

- Original architecture concept/model pipeline and hero guardian/gate assets.
- Citizens with appropriate traditional garments, rigs, natural expressions and animation loops.
- Original draconic creature designs, rigs, animations, saddle/rider linkage.
- Original score and sound effects.
- Real reference-device/browser tests and profiling.
- Exact authored world transforms, route graph, shader/material pipeline and static deployment configuration.

See [ASSET-INVENTORY](ASSET-INVENTORY.md), [DECISIONS](DECISIONS.md), [quality standards](../12-quality-standards.md).

## 2027-01-01 · Threshold scale review · in progress

[Plan and route sketch](DECISIONS.md) · [temporary assets](ASSET-INVENTORY.md) · [entrance](../districts/entrance.md) · [avenue](../districts/ember-avenue.md)

| Shot | Review observation |
|---|---|
| [Approach](../review/approach.jpg) | Rib spacing reads in depth. Both statues appear immediately. Delay the reveal in the final tunnel. |
| [Court](../review/court.jpg) | Bronze disk centers the view. Guardian crowns crop near the camera. Test an earlier upward cue. |
| [Overlook](../review/overlook.jpg) and [west](../review/west.jpg) | Palace stays on axis from center, parapets shift against skyline. Repeated facades and ceiling need authored geology and variation. |
| [Street](../review/street.jpg) and [reverse](../review/reverse.jpg) | Scale figures use separate lanes. Geometry slides without joint animation. Gate closes behind a safe reverse crossing. |

Changed files include root index.html, package.json and lock, .gitignore, tsconfig.json, Vite, Playwright and ESLint configs, src/{main.tsx,style.css,route.ts,stream.ts,world.tsx,study.ts,wind.ts}, public/{entrance.json,ember-avenue.json,threshold.jpg}, tests/{core.test.ts,world.spec.ts}, six review frames, README and all four planning logs. No Git metadata present.

- Node 22.18.0. npm install succeeded after restricted network failure. npm run lint passed. npm test passed 6/6 after fixing duplicate reference validation. Tests cover graph, layout files, units, branches, sampled eye line and lane bounds, shared lease disposal. Clearance checks use simplified envelopes.
- npm run build passed strict TypeScript and Vite. One large JS chunk warning, 1,127.52 kB minified, 315.73 kB gzip. npm run e2e -- --reporter=line passed 2/2 in 35.3 s against preview. Verified wheel, Shift, both touch axes via emulation, stop for 10.1 seconds with advancing world clock, resume, reverse, low quality, reduced motion control, activation/mute UI, resize, simulated context loss and 503 hold/retry. Replaced fallback image with clean canvas capture after the run. No listening test.
- Headless Edge 159 on Windows, ANGLE Intel UHD Graphics 0x46A3 D3D11, local cold preview transfer 318,501 B via Resource Timing. Low at street, 900 × 540 CSS, 585 × 351 buffer. Last 240 frame intervals while stationary averaged 6.95 ms, p95 7.30 ms, 18 calls, 20,108 triangles, 25 geometries, zero texture objects, two active chunks. CPU-side frame intervals only. No measured GPU time, memory bytes, cache profile, sustained travel benchmark or reference mobile results.
- Pending Firefox, Safari, real touch, high preset, extended memory and network stress, normal-speed video review, audio zones, persistent settings, automatic intro/skip and production art. No approval inferred. See D-012–013 for scope and limitations.

## 2027-01-01 · Camera correction · Phase 2 prototype

D-014 updates src/route.ts, src/world.tsx, src/main.tsx, src/style.css, both tests, README, navigation spec and review frames. Lateral travel now works along the entire approach and avenue. Height and mouse viewing angles adjust independently. See [look](../review/look.jpg), [west](../review/west.jpg) and [street](../review/street.jpg).

npm run lint, npm test (7/7), strict build (large JS warning) and npm run e2e (3/3 in Edge 159) passed after correcting the height counter name and return test distance. Tested reverse, lateral bounds, mouse drag, wheel modifiers and simulated touch. Low quality stationary street on Intel UHD at 585 × 351 measured 7.3 ms p95, 18 calls, 20,108 triangles and 319,123 B cold transfer. Physical touch and other browsers remain untested. Next review the wider views with production guardian and tunnel assets.

## 2027-01-01 · Real-time exterior and cast · in review

[Revised brief](../step-impl.md) · [D-015](DECISIONS.md) · [model audit](ASSET-INVENTORY.md)

- Changes include package.json and lockfile, tools/sculpt.mjs, five public GLBs and entrance.json, src/{main,world,cast,elements}.tsx, src/{route,stream,sequence,surface,study,exterior}.ts, style.css, both tests, review captures, README, specifications 01–03, 07, 12, entrance and planning logs. The user's step-impl edits remain intact.
- Compared the [reference](../review/concept.webp) with the [approach](../review/approach.jpg), [guardians](../review/court.jpg), [doorway](../review/opening.jpg), [descent](../review/descent.jpg), [overlook](../review/overlook.jpg), [side view](../review/west.jpg), [street](../review/street.jpg), [reverse](../review/reverse.jpg) and [upward view](../review/look.jpg). The disk, robed figures and causeway read at distance. Reworked cliff seams and removed a sightline to the sky through the vault. Rock profiles still repeat, guardians lack fine carving, street activity is sparse and buildings share too many details. The cinematic and explorable environment use meshes throughout.
- npm run lint, npm test (9/9), strict npm run build and npm run e2e -- --reporter=line (4/4) passed. Vite warns about a 1.21 MB minified JS chunk, 339.98 kB gzip. Checks cover model structure, passage and lane clearance, natural handoff, skip, reduced motion, separate JSON and GLB retries, context loss, sound UI, stopping and reversing, wheel, drag and emulated touch. Fixed arc length rounding and waited for damping in the drag assertion. git diff --check passed for implementation files excluding the user's CRLF brief.
- Local cold transfer 1,225,486 B. Headless Edge 159, Windows Intel UHD Graphics via D3D11, low preset stationary at route metre 92, 585 × 351 buffer. Rolling 240 frames averaged 6.94 ms, p95 7.70 ms, 12 calls, 79,396 triangles, 19 geometries and 12 textures. No full-route GPU timing or measured memory. Other browsers, physical touch and high preset unverified.
- Original orchestral take could not be saved locally by the Sound helper. No score was integrated or auditioned. Wind remains temporary. The real-time scene is unfinished. Next refine the cliff and guardian sculpts, materials, wing and walk cycles, rider attachment, district streaming and lighting before expanding beyond this slice.
