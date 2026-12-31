# Vesperardor — Development roadmap

This roadmap is a phased implementation plan, not a claim that work has already occurred. Consult [PROGRESS](PROGRESS.md) before beginning, and update it after each verified milestone. All work must follow [AGENTS.md](../../AGENTS.md), [prompt.md](../../prompt.md) and the shared specifications.

## Phase 0 — Preproduction and risk reduction

**Status:** in progress. See [scale study](DECISIONS.md) and [evidence](PROGRESS.md). Visual approval pending.
- Confirm artistic direction, naming, geography and route layout, initial device targets, asset production strategy, audio plan and scope.
- Inventory existing authorized models, textures, animation clips and original music. Identify missing hero assets.
- Prototype camera scale in Blender/blockout, create concept references and consistent material standards.
- Define initial asset budgets and profile target devices when available.
**Gate:** approved reference sheets, route/map blockout and realistic asset pipeline. Do not claim visual approval until reviewed.

## Phase 1 — Engine foundation

- Scaffold Vite + React + TypeScript and compatible Three.js/R3F dependencies; configure strict checking/lint/test/build.
- Establish full-screen renderer, capability detection, error/recovery and minimal accessible settings.
- Implement typed world config, graph validation, district manifest and loader lifecycle, resource refcounts.
- Establish performance telemetry, conservative quality presets and independent simulation clock.
- Implement audio activation/mute foundation and original-audio placeholders clearly identified as temporary.
**Gate:** reproducible production build, actual tests, basic rendered blockout, performance counters, clean asset errors.

## Phase 2 — Scroll navigation and streaming prototype

- Connect test district meshes, main/lateral splines, transition sockets; implement arc-length interpolation and single camera authority.
- Normalize vertical, horizontal, Shift+wheel and touch input; reverse history, junctions, route clamps, reduced motion.
- Implement predictive preloading, safe readiness boundaries, cache eviction and recovery.
- Add independent sample human/creature movement (temporary if asset missing).
**Gate:** all four directions work on connected real 3D routes; stop keeps world alive; fast/reverse/failed load tests pass. See [07](../07-camera-and-navigation.md) and [10](../10-performance-optimization.md).

## Phase 3 — Polished entrance vertical slice

Implement [entrance](../districts/entrance.md) and a portion of [Ember Avenue](../districts/ember-avenue.md).
- Approved exterior volcanic approach, hero guardians, animated mountain gate, vaulted descent, city relief, recognizable palace silhouette, original sound activation/music, citizens and at least one Varkhen rider.
- Real textured modular architecture, baked lighting, far city layers, carefully composed opening and route continuity.
- Compare working scene with concept; profile cold/streamed load, p95 frame time, draw calls, resource memory and visual quality on reference devices.
**Gate:** deliberate visual benchmark, believable world activity, actual 3D depth and route quality, measured performance on named devices. If art is still blockout, do not advance as if polished.

## Phase 4 — Shared population and creature system

- Finish reusable humanoid rig variants, garments, movement/idle/work animation loops, seeded schedules and route separation.
- Implement rider attachment, draconic motion, creature LOD/animation culling, authored flight.
- Create production Varkhen, Tharok, Sylrake and Aetherwing variants, then Aquarak/Nethral/Elder Drakon per later district needs.
**Gate:** believable independently running activity, no ordinary animals, calm human expressions, rider alignment and measured animation budget.

## Phase 5 — Living city expansion

Implement [marketplace](../districts/marketplace.md), [residential](../districts/residential.md), [recreation](../districts/recreation.md), [artisans](../districts/artisans.md), [gardens](../districts/gardens.md), [transportation](../districts/transportation.md).
- Original produce ecosystem, daily life and culture, appropriate workshop and transport functions.
- Connect vertical and lateral navigation, neighboring lighting/audio, streaming boundaries and asset reuse.
**Gate:** coherent daily life, no copied/filled-in environments, all public route edges reverse safely, recognizable trade/agriculture links.

## Phase 6 — Monumental environments

Implement [dragon sanctuary](../districts/dragon-sanctuary.md), [temple](../districts/ancient-temple.md) and [palace](../districts/royal-palace.md).
- Finish dramatic sanctuary dragons and larger-scale visual hierarchy.
- Temple and palace architecture, full prescribed interiors, optional linked side routes, living attendants, shared skyline.
**Gate:** sanctuary/temple/palace emotional contrast, real interiors, safe route spacing and stable performance.

## Phase 7 — Hidden world and return

Implement [secret chamber](../districts/secret-chamber.md), [forbidden passages](../districts/forbidden-passages.md), [Forgotten Realm](../districts/forgotten-realm.md), [return passage](../districts/return-passage.md).
- Concealed opening cue, branch A/B with reverse-safe convergence, moving draconic reptiles, suspense without harm/gameplay.
- Spectacular contrasting cool-toned realm with lake, tree, primordial Elder Drakon and original audio variation.
- Physical return to actual palace courtyard/overlook, recognizable skyline and gentle closing theme.
**Gate:** complete end-to-end exploration in both directions including branches and final return; no trapped visitor or disconnected scene.

## Phase 8 — Refinement and release

- Finish all production assets, animations, original music and legal provenance; remove temporary material or explicitly defer incomplete scope.
- Profile all districts, tune quality presets, test repeated traversal, low memory, slow network and browser/device compatibility.
- Review all camera positions and motion/accessibility, polish visual effects, loading, audio and minimal controls.
- Verify complete [quality acceptance](../12-quality-standards.md). Deploy static build only after tests; document limitations and supported environments.
**Gate:** approved actual experience, report verified tests/metrics, remaining limitations transparently and asset provenance complete.

## Between milestones

Before the next milestone: inspect actual repository status, update the asset inventory, note decisions, record test evidence, and identify blockers. If scope changes, update linked specs and keep AGENTS non-negotiable rules intact unless the user explicitly changes them.

