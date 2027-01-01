# Vesperardor — Asset inventory and production tracker

All master inventory packages are **planned**, not actual files. Do not assume an asset exists, has a license, or has been optimized. Create specific rows for actual assets and verify rights and visual/performance quality before shipping. Use [asset requirements](../11-asset-requirements.md), [performance budgets](../10-performance-optimization.md) and relevant [district specifications](../../README.md#district-specifications).

## Master inventory

| ID | Asset package | Use | Initial priority | Status |
|---|---|---|---|---|
| ENV-01 | Approach cavern rock, mineral surfaces, paving | Entrance | P0 | Planned |
| ENV-02 | Paired guardian statues with LOD | Entrance, lore motifs | P0 | Planned |
| ENV-03 | Animated monumental gate and mechanism | Entrance | P0 | Planned |
| ENV-04 | Distant skyline / cavern roof / palace silhouette | Reveal, city, final overlook | P0 | Planned |
| ARC-01 | Shared basalt modular kit: walls, arches, columns, doors/windows, paving, stairs, rails, roofs, balconies | All city districts | P0 | Planned |
| ARC-02 | Bridge, ramps, stone supports | Avenue, gardens, sanctuary, palace, secret routes | P0 | Planned |
| MAT-01 | Original stone, bronze, fabric, ceramic PBR materials, trim sheets | Shared | P0 | Planned |
| PROP-01 | Lantern, banner, basket, bench, ceramics, everyday props | Shared city | P0 | Planned |
| HUM-01 | Shared humanoid rigs, faces, wardrobe and beard/hair variants | Citizens; vertical slice | P0 | Planned |
| HUM-02 | Walk, idle, greet, sit, carry, converse, work, instrument, scholar clips | Animated citizens | P0/P1 | Planned |
| DRG-01 | Varkhen mount, rig, LOD, gait, saddle and rider clips/socket | Avenue, transit | P0 | Planned |
| DRG-02 | Tharok cargo dragon, harness, carriage | Market, transit | P1 | Planned |
| DRG-03 | Sylrake domestic dragon, rest/walk/climb clips | Homes, plaza, gardens | P1 | Planned |
| DRG-04 | Aetherwing, flight/glide/perch/stretch clips, far LOD | Reveal, sanctuary, overlook | P0/P2 | Planned |
| DRG-05 | Aquarak aquatic dragon, swim/surface clips | Gardens, hidden lake | P2/P3 | Planned |
| DRG-06 | Nethral cavern dragon, floor/wall crawl clips | Forbidden passages | P3 | Planned |
| DRG-07 | Hero Elder Drakon, breathing/head/eye motion | Forgotten Realm | P3 | Planned |
| DRG-08 | Optional Flicker drakes, miniature glide | Gardens, Forgotten Realm | P3 | Planned |
| MKT-01 | Stall, fabric canopy variants, baskets/display props | Marketplace | P1 | Planned |
| MKT-02 | Emberfruit, Moonroot, Ashberries, Crystal Melon, Flame Pepper, Cavern Pear, Golden Sporefruit, Obsidian Gourd, Lantern Blossom, Veilroot | Market and gardens | P1 | Planned |
| RES-01 | Residential wall-carved/freestanding homes, furniture, rugs, household utensils | Residential | P1 | Planned |
| REC-01 | Fountain, seating, board-game props, traditional toys, instruments, platform | Recreation | P1 | Planned |
| ART-01 | Pottery, loom, carving, jewelry, furniture, manuscript/instrument tools and props | Artisans, market | P1 | Planned |
| GRD-01 | Terrace modules, irrigation, soil, adapted plants/fungi, crop growth variants | Gardens | P1 | Planned |
| TRN-01 | Broad bays, ramps, resting/feed/water stations, saddle racks | Transport | P1 | Planned |
| SAN-01 | Natural ledges, nest sites, observation platforms, huge rocks/water | Sanctuary | P2 | Planned |
| TMP-01 | Ceremonial hall, pillars, sculptures, glyphs, murals, sacred flame | Temple | P2 | Planned |
| PAL-01 | Elevated palace exterior, towers, terraces, bridges, facade | Palace / skyline | P2 (silhouette P0) | Planned |
| PAL-02 | Throne, hall columns, ceiling, ceremonial banners and textiles | Throne hall | P2 | Planned |
| PAL-03 | Shelves, manuscripts, ladders, lamps, desks, scholarly props | Library | P2 | Planned |
| PAL-04 | Council table, original maps, seating; historical artworks/artifacts | Council/gallery | P2 | Planned |
| PAL-05 | Palace gardens, water, seating, balcony and courtyard | Palace/return | P2 | Planned |
| SEC-01 | Concealed doorway rig, mechanism, stairs, ancient maps/sculptures | Secret chamber | P3 | Planned |
| SEC-02 | Branch A/B tunnels, bridges, ruins, glyphs, mineral features and waterfall | Forbidden passages | P3 | Planned |
| HID-01 | Ancient tree/crystal hero, eroded ruins, organic rock forms | Forgotten Realm | P3 | Planned |
| HID-02 | Luminous plants, lake, waterfalls, crystals, spores | Forgotten Realm | P3 | Planned |
| RTN-01 | Connecting stairs/tunnels, transition geometry and courtyard reuse | Return passage | P3 | Planned |
| FX-01 | Ember, dust, fire, lava, smoke, water, banner shaders | Shared | P0/P1 | Planned |
| FX-02 | Crystal glow, spore effects and cool atmosphere | Hidden realm | P3 | Planned |
| AUD-01 | Original intense opening score, intro/gate ambience/cues | Opening | P0 | Planned |
| AUD-02 | Original zone music variants/stems, closing reprise | All zones | P1–P3 | Planned |
| AUD-03 | Original environmental loops, creature calls, footsteps, chatter, mechanisms, water and other effects | All zones | P0–P3 | Planned |
| TECH-01 | Lightmaps, route metadata, proxies, manifests, optimized GLB/KTX2 variants | Every chunk | P0–P3 | Planned |

P0 = foundation/vertical slice, P1 = living city, P2 = monumental districts, P3 = hidden world/return. Priorities are proposals linked to [ROADMAP](ROADMAP.md).

## Individual asset entry (copy per actual file)

| Field | Value |
|---|---|
| ID / package / variant | |
| Description / assigned district | |
| Artist/creator or authorized source | |
| License, rights confirmation, attribution | |
| Source path and runtime path | |
| Status (planned/blocked/blockout/in production/imported/validated/approved) | |
| Dimensions / pivot / runtime world scale | |
| GLB bytes, triangle counts per LOD | |
| Texture format, resolutions, material count, bytes | |
| Rig/clip names, sockets, animation constraints | |
| Required for chunk readiness? | |
| Visual inspection and test results | |
| Known issues and replacement plan | |

Maintain a record of original music ownership/permission and licenses for all imported materials. Reject any asset with unclear distribution rights. Log measured sizes and performance after export, not planned numbers as if measured.

## Actual study assets · 2027-01-01

Original project code and renders authored by Codex for this workspace. No external art, samples or attribution requirements identified. All are temporary blockouts, with no production approval. No GLB, rig, texture maps, baked lighting, additional LOD or music files were supplied or imported.

| ID | Source and delivery | Review / replacement |
|---|---|---|
| TEST-01 | src/study.ts, merged vertex-colored geometry in JS, metre scale, world origin, local sliding panels | [Approach](../review/approach.jpg), [court](../review/court.jpg). Replace with ENV-01–04, ARC-01–02, MAT-01, PROP-01, PAL-01 and FX-01. |
| TEST-02 | src/world.tsx, moving citizen and horned mount with rider group named saddle, JS | [Street](../review/street.jpg). Sliding stand-ins without gait or facial detail. Need HUM-01–02 and DRG-01 plus airborne DRG-04. |
| TEST-03 | src/wind.ts, three seconds of filtered random noise generated in memory on activation | No audio download. Replace with AUD-01–03 after mastering and rights review. |
| TEST-04 | src/route.ts, src/stream.ts, public/entrance.json (48 B), public/ember-avenue.json (51 B) | Required station data per chunk. Replace with full TECH-01 manifests and calibrated clearance volumes. |
| TEST-05 | public/threshold.jpg, 49,328 B, 900 × 540 JPEG from Playwright canvas capture | Static WebGL fallback only. Replace after art review. Six additional UI review captures in docs/review are outside runtime. |
| TEST-06 | docs/review/look.jpg and refreshed review frames, original local Edge captures | D-014 camera evidence only. No new runtime art. |

## Mountain study · 2027-01-01

All rows are authored studies for review, pending production approval. Codex generated the meshes from original profiles in [tools/sculpt.mjs](../../tools/sculpt.mjs) for this project. No third-party model or texture files. Run npm run models to regenerate the Meshopt-compressed GLBs in metres. One vertex-colored material per mesh, runtime animation, no embedded clips or texture images. All five are required by this version.

| File or source | Bytes | Triangles | Review |
|---|---:|---:|---|
| public/watcher.glb | 256436 | 13576 | West guardian with tapered crown, static root |
| public/keeper.glb | 256440 | 13576 | East guardian with flared crown, static root |
| public/weaver.glb | 139928 | 7744 | Eight joints, walking variants and seated rider. Needs different faces, clothing and hand deformation |
| public/varkhen.glb | 109016 | 6208 | Twelve joints, four leg chains, neck, tail and saddle socket. Refine foot contact and riding pose |
| public/aetherwing.glb | 119340 | 6880 | Thirteen joints, articulated wings. Requires additional membrane joints and a distinct flight silhouette |
| src/exterior.ts, study.ts, elements.tsx, surface.ts | bundled | view dependent | Real-time geometry and shared 512² color, normal and roughness data. Need sculpted cliff strata, lightmaps, material-specific maps, mechanism and flame polish |
| docs/review/concept.png and concept.webp | review only | — | OpenAI ImageGen original exterior study and WebP copy. Never loaded by the app |

TEST-01 entrance, TEST-02 primitive figures and TEST-05 static fallback are retired from rendering. TEST-01 avenue still uses simplified architectural masses. TEST-03 temporary wind remains. TEST-04 layout files and route changed under D-015. Review captures are test output. No production-approved models, sound masters, vegetation, waterfall or interior packages in this pass.


## D-016 · Connected study · 2027-01-01

Current runtime files supersede the earlier study counts. All are development assets. The seven skin files use original [section profiles](../../tools/sculpt.mjs), Meshopt and runtime joints. Sizes are on-disk bytes.

| Runtime file | Bytes | Triangles | Notes |
|---|---:|---:|---|
| public/watcher.glb and keeper.glb | 256440 and 256436 | 13576 each | Existing guardians, one static root |
| public/weaver.glb | 177984 | 10016 | 8 joints, corrected shoulder pivots, trims, rider variant |
| public/gardener.glb | 211972 | 11800 | 8 joints, layered dress and braid |
| public/varkhen.glb | 239752 | 13696 | 12 joints, saddle, neck plates and claws |
| public/aetherwing.glb | 250184 | 14368 | 13 joints, extended wings |
| public/elder.glb | 357864 | 19840 | 13 joints, horn crown, mantle and resting pose, shares base anatomy |
| public/stone/basalt.glb and basalt-far.glb | 512156 and 31084 | 15087 and 2452 | Simplified [Coastal Cliff 02](https://polyhaven.com/a/coastal_cliff_02), second mesh reuses near textures |

All four sources in public/stone are Poly Haven [CC0 assets](https://polyhaven.com/license). The cliff is a coastal formation used for scale and erosion detail. Its filename describes the intended setting. Each surface has 1K WebP diffuse, OpenGL normal and packed AO/roughness/metallic maps, in that order.

| Source and public/stone prefix | Bytes per map |
|---|---|
| [rock_face](https://polyhaven.com/a/rock_face) | 121438, 261106, 25366 |
| [monastery_stone_floor](https://polyhaven.com/a/monastery_stone_floor) | 157596, 224886, 60152 |
| [byzantine_stone_wall](https://polyhaven.com/a/byzantine_stone_wall) | 275706, 266478, 50688 |

Optional offline preparation uses Python 3 to run [tools/import-stone.py](../../tools/import-stone.py) with network access. Then run **node tools/stone.mjs** with FFmpeg on PATH. Source downloads stay in the ignored tools/stone-source directory. Hosting serves local derivatives only.

Original runtime meshes and effects live in src/{districts,terraces,geology,study,exterior,surface}.ts and src/{city,fire,lake,elements}.tsx. Review JPGs are local Playwright output only. Pending assets include hero guardian refinements, volcanic wall variants, regional architecture and furniture, finished clothing/skin textures, work and gait clips, distinct non-mount species including Aquarak, baked indirect lightmaps, mature vegetation, score and environmental audio. No audio changes this session.

## ARC-01 · Pillar of the First Flame · 2027-01-01

Original temple column created for Vesperardor in Blender 5.3.1 through the local MCP add-on. [Model construction and texture synthesis](../../tools/pillar.py) use original profiles, relief outlines and deterministic mineral noise. No third-party images, meshes or external texture URLs. The two materials each contain base color, tangent-space normal and packed occlusion, roughness and metallic channels. Basalt uses 1024², aged bronze 512².

| Asset | Bytes | Scope |
|---|---:|---|
| [Editable Blender source](../../art/temple/Ancient%20Basalt%20Pillar.blend) | 6,511,826 | Packed textures, bevels, cutters, radial array, separate studio and camera |
| [Self-contained GLB](../../public/stone/ancient-basalt-pillar.glb) | 11,867,132 | 23 named mesh components, 40,480 triangles, 6 PNGs. No lights, camera, cutters or backdrop |

Status is validated as a standalone interchange asset. The uncompressed model has no far LOD, collision proxy, baked scene lighting or runtime placement yet. Preserve this master when building lighter variants for the temple.
