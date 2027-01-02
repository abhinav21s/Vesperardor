# Vesperardor — Progress tracker

## Current state

**Stage 08 · In progress · 2027-01-02.** [Descent](../../reviews/stage-08/README.md) connects the existing gate and overlook. The user approved Stage 07 with temporary guardian and flying dragon studies. Stages 03 and 04 remain open. No Stage 09 work.

## Previous state

**Stages 05 and 06 · Ready for review · 2027-01-02.** [Mounted pair](../../reviews/stage-05/README.md) · [Citizen Kit](../../reviews/stage-06/README.md) · [Tracker](../../reviews/STAGE-TRACKER.md). Stage 02 remains in review. Stages 03 and 04 remain open.

## Milestone status

| Phase | State | Next evidence |
|---|---|---|
| 0 — Preproduction | Scale study ready for review | Concept/scale/asset availability review |
| 1 — Engine foundation | Prototype tested | Extend resource and fallback tests |
| 2 — Navigation/streaming | Connected route and fork tested | Network streaming, eviction and device tests |
| 3 — Entrance vertical slice | Exterior and animation study in review | Actual walkthrough and measured profile |
| 4 — Population/creatures | Eight-person kit and mounted pair in review | Rig/animation and performance review |
| 5 — Living city | Traversable study | Complete side streets and performances |
| 6 — Sanctuary/temple/palace | Traversable study | Visual/functional review |
| 7 — Hidden world/return | Both paths and return in review | Creature, lake and skyline review |
| 8 — Release/refinement | Not started | Test matrix, provenance, profile, deployment |

## Next action

Review the [mounted Varkhen](../../reviews/stage-05/mounted-blender.png) and [eight portraits](../../reviews/stage-06/portraits.md) before expanding the cast. Confirm the [Stage 02 material board](../../reviews/stage-02/materials.md) before resuming the skipped guardian and flying dragon stages.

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


## 2027-01-01 · Connected city and hidden route · development review

[Brief](../step-impl.md) · [D-016](DECISIONS.md) · [Asset sources](ASSET-INVENTORY.md) · [Review directory](../review/)

