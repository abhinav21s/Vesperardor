# Vesperardor — Decision log

Record decisions here when implementing. Distinguish instructions confirmed by the user from proposed design/engineering choices. Do not silently override the user. Change affected specifications when a choice becomes approved.

| ID | Status | Decision | Rationale / affected documents |
|---|---|---|---|
| D-001 | User specified | Kingdom name: Vesperardor | Use consistently in title, docs, branding and assets |
| D-002 | User specified | Scroll-only POV, forward/back/left/right; no playable character | [Vision](../01-project-vision.md), [camera](../07-camera-and-navigation.md) |
| D-003 | User specified | Ancient fiery underground civilization with moving inhabitants; men courageous and polite; traditional clothing and varied black/blonde hair | [Citizens](../05-citizens-and-culture.md), [art](../02-art-direction.md) |
| D-004 | User specified | All animals dragon-inspired; riding creatures and dangerous-feeling hidden passage with moving draconic reptiles, distinct destination and return | [Dragons](../06-dragon-ecosystem.md), [palace](../districts/royal-palace.md), [hidden routes](../districts/forbidden-passages.md) |
| D-005 | Proposed design | Subtitle "The Kingdom Beneath the Flames"; named species/districts and geography as specified | Original working worldbuilding decisions; editable after user feedback |
| D-006 | Proposed design | Authored connected route graph, physical branch movement, default forward route and reversible history | Protect composition, spatial continuity and performance; [camera](../07-camera-and-navigation.md) |
| D-007 | Proposed design | Opening cinematic with explicit sound permission and optional skip, followed by scroll-only movement | Browser autoplay and accessibility; [entrance](../districts/entrance.md), [sound](../08-music-and-sound.md) |
| D-008 | Proposed architecture | Vite/React/TS + Three.js/R3F, WebGL 2, selective GSAP/Drei, Zustand, static hosting | Lightweight maintainable runtime; [technical](../09-technical-architecture.md) |
| D-009 | Proposed optimization | Hybrid rendering, district streaming, compression, baked light, LOD, adaptive quality | Target smooth browser performance; [optimization](../10-performance-optimization.md) |
| D-010 | Proposed delivery | Polished vertical slice before full expansion; disclose unfinished assets | [Roadmap](ROADMAP.md), [quality](../12-quality-standards.md) |
| D-011 | Proposed design | Original mythology, color palette, marketplace produce, dual secret branches, physical return route | Shared world identity; [geography](../03-world-geography.md) |

Do not confuse proposed choices with tested implementation. See PROGRESS.md for the extent of runtime testing.

## Decision record template

- ID / date / status (proposed, accepted, superseded):
- Context/problem:
- Considered alternatives:
- Chosen approach and reason:
- User approval if needed:
- Related documents/code paths:
- Trade-offs, risks and verification:
- Supersedes / follow-up:
## D-012 · 2027-01-01 · Working plan for scale review

Use the Phase 0 blockout to exercise the foundation requested in prompt.md while art approval remains pending. Static Vite/React, strict TS, R3F WebGL2, Zustand preferences, one frame writer and Web Audio for temporary nonmusical wind. Use district JSON for stream tests before GLB delivery. Keep both neighbors resident across this short route. Start silent and fade up from black on scroll-controlled approach. Reserve automatic choreography for later review.

