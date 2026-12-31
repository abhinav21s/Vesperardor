# 11 — Asset production and provenance

The final experience depends on professionally authored, consistent art. A coding agent may create a useful blockout or technical foundation, but a box-shaped dragon, generic primitive city or image backdrop does not meet the final visual standard. If a production asset cannot be produced or sourced with authorization, mark it missing and keep its proxy explicitly temporary. Do not disguise missing assets with darkness or fog.

## Art pipeline

1. Approve original concept art / silhouettes and material studies, including common human scale references and dragon species lineup.
2. Block out district spaces and routes at real scale; verify camera clearance, visibility and scene composition.
3. Model high-quality architecture and hero assets in Blender. Retopologize appropriately, optimize topology and UVs, bake high-poly details, establish lightmap UVs and shared materials.
4. Model human and dragon variants, rig/skeleton, weight paint, create animation clips and attachment sockets; check neutral and moving poses.
5. Create PBR base-color, normal, roughness, metallic and AO maps; use consistent calibrated values and texel density. Avoid baked highlights in base-color maps unless deliberately authored for a specific technique.
6. Author baked illumination/occlusion and district-specific atmosphere. Validate under target renderer, not only Blender.
7. Export GLB with named meshes, nodes, materials, animations, stable pivots, world-scale conventions, bounds, LOD and proxies. Preserve material/animation semantics during compression.
8. Process with glTF Transform or equivalent, Meshopt and KTX2; validate asset loading, texture color space, animation, seam consistency and actual byte sizes. Keep original source art distinct from optimized deployment output.
9. Listen to original music/sound masters; export appropriately compressed runtime audio, loops with clean transitions and named emitter metadata.
10. Record each asset in [ASSET-INVENTORY](planning/ASSET-INVENTORY.md) with creator/source, rights, status, path, LOD/texture info, byte sizes and QA evidence. Never use unauthorized protected assets or music.

## Shared production packages

| Package | Deliverables |
|---|---|
| Architecture | Modular basalt walls, arches, pillars, doors/windows, stairs, balconies, bridges, roofs, trim, paving, railings |
| Hero monuments | Paired guardian statues, gate with animation, palace exterior and interiors, temple sculptures, Elder Drakon focal tree/ruin |
| City props | Lanterns, banners, baskets, ceramic containers, chairs, benches, shelves, rugs, tools, furnishings, original scripts |
| Markets/gardens | Fictional fruits/vegetables (whole/cut variants where needed), baskets, fabric awnings, terrace crops, irrigation, mineral flora |
| Characters | Humanoid rigged adults, elders, appropriately depicted families; varied faces, beards, hair, clothing, professions and animations |
| Creatures | All draconic species in [06](06-dragon-ecosystem.md), rig/clip/LOD/scale sheets and saddle/attachment assets |
| Transit | Creature-specific saddles, harnesses, carriage, feeding stations, stables and yards |
| Nature | Cavern meshes, geological strata, volcanic river surfaces, water, crystals, roots, vegetation and ancient tree |
| Effects | Optimized flame/lava/water/smoke/ember/dust/spore shaders and particle configurations |
| Audio | Original music cue sets/stems, atmospheric loops, environmental effects, dragon voices, footsteps, mechanism sounds |
| Technical | District manifests, collision/clearance proxies, route metadata, lightmaps, texture atlases, decoder configuration |

## Production standard

Use 1 unit = 1 meter in world/export convention; Y-up runtime; consistent material IDs, naming (e.g. district_asset_variant_lod0), pivot origins, transform application and animation clip names. Test GLB hierarchy, handedness, rig root motion (prefer in-place walk with authored route translation), origin alignment, scale, UVs and textures. Validate actual LOD quality near/mid/far. Use image concept generation only as reference or authorized source art, not as a substitute for 3D geometry where the camera moves in depth.

For each asset maintain a review state: planned, blocked, blockout, in production, imported, validated, approved. Approval requires visual inspection in the actual scene and performance review; "imported" is not "approved." Maintain rights/license evidence, permitted distribution and attribution requirements. If licensing is uncertain, do not ship.

See [02 visual](02-art-direction.md), [04 buildings](04-architecture-and-buildings.md), [05 citizens](05-citizens-and-culture.md), [06 dragons](06-dragon-ecosystem.md), [08 sound](08-music-and-sound.md), [10 budgets](10-performance-optimization.md), [inventory](planning/ASSET-INVENTORY.md).
