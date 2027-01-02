# Vesperardor · Stage 00 audit and visual direction

**Ready for review · 2 January 2027 · approval pending**  
[Stage brief](../../prompts/00-audit-and-vision.md) · [Reference gallery](../../references/README.md) · [Browser results](checks.txt) · [Blender inspection](blender.txt) · [Tracker](../STAGE-TRACKER.md)

**Keep the connected journey. Rebuild its visual quality around a single exterior-to-avenue benchmark.** The local prototype reaches all fifteen districts and returns physically to the palace. Its strongest evidence is the reversible route and the life that continues when the visitor stops. Its biggest visual weakness is the reveal. It looks down a straight road toward fog, with no readable river or palace to orient the visitor. The route also has a reproducible obstruction at both ends of the overlook.

This audit covers the working tree based on 2f6aeb9, including local assets. I reviewed the [entry instructions](../../START-HERE.md), [repository rules](../../AGENTS.md), [master brief](../../prompt.md), [specification index](../../README.md), all twelve shared specifications, fifteen district briefs, [reconstruction feedback](../../docs/step-impl.md), both production addenda, planning records, references and [ordered stage index](../../prompts/README.md). The scope ends at inspection, measurements and proposals. No changes to the experience, source art or live scene. No public deployment was identified or tested.

## Current build in Edge

| Exterior approach | Guardian court |
|---|---|
| [![Distant causeway and flyer](approach.jpg)](approach.jpg) | [![Paired statues and bronze disk](court.jpg)](court.jpg) |
| **Descending vault** | **Ember Avenue** |
| [![Torchlit vault](descent.jpg)](descent.jpg) | [![Street after stopping](street.jpg)](street.jpg) |

### First defect to address when implementation is authorized

At the handoff, skip the intro, stay at normal eye height and send horizontal wheel deltas of −400 and −200 pixels. Then send +400 three times. At route distance 64 m the camera reaches x = −5 and +5 as designed. **Nearby geometry obscures almost the entire scene at both limits.** Even x = −3.5 shows an intrusion. Position assertions pass because they check movement, not the resulting sightline. The vault remains visible until d = 69. Inspect its last rib and fixtures against the terrace envelope first. Exact offending surfaces remain unconfirmed.

| [Left limit](left-limit.jpg) | [Center](overlook.jpg) | [Right limit](right-limit.jpg) |
|---|---|---|
| ![Blocked left](left-limit.jpg) | ![Center path](overlook.jpg) | ![Blocked right](right-limit.jpg) |

Preserve useful lateral travel. Sweep across the complete width in both directions at low, default and high eye levels, including approach and retreat. Check actual mesh clearance and image visibility. Keep [west at −3.5](west.jpg), [reverse at d = 16](reverse.jpg) and [drag view](look.jpg) as regression references.

### Independent activity

| [Stopped at d = 84](pause-a.jpg) | [Same camera after 10.1 seconds of waiting](pause-b.jpg) |
|---|---|
| ![Pedestrians and rider before](pause-a.jpg) | ![Pedestrians and rider after](pause-b.jpg) |

The pedestrian in yellow approaches on the left, the red figure recedes and the rider changes position on the right. Recorded world time advances from 5.75 to 16.09 s while pose remains steady. This establishes visible motion on the avenue. Foot planting, saddle contact and task quality still need moving close-ups.

## Direction for approval

The emotional sequence is anticipation outdoors, awe below the mountain, intimacy in homes and workshops, reverence at the sanctuary and temple, grandeur in the palace, suspense below it, relief at the hidden lake and a quiet homecoming. Keep one continuous first-person view. No avatar, hands, HUD, gameplay, keyboard locomotion, free flight or teleport links. The cinematic and its accessible skip precede reversible scroll travel. Every animal has original draconic anatomy. Tension comes from echoes, distance and movement without attacks or scares.

