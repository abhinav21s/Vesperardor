# Ashwing · Material board
[![Portico under lantern light](browser-far.jpg)](browser-far.jpg)

| Finish | Base color · sRGB | Tangent normal · linear | Occlusion / roughness / metalness · linear RGB |
|---|---|---|---|
| Vesicular basalt · 1024² | ![basalt color](../../art/architecture/basalt_color.png) | ![basalt normal](../../art/architecture/basalt_normal.png) | ![basalt orm](../../art/architecture/basalt_orm.png) |
| Patinated bronze · 512² | ![Bronze color](../../art/architecture/Bronze_color.png) | ![Bronze normal](../../art/architecture/Bronze_normal.png) | ![Bronze orm](../../art/architecture/Bronze_orm.png) |
| Wing and lozenge trim · 1024² | ![wing_trim color](../../art/architecture/wing_trim_color.png) | ![wing_trim normal](../../art/architecture/wing_trim_normal.png) | ![wing_trim orm](../../art/architecture/wing_trim_orm.png) |

## Application
- Stone and bronze repeat every 1.64 m on dominant planes. Each piece offsets the tile. Use worn bevels at exposed edges, chipped corners on paving and darkening near the ground. The runtime multiplies base color by the Wear vertex layer for soot, recessed shadows and staining.
- The hollow lozenge links a carved scale on the arch to the metal frieze. Reserve the atlas upper quarter for horizontal repeats. The lower three quarters hold a whole wine-red hanging with paired rising wings. The door repeats the gesture as overlapping bronze plates around a sun disk.
- Keep green patina in irregular islands. Ribbed lamp cages surround a constant amber emissive material. Compare [lit](browser-right.jpg) with [neutral](browser-effects-off.jpg) from the same side. Blender uses a neutral studio key with the diffuser still emissive.
- The [source shader generator](../../tools/stone_materials.py) is shared with the original pillar. The [portico generator](../../tools/ashwing.py) adds the weave and trim. Original synthetic maps throughout. WebP versions are embedded in each GLB, 256² throughout the distant model.

| Carved stone | Metal and weave | Worn risers |
|---|---|---|
| ![Arch](carving.png) | ![Lantern](capital.png) | ![Landing](threshold.png) |
