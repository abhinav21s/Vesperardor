# Stage 27 — Full art refinement, performance and QA

## Execute this stage only
Continue the existing Vesperardor repo. Read every linked file in full before implementation. Preserve prior working or approved assets; the latest user feedback and production addendum resolve conflicts. Do not silently change scope, restart, or execute another stage.

## Required reading
- [AGENTS.md](../AGENTS.md)
- [prompt.md](../prompt.md)
- [README.md](../README.md)
- [docs/PRODUCTION-ADDENDUM.md](../docs/PRODUCTION-ADDENDUM.md)
- [docs/planning/ROADMAP.md](../docs/planning/ROADMAP.md)
- [docs/planning/PROGRESS.md](../docs/planning/PROGRESS.md)
- [docs/planning/DECISIONS.md](../docs/planning/DECISIONS.md)
- [docs/planning/ASSET-INVENTORY.md](../docs/planning/ASSET-INVENTORY.md)
- [references/README.md](../references/README.md)
- [reviews/STAGE-TRACKER.md](../reviews/STAGE-TRACKER.md)
- [docs/01-project-vision.md](../docs/01-project-vision.md)
- [docs/02-art-direction.md](../docs/02-art-direction.md)
- [docs/03-world-geography.md](../docs/03-world-geography.md)
- [docs/04-architecture-and-buildings.md](../docs/04-architecture-and-buildings.md)
- [docs/05-citizens-and-culture.md](../docs/05-citizens-and-culture.md)
- [docs/06-dragon-ecosystem.md](../docs/06-dragon-ecosystem.md)
- [docs/07-camera-and-navigation.md](../docs/07-camera-and-navigation.md)
- [docs/08-music-and-sound.md](../docs/08-music-and-sound.md)
- [docs/09-technical-architecture.md](../docs/09-technical-architecture.md)
- [docs/10-performance-optimization.md](../docs/10-performance-optimization.md)
- [docs/11-asset-requirements.md](../docs/11-asset-requirements.md)
- [docs/12-quality-standards.md](../docs/12-quality-standards.md)
- Inspect [entrance](../references/01-exterior-entrance.png), [kingdom](../references/02-underground-kingdom.png), [living civilization](../references/03-living-civilization.png) for environment and culture; [approved character sheet](../references/04-character-design-reference.png) and [Character Design Standard](../docs/CHARACTER-DESIGN-STANDARD.md) are authoritative for any citizen faces, skin, hair, dress, accessories and variation. Images are references only, not runtime geometry.
- Previous prompt: [26-audio-and-animation-polish.md](26-audio-and-animation-polish.md); confirm its explicit user approval and inspect its actual review evidence in the tracker.

## Work
Read all 15 district specs and verify every program/item from earlier stages. Compare current screenshots with references and approved evidence; fix clipping, low-poly placeholders, stiff faces, seams, scale, clones, lighting saturation/crushed shadows, missing depth, navigation or audio. Test actual production build: complete forward/reverse plus both hidden branches and all lateral routes, stopped motion, scroll/touch/resize, reduced motion, sound/settings, context loss and slow/cached/cold loads. Profile reported laptop if available, otherwise name actual device; use frame-time p95, draws/triangles, active chunks/texture memory, transfer, repeated traversal. Tune stream, cache, compression, LOD, shadows, DPR, culling and adaptive settings without degrading nearby realism. Test desktop/mobile/browser combinations available; identify untested ones. Keep accessible fallback labeled.

## Required acceptance evidence
All-district checklist and before/after actual screenshots, end-to-end recorded journey, real metrics and test logs, remaining defects and provenance/status of every required feature. No fake performance claims.

## Universal checks
- Read adjacent district specs as appropriate; preserve actual shared world coordinates, architecture, materials, scale and color. No runtime reference image pasted as 3D. No primitives claimed as finished assets.
- For art, retain editable Blender source, real optimized GLB, maps/rig/LOD/clips/provenance and actual neutral/cinematic previews. If MCP or Blender unavailable, state blockage; bpy scripts count as pending until run. Do not buy assets or use protected designs.
- Run applicable build, lint, types, tests, Blender and browser inspection. Inspect near/mid/far and lateral views, forward/back and stopped animation when applicable. Report actual measured results and device, or mark checks not tested. Never fabricate screenshots or benchmarks.
- Save genuine screenshots/videos and report paths in reviews/stage-27/ (or documented existing equivalent); update progress, decisions, inventory and tracker with Ready for review, Needs revision or Blocked. State incomplete features, bugs and temporary assets.

## STOP — approval gate
Present actual changes, evidence, tests and limitations; ask: **Do you approve this stage, or what should I refine?** Do not self-approve, start the next file or auto-deploy. Refine this stage until user explicitly approves. Record the approval and date/feedback in tracker, then wait for next instruction.
Next only after user approval: [28-release-and-handoff.md](28-release-and-handoff.md).