| Benchmark | Evidence and proposed change |
|---|---|
| [01 · Exterior](../../references/01-exterior-entrance.png) | [Early frame](start.jpg) shows a rose sunset, a planar wing silhouette and abrupt cliff joins. [Court](court.jpg) shows similar crowns, stiff hands, smooth robes and bright bases. Keep the scale and exterior sky. Build blue-hour ridges, layered faults, a supported wet causeway, worn stair edges, guard-sized scale cues and recessed bronze leaves with folded wings and working hardware. Give each bearded guardian a distinct bearing and carved cloth weight. |
| [02 · Kingdom](../../references/02-underground-kingdom.png) | [Threshold](opening.jpg) and [vault](descent.jpg) conceal the city, but repeated striped ribs, cone minerals and orange paving dominate. Vary width and height, reveal founding murals in pools of torchlight, then frame a clean river under supported bridges. At the [overlook](overlook.jpg), close the purple gaps with a continuous rock roof, receding stone piers and asymmetric inhabited terraces. Establish one high palace silhouette shared with the [return](final-overlook.jpg). |
| [03 · Street](../../references/03-living-civilization.png) | [Street](street.jpg) and [market](marketplace.jpg) have a broad empty axis, repeated windows, bright parallel trim, striped canopies and fruit balls. Bring trades up to the walking lane. Recess shop interiors, hang worn burgundy awnings, group baskets and cut specimens by provenance, and stage handoffs alongside a separate mount lane. Use the reference for light, clothing palette, placement and activity only. |
| [04 · Characters](../../references/04-character-design-reference.png) | [Home](sitting-room.jpg) and [gardens](gardens.jpg) reveal blunt hands, simple facial planes and repeated bodies. Follow the [approved style](../../docs/CHARACTER-DESIGN-STANDARD.md) for all residents, riders and guards. Sculpt mature illustrated forms in 3D with calm expressions, groomed beards, loose trousers, layered kurta-inspired tunics, shawls and tailored workwear. Keep architecture realistic. |

For Stage 06, propose four distinct adult male and four distinct adult female base identities first. Vary geometry, age, build, light through dark complexions and undertones independently of role. Include black, blonde and older gray hair, loose, tied and braided styles, varied beards, optional earrings, necklaces, both or neither. Compare real heads and silhouettes in neutral, lantern and shadow views, including profile and back. Test blinking, breathing, gait, hands and garment fit. Review the lineup before expanding to crowds, elders and families. Only the illustrated direction has prior approval.

Use charcoal and weathered slate, aged bronze, muted burgundy and cream. Localize amber around lamps, hearths, windows and forges against legible blue-gray shadows. Reserve geothermal glow for isolated features away from drinking water and crops. Connect the guardians' folded wings to temple reliefs, royal artifacts and older lake ruins. Use original glyphs sparingly. The [production brief](../../docs/PRODUCTION-ADDENDUM.md) governs the blue-hour exterior and character standard over earlier imagery. Keep reference images outside the runtime.

## Fifteen connected districts

All entries are prototype observations. Coordinates are current district root station / floor height in metres unless marked d. Stage numbers identify **future** work. Each row links to its full specification and current frame.