- Changed README, docs 03 and 07, these three planning logs, .gitignore, package.json and lock, tools/{sculpt.mjs,import-stone.py,stone.mjs}, public/{weaver,gardener,varkhen,aetherwing,elder}.glb, public/stone, src/{geography,geology,districts,terraces,exterior,route,study,surface}.ts, src/{city,world,cast,fire,lake,elements}.tsx, tests/{core.test,world.spec}.ts and docs/review JPGs. The user's changes to step-impl remain intact.
- The [approach](../review/approach.jpg) and [gate](../review/court.jpg) now use a simplified scanned cliff, structural pillars and animated fire. Compared against the [concept](../review/concept.webp), the entrance has stronger surface detail and scale. Repaired quantization overflow and daylight behind the statues. The [descent](../review/descent.jpg) has changing widths, arches, inscriptions, relief and torchlight. The guardians still have stiff hands, simplified faces and matching silhouettes.
- The [overlook](../review/overlook.jpg) and [street](../review/street.jpg) lead under a crossing to the [market](../review/marketplace.jpg), [home](../review/sitting-room.jpg), [recreation](../review/recreation.jpg), [workshops](../review/artisans.jpg), [crops](../review/gardens.jpg) and [transport](../review/transportation.jpg). Corrected the arm joint offset and broken irrigation surface after the first captures. The public spine still looks too straight. Facade lighting, foliage, faces, hand contact, rider seating and motion loops need closer work.
- The [nesting grounds](../review/dragon-sanctuary.jpg), [temple](../review/ancient-temple.jpg), [throne hall](../review/royal-palace.jpg) and [council](../review/council.jpg) precede the [secret chamber](../review/secret-chamber.jpg). The [left](../review/forbidden-passages.jpg) and [right](../review/ruin-gallery.jpg) galleries merge in the [Forgotten Realm](../review/forgotten-realm.jpg). A physical [lake bend](../review/lake-bend.jpg) and [ascent](../review/ascent.jpg) lead to the [balcony](../review/final-overlook.jpg). Moved the cliff that blocked the final view. Palace rooms, civic activity, species diversity, vistas, age variation, tree and water effects are preliminary. Some adjoining spaces are views only.
- Headless Edge 159 on Windows via ANGLE Intel UHD Graphics D3D11. Local cold preview transfer 4,097,126 B in the full browser run. Low preset at route distance 92, 585 × 351 drawing buffer, last 240 intervals averaged 9.95 ms, p95 13.3 ms, 34 calls, 258,262 triangles, 51 geometries and 24 textures. Medium route samples exceeded the 16.7 ms desktop target in several areas, including 40.8 ms at the market. These rolling intervals include movement and construction. No GPU timings, memory bytes, sustained load, mobile hardware, Firefox, Safari, audio listening or high-preset assessment.
- Remaining production work includes hero model and material passes, regional rooms and side lanes, lightmaps, real district file streaming, animation cleanup, original soundtrack and ambient sound. The existing wind is unchanged. No visual signoff or deployment.
- Verification passed npm run lint, npm test (12/12), npm run build including strict TypeScript, and npm run e2e -- --reporter=line (5/5 in 2 minutes). Vite flagged the roughly 1.23 MB minified JS bundle. After the full run, the new static vertex check caught a council table corner at the lowest eye height. Narrowed the exit earlier, moved intersecting pillars, supported the lake ruins and adjusted the Elder pose and waterfall ledge. Repeated lint, unit tests, build and the affected connected browser test with a lowest-height council return (1/1, 55 seconds). The final market p95 was 37.2 ms, the council 16.5 ms, the lake bend 19.4 ms and the balcony 16.6 ms. The vertex and floor checks do not establish complete triangle-level or moving-actor clearance.
- 29 review JPGs cover the intro, near and distant views, height/drag and horizontal travel, districts, both branches and the return. The browser checks also cover stopping, rapid reversal, reduced motion, wheel, simulated touch, skip, retries and context loss. See the [Elder](../review/elder.jpg) and [lake exit](../review/return-passage.jpg). Further refine limb placement, tree crown detail, distant rock seams and the visible masonry around the return. git diff --check excludes the user-edited brief.

## 2027-01-01 · ARC-01 · Standalone Blender column

- [D-017](DECISIONS.md) and [asset record](ASSET-INVENTORY.md) cover the new [Blender file](../../art/temple/Ancient%20Basalt%20Pillar.blend), [GLB](../../public/stone/ancient-basalt-pillar.glb), [authoring script](../../tools/pillar.py) and [validation script](../../tools/check-pillar.py). Preserved the startup scene. Left the new scene framed in [Blender material preview](../review/pillar-workspace.png).
- Repaired tangent export by triangulating the evaluated meshes. Replaced an incomplete material output group with the built-in Blender glTF group after the first import test. The separate Blender 5.3.1 process then successfully imported all 23 components, 40,480 triangles, six embedded images, UVs, normals and tangents. Verified the base at zero and top at 12 m. glTF Transform read the attributes with finite values. Ruff passed for both scripts.
- Reviewed the reimported [portrait](../review/pillar-portrait.png), [wing relief](../review/pillar-capital.png) and [plinth](../review/pillar-base.png). Added UV coordinates to the chip cutters to carry the basalt grain onto the exposed faces. These are studio renders of the exported asset.
- Only the standalone asset was requested. No web runtime changes or browser performance measurements. Next, derive a lower-detail instancing variant and test clearance and draw cost at temple scale before replacing the current prototype.

## 2027-01-02 · Stage 00 · Ready for review

