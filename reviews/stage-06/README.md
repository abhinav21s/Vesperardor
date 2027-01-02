# Stage 06 · Citizen Kit · Ready for review

![Blender studio lineup](lineup-blender.png)

[Editable lineup](../../art/actors/lineup.blend) · [Eight portrait pairs and outfit matrix](portraits.md) · [Browser activity video](activity.webm) · [Logs and GLB stats](../stage-05/checks.txt)

## Character standard review

1. Four male and four female adult identities share compatible rigs with separate face meshes. Shape controls include cheek volume, jaw width, chin length, eye spacing, brow contours, nose projection and lip width. [Neutral](lineup.jpg) · [Near and lateral](lineup-side.jpg) · [Distant](distant.jpg) · [Portrait](face4.jpg).
2. [Compare the outfits](portraits.md). Layers, hair, beards and jewelry remain separate named objects for Blender editing. The kit includes the mounted rider, a guard mantle, work clothes, vendor sash, shawls and court hems. Components are fitted per person. Arbitrary garment swaps and seated poses with long skirts have not been approved.
3. [Lantern comparison](lineup-warm.jpg) · [Profile](profile4.jpg) · [Back](back0.jpg). Against the approved illustration, the current silhouettes, eyes, fabric and hair read more angular and simpler. Skin uses vertex color and shared surface relief. Blinks, torso breathing and head turns are rigged. Mouths are static. Braids, shoulders and small ornaments can intersect during motion.
4. [Activity](activity.jpg) · [Fixed camera later](activity-later.jpg) · [Warm light](activity-warm.jpg) · [Avenue rider](../stage-05/avenue.jpg). Talk, carry, walk, work and idle run simultaneously with deterministic phase offsets. Props are study fixtures. Actors follow separated demonstration lanes and recycle at the ends. Extreme views can expose that reset. The replacement rider uses the calibrated seat and grips. See [measurements](../stage-05/README.md).
5. Human approval of the representative style remains open. Existing district crowds are unchanged. No subsequent stage or deployment.

## Browser inspection
Run `npm run dev`. Append `/?citizens`, `/?citizens&activity`, `/?citizens&lod=1` or `/?citizens&face=3`. Try `/?citizens&face=2&clip=Carry` to inspect a single action. Scroll vertically for distance, horizontally to pan across the lineup or orbit a portrait, and Alt + wheel for height. The activity video records the WebGL canvas in Edge with a stationary camera through a lighting change.

| Local sample · 1120 × 740 | Actors | Calls | Triangles | Mean ms | p95 ms |
|---|---:|---:|---:|---:|---:|
| Lineup | 8 | 69 | 124,814 | 12.5 | 18.0 |
| Distant | 8 | 69 | 57,330 | 14.8 | 20.0 |
| Activity | 8 | 77 | 125,858 | 12.0 | 19.4 |

These are rolling frame intervals in headless Edge on Windows. The lower polygon count did not improve this short timing sample. The eight-person review scene loads all eight models. Separately editable parts and per-model embedded textures cost 85 renderer texture entries in this test, including skeleton and shadow resources. District batching, automatic LOD and mobile, memory and sustained frame-time testing remain open. No claim of full crowd readiness.

[Studio](../../src/actors.tsx) · [Entry](../../src/main.tsx) · [Clip loading](../../src/models.ts) · [Tests](../../tests/actors.spec.ts) · [Rig and export guide](../../art/actors/README.md). Asset, progress, decision and stage records updated alongside these files.
