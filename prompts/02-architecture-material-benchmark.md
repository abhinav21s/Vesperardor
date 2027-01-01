# Stage 02 — Shared architecture and material benchmark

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
- [docs/02-art-direction.md](../docs/02-art-direction.md)
- [docs/04-architecture-and-buildings.md](../docs/04-architecture-and-buildings.md)
- [docs/09-technical-architecture.md](../docs/09-technical-architecture.md)
- [docs/10-performance-optimization.md](../docs/10-performance-optimization.md)
- [docs/11-asset-requirements.md](../docs/11-asset-requirements.md)
- [docs/12-quality-standards.md](../docs/12-quality-standards.md)
- [docs/districts/entrance.md](../docs/districts/entrance.md)
- [docs/districts/ember-avenue.md](../docs/districts/ember-avenue.md)
- [docs/districts/marketplace.md](../docs/districts/marketplace.md)
- Inspect [entrance](../references/01-exterior-entrance.png), [kingdom](../references/02-underground-kingdom.png), [living civilization](../references/03-living-civilization.png) for environment and culture; [approved character sheet](../references/04-character-design-reference.png) and [Character Design Standard](../docs/CHARACTER-DESIGN-STANDARD.md) are authoritative for any citizen faces, skin, hair, dress, accessories and variation. Images are references only, not runtime geometry.
- Previous prompt: [01-blender-and-runtime-foundation.md](01-blender-and-runtime-foundation.md); confirm its explicit user approval and inspect its actual review evidence in the tracker.

## Work
Build in Blender a modest but polished modular sample: individually believable weathered basalt blocks/recesses, carved arch, pillar base/capital, deep doorway, worn stair, rough stone road, bronze lantern and muted woven banner. Establish UV trim sheets and reusable PBR maps, authentic scale, edge wear, soot, stains, small relief and physically credible structural dimensions. Bronze patina, localized amber light vs cool bounce. Use references 01 and 03. Import 3D in runtime with multiple viewpoints, contact shadows and genuine parallax. Approve material library and cultural motif kit before scaling up city.

## Required acceptance evidence
Editable modules, optimized exports and material board, neutral-light closeups and actual browser near/mid/far/lateral, effects-off and map/mesh stats. No boxes with superficial stripes.

## Universal checks
- Read adjacent district specs as appropriate; preserve actual shared world coordinates, architecture, materials, scale and color. No runtime reference image pasted as 3D. No primitives claimed as finished assets.
- For art, retain editable Blender source, real optimized GLB, maps/rig/LOD/clips/provenance and actual neutral/cinematic previews. If MCP or Blender unavailable, state blockage; bpy scripts count as pending until run. Do not buy assets or use protected designs.
- Run applicable build, lint, types, tests, Blender and browser inspection. Inspect near/mid/far and lateral views, forward/back and stopped animation when applicable. Report actual measured results and device, or mark checks not tested. Never fabricate screenshots or benchmarks.
- Save genuine screenshots/videos and report paths in reviews/stage-02/ (or documented existing equivalent); update progress, decisions, inventory and tracker with Ready for review, Needs revision or Blocked. State incomplete features, bugs and temporary assets.

## STOP — approval gate
Present actual changes, evidence, tests and limitations; ask: **Do you approve this stage, or what should I refine?** Do not self-approve, start the next file or auto-deploy. Refine this stage until user explicitly approves. Record the approval and date/feedback in tracker, then wait for next instruction.
Next only after user approval: [03-guardian-statues.md](03-guardian-statues.md).
