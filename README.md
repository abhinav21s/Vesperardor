# Vesperardor
## The Kingdom Beneath the Flames

Vesperardor is an original, cinematic, scroll-explorable underground fantasy civilization. The visitor is a moving camera, never a playable character. A fiery, ancient city of dragon-inspired creatures and living citizens leads to a hidden realm beneath the royal palace. The intended deliverable is a performant browser experience, not a game, slideshow, landing page or static concept gallery.

**Connected 3D prototype** — A 30-second 3D opening leads from the mountain causeway through the gate and descending vault to Ember Avenue. Use Skip intro or reduced motion to start at the overlook. Continue through the districts to the palace, both hidden passages, the lake and the return balcony. The art, performances, audio and loading strategy are still in development. See [3D requirements](docs/step-impl.md). See [review frames](docs/review/) and [verification log](docs/planning/PROGRESS.md).

Use Node 22.18 or compatible and run **npm ci** followed by **npm run dev**. Open the local URL on a WebGL 2 browser. Scroll to travel forward and back. Scroll horizontally or hold Shift while scrolling to move sideways anywhere. Hold Alt and scroll up or down to raise or lower the camera. Drag with the left mouse button to look around. On touch screens, swipe vertically to travel, sideways to move across, or vertically in the rightmost fifth to adjust height.

Move sideways beside the home courtyards or just beyond the throne to explore the interior bays. At the bronze sphere in the secret chamber, scroll sideways before the fork. Left selects the reptile passage and right selects the ruins. Both lead to the lake. Backtracking follows the branch you took.

The seven original Meshopt GLBs are checked in under public. Run **npm run models** to rebuild them from tools/sculpt.mjs on Node 22. The cliff and material derivatives are checked in under public/stone. See [asset provenance and optional rebuild](docs/planning/ASSET-INVENTORY.md). All reference artwork stays in docs/review. Run **npm run lint**, **npm test**, **npm run build**, then **npm run e2e**. The browser suite starts its own production preview and writes review frames. It expects installed Microsoft Edge by default. Set PLAYWRIGHT_CHANNEL to chrome for installed Chrome. Read the canvas data-profile attribute in browser developer tools for rolling metrics.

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
