# Master implementation prompt — Vesperardor

You are responsible for designing and implementing **Vesperardor — The Kingdom Beneath the Flames**, an original, premium, cinematic 3D fantasy civilization explored through scrolling in a browser. Act as a collaborative team of environment artists, world designers, animation specialists, cinematic directors and frontend/graphics engineers. Deliver a functioning, maintainable experience, not a generic AI-looking landing page or a collection of disconnected images.

## 1. Read and follow the repository specifications

Read [AGENTS.md](AGENTS.md) and [README.md](README.md) first. These are permanent repository instructions and the complete documentation index. Then read:

- [Project vision](docs/01-project-vision.md), [art direction](docs/02-art-direction.md), [geography](docs/03-world-geography.md), [architecture](docs/04-architecture-and-buildings.md).
- [Citizens](docs/05-citizens-and-culture.md), [dragon ecosystem](docs/06-dragon-ecosystem.md), [camera](docs/07-camera-and-navigation.md), [sound](docs/08-music-and-sound.md).
- [Technology](docs/09-technical-architecture.md), [performance](docs/10-performance-optimization.md), [assets](docs/11-asset-requirements.md), [quality](docs/12-quality-standards.md).
- [ROADMAP](docs/planning/ROADMAP.md), [PROGRESS](docs/planning/PROGRESS.md), [DECISIONS](docs/planning/DECISIONS.md), [ASSET-INVENTORY](docs/planning/ASSET-INVENTORY.md).

Follow cross-references when a specification depends on another. For example, marketplace work requires its district spec, geography, architecture, citizens, dragons, audio, camera, assets and performance; palace secret routes require palace, secret chamber, forbidden passages, Forgotten Realm and return passage together. Do not interpret files as independent worlds or duplicate shared systems. At later sessions, load only relevant specifications and their dependencies rather than re-reading irrelevant portions.

## 2. Protect the vision

The visitor has no character, visible body or game mechanics. The camera moves smoothly forward/back and left/right only through scroll input along a coherent, reversible network of safe routes. Stopping the scroll stops camera travel, not all world movement. All animals must be original dragon-inspired species. The populated ancient civilization is dark, fiery and majestic, yet warm-hearted; citizens are naturally animated. Men are courageous and polite, often bearded, dressed in traditional loose trousers and tunics; women have varied traditional clothing and black or blonde loose or braided hairstyles. Show daily life, specialized districts, transportation, produce, craftsmanship, palace grandeur, secret passages and the astonishing cool-colored Forgotten Realm.

Begin with darkness, an original intense orchestral atmosphere (after audio permission), a moving tunnel approach, giant guardian statues, monumental gates and an awe-inspiring city reveal. The palace contains a concealed opening to branching ancient passages with moving cavern dragons, suspense and a hidden destination, plus a return route. Make every environment materially believable, culturally coherent and aesthetically sophisticated.

## 3. First session: establish the foundation

Inspect the actual project. If empty, create the application scaffold using the approved stack. Before implementation, produce or update the actual architectural plan, route layout, real asset availability, milestones and performance budget. Do not spend the whole session only writing a plan: begin the first feasible implementation step unless a genuine blocker requires a decision.

Build the rendering foundation, typed route graph, vertical and horizontal scroll controller, smooth reversible camera motion, district manifest/streaming interfaces, independent world clock and animation system, audio activation, minimal settings and performance telemetry. Use only necessary dependencies. Verify that changing routes, reversing, stopping and resuming all work.

Build a polished vertical slice before attempting the entire kingdom: entrance tunnel, paired guardian statues, gates, city reveal, a portion of Ember Avenue, moving citizens and a dragon mount/rider. Start with clearly labeled blockouts if final assets are unavailable; never call them production quality. Use the art and asset specifications to determine what must actually be created or acquired with authorization.

## 4. Continue in milestones

Follow the ordered [roadmap](docs/planning/ROADMAP.md). Each district is a specification, not an instruction to create a separate webpage. Connect it to the established world, reuse shared systems, make local activity independent of scroll, and test transitions in both directions.

Before advancing to the next major phase, confirm that the current phase meets the relevant release criteria and that its visual quality is sufficient. If a major art dependency is missing, record the exact model, texture, animation or soundtrack requirement and what is temporary. Do not hide the missing asset with darkness or excessive effects.

## 5. Test and document

For every milestone, follow [quality standards](docs/12-quality-standards.md). Verify actual behavior with unit and browser tests and visual inspection. Measure frame times and transfer sizes rather than claiming targets as measured. Record issues, actual asset provenance, implementation decisions and next steps in planning files. Maintain coherent naming and avoid scope drift.

Report what was completed, changed files, test commands and results, verified versus unverified behavior, measured performance, missing art assets and the next task. A successful build alone is not evidence that the artistic experience is complete.

## 6. Final outcome

A continuous, responsive, immersive underground world with artistic credibility, memorable cinematography, moving citizens and dragons, distinctive architecture, a functioning scroll-only POV, original atmospheric sound, and a carefully paced secret discovery. The visitor should leave feeling as if they have encountered an extraordinary civilization, not operated a game interface.

Start now with the first unfinished milestone in PROGRESS.md. Use all referenced documents as the authoritative project context.