| District and anchor | What exists | Remaining work and planned stage |
|---|---|---|
| [Entrance](../../docs/districts/entrance.md) · d 0–64 | [Gate](court.jpg), sliding leaves, flyer and vault | 02–10 · paired sculptures, mechanical gate, approach, patrols, geology, descent, reveal, score and accessible handoff. Clear terrace edges. |
| [Ember Avenue](../../docs/districts/ember-avenue.md) · d 64 to s 96 | [Road](street.jpg), crossing, walkers and mounted loop | 11 · real side streets, raised paths, drainage, varied shops, greeting and carrying, protected traffic, plaza sightline. |
| [Marketplace](../../docs/districts/marketplace.md) · 112 / 0 | [Stalls](marketplace.jpg) with vendors | 12 · browseable aisles, courtyards, weighing and exchange, ten distinct produce families shared with 16, textiles, books, pottery and service access. |
| [Residential](../../docs/districts/residential.md) · 144 / 0 | [Mirrored bays](residential.jpg), reachable [room](sitting-room.jpg) | 13 · curved lanes, carved and freestanding homes, dining, sitting and sleeping spaces, courtyard families, Sylrakes and garden views. |
| [Recreation](../../docs/districts/recreation.md) · 176 / 0 | [Fountain and platform](recreation.jpg) | 14 · plaza connection, flowing water, musicians, elders, storytelling, toys, seating and noninteractive board props. |
| [Artisans](../../docs/districts/artisans.md) · 208 / 0 | [Open sheds and forge](artisans.jpg) | 15 · ventilated workshops, loom, pottery, carving, metalwork, furniture, instrument and manuscript making, hand contact and shared finished goods. |
| [Gardens](../../docs/districts/gardens.md) · 240 / 2 | [Beds and channels](gardens.jpg) | 16 · terrace overlooks, clean sluices, cisterns, fungi and plant growth stages, harvest and deep-water Aquaraks. |
| [Transportation](../../docs/districts/transportation.md) · 272 / 4 | [Mounts and parked carts](transportation.jpg) | 17 · protected observation bay, feed, tack, troughs, turning space, Tharok harness and moving cargo. |
| [Sanctuary](../../docs/districts/dragon-sanctuary.md) · 304 / 7 | [Nests and cropped flyer](dragon-sanctuary.jpg) | 18 · high hollows, guarded ledge, water, caretaker paths and rare perch, stretch, launch and glide performances. |
| [Temple](../../docs/districts/ancient-temple.md) · 336 / 10 | [Circular colonnade](ancient-temple.jpg) | 19 · test pillar variants, sacred flame, Fire, Stone, Water and Dragon murals, scholar tasks and shrine loop. |
| [Royal palace](../../docs/districts/royal-palace.md) · 368 / 13 | [Throne and books](royal-palace.jpg), [table bay](council.jpg) | 20–21 · shelf, stair, bridge, towers, courtyard and real vaulted hall, library, council maps, gallery, gardens, balcony, royal staff and concealed panel. |
| [Secret chamber](../../docs/districts/secret-chamber.md) · 400 / 9 | [Sphere and braziers](secret-chamber.jpg), sliding disk panels | 22 · integrate a single worn mural door with palace, stair and map alcove, mineral hints, branch clues, safe delayed-load reversal. |
| [Forbidden passages](../../docs/districts/forbidden-passages.md) · 432 / 5 | [A](forbidden-passages.jpg) and [B](ruin-gallery.jpg) use scaled Varkhens | 23 · root-lined bridge, wall-crawling Nethrals, ruined sculpture gallery and falls, shared descent. |
| [Forgotten Realm](../../docs/districts/forgotten-realm.md) · 464 / 1 | [Turquoise lake](forgotten-realm.jpg), [Elder study](elder.jpg) | 24 · elevated reveal, protected lakeside branches, eroded ruins, living roots around crystal, subtle spores, Aquaraks and singular breathing Elder. |
| [Return](../../docs/districts/return-passage.md) · 496 / 1 | [Arch](return-passage.jpg), [bend](lake-bend.jpg), [ascent](ascent.jpg), [balcony](final-overlook.jpg) | 25 · vary masonry and transitions, return to the same occupied palace terrace, recognizable skyline, lateral panorama, calm reprise and reversible stop. |

## Coordinates and transition sockets

[Route](../../src/route.ts) · [Geography](../../src/geography.ts) · [Deck](../../src/terraces.ts) · [Sequence](../../src/sequence.ts)

Preserve right-handed Y-up metres, +X east and −Z forward on the main road. The cinematic begins with an eye at (−11,30.7,52). The reversible path begins at (0,21.7,22). Use floor-center sockets plus a 1.7 m eye offset, with the existing −0.75 to +1.5 m adjustment. Below are proposed names for current positions. These are not yet exported sockets.

