# Stage 02 · Ashwing portico · Ready for review

![Ashwing from the right](browser-right.jpg)

[Material board](materials.md) · [Blender source](../../art/architecture/ashwing.blend) · [Checks and map sizes](checks.txt)

## Inspect
Run `npm run dev` and open `/?benchmark`. Scroll toward the doors, use Shift + wheel or horizontal scroll for the sides, Alt + wheel for height and drag to look. Reverse to see the road. Neutral light disables the two amber point lights and emission, keeping the tinted glass, environment and directional contact shadows. Try `/?benchmark&lod=1` for the lighter mesh. The main route retains its existing art.

[Far](browser-far.jpg) · [Mid](browser-mid.jpg) · [Near](browser-near.jpg) · [Door](browser-door.jpg) · [Left](browser-left.jpg) · [Right](browser-right.jpg) · [Effects off](browser-effects-off.jpg) · [Reverse](browser-reverse.jpg) · [Paving](browser-paving.jpg) · [LOD1](browser-lod1.jpg)

[Capital](capital.png) · [Arch](carving.png) · [Threshold](threshold.png) are Blender Cycles studies. The projecting lanterns move across the recessed door from opposite angles. The four 145 mm rises use 346 mm deep stones worn 13 mm lower along the centre. The archivolt sits on fluted supports framing a 2.24 m opening.

## Delivery and measurements
Blender MCP verified the existing scene. Blender 5.3.1 ran separately to preserve it. The editable file has 43 collections. The exporter joins only the interchange geometry by material. The packer verifies finite position, normal, tangent, UV and color data after compression. Tiling UVs stay unquantized.

| Asset | GLB bytes | Triangles | Local model fetch | Far p95 |
|---|---:|---:|---:|---:|
| [LOD0](../../public/assets/ashwing-lod0.glb) | 6,412,676 | 104,710 | 628 ms | 32.2 ms |
| [LOD1](../../public/assets/ashwing-lod1.glb) | 978,880 | 35,294 | 181 ms after simulated 503 | 21.9 ms |

Windows, headless Edge 159, Intel UHD D3D11, 1120 × 740. Both levels reported four main-pass calls, four geometries and eleven textures. Rolling frame intervals across up to 180 frames include camera movement. Mid p95 22.2 ms, near 27.3 ms, left 22.8 ms and right 22.1 ms. These short local samples do not establish sustained 60 fps. No GPU byte readings, physical phone, deployed network or cross-browser measurements. LOD1 loses fine bevels, sun rays, studs, calyx detail and fringe. The atlas softens at distance. This static review bay has fixed LOD per visit and finite scenery visible at extreme look angles. District placement, lightmaps and city-wide budgets remain open.

## Changes and checks
- [Generator](../../tools/ashwing.py), [shared surfaces](../../tools/stone_materials.py), [pillar import](../../tools/pillar.py), [packer](../../tools/pack-ashwing.mjs), editable scene and nine PNGs in art/architecture, two runtime models in public/assets. Intermediate GLBs and backups excluded via .gitignore.
- [Review scene](../../src/benchmark.tsx), [entry](../../src/main.tsx), [shared gestures](../../src/world.tsx), [browser tests](../../tests/benchmark.spec.ts). README, tracker and planning records updated.
- Ruff and ESLint passed, 16 unit tests passed, strict build passed with Vite's large main chunk warning. Two focused Edge tests passed including retry. The seven earlier route tests were not rerun for this isolated study. Blender warns that use_nodes will change in 6.0.
- Awaiting approval of the basalt, bronze, weave and wing/lozenge motif before reuse. Stage 03 has not started.
