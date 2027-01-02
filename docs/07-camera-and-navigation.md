# 07 — Scroll-only cinematic navigation

## Visitor interaction

The visitor is a camera, not a character. Vertical scroll advances/reverses forward travel; horizontal scroll moves left/right into safe parallel paths, side streets, courtyards and secret branches. It is movement through space, not just a decorative rotation or a slideshow swipe. Use trackpad deltaX/deltaY, mouse wheel, Shift+wheel for horizontal travel on standard mice, and vertical/horizontal touch swipe. Stop input and ease to rest without autonomous travel except the optional opening cinematic. No WASD, avatar, joystick, click-to-move or free-fly controls. Settings are accessible via keyboard; they do not move the camera.

A natural small camera turn, upward reveal, downward descent or lateral pan may be authored along a route. The visitor never needs to manually rotate the camera. Do not force continuing movement after a stop. Reduced-motion mode shortens and softens transitions, avoids dramatic tilts and provides stable horizon; avoid camera bob and fast rotation.

### Connected prototype controls

Scroll to travel forward and back. Scroll horizontally or hold Shift while scrolling to move sideways anywhere. Hold Alt and scroll up or down to raise or lower the camera. Drag with the left mouse button to look around. On touch screens, swipe vertically to travel, sideways to move across, or vertically in the rightmost fifth to adjust height.

The [current route](../src/geography.ts) has wider lateral bounds in the homes and the palace. At stations 396–407, horizontal input also chooses the left reptile gallery or right ruins gallery. Left is the default. The choice persists while crossing and reversing. The paths rejoin at station 457 and the lake bend turns the route toward the east balcony. See [D-016](planning/DECISIONS.md).

Travel follows the same lateral fraction of the available width through transitions. Mouse drag changes orientation only. Optional height and viewing adjustments are bounded and require no extra controls for the default tour.

## Route graph

Stage 01 keeps the full ±5 m overlook at route distance 64. The last vault bay widens to clear its brackets and mineral deposits. Each travel update advances at most four route metres. Missing regional assets hold the camera 48 station metres before a consuming district center in either direction. A failed request discards travel queued beyond that boundary. After retry, scroll again to continue. See the [sweep and recovery tests](../reviews/stage-01/README.md).

Use a typed, world-space, connected route graph. Nodes represent junctions or points of interest and edges contain authored position spline, orientation targets/quaternions, length, district dependencies, entry/exit transforms, main/lateral travel mapping, movement limits and cinematic cue ranges. Use arc-length sampling on Catmull-Rom curves (or equivalent). Store route progress in meters or normalized edge distance with conversion; use sampled lengths to maintain consistent speed. Do not independently transform adjacent chunks into incompatible coordinate systems.

```ts
// Illustrative data contract; adapt only with documented reason.
type Vec3 = [number, number, number];
type RouteNode = { id: string; districtId: string; position: Vec3 };
type RouteEdge = {
  id: string; from: string; to: string; districtIds: string[];
  points: Vec3[]; lookTargets: Vec3[];
  kind: 'main' | 'lateral' | 'connector';
  reversible: true;
  clearanceM: number;
  cues?: { id: string; startM: number; endM: number }[];
};
type NavState = { edgeId: string; distanceM: number; direction: 1 | -1 };
```

Define both entry orientation and tangent continuity at joins. Author branch junctions and lateral corridors as actual connected geometry. At an eligible junction, horizontal input chooses/moves along a corresponding left/right edge; on a lateral edge, horizontal input traverses it both ways and vertical input resumes a supported main connector where physically available. At paths with no safe lateral corridor, clamp input gently; never move through a wall. Clearly communicate available movement with environmental openings, paving lines or an unobtrusive optional first-use hint.

Track route history for reliable reverse traversal through branches; reverse along the actual edge visited, not an arbitrary alternate branch. Explicitly test joining a branch from both directions and getting back to the main route. The two forbidden corridors converge on the same hidden realm; the return edge reaches a connected palace courtyard. Route through secret chamber should be discoverable by ordinary scroll, not dependent on puzzle/click interaction.

## Input processing

1. Normalize wheel delta units (pixel/line/page), Shift+wheel and touch movement to bounded distances.
2. Select dominant axis for diagonal gestures or smoothly blend only where a valid graph supports it. Add dead zone/hysteresis at junctions to avoid unintended branch changes.
3. Accumulate bounded desired progress; choose direction through route topology and ensure destination chunks are ready.
4. On each frame, apply delta-time-independent exponential damping or limited acceleration to target progress.
5. Sample spline and interpolate orientation (quaternion slerp or authored look target) with smooth continuity.
6. Clamp at route boundaries. For unsupported or unloaded routes, hold at the last ready safe position, display subtle status, and resume without teleporting when ready.
7. Update camera pose; emit low-frequency transition/zone events for loading and audio. Avoid per-frame React re-render.

Use requestAnimationFrame/R3F frame loop. GSAP may choreograph opening and gate cues or smooth UI; never run competing GSAP and custom position writers. ScrollTrigger may be unnecessary for a custom 2D route graph; choose deliberately. Do not hijack wheel/touch input inside settings or outside the active experience. Respect browser zoom and native accessibility behavior.

## Cinematic cues

Opening: darkness → exterior mountain approach → guardian tilt → gate opening → descending vault → elevated city reveal. Allow skip intro; after completion the camera begins at a valid path node. Reversing across gate and hidden-door cues must preserve spatial validity (e.g., doors remain open for safe crossing, or reversible animation gates crossing until clear). Main districts reveal focal points and move down to human scale; palace arcs reveal grand architecture; secret descent and Forgotten Realm transition use carefully staged orientation and lighting. Keep camera near standing eye level in streets with occasional intentional elevated views.

## Independent world time and verification

Use an independent world clock for NPC animation, dragon gait/flight, shader motion, sound and particles. Only camera pose and location-driven cues depend on scroll. Test stopping 10 seconds, reversing quickly, horizontal movement, inaccessible side boundary, branch return, touch, rapid wheel, preloading failure, resize and reduced motion. Validate sampled route clearance against static proxy bounds and moving lane envelopes, especially door/stair/bridge routes.

Dependencies: [03 geography](03-world-geography.md), [08 sound](08-music-and-sound.md), [09 technical](09-technical-architecture.md), [10 streaming](10-performance-optimization.md), [12 QA](12-quality-standards.md).

## Gate approach implementation

The camera follows a continuous eye line over the [entrance stairs](districts/entrance.md). The approach uses horizontal station 0–30 m. Manual swing begins at 16 m and reaches full clearance at 24 m. Keep later movement queued until fully open. On reversal keep both leaves open through station 24. A missing avenue layout limits movement to 20 m and holds the gate shut. The cinematic opens from 9.5 to 13 s on its independent timeline.

## Stage 08 grade and lateral gallery

Between stations 30 and 64, u = (station − 30) / 34. The eye follows X = 1.85 sin²(πu), Y = 21.7 − 16u and Z = −8 − 30u before lateral and height input. Width is measured from this curved center. Usable half-width grows from 2.36 m between lamp brackets to 4.46 m at stations 45–47, returning to the existing 5 m terrace reach. See [route](../src/route.ts) and [mesh tests](../tests/foundation.test.ts).
