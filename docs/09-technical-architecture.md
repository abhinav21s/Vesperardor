# 09 — Technical architecture and implementation

## Stack and scope

Use Vite + React + TypeScript for application and tooling; Three.js via React Three Fiber for rendering and frame loop; selectively use Drei loaders/helpers; Zustand for low-frequency shared settings and navigation events; GSAP for suitable cinematic cues, not as a competing camera controller. Blender is the modeling/rigging/DCC tool. GLB/glTF is the runtime format with Meshopt geometry compression, KTX2/Basis Universal textures and processing via glTF Transform or equivalent. Draco is an alternative for compatible assets if benchmarks justify it, not a mandatory second compression layer. Use WebGL 2 baseline; WebGPU is only an optional independently verified enhancement. Use Web Audio API, optionally Howler.js when beneficial. Prefer static CDN-friendly deployment; no backend/account/database.

Choose compatible dependency versions when building and pin via a lockfile. Do not assume current APIs without verifying installed versions. No Unity/Unreal browser build, massive physics framework or arbitrary AI NPC simulation.

## Proposed structure

```text
src/
  app/
  components/{interface,loading,settings}/
  engine/
    rendering/
    camera/
    navigation/
    streaming/
    lighting/
    animation/
    audio/
    effects/
    performance/
  world/
    districts/{entrance,ember-avenue,marketplace,residential,recreation,artisans,
               gardens,transportation,dragon-sanctuary,ancient-temple,royal-palace,
               secret-chamber,forbidden-passages,forgotten-realm,return-passage}/
    routes/
    characters/
    creatures/
    materials/
    environment/
  stores/
  hooks/
  config/
  utilities/
  types/
  tests/
public/
  assets/{models,textures,animations,audio,environments,lightmaps,manifests}/
tools/
  asset-processing/
```

Treat this as suggested layout; adjust thoughtfully and log decisions. Store source art outside public runtime assets, or in a separate controlled asset workspace with tracked provenance. Keep output artifacts content-hashed and cacheable.

## Runtime responsibilities

| System | Responsibility |
|---|---|
| App shell | Full-viewport canvas, minimal accessible settings, loading, fallback and error recovery |
| Renderer | One scene/canvas, color pipeline, cameras, lighting, resolution, optional restrained post-processing |
| Navigation | Scroll normalization, graph traversal, state/history, boundaries, path/junction logic |
| Camera | Single pose authority; sample route, smooth position/orientation, apply cinematic cues |
| Streaming | Resolve chunk dependency graph, predict next assets, load/cache/unload/refcount, coordinate readiness |
| World simulation | Delta-time-based animation independent of navigation; stable clock, visibility culling |
| Population | Spawn seeded citizen/creature variants, movement curves, animation mixers, task anchor logic |
| Lighting and effects | Baked illumination, few dynamic lights, shader effects and adaptive particles |
| Audio | Gesture activation, zone buses, spatial emitters, crossfade and lifecycle |
| Telemetry | Frame time, draw calls, triangles, render resolution, active chunks, load errors and actual asset sizes |

## Data contracts

The [opening layouts](../src/stream.ts) and [city manifests](../src/residency.ts) share the route coordinate system. City bounds are longitudinal station intervals. Each socket records the floor point, branch, forward tangent, heading and camera half-width. The return terminates on the east palace balcony. Regional leases currently cover gardener and Elder. The main cast, cliff levels and stone maps remain shared startup resources. See the [Blender export convention](../art/foundation/README.md).

Use validated typed configuration (JSON/TS manifests with schema checks) rather than scattering unstructured values. A district manifest owns world transform, bounds, route IDs, model/texture/lightmap/audio dependencies, entry/exit sockets, spawn points, behavior routes, focal cues, lighting config and quality variants.

```ts
// Illustrative interfaces (refine against actual loader implementation).
type AssetRef = {
  id: string; url: string; kind: 'glb' | 'texture' | 'audio' | 'lightmap';
  bytes?: number; dependencies?: string[];
};
type DistrictManifest = {
  id: string; adjacent: string[];
  rootPosition: [number, number, number];
  bounds: { min: [number, number, number]; max: [number, number, number] };
  requiredAssets: string[]; optionalAssets: string[];
  routeIds: string[]; entryNodeIds: string[];
  populationIds: string[]; audioZoneId: string; lightingPresetId: string;
};
```

Ensure manifest IDs use the geography IDs and route contract in [07](07-camera-and-navigation.md). Reject duplicate nodes and asset IDs, dangling route edges, disconnected main routes, invalid bounds and missing required assets at build/test time.

## Runtime lifecycle

1. Create shell, capability detection, loading view and audio state.
2. Boot renderer with conservative quality defaults; preload essential opening assets and decoder resources.
3. Initialize validated route graph and entry camera; begin optional cinematic once required content is ready.
4. Normalize input and update target navigation state. Streaming predicts adjacent route destinations; never advance through unavailable geometry.
5. Each frame: update world clock and active simulation, update camera pose, visibility/LOD and audio positions, render, sample metrics at bounded intervals. Keep high-frequency values in refs/engine state rather than React/Zustand updates every frame.
6. On district boundary: attach new chunk before leaving prior safe section, update audio zone, retain previous assets temporarily, unload far chunks when safe. Refcount shared assets so one unload cannot dispose a material in use elsewhere.
7. On resize/quality change: adjust renderer resolution, shadows, effects and populations without losing path state.
8. On context loss or load failure: freeze safe view, gracefully restore/reload resources, provide retry or fallback. Cancel stale asynchronous loads and cleanup listeners, mixers, textures and audio on unmount.

## Minimal interface and accessibility

Canvas covers viewport with only necessary controls: sound enable/mute/volume, quality auto/low/medium/high, reduced motion, fullscreen optional, skip intro, subtle loading/retry and optional district identification. Use focusable semantic controls, readable contrast, accessible naming and mobile touch; no mandatory fullscreen or heavy marketing elements. Provide static cinematic fallback with clear labeling when GPU unsupported, not a claim of full interactive 3D. Preserve state during quality changes and make audio independent.

## Validation and deployment

Use TypeScript strict mode, linting, unit tests for input/graph/streaming references, integration tests for state and loading races, end-to-end browser tests for wheel/touch, reverse, branch, failure and settings. Use browser screenshots/video and GPU profiling for actual art/performance evidence. Build with production bundling, split chunks when justified, compress transfer, configure asset cache headers and correct MIME/CORS for decoder/texture/audio assets. Test cold and cached loads in Chromium, Firefox and Safari where available, plus touch hardware. Document untested platforms.

References: [03](03-world-geography.md), [07](07-camera-and-navigation.md), [08](08-music-and-sound.md), [10](10-performance-optimization.md), [11](11-asset-requirements.md), [12](12-quality-standards.md), [roadmap](planning/ROADMAP.md).
