# Vesperardor
## The Kingdom Beneath the Flames

Vesperardor is an original, cinematic, scroll-explorable underground fantasy civilization. The visitor is a moving camera, never a playable character. A fiery, ancient city of dragon-inspired creatures and living citizens leads to a hidden realm beneath the royal palace. The intended deliverable is a performant browser experience, not a game, slideshow, landing page or static concept gallery.

**Connected 3D prototype** — A 30-second 3D opening leads from the mountain causeway through the gate and descending vault to Ember Avenue. Use Skip intro or reduced motion to start at the overlook. Continue through the districts to the palace, both hidden passages, the lake and the return balcony. The art, performances, audio and loading strategy are still in development. See [3D requirements](docs/step-impl.md). See [review frames](reviews/stage-01/) and [verification log](docs/planning/PROGRESS.md).

Use Node 22.18 or compatible and run **npm ci** followed by **npm run dev**. Open the local URL on a WebGL 2 browser. Scroll to travel forward and back. Scroll horizontally or hold Shift while scrolling to move sideways anywhere. Hold Alt and scroll up or down to raise or lower the camera. Drag with the left mouse button to look around. On touch screens, swipe vertically to travel, sideways to move across, or vertically in the rightmost fifth to adjust height.

Move sideways beside the home courtyards or just beyond the throne to explore the interior bays. At the bronze sphere in the secret chamber, scroll sideways before the fork. Left selects the reptile passage and right selects the ruins. Both lead to the lake. Backtracking follows the branch you took.

The seven original Meshopt GLBs are checked in under public. Run **npm run models** to rebuild them from tools/sculpt.mjs on Node 22. The cliff and material derivatives are checked in under public/stone. See [asset provenance and optional rebuild](docs/planning/ASSET-INVENTORY.md). Concept artwork lives in references/. Run **npm run lint**, **npm test**, **npm run build**, then **npm run e2e**. The browser suite starts its own production preview and writes review frames. It expects installed Microsoft Edge by default. Set PLAYWRIGHT_CHANNEL to chrome for installed Chrome. Read the canvas data-profile attribute in browser developer tools for rolling metrics.

## Stage 08 descent

Open [descent.blend](art/entrance/descent.blend) for the stonework and use F12 for the neutral lighting study. To see the complete passage, run `npm run dev`, open `/?gate` on the local origin, and scroll through the doors. About halfway down, use horizontal scroll to enter either gallery and drag to look at the carving. Enable sound for the changing wind and reflections. [Review the crossing and tests](reviews/stage-08/README.md).

## Mountain gate review

Open [gate.blend](art/entrance/gate.blend) and press Space to swing the doors. Bring the timeline back to frame 1 for the closed position. The editable file contains the gate and causeway. For the mountain, live guards, guardians and fire together, open `/?gate` on the dev server. Scroll up to back out. The normal URL keeps the cinematic. See [Stage 07 footage and rebuild steps](reviews/stage-07/README.md).

## Blender and browser calibration

See the [Stage 01 review](reviews/stage-01/README.md) and [asset convention](art/foundation/README.md). Run **npm run dev**, append `/?foundation` to the local origin and skip to the overlook to inspect the temporary metre gauge. The default route uses the existing study assets. Current Playwright evidence goes to `reviews/stage-01/`. The four concept sheets live in [references](references/README.md).

## Start here

1. Read [prompt.md](prompt.md) and [AGENTS.md](AGENTS.md).
2. Review the [vision](docs/01-project-vision.md), [art direction](docs/02-art-direction.md), [world geography](docs/03-world-geography.md) and [technical architecture](docs/09-technical-architecture.md).
3. Follow the [roadmap](docs/planning/ROADMAP.md).
4. Before each district, read its local specification and the shared systems it references.
5. Record real work in [PROGRESS.md](docs/planning/PROGRESS.md), decisions in [DECISIONS.md](docs/planning/DECISIONS.md) and asset status in [ASSET-INVENTORY.md](docs/planning/ASSET-INVENTORY.md).

