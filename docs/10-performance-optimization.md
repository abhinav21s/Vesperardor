# 10 — Lightweight rendering and performance

The goal is high artistic quality without a massive game-engine build or a single download of the whole world. Measure, then optimize. Budgets here are provisional targets, not observed results or device guarantees.

## Hybrid rendering

Use real 3D for nearby streets, buildings/interiors, statues, moving people/dragons and interactive camera routes. Use simplified geometry, LOD and layered far scenery for remote buildings, distant cavern roof, geology and flyers. Distant cards/impostors must maintain believable parallax; avoid flat backgrounds that become obvious during horizontal travel. Preserve silhouettes and recognizable landmarks across LOD transitions.

## Streaming

Partition scenes by districts and, where necessary, subchunks. Include exact world bounds and entry/exit sockets. Load current chunk, predict next by direction/proximity, and preload valid lateral destinations at junctions. Hold recently visited chunks for reverse travel; evict far chunks using distance, memory budget and recency. Deduplicate dependency requests and use shared asset refcounts. Manage loading priority: structural geometry, required textures and navigable paths first; decorative extras/audio second. Never show the camera entering an unloaded region. Use tunnel turns, stairwells, gates and naturally occluded views to hide asset preparation. On fast scrolling clamp safely and show a discreet loading indicator. Cancel stale requests when possible and dispose GPU resources only when no users remain.

## Geometry and textures

Use modular reusable models, efficient topology, trim sheets, texture atlases, UVs suitable for lightmaps and texture compression. Bake stone relief with normal maps unless silhouette requires geometry. Choose LOD thresholds by projected screen size and measured performance; fade or hysteresis to avoid popping. A proposed dragon LOD budget might be 15k triangles near, 4k middle, 500 far (illustrative only, adapt to anatomy and view). Use higher detail where the camera approaches, not on unseen rear surfaces.

Use KTX2/Basis Universal where supported and choose appropriate UASTC/ETC1S quality per map; test color/normal artifacts. Prefer mostly 512–1024 textures, 2048 for hero details where justified; no universal 4K. Mipmaps, shared samplers and material libraries reduce overhead. Use Meshopt (or benchmarked Draco alternative) on GLB data. Measure decoder cost and avoid duplicated dependencies. Use GPU instancing for repeated static pillars, lanterns, baskets, produce, vegetation; combine compatible static meshes locally without destroying culling. Ordinary InstancedMesh does not automatically provide separate skeletal animation; use specialized validated approaches or shared rigs/ordinary skinned meshes within budget.

## Lighting and effects

Bake indirect illumination, ambient occlusion and static shadows where useful. Real-time lights should be limited to focal nearby lights and moving subjects. Emissive materials do not automatically light neighboring geometry; supplement with baked illumination or limited active lights. Use shadow distance caps, resolution limits and selective casters. Use cheap animated emissive textures/shaders for lava, fire, water, crystal light, banners and particles; avoid heavy volumetrics, per-object reflection probes and physics. Prefer restrained fog, mild bloom and a single consistent tone mapping. Turn expensive effects off gracefully for lower settings.

## Characters and creatures

Use shared rigs and animation clips, modular clothing/material variants, authored movement paths, deterministic timing and simple route separation. Only update relevant populations; cull offscreen skinned animation or lower update rates for distant actors while preserving time continuity on reentry. Use far LOD/impostors where acceptable. Avoid complex pathfinding, full physics and expensive AI behaviors. Keep mount/rider alignment. Limit concurrent positional audio emitters.

## Technical budgets

| Metric | Initial target / measurement |
|---|---|
| Initial app transfer | Prefer under 3 MB compressed, excluding streamed assets; measure production cold load |
| First environment | Aim 5–15 MB compressed when feasible |
| District transfer | Approx. 10–30 MB per loaded district, split if oversized |
| Frame time | 16.7 ms (60 FPS) on suitable desktop; 33.3 ms (30 FPS) reduced quality |
| Texture sizes | Mostly 512/1024px; 2048 hero selectively |
| Device pixel ratio | Cap dynamically according to preset/measured performance |
| Memory | No sustained growth after repeated forward/reverse traversals and eviction |
| Loading | No view into missing required geometry; rapid scroll remains controlled |

Record device/GPU/browser, resolution, preset, network conditions, cold/cached loads, average and p95 frame time, transfer bytes, draw calls, visible triangles, estimated texture memory, active animation actors, shader compilation spikes, JS/GC and active chunk count. Use browser performance tools and renderer statistics; set draw/triangle/actor budgets after profiling representative vertical slice, not arbitrary universal limits.

## Adaptive quality

- Low: lower render resolution, simplified shadows, fewer particles and visible actors, reduced texture LOD and atmospheric effects.
- Medium: balanced resolution, nearby shadows, moderate density and effects.
- High: higher resolution and material/LOD fidelity, richer near effects only when budget permits.
- Auto: sample sustained frame times with hysteresis/cooldown, adjust resolution first then heavier features, avoid constant toggling. Never equate a high DPI screen with a fast GPU.

Measure each preset and support a manual override. Allow visibility/movement reduction for accessibility independent of performance. Test context loss, low memory, repeated region hopping and slow network. Report actual limitations rather than promising all devices run at 60 FPS.

See [09 engineering](09-technical-architecture.md), [07 route readiness](07-camera-and-navigation.md), [11 asset pipeline](11-asset-requirements.md), [12 validation](12-quality-standards.md).
