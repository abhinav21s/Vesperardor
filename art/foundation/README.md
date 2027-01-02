# Blender to WebGL

Run from the repository root with Blender 5.3 on PATH. Both commands regenerate the calibration outputs. Save any hand-edited variant under its own asset name first.

```sh
blender --background --factory-startup --python-exit-code 1 --python tools/foundation.py
node tools/pack-foundation.mjs
```

The [source](route-test.blend) contains a neutral studio and the temporary clearance gauge. The [interchange GLB](route-test.glb) excludes studio objects. The [packed GLB](../../public/assets/route-test.glb) uses Meshopt. Open the app with `/?foundation` and skip to the overlook. The crown sits above the street transition at (0, 0, −58). Each bronze band marks one metre. Check the asymmetric forward key, then scroll through and reverse.

- Model in metric units at scale 1. Use Blender +Y forward, Z up, X right. Export glTF Y-up once. Runtime axes are −Z forward, Y up, X right. Use the ground center as the asset origin. Apply mesh scale and rotation before export. Keep socket transforms in the asset frame.
- Name nodes `district_asset_variant_lod0`, with lod1 and lod2 for separately reviewed lower detail. Use stable `socket_entry`, `socket_exit`, directional or task names on empties. The gauge has entry (0,0,1), exit (0,0,−1) and east (5,0,0) in runtime metres. Browser tolerance is 1 mm.
- Use named material slots, UV0 for surfaces and a second nonoverlapping UV set for baked light when present. Export normals and tangents. Use sRGB base color and linear OpenGL normals and packed AO, roughness, metallic in RGB. Prefer 512–1024 px with selective 2048 hero maps. Keep source textures and rig actions beside editable art. Record clips, pivots, variants, rights and byte counts in the [inventory](../../docs/planning/ASSET-INVENTORY.md).
- The gauge uses two constant PBR materials, one static LOD and cube UVs. It has no texture dependencies or animated parts. For textured variants test KTX2 with the target renderer. The regional loader uses Three's bundled Basis transcoder and Meshopt decoder. Check alignment after packing, compare the neutral render to reachable browser views and sample full route clearance before enabling a new model.
