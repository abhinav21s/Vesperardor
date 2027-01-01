# Stage 00 — Audit and align existing project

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
- First checkpoint; audit before editing; no prior approval required.

## Work
Read every original district specification. Inspect repository, current runtime/routes, existing code/assets and any deployed/local scene; run if available, capture real screenshots of approach, gate, tunnel and street. Compare with all three references and identify prototype-quality geometry, repetitive shapes, lighting, missing animation, sound, navigation and districts. Check Blender MCP connectivity through available tools, inspect actual machine and Blender non-destructively; do not overwrite user scene. Map each original requirement to planned stage; prioritize assets and define world coordinates/sockets, staffing/tool limits, reuse vs replace. Propose a concrete production plan, not a new implementation.

## Required acceptance evidence
Current-state screenshots if available, actual vs unverified status, 15-district matrix, proposed asset tree, visual gap analysis and stage plan. Ask for visual direction approval; no asset creation or engine rewrite.

## Universal checks
- Read adjacent district specs as appropriate; preserve actual shared world coordinates, architecture, materials, scale and color. No runtime reference image pasted as 3D. No primitives claimed as finished assets.
- For art, retain editable Blender source, real optimized GLB, maps/rig/LOD/clips/provenance and actual neutral/cinematic previews. If MCP or Blender unavailable, state blockage; bpy scripts count as pending until run. Do not buy assets or use protected designs.
- Run applicable build, lint, types, tests, Blender and browser inspection. Inspect near/mid/far and lateral views, forward/back and stopped animation when applicable. Report actual measured results and device, or mark checks not tested. Never fabricate screenshots or benchmarks.
- Save genuine screenshots/videos and report paths in reviews/stage-00/ (or documented existing equivalent); update progress, decisions, inventory and tracker with Ready for review, Needs revision or Blocked. State incomplete features, bugs and temporary assets.

## STOP — approval gate
Present actual changes, evidence, tests and limitations; ask: **Do you approve this stage, or what should I refine?** Do not self-approve, start the next file or auto-deploy. Refine this stage until user explicitly approves. Record the approval and date/feedback in tracker, then wait for next instruction.
Next only after user approval: [01-blender-and-runtime-foundation.md](01-blender-and-runtime-foundation.md).
