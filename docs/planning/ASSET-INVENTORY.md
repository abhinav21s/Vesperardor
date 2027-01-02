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

## 2027-01-02 · Stage 00 · Ready for review

| Material | Inspection and disposition |
|---|---|
| [Four project concepts](../../references/README.md) | Supplied original generated visual references, outside public assets. Sheet 04 sets character style. No mesh or distribution approval inferred. |
| D-016 studies | Checked GLB metadata against the seven skin and two cliff rows above. Seven skins use Meshopt with zero embedded clips or images. Keep for scale and motion testing. Replace repeated human bases and mount substitutes. Tharok, Sylrake, Aquarak and Nethral still need distinct assets. |
| ARC-01 | Existing source and 40,480-triangle, six-image master present. [Blender viewport](../../reviews/stage-00/blender.png) and [scene listing](../../reviews/stage-00/blender.txt) show the live unsaved study. No new export or runtime placement. |
| TEST-03 and AUD-01–03 | Temporary wind only. No score, zone stems or production effect files identified. |
| [Stage 00 evidence](../../reviews/stage-00/README.md) | Local Playwright captures (34 JPEGs), Blender MCP viewport PNG and inspection logs. Review only. Prior docs/review paths absent in the working tree. No new production assets. |

See the report for district replacements, proposed package order and TECH-01 gaps. All production packages remain subject to visual and technical review.

## TECH-01 · 2027-01-02 · Route calibration · Ready for review

Original project test geometry and materials by Codex. [Blender script](../../tools/foundation.py) and [packing script](../../tools/pack-foundation.mjs) generate a temporary static gauge, shown only in the foundation test view. No third-party art. Three.js supplies the Meshopt decoder and Basis transcoder from the installed dependency.

| Asset | Bytes | Details |
|---|---:|---|
| [Editable source](../../art/foundation/route-test.blend) | 96,501 | Blender 5.3.1, 12.8 m wide and 5.8 m high, ground-center origin, metre bands, two constant PBR slots, bevels and neutral studio |
| [Interchange](../../art/foundation/route-test.glb) | 159,472 | 14 mesh nodes, entry, exit and east sockets, UV0, tangents and normals |
| [Runtime](../../public/assets/route-test.glb) | 38,664 | Meshopt, 6 unique meshes, 648 unique triangles and 1,512 placed triangles. Test LOD0 only. Static untextured calibration requires no rig or clips. |

[Neutral](../../reviews/stage-01/neutral.png) · [Browser](../../reviews/stage-01/fixture-mid.jpg). Gardener and Elder now load by region. Other shared models and map sets retain D-016 provenance. The calibration piece is temporary. Production architecture, KTX2 material examples, rig performances, original audio and lightmaps remain outstanding.

## ART-02 · Ashwing · 2027-01-02 · In review

Original project geometry and generated textures from [Ashwing](../../tools/ashwing.py) and [shared pillar surfaces](../../tools/stone_materials.py). References 01 and 03 informed palette and craft only. Static architecture, no rig or clips. [Editable Blender source](../../art/architecture/ashwing.blend) has 43 collections. [Nine source maps and motifs](../../reviews/stage-02/materials.md) cover basalt, bronze and woven trim. Amber glass uses material constants. [LOD0](../../public/assets/ashwing-lod0.glb) 6,412,676 B and [LOD1](../../public/assets/ashwing-lod1.glb) 978,880 B use Meshopt and WebP. [Previews and limits](../../reviews/stage-02/README.md). No district placement yet.

## 2027-01-02 · DRG-01 and HUM-01/02 · Review assets

Original project meshes, colors, generated height-gradient normal and roughness maps, weights and keyframes. No external art, scans or reference pixels in the runtime. [Source and rebuild guide](../../art/actors/README.md). [Actor packer](../../tools/pack-actors.mjs) uses Meshopt and WebP. Source relief maps are 512², distant exports use 128². Intermediate raw GLBs are reproducible and ignored.

| Package | Editable | Runtime and usage |
|---|---|---|
| DRG-01 | [Varkhen](../../art/actors/varkhen.blend), [mounted pair](../../art/actors/mounted.blend), HideNormal and HideRoughness | [Near](../../public/assets/varkhen.glb) 408,280 B, 19,576 triangles · [Far](../../public/assets/varkhen-far.glb) 188,424 B, 6,762 triangles. 19 bones, Walk, Idle, Turn, Start and Stop. The legacy public/varkhen.glb remains in other districts. |
| Pilot | [Seat test](../../art/actors/pilot.blend) | [Pilot](../../public/assets/pilot.glb) 276,380 B, 15,920 triangles. Ride only. Superseded by citizen0 on the avenue. |
| Citizen Kit | [Lineup](../../art/actors/lineup.blend), citizen0–7.blend, WeaveNormal and WeaveRoughness | public/assets/citizen0–7.glb (2,592,020 B combined), corresponding -far.glb (1,347,272 B combined). 14 bones and Idle, Walk, Talk, Carry, Sit, Work and Ride per identity. [Variant board and limits](../../reviews/stage-06/README.md). |

## ARC-07 · Exterior gate and causeway · 2027-01-02

Original Vesperardor geometry from [gate.py](../../tools/gate.py) and [shared masonry](../../tools/masonry.py). [Packed source](../../art/entrance/gate.blend) with 29 collections and nine existing Ashwing maps. [Runtime](../../public/assets/gate.glb) 5,638,116 bytes, eight primitives, 117,126 triangles, Meshopt and nine 512 px WebP maps. One geometry level, two pivot nodes, no embedded animation. The timeline in Blender runs from 1 to 121. Browser motion uses the pivot transforms directly. [Review and dependencies](../../reviews/stage-07/README.md). Two skeleton clones share citizen1. The existing cliff, watcher, keeper and aetherwing assets retain their original provenance. Guardian and flying dragon replacements outstanding.

### ARC-07 compact variant

[gate-compact.glb](../../public/assets/gate-compact.glb) derives from the same gate.py geometry and Ashwing maps. The compact export omits bevels and weighted normals, with nine 256 px WebP maps, eight primitives, 53,162 triangles and 1,658,012 bytes. It shares the original hinge positions. Paired with citizen1-far.glb (173,832 bytes). No additional third-party content.

## ARC-08 · The Crossing · 2027-01-02

Original hewn vault, springers, arches, pillars, calcite deposits, stair and Crossing relief in [descent.blend](../../art/entrance/descent.blend), generated by [descent.py](../../tools/descent.py) with the shared masonry library and nine packed Ashwing maps. [Full GLB](../../public/assets/descent.glb) 3,412,320 bytes, 65,620 triangles. [Narrow GLB](../../public/assets/descent-compact.glb) 900,960 bytes, 27,116 triangles. Each has five primitives, Meshopt and WebP at 512 or 256 px respectively. Static architecture, no rig. Nine fire positions exported to [descent.json](../../src/descent.json). Runtime dust and existing fire shader, original filtered noise with delay taps. No external samples. [Review](../../reviews/stage-08/README.md).