| Socket | Floor XYZ | Travel and cue |
|---|---|---|
| start → threshold | (0,20,22) → (0,20,−8) | d 0 → 30. Doors slide at d 20–28 on manual travel, 11–16 s during intro. |
| overlook | (0,4,−38) | d 64, after a 34 m descent. Forward −Z, lateral ±5 m currently obstructed. |
| street → city | (0,0,−58) → (0,0,−72) | d 84.396 → 98.396. Switch to city sampler at s 72, continue to market boundary s 96. |
| home / council | (0,0,−144) / (0,13,−372) | Width expands from ±1.4 m to ±8.1 and ±7.2 m respectively. These bays currently use lane offsets. |
| panel → fork | (0,10.33,−386) → (0,9,−407) | Panel opens s 377–385. Its group origin is at y 14. Choose A by default or B horizontally during s 396–407. |
| A / B → merge | (±6,5,−432) → (0,1,−457) | A west, B east. Separate s 407–423, converge 441–457. Preserve selection through reverse. |
| bend → ascent → final | (0,1,−504) → (40,1,−504) → (40,13,−355) | 20 m radius half-turn toward +Z, straight from s 566.83, 12 m rise over 120 m, finish at s 715.83. |

For the city, s = d − 26.396 approximately. Station measures horizontal progression and omits additional travel on grades and branches. Roots for the last 13 rows are (0, floor, −station). Use the existing level and cityPoint functions for boundary positions, including both branches. Interior handoffs use the midpoints between successive roots, with ramps from center −22 to center −10. The last 13 m return to the palace zone. Keep thresholds distinct from overlay labels and geometric seams.

Proposed manifest entries pair a shared socket ID with world position, forward tangent, up vector, lane widths, clearance envelope, adjacent route IDs, bounds, surface, lighting, audio and readiness dependencies. Match both ends in world space after Blender Z-up conversion. Check floor, tangent and parapet continuity in both directions. Retain saddle and task attachment transforms separately. Sample actual arc lengths for additions. Author and test each new lateral edge before connecting it. The current single branch flag cannot represent a general history of merged side routes.

## Implementation and assets

- **Retain** the Vite, React, strict TypeScript, Three.js, R3F and Zustand [shell](../../src/main.tsx), one [camera writer](../../src/world.tsx), 30 s intro, skip, input damping, Shift and horizontal wheel, two-axis swipe, bounded Alt or edge-swipe lift and optional drag orientation. Reduced motion skips the opening. Tree and final turns still apply in code. Check comfort. Keep the WebGL 2 retry screen, manual quality controls and independent clocks.
- **Extend** the [two JSON leases](../../src/stream.ts). [Cast loading](../../src/cast.tsx) requires both cliff levels, surface maps and all seven Meshopt studies including the Elder at startup. [City](../../src/city.tsx) samples every 10 station metres and builds nearby [districts](../../src/districts.ts) inside 112 m, switching to occupants and detailed cliff inside 37 m. This saves drawing work. Full per-district network loading, reverse retention, cancellation, GPU accounting and eviction remain open. The reported chunk count only tracks the first two layouts.
- **Replace progressively** the repeated [facades](../../src/study.ts), stretched coastal [cliff](../../src/geology.ts) instances, universal [mineral material](../../src/surface.ts) on unmatched meshes, following amber light and simplified joint loops. Keep the licensed stone sets for tests, reusable geometry batching, fire, water and cloth studies. The seven GLBs carry skins with zero embedded clips or images. Two human bases with vertex recolors cannot supply the required identities. Preserve lane timing and saddle relationships as test cases.
- **Audio** currently provides [three seconds of looped filtered noise](../../src/wind.ts), permission, volume, tab attenuation and mute. No original music, district sound beds or positional effects found. Plan silent startup, an original gate swell, trade and water sounds, creature calls, sparse passage echoes, a cool lake variation and gentle reprise. Use separate buses, bounded emitters, adjacent-zone loading and reversible crossfades with hysteresis. Audit rights and audition transitions.
- **Packaging** still copies the unused 11,867,132 B pillar master and retired threshold JPEG into the static output. Keep the originals intact and plan a curated production export. No current app reference to the pillar was found. Older docs/review files were already missing locally. I inspected the earlier concept and frame set from Git in isolation. The prior linked pillar studio PNGs were unavailable. Current evidence below is independent of them.