## Specification index

| Document | Responsibility |
|---|---|
| [01 — Project vision](docs/01-project-vision.md) | Experience principles and scope |
| [02 — Art direction](docs/02-art-direction.md) | Cinematic realism and visual language |
| [03 — World geography](docs/03-world-geography.md) | Map, district adjacency and paths |
| [04 — Architecture and buildings](docs/04-architecture-and-buildings.md) | Construction, scale and shared assets |
| [05 — Citizens and culture](docs/05-citizens-and-culture.md) | Clothing, culture, animation |
| [06 — Dragon ecosystem](docs/06-dragon-ecosystem.md) | All fauna, species and behavior |
| [07 — Camera and navigation](docs/07-camera-and-navigation.md) | Bidirectional scroll and route graph |
| [08 — Music and sound](docs/08-music-and-sound.md) | Original score and soundscape |
| [09 — Technical architecture](docs/09-technical-architecture.md) | Runtime structure and implementation |
| [10 — Performance optimization](docs/10-performance-optimization.md) | Streaming, GPU budgets and profiling |
| [11 — Asset requirements](docs/11-asset-requirements.md) | Art pipeline and deliverables |
| [12 — Quality standards](docs/12-quality-standards.md) | Acceptance tests and release gates |

### District specifications

[Entrance](docs/districts/entrance.md) · [Ember Avenue](docs/districts/ember-avenue.md) · [Marketplace](docs/districts/marketplace.md) · [Residential](docs/districts/residential.md) · [Recreation](docs/districts/recreation.md) · [Artisans](docs/districts/artisans.md) · [Gardens](docs/districts/gardens.md) · [Transportation](docs/districts/transportation.md) · [Dragon sanctuary](docs/districts/dragon-sanctuary.md) · [Ancient temple](docs/districts/ancient-temple.md) · [Royal palace](docs/districts/royal-palace.md) · [Secret chamber](docs/districts/secret-chamber.md) · [Forbidden passages](docs/districts/forbidden-passages.md) · [Forgotten Realm](docs/districts/forgotten-realm.md) · [Return passage](docs/districts/return-passage.md).

The specifications are modular: read the shared requirements once, then revisit only the applicable systems and district specifications when implementing a task. Cross-links identify related requirements, not separate implementations.

## Proposed stack

Vite, React, TypeScript, Three.js, React Three Fiber, selective Drei utilities, GSAP where beneficial, Zustand for low-frequency shared state, Blender, glTF/GLB, Meshopt, KTX2/Basis Universal, Web Audio API, optional Howler.js. Static hosting and CDN-friendly assets. No backend, login or database in the baseline.

Create the application directories only when implementing the first phase. Do not imply a successful build until it has actually been run.

## Stage 02 · Ashwing material study

Run `npm run dev` and open `/?benchmark` or `/?benchmark&lod=1`. See [controls, images and measurements](reviews/stage-02/README.md). To regenerate from the project root with Blender 5.3.1 and FFmpeg on PATH, run the commands below. Regeneration replaces the generated source scene, maps, renders and exports. Save manual edits separately first.

```sh
blender --background --factory-startup --python-exit-code 1 --python tools/ashwing.py
node tools/pack-ashwing.mjs
npm run build
npm run e2e -- benchmark.spec.ts --workers=1
```

## Mounted Varkhen and Citizen Kit

Open [the mounted pair](art/actors/mounted.blend) or [the eight-person lineup](art/actors/lineup.blend) in Blender. Press Space to preview and F12 for the lit composition. [Rebuild and rig guide](art/actors/README.md).

With `npm run dev`, append `/?varkhen`, `/?citizens` or `/?citizens&activity` to the local URL. Scroll for distance, use horizontal input for a turn around one subject or to pan across the lineup, and Alt + wheel for height. Try `/?citizens&face=4` for a portrait. The mounted pair also rides on Ember Avenue in the main prototype. Population beyond this sample awaits human review.
