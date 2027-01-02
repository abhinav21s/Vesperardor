# Varkhen and Citizen Kit · Blender 5.3.1

## Inspect
Open [mounted.blend](mounted.blend) or [lineup.blend](lineup.blend). Both open in camera view with viewport overlays hidden. Press Space for a looping preview, F12 for the lit camera, or Numpad 0 to leave the camera. Use Shift + Alt + Z if mapped to overlays, or use the viewport Overlays switch to see controls. Review scenes contain editable copies. The individual asset files are the export sources.

Each rig has one active NLA track. Mute that track and unmute another to audition an action. Match the timeline end to the strip. The mount has Walk, Idle, Turn, Start and Stop. The pilot only has Ride. Citizen0–7 share 14 controls and Idle, Walk, Talk, Carry, Sit, Work and Ride. The boots, elbows, hands and knees have independent position tracks. The mounted scene parents the replacement rider to Seat with the Blender bone-tail offset corrected. The browser parents the rider group at the Seat joint origin. Grip1 and Grip-1 correspond to Hand1 and Hand-1. Use the short-coat rider for saddle tests. Long skirts are fitted for the standing lineup.

## Rebuild
Run from the repository root with Blender, Node and FFmpeg on PATH. Save hand edits under different names first. These commands regenerate source scenes, relief maps, intermediate GLBs, runtime exports and two review renders.

```powershell
blender --background --factory-startup --python-exit-code 1 --python tools/varkhen.py
blender --background --factory-startup --python-exit-code 1 --python tools/people.py -- --pilot
blender --background --factory-startup --python-exit-code 1 --python tools/people.py
node tools/pack-actors.mjs varkhen varkhen-far pilot
0..7 | ForEach-Object { node tools/pack-actors.mjs "citizen$_" "citizen$_-far" }
blender --background --factory-startup --python-exit-code 1 --python tools/actor-review.py
npm run lint
npm test
npm run build
npm run e2e -- actors.spec.ts --workers=1 --reporter=line
```

[Lofts, weighting and surface maps](../../tools/actors.py) · [Dragon](../../tools/varkhen.py) · [People](../../tools/people.py) · [Meshopt and WebP](../../tools/pack-actors.mjs) · [Scene assembly](../../tools/actor-review.py). All geometry, dye colors, maps and motion authored for Vesperardor. Source PNGs are packed in the editable files. Dye is a linear vertex color multiplier. The tiled relief comes from height gradients with separate roughness. No scanned faces, imported characters or external clips.

[Stage 05 evidence](../../reviews/stage-05/README.md) · [Stage 06 evidence](../../reviews/stage-06/README.md)
