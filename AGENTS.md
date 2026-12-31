# Repository instructions — Vesperardor

## Required workflow

- Begin every implementation session by reading [prompt.md](prompt.md), this file, [README.md](README.md), [ROADMAP.md](docs/planning/ROADMAP.md) and [PROGRESS.md](docs/planning/PROGRESS.md). Read the specifications relevant to the current task, including directly linked dependencies.
- Treat the user's latest explicit instructions as authoritative, then the project vision and non-negotiable rules here, then shared technical/art specifications, then district requirements. Document unresolved conflicts in [DECISIONS.md](docs/planning/DECISIONS.md); do not silently change scope.
- Inspect the existing repository before creating or replacing files. Preserve working features and assets. Implement the next agreed milestone, not the whole world in one pass.
- For a district, read its adjacency in [world geography](docs/03-world-geography.md), its full district document, the neighboring district descriptions at transitions, and all applicable shared systems. Reuse shared components and materials; never duplicate engines per district.
- For each task, specify scope, dependencies, expected visual result, actual assets, tests and performance impact. Make incremental, reviewable changes.
- Run relevant lint, type checks, build, unit tests, browser interaction tests and profiler captures when available. Inspect rendered scenes from near, middle and far camera positions; include reverse and horizontal movement. Distinguish verified outcomes from untested expectations.
- Update progress, decisions, asset inventory and impacted specs at the end of a session; note exact missing assets or blockers. Keep the docs synchronized with approved decisions.
- Never report a feature, animation, soundtrack, performance metric or asset as complete if it is only planned, mocked or untested.

## Non-negotiable experience rules

Vesperardor is a continuous geographically coherent underground civilization. No player avatar, visible hands, third-person character, WASD, joystick, combat, quests, inventory, health, currency system, score, survival mechanics or game HUD. Only scrolling moves the camera spatially: forward/back via vertical input; left/right via horizontal input, Shift+wheel or touch swipe. Minimal interface controls may manage sound, accessibility, fullscreen and quality; they do not teleport the visitor or introduce gameplay. Scroll up can reverse travel. Camera follows safe authored routes, including side streets and branching passages; no wall clipping. World simulation runs independently of scroll.

Every animal is dragon-inspired, including mounts, household companions, flyers, swimmers and cavern reptiles. Citizens are animated and naturally busy. Many adult men have substantial beards, black or blonde hair, loose trousers and kurta-inspired tunics; they look courageous, courteous and calm, not hostile. Women have distinctive traditional layered clothing and black/blonde hair, braided or loose, and diverse roles. The civilization is mysterious and monumental, not evil. The secret palace chamber has branching suspenseful, dragon-inhabited paths that lead to a contrasting hidden realm and a return route; no attacking the visitor, injury, jump scares or game challenges.

Use original or appropriately authorized assets and original music. No recognizable recreations of existing fictional worlds, music, characters or protected designs. Maintain a clear asset provenance record.

## Engineering and artistic guardrails

- Use a modular, static-first, typed architecture with an authored camera route graph, reusable district manifests and independent simulation; use the preferred stack in [09](docs/09-technical-architecture.md).
- Do not create a full game engine, complex NPC intelligence/physics, or backend without an approved need.
- Profile loading, memory and frame time. Stream current and nearby districts; unload safely. Cap resolution and use baked lighting, compressed assets, LOD and shared rigs.
- Build final art from deliberately authored, coherent models/materials. A primitive blockout is useful for testing scale and navigation but is not final art. No static image collage as a replacement for real nearby 3D environments.
- Respect browser audio activation restrictions. No unexpected loud autoplay, flashing or forced fullscreen. Provide reduced motion, reliable loading/error recovery and lightweight fallback.
- Artwork must be artist-directed, textured, varied and physically believable; no generic procedural city or ornamental noise. Final review follows [12](docs/12-quality-standards.md).

## Completion reporting

List changed files, what works, what was tested, real test results, known flaws, assets still missing, performance measured (or not measured), and the next milestone. Link to actual files and screenshots when available. Do not invent results.