### Threshold study · proposed reference sheet
Y up, metres, facing −Z. Compare a 1.7 m eye line with a 10 m gate and two robed guardians. Frame a central bronze disk between receding arch ribs. Test slate basalt (#383749, matte), aged copper (#a56837, satin), restrained honey lamp cores (#ffbc65), burgundy cloth and violet distance haze. Follow [asset pipeline](../11-asset-requirements.md) from approved turnarounds through Blender, lightmaps, Meshopt GLB and KTX2. No external art available.

    z  0    dark approach
      -20   guardian court
      -30   sliding doors
      -38   west −5  ←  overlook  →  east +5
                         ↓ ramp
      -58   human scale
      -72   avenue limit, palace on axis beyond

Test wheel, swipe, stop, reverse, failed loads and clearance. Target desktop Edge WebGL2 at 16.7 ms, reduced mobile at 33.3 ms, app under 3 MB compressed, first art 5–15 MB, districts 10–30 MB per [10](../10-performance-optimization.md). Measure before setting geometry caps.

## D-013 · 2027-01-01 · Prototype implementation

- Straight graded paths use LineCurve3 arc distances. Signed lateral distance records the sole visited spur. Vertical input retraces to the center before continuing. There is no ambiguous merge yet. Add explicit edge history before introducing convergent routes. Doors open over metres 20–28 and remain clear until safely past on reverse.
- Both chunks use identity transforms and the same forward orientation, lighting and ambient bed. Entry/exit node names resolve to route positions. The ramp descends four metres over twenty horizontal metres. Keep both chunks because each is adjacent to the other. JSON leases cancel on final release. Mesh resources belong to their mounted group. Wider streaming, variable LOD and shared GPU cache remain unproven.
- Fixed resolution caps of 0.65, 1 and 1.5 device pixels per CSS pixel. Medium starts by default. Postpone automatic quality until representative art can be profiled. Hold at metre 20 on missing avenue data and require new input after retry to avoid surprise motion.

## D-014 · 2027-01-01 · Continuous lateral and vertical adjustment

User requested left/right and up/down camera movement beyond forward/back. Supersedes the overlook-only restriction and forced recentering of D-013. Preserve the selected fraction of the safe corridor, ±2.6 m through the hall, ±5 m at the overlook and ±1.4 m on the street. Offset eye level by −0.75 to +1.5 m. Alt + wheel and a right-edge swipe control height. Optional mouse drag changes bounded yaw and pitch only. No free flight or keyboard locomotion.

## D-015 · 2027-01-01 · Real-time mountain entrance

[Revised instructions](../step-impl.md) govern scene construction. The mountain, doors, vault, cast and avenue share one WebGL scene. All reference art stays in docs/review. The unsupported-device screen provides recovery instructions without substituting a picture for the world. The exterior and descent replace D-012's tunnel-first sketch. D-014 controls remain available after the 30-second opening. Reduced motion or skip hands off at the overlook.

| Route distance | World eye position | Action |
|---|---|---|
| 0 | (0, 21.7, 22) | Outer reversible limit after the cinematic lead-in |
| 30 | (0, 21.7, −8) | Exterior gate, open before crossing |
| 64 | (0, 5.7, −38) | Overlook after 34 m of sloped vault |
| 84.4 | (0, 1.7, −58) | Avenue |
| 98.4 | (0, 1.7, −72) | Current end |

Blender was unavailable. Use reproducible original lofted meshes, GLTFExporter, glTF Transform and Meshopt for this pass. Runtime joint rotations drive the skins. Architecture uses merged surfaces, an instanced flame mesh, moving cloth, shared procedural material maps and directional shadows. The five small GLBs are loaded as one required set with abort and retry. Future production exports need artist review, per-district residency, multiple LODs and dedicated material maps.


## D-016 · 2027-01-01 · Connected district study

The user revised [step-impl](../step-impl.md) to request all districts alongside the entrance reconstruction. Extend the working route in geography order now. Keep the Phase 3 production gate open. Scope, spacing and residency below are implementation choices pending visual and performance review.

- D-015's former endpoint is now the handoff to the city spine at station 72. [Geography](../../src/geography.ts) owns route centers and levels. The route and ground mesh sample the same function. Horizontal bounds open into the residential sitting rooms and palace bays. The concealed disk panels slide from station 377 to 385 before the crossing at 386. The branch locks after 407, rejoins at 457 and stays selected for reverse. The 20 m radius return bend leads to a ramp and the balcony at (40, 13, −355).
- The two JSON layouts still control startup. Additional districts use typed local definitions. The runtime constructs their static meshes within 112 m of the sampled camera position and releases them beyond that radius. Near people and the denser cliff appear within 37 m. The floor, original approach resources and shared models remain resident. This saves render work but does not provide per-district network streaming. Revisit residency and visible transitions before release.
- Use a licensed cliff scan as an interim geological source and Poly Haven material sets. The environment still needs volcanic art direction. Bake a limited static fire contribution into vertex colors when assembling the district. The remaining light uses material AO and dynamic lights. Authored indirect lightmaps, KTX2 and final sculpt/animation work remain open.

## D-017 · 2027-01-01 · Ancient basalt pillar

The user requested Blender MCP inspection, a visible pillar and a GLB export. The original startup scene contained the cube, light and camera. Keep it intact and use an independent scene and studio collection. Use the existing [temple](../districts/ancient-temple.md) colonnade's 12 m height as the design scale. The four tapering drums, folded wings and bronze sun echo the gate. Width across the abacus is 2.618 m. The plinth is 2.58 m square before corner cuts. Check radial spacing and adjacent braziers before any substitution in the walkthrough.

Keep the editable source and texture data packed. Use a shared ground-center pivot and apply modifiers and triangulation for portable glTF tangents. Keep studio elements out of the export. The GLB is a full-resolution asset for review. The web app still uses its existing columns.
