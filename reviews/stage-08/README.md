# Stage 08 · The Crossing · 2027-01-02

[Watch the continuous scroll from bridge to overlook](crossing.webm) · [Blender study](studio.png) · [Packed Blender source](../../art/entrance/descent.blend) · [GLB](../../public/assets/descent.glb) · [Compact GLB](../../public/assets/descent-compact.glb)

![Looking through the threshold into the curved stair](threshold.jpg)

## Review path

Run `npm run dev`. Open the printed origin with `/?gate` for manual travel, or use the ordinary URL for the automatic opening. Enable sound for the wind and reflection changes. The video is a silent canvas capture of 247 VP8 frames.

1. Start at the [bridge](bridge.jpg). Scroll through the doors to the [threshold](threshold.jpg). Follow the cool stone [springers](spring.jpg) into the [middle bay](crossing.jpg).
2. At the paired [gallery](gallery.jpg) panels, scroll sideways to the [west](west.jpg) or [east](east.jpg). Drag to look up at the bronze drake and boats. The [stationary capture](rest.jpg) follows ten seconds without input.
3. Continue to the [final arch](fan.jpg) and the [existing overlook](overlook.jpg). Reverse onto the [causeway](reverse.jpg). The gate closes after the camera clears the swing.

## Construction

The gate and landing stay at their established coordinates. The route bends 1.85 m to the right and returns to the original center. It descends 16 m down 80 worn steps. A sloping eye line avoids rhythmic bumps. Two galleries widen the safe lane to 4.46 m either side of the curve. Six cut stone arches spring from fluted supports embedded in an irregular continuous shell. Nine brazier coordinates come from Blender. Mineral staining is vertex color over the Ashwing surfaces. The noise source remains continuous, with subdued high frequencies and two short delayed reflections under rock.

Open the editable scene in Blender and press F12 for the lit architectural study. The surrounding districts, gate and animated effects are composed in the browser. To rebuild from the repository root with Blender, Node and FFmpeg on PATH, use the following commands.

```sh
blender --background --factory-startup --python-exit-code 1 --python tools/descent.py
node tools/pack-ashwing.mjs --descent
blender --background --factory-startup --python-exit-code 1 --python tools/descent.py -- --compact
node tools/pack-ashwing.mjs --descent --compact
```

## Cost and limitations

[Desktop samples](profile.json) · [Checks](checks.txt)

| Windows Edge on Intel UHD Graphics 0x46A3, 900 × 540 | Rolling p95 | Calls | Triangles |
|---|---:|---:|---:|
| Threshold | 19.7 ms | 23 | 367,892 |
| Crossing | 13.2 ms | 18 | 119,202 |
| West after ten seconds | 12.2 ms | 18 | 119,202 |
| Existing overlook | 31.0 ms | 46 | 339,720 |

These samples include the surrounding scene and capture overhead. At the crossing the renderer reported 66 textures. The full GLB is 3,412,320 bytes and 65,620 triangles. The compact GLB is 900,960 bytes and 27,116 triangles. Only one is fetched on entry. Each is self-contained with nine WebP textures and five Meshopt primitives. The runtime shares the gate's materials after decoding. This still transfers two copies of the maps. Both entrance sections remain resident to allow instant backtracking.

The far arch relies partly on dense fog for occlusion. The existing avenue and skyline still have rough building bases and roof silhouettes. These are outside this stage. The temporary statues and flyer remain as approved for Stage 07. Full music and sound design, subjective listening, sustained GPU memory measurements, physical mobile and other browsers remain open. No Stage 09 work.

## Files

- [Descent builder](../../tools/descent.py), tools/{entrance_maps,gate}.py, tools/pack-ashwing.mjs, art/entrance/descent.blend and public/assets/descent*.glb
- src/{cast,elements,fire,main,world}.tsx, src/{exterior,route,wind}.ts and src/descent.json
- tests/{capture,geometry,core.test,foundation.test,gate.test,gate.spec,descent.spec}.ts
- README, navigation, sound and entrance specifications, planning logs, [tracker](../STAGE-TRACKER.md) and this review directory
