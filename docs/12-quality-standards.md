# 12 — Quality standards, verification and acceptance

## Artistic acceptance

- The city is geographically connected, not a group of unrelated slides. Every building/prop has a purpose, consistent scale and material logic.
- Entrance cinematography delivers darkness, an exterior volcanic landscape, paired monumental guardians, gate, underground descent and a spectacular reveal rendered in real time; intro can be skipped, sound can remain off.
- The art resembles deliberate handcrafted fantasy: credible texture/materials, expressive silhouettes, controlled composition, nuanced lighting, variation, no generic AI aesthetic or visible temporary primitives in a production milestone.
- Moving citizens appear natural, calm and approachable. Male appearance/clothing and female hairstyles/roles follow [05](05-citizens-and-culture.md). No duplicate-clone crowd, obvious foot sliding, synchronized loops or clipping.
- Every animal is dragon-inspired; mount/rider gait and creature anatomy are believable. No ordinary fauna.
- Market produce has original species-specific shapes; homes, recreation spaces, gardens and workshops reflect daily life.
- Palace remains a recognizable landmark. Secret opening, branching routes, moving Nethrals, hidden cool-colored realm, primordial dragon and return route fulfill the intended emotional progression.
- Audio is original or appropriately authorized, coherent, not abruptly restarting or overwhelmingly loud.
- Every district has unique atmosphere while sharing the world design language.

## Functional test matrix

| Test | Expected result |
|---|---|
| Cold load | Clear loading state, essential assets first, no missing required geometry |
| Intro / skip | Smooth cinematic path and valid entry after skip |
| Vertical wheel both directions | Smooth forward/backward trajectory; reverse returns along actual path |
| Horizontal trackpad / Shift+wheel | Actual left/right branch movement where valid, safe clamp otherwise |
| Touch vertical/horizontal | Equivalent supported movement without accidental page scroll |
| Stop scrolling | Camera comes to rest; independent citizens/dragons/particles/audio continue |
| Cross junction / reverse | No wrong branch, camera jump, clipping or route lock |
| Rapid scrolling / slow network | Safe loading boundary; no stalling into blank scene; retry works |
| Palace secret reveal | Door cue occurs safely and remains reverse-compatible |
| Forbidden routes A/B | Both branch options safely converge; no attacks or puzzle |
| Return | Physically linked return reaches palace courtyard/final overlook; backward navigation works |
| Camera clearance | Sample all reachable routes against building/terrain bounds and actor lanes |
| Sound permission | Silent before activation, fade-in on explicit action, mute/volume and crossfade work |
| Graphics / reduced motion | Quality settings apply without losing route state; stable horizon and reduced effects |
| Resize/context loss | Responsive view, safe recovery or clearly identified fallback |
| Repeated traversal | Shared assets retained/disposed correctly; no persistent memory growth |
| Unsupported device | Honest, useful lightweight fallback without crash |
| UI keyboard access | Settings accessible and focus visible; no game movement controls |

## Test procedure

Run actual TypeScript checking, lint, unit tests and production build. Implement automated tests for route graph connectivity, edge sampling, normalization, stream race/dedup/refcount and zone hysteresis. E2E tests should simulate wheel and horizontal input, touch where supported, intro skip, reverse, settings and asset failure. Validate browser behavior on Chromium, Firefox, Safari where available, and mobile touch; list tests not run. Use manual visual inspection and recorded walkthroughs at normal speed plus still frames from near/mid/far positions for each district at low/medium/high. Test scene edges and lateral camera views so flat assets or clipped geometry cannot hide.

## Performance acceptance

Capture actual results against [10](10-performance-optimization.md) on named reference devices, including p95 frame time, transfer size, draw calls, texture/memory estimate, active chunks and repeated traversal. Treat targets as goals, not guarantees. Profile cold/cache and slow-network loads. Fix reproducible frame spikes, unbounded memory or missing resources before declaring a polished milestone.

## Review and evidence

For each phase enter in PROGRESS.md: date, scope, test commands, results, browser/device, screenshots or videos (if available), measured metrics, approved art assets, known flaws and remaining work. Mark partial or blockout clearly. A successful code build is not evidence that final visual fidelity has been reached. A polished vertical slice must be accepted before expanding full world production. No release until blockers are honestly accounted for.

See [vision](01-project-vision.md), [art](02-art-direction.md), [navigation](07-camera-and-navigation.md), [assets](11-asset-requirements.md), [roadmap](planning/ROADMAP.md) and [progress](planning/PROGRESS.md).
