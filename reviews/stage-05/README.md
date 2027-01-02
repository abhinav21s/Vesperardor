# Stage 05 · Varkhen and rider · Ready for review

![Mounted Varkhen in Blender](mounted-blender.png)

[Open mounted.blend](../../art/actors/mounted.blend) · [Varkhen rig](../../art/actors/varkhen.blend) · [Pilot](../../art/actors/pilot.blend) · [Replacement rider](../../art/actors/citizen0.blend) · [Near GLB](../../public/assets/varkhen.glb) · [Far GLB](../../public/assets/varkhen-far.glb)

## Review
Run `npm run dev`. Open `/?varkhen` for the in-place gait, `/?varkhen&pilot` for the seat test, `/?varkhen&lod=1` for distant detail or `/?varkhen&umber` for the warmer color variant. Horizontal scroll orbits. Scroll vertically for distance and use Alt + wheel for height. In the main journey, skip the opening, advance onto Ember Avenue, look right and stop. The mount follows the road independently.

[Front](rider-front.jpg) · [Side](rider.jpg) · [Rear](rider-rear.jpg) · [Saddle](rider-near.jpg) · [Reverse](rider-reverse.jpg) · [Warm](rider-warm.jpg) · [Far LOD](far.jpg) · [Pilot](pilot.jpg) · [Street](avenue.jpg) · [Same camera later](avenue-later.jpg)

## Measurements
The 19-bone mount uses an articulated five-part tail, four independently weighted knees and soles, a barrel-mounted seat and two hand targets. Five clips cover walking, idle, turn, start and stop. A 1.20 m stride advances the rider around the 42.80 m loop. The runtime steers the turn and curves the tail using the route. It uses Walk and Ride continuously. The other actions are available in Blender. The rider stands about 1.76 m unseated against a 1.632 m seat height.

[Tests](../../tests/actors.test.ts) evaluate production GLB skinning without loading browser textures. At 24 samples per second for one lap, maximum planted joint displacement was under 0.001 mm, hand-to-grip joint error 0.55 mm. Minimum mesh height was about 2 mm above grade over the first 24 samples. Sampling all skinned vertices every fourth frame gave 0.230 m minimum clearance beyond the 1.4 m camera limit and 0.102 m from 0.17 m lamp shafts. This is a sampled check on level paving. It cannot rule out all contacts between samples, under garments or on ramps.

| View | Main calls | Triangles including floor or scenery | p95 ms |
|---|---:|---:|---:|
| Near asset pair | 12 | 35,498 | 17.9 |
| Far asset pair | 12 | 13,766 | 12.5 |
| Avenue, camera stopped | 43 | 284,922 | 27.8 |

Local Windows Edge, 1120 × 740. CPU frame intervals. The avenue exceeds the 16.7 ms desktop goal. The two new avenue assets add 725,292 file bytes to the required cast. Existing unmounted district models remain. Distant detail is selected explicitly in review. The scales, horns and leather remain stylized. The saddle and trouser volumes overlap around the thigh. Full cloth, dynamic reins, transitions on grades, long-session memory and physical-device coverage remain unverified.

## Files and verification
[Authoring tools and rebuild commands](../../art/actors/README.md) · [World integration](../../src/cast.tsx) · [Lane and mixer](../../src/mounted.ts) · [Browser tests](../../tests/actors.spec.ts) · [Build, asset stats and test output for both stages](checks.txt).

Blender MCP confirmed the live scene and Blender 5.3.1. Separate background builds preserved the existing work. Ruff, ESLint, strict TypeScript/Vite build, 19 unit tests and ten targeted browser tests passed. The Vite main bundle warning remains. No deployment. This review is awaiting a human decision.