- Audited all shared and district specs, all four reference images, local runtime, routes, hardware and assets. [Report](../../reviews/stage-00/README.md), 34 current Edge frames, [test output](../../reviews/stage-00/checks.txt), [MCP scene](../../reviews/stage-00/blender.txt) and [material viewport](../../reviews/stage-00/blender.png) accompany the tracker, D-018 and inventory update. Existing docs/review deletions left untouched.
- Isolated local run passed lint, 12 unit tests, strict production build with large chunk warning, five browser tests and an additional position check. Windows Edge 159 on Intel UHD, 4,097,180 B local transfer. Low stationary street 585 × 351 p95 8.1 ms, 34 calls, 258,262 triangles. Medium residential 900 × 540 p95 28.6 ms. No GPU or memory-byte measurements.
- Verified independent street movement and physical return. At d 64, x ±5 m both views are obstructed despite passing coordinate checks. Missing production districts, hero art, full streaming, character performances, species and score are detailed in the report. Physical touch, High, cross-browser and deployed checks remain outstanding. No runtime or art edits. Waiting for review.

## 2027-01-02 · Stage 01 · Ready for review

- D-019 and TECH-01 record the Blender scale fixture, compressed delivery, sockets, district leases and three-height clearance sweep. Both five-metre overlook limits now show the avenue. See [changed files and captures](../../reviews/stage-01/README.md).
- Lint, 16 unit tests, strict build with bundle warning and seven Edge tests passed. [Logs](../../reviews/stage-01/checks.txt) include retries and route profiles. Windows Intel UHD Low street p95 10.6 ms, 36 calls, 281,974 triangles, local transfer 3,765,115 B. Medium market p95 25 ms. Production geometry, KTX2 asset validation, sustained memory and mobile checks remain open.

## 2027-01-02 · Stage 02 · Ready for review

[Editable Ashwing study, controls, evidence and limits](../../reviews/stage-02/README.md) · D-020 · ART-02. Blender 5.3.1 produced both detail levels and nine maps. Lint, strict build with chunk warning, 16 unit tests and two focused Edge tests passed. Intel UHD at 1120 × 740, four main-pass draws, near p95 27.3 ms. Physical mobile and GPU memory remain unmeasured. Awaiting material and motif approval before scaling up.

## 2027-01-02 · Stages 05 and 06 · Ready for review

- D-021 and D-022 document scope, earlier open stages and review boundaries. DRG-01 and HUM-01/02 have [editable scenes](../../art/actors/README.md), two detail levels, rigged actions and browser evidence. The avenue uses the new rider. Other district crowds await review.
- Replaced the old avenue gait whose lowest vertex dipped 14.2 cm below grade. The new production GLB samples stay about 2 mm above grade and report 0.55 mm maximum hand-to-grip joint error. Earlier checks exposed tail incursions and flattened forearms. Adjusted route, weights, reins, stirrups and skirt coverage. [Checks](../../reviews/stage-05/checks.txt).
- Ruff, ESLint, strict build with large chunk warning, 19 unit and ten focused Edge tests passed. Repeated portrait test after timing around blinks. Windows at 1120 × 740, mounted studio 17.9 ms p95, avenue 27.8 ms, eight-person activity 19.4 ms. [Video](../../reviews/stage-06/activity.webm). No physical mobile or sustained GPU profiling. Angular hair, cloth overlap and pose variation still need review. No release or mass population.

## 2027-01-02 · Stage 07 · Needs revision

[Architecture, file list, captures and metrics](../../reviews/stage-07/README.md). Built and reopened the packed gate, connected the bridge to the existing vault and checked reversible motion. 20 unit and four targeted Edge tests passed. Intel UHD wide p95 26.4 ms, recorded return 46.3 ms. The single-level gate remains resident. Replace temporary guardians and flyer, review guard motion and profile on mobile before final acceptance.

## 2027-01-02 · Stage 07 narrow-screen pass

Updated tools/gate.py, tools/pack-ashwing.mjs, src/cast.tsx, tests/gate.{test,spec}.ts, the [runtime asset](../../public/assets/gate-compact.glb), [review](../../reviews/stage-07/README.md), tracker, inventory and D-024. Blender 5.3.1 exported a lighter gate. Both detail levels passed clearance tests. Ruff, ESLint, 21 unit tests, TypeScript, Vite and the targeted Edge rotation test passed. Large bundle warning remains. Desktop Edge at 390 × 740 measured 14.5 ms p95. Stage 07 remains open pending review of the temporary assets before starting Stage 08.