### Blender and workstation

[Live material viewport](blender.png) · [MCP object list](blender.txt) · [Editable source](../../art/temple/Ancient%20Basalt%20Pillar.blend) · [Existing GLB](../../public/stone/ancient-basalt-pillar.glb)

![Existing Pillar of the First Flame in Blender](blender.png)

Blender 5.3.1 responded through MCP add-on 2.12, matching protocol 23. The active unsaved Pillar of the First Flame scene contained 27 meshes, five lights, one camera and one empty. Foundation was active. Inspection and viewport capture only. No save, import, export or modeling. The disk GLB header confirms 40,480 triangles and six images. The live session was not compared byte for byte with the saved source.

Windows workstation with i5-12450H, 8 cores / 12 threads, 8 GiB installed RAM, Intel UHD and RTX 2050 with 4096 MiB VRAM. Budget for one local Blender subscene at a time, linked kits, Eevee previews and selective bakes. No external production team or paid services assumed. Sequence environment sculpting, character and creature rigging, animation, sound, integration and device QA as separate review tasks. Hero anatomy, weight painting, work contact and original audio need individual review. Remote generation and cloud rendering were disabled.

## Proposed production plan

Use the [roadmap](../../docs/planning/ROADMAP.md) for scope and [stage index](../../prompts/README.md) for order. Each number requires its own review and request. No later stage has begun.

| Stages | Shared requirements and evidence |
|---|---|
| 00 | Vision, conflicts, assets, geography, machine and measured prototype. This report is the approval request. |
| 01 | Specs 03, 07, 09–12. Preserve controls, resolve overlook clearance, verify Blender-to-browser scale, sockets, graph history, readiness, retry and memory disposal. |
| 02 | Specs 02, 04, 10–12. Benchmark one occupied-scale stone bay with stair, rail, opening, cloth, lantern and bronze trim. Inspect neutral and cinematic light, wall seams, UVs, scale and LOD. |
| 03, 04, 05, 06 | Specs 05–06 and character standard. Review guardians, Aetherwing flight, Varkhen gait with seated rider, then distinct animated citizens. Require near, side, back and distance evidence. |
| 07, 08, 09, 10, 11 | Specs 01–04, 07–08. Assemble exterior, vault, enclosed panorama, cinematic and avenue in order. Check opening from darkness, audio opt-in, guarded crossing, skip, pause and reverse. Review this complete slice before city expansion. |
| 12–17 | Living city rows above. Link produce to crops and crafts to furnishings. Validate lateral paths, contact, separate animal lanes and loading at each crossing. |
| 18–21 | Sanctuary, temple, palace exterior and interiors. Verify changes of scale, the same landmark in all views and physically connected rooms. |
| 22–25 | Chamber, both passages, lake and return. Exercise fast and slow crossings, failed loads, backtracking from the lake via each branch and return to the same geography. |
| 26 | Specs 05–08. Finish original score, ambient loops and animation polish. Test muted startup, repeated zone crossings, late activation and paused travel. |
| 27, 28 | Specs 09–12. Complete visual, motion, accessibility, memory, network and browser QA, then release review, rights, cache and MIME checks, documentation and authorized handoff. |

### Asset layout proposal

Keep the [inventory](../../docs/planning/ASSET-INVENTORY.md) as the record of creators, licenses, status, source, bytes, triangles, maps, pivots, clips, LOD, sockets and approval. Proposed additions only.

