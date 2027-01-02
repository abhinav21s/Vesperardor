# Stage 07 · Mountain gate · 2027-01-02

**Needs revision.** Review the architecture, placement and timing. The two guardian models and Aetherwing remain temporary. There is no recorded art approval for Stages 03–06. The user requested advancement after the Stage 05 and 06 builds. Stage 08 remains untouched.

[Mountain and flight](mountain.jpg) · [Wide](wide.jpg) · [West](west.jpg) · [East](east.jpg) · [Middle](middle.jpg) · [Stairs](stairs.jpg) · [Moving doors](swing.webm) · [Close](close.jpg) · [Through the gate](open.jpg) · [Descent connection](beyond.jpg) · [Return](return.jpg)

![The bronze gate from the bridge](wide.jpg)

## Inspect and reproduce

Open [gate.blend](../../art/entrance/gate.blend). Press Space to review frames 1–121. F12 renders the [architectural study](gate-blender.png). This separate Blender scene keeps 29 collections, 1,695 objects including lights and camera, and nine packed textures. The live MCP scene was left intact. Run `npm run dev` and open `/?gate` for manual travel. The ordinary URL starts the full approach.

From the repository root with Blender 5.3 and FFmpeg on PATH and Node dependencies installed, regenerate the architecture with

```sh
blender --background --factory-startup --python-exit-code 1 --python tools/gate.py
node tools/pack-ashwing.mjs --gate
```

The builder reads the basalt, Bronze and wing_trim maps from art/architecture. [gate.glb](../../public/assets/gate.glb) contains the four bridge spans, masonry, stairs and rails, plinths, brazier stands, banners, recess, arch and separate hinged leaves. The browser supplies cliff instances, ridge meshes, sky, fire, light, statues, flyer, two citizen1 patrols and the existing vault. The two guards share an identity. Their walking turn and garment contact still need visual polish. No new audio. The distant mountain has visible joins between some rock sections.

## Verification

[Build and test log](checks.txt) · [Device and frame samples](profile.json)

- Blender 5.3.1 reopened the source with both hinges at zero on frame 1 and ±1.5 radians on frame 121. The runtime sets those rotations directly. The 137-frame VP8 capture records forward travel, the opening and reversal in Edge.
- Ruff, lint, TypeScript and Vite passed. Vite warns about large JS chunks. All 20 unit tests and four targeted browser tests passed. The [geometry test](../../tests/gate.test.ts) decoded the production asset, sampled 61 angles per leaf and tested three lanes across all treads. Minimum sampled distances were 0.858 m from the hold line to the swing and 0.508 m between the fully open leaves and the outer camera lanes. These are door clearances only.
- [Browser checks](../../tests/gate.spec.ts) include a ten-second stationary view, lateral limits, failed gate request and retry, burst input, reversal, and the automatic opening. Existing [world tests](../../tests/world.spec.ts) covered missing avenue data and reduced-motion GLB recovery. No full browser suite or physical mobile run.
- Intel UHD Graphics 0x46A3, D3D11, Edge at 900 × 540. Wide view after ten seconds measured 23.26 ms mean, 26.4 ms p95, 45 calls, 455,206 triangles, 32 geometries and 48 textures. Rolling p95 rose to 41 ms close and 46.3 ms on return during recording. Capture and screenshot work can affect timing. No sustained performance or GPU memory certification.
- The gate alone costs 5,638,116 bytes, eight primitives and 117,126 triangles. Nine 512 px WebP images. The shared guard adds 331,728 bytes. One gate detail level is loaded with the initial cast and hidden past the threshold. Separate unloading and lower detail geometry remain open.

## Changed files

- art/entrance/gate.blend, public/assets/gate.glb, tools/{gate,masonry,ashwing}.py, tools/pack-ashwing.mjs and .gitignore
- src/{cast,elements,main,world}.tsx and src/{exterior,geology,route,sequence}.ts
- tests/{gate.test,gate.spec,core.test}.ts
- README.md, docs/{07-camera-and-navigation,districts/entrance}.md, planning logs, [tracker](../STAGE-TRACKER.md) and this review directory

Resolve the guardian and flight dependencies and review framing before moving to Stage 08.

## Narrow viewport follow-up · 2027-01-02

[Portrait preview](compact.jpg) · [Edge measurements](compact.json) · [Checks](compact-checks.txt) · [Compact GLB](../../public/assets/gate-compact.glb)

Run `blender --background --factory-startup --python-exit-code 1 --python tools/gate.py -- --compact` then `node tools/pack-ashwing.mjs --compact`. This generates a second detail level without replacing the packed editable scene. The gate and two guards together use 1,831,844 bytes instead of 5,969,844 bytes for these two downloads. The two sentries share one downloaded asset. Other scene downloads are excluded.

The loader selects by initial viewport width. At 390 × 740 the top of the arch and the gate are visible with the statues partly cropped. Edge measured 14.5 ms rolling p95 after six seconds, 45 calls and 373,862 triangles. The browser test rotated to 740 × 390 at half swing and crossed the threshold without loading the full-resolution pair. These are desktop viewport measurements. Physical mobile performance remains unknown. Both GLBs passed the same floor and swing tests.