```text
art/
  shared/{architecture,materials,props}/
  characters/{rigs,faces,hair,wardrobe,accessories,clips}/
  dragons/{species}/
  districts/{district-id}/
  audio/{masters,stems,effects}/
tools/asset-processing/
public/assets/
  manifests/{district-id}/
  models/{shared,district-id}/
  textures/{trim,atlas,hero}/
  animations/
  lightmaps/{district-id}/
  audio/{zone-id}/
reviews/stage-NN/
```

Priority P0 covers TECH-01, ARC-01/02, MAT-01, PROP-01, ENV-01–04, PAL-01 silhouette, HUM-01/02, DRG-01/04, FX-01 and opening audio. P1 adds public district kits, cargo, companions and produce. P2 adds sanctuary, temple, palace and water species. P3 adds concealed architecture, Nethral, Elder, hidden ecology and return. Introduce species by first required appearance. Keep optional Flicker drakes optional. Bake high-to-low detail and indirect light, use 512–1024 px maps with selective 2048 hero detail, Meshopt and decoder-tested KTX2, shared rigs, instancing and projected-size LOD. Validate actual browser imports and provenance before approval.

## Verification and limits

[Full console output](checks.txt) · [Unit tests](../../tests/core.test.ts) · [Browser suite](../../tests/world.spec.ts)

The isolated working copy used existing dependencies, Node 22.18.0 and npm 10.9.3. Lint passed, 12/12 unit tests passed, strict TypeScript and Vite production build passed. Vite warned about the 1,233.41 kB JS chunk (351.64 kB gzip). Five Edge tests passed in 2.2 minutes. One supplementary capture test passed its position checks in 25.8 s and exposed the visual failure above. The 34 JPEGs are current browser captures at 900 × 540 CSS pixels.

Verified intro and skip, reduced-motion entry, wheel, Shift, drag, height, emulated touch, station clamps, stop and resume, reverse, home and council bays, A then return to fork, B to lake and balcony, reversal via B, layout and model 503 retries, resize and simulated WebGL loss fallback. Floor and vertex sampling cannot establish full clearance against triangles or moving actors.

Headless Edge 159 used Intel UHD via ANGLE D3D11. Local Resource Timing transfer was 4,097,180 B including resources. Rolling frame intervals cover up to 240 samples and can include travel and construction. These are CPU-side frame intervals. Render counts are snapshots.

| View | Buffer | Mean ms | p95 ms | Calls | Triangles |
|---|---|---:|---:|---:|---:|
| Low street d 92 stopped | 585 × 351 | 7.02 | 8.1 | 34 | 258,262 |
| Medium street d 84 stopped | 900 × 540 | 16.58 | 23.4 | 33 | 262,350 |
| Medium market | 900 × 540 | — | 26.1 | 38 | 333,345 |
| Medium residential | 900 × 540 | — | 28.6 | 47 | 548,659 |
| Medium council | 900 × 540 | — | 15.8 | 42 | 277,701 |
| Medium lake bend | 900 × 540 | — | 15.9 | 14 | 153,767 |
| Medium final | 900 × 540 | — | 17.6 | 32 | 138,966 |

The Low street sample reported 51 geometries and 24 textures. Several Medium samples exceed the provisional 16.7 ms desktop goal. Early startup telemetry briefly showed a 2,553.8 ms p95 in a short window. Profile initialization and district assembly before increasing density. Compare against 33.3 ms reduced quality, under 3 MB compressed app, 5–15 MB first environment and 10–30 MB per streamed district as separate targets.

Unverified areas include GPU timing, memory bytes and repeated eviction, cached and throttled networks, physical touch, High, RTX rendering, Firefox, Safari, full keyboard accessibility, listening tests, normal-speed video review and deployed hosting. No production readiness or approval is inferred.

**Do you approve this stage, or what should I refine?**
