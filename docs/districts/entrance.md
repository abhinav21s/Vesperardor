# Entrance — The threshold of Vesperardor

**ID:** entrance. **Connects to:** [Ember Avenue](ember-avenue.md). Include exterior causeway, mountain gate, guardians, vaulted descent and first city overlook in one streamed district or adjacent subchunks.

## Experience and sequence

Start almost black, with subtle drifting embers, distant cavern resonance and original intense orchestration after the visitor enables sound. No marketing hero. Offer discreet audio activation and skip intro. The following suggested timings are pacing references, adjustable during cinematography:

1. 0–10 s — Fade from darkness over a volcanic ravine. Follow the ancient causeway toward the mountainside. A winged dragon crosses the exterior.
2. 10–16 s — Frame the paired guardians and part the bronze doors.
3. 16–26 s — Cross the threshold and descend beneath the rock. Keep the underground city concealed from the exterior.
4. 26–30 s — Reveal the terraces, street activity and palace. Hand off to scrolling at the overlook. The intended score swells here. Review the title cue separately.

All views use the real-time camera and actual geometry per [step-impl](../step-impl.md). Keep concept images outside the served application.

Opening automatic movement is an exception to scroll-only exploration, after which the visitor controls the camera. Skip moves to the authored post-intro entry node, not a random teleport. Provide reduced-motion intro.

## Architecture and atmosphere

The exterior approach contrasts rough basalt, dust, mineral seams and irregular natural columns with intentional ceremonial stone paving. Build two enormous statues of different legendary guardians flanking a grand gate; symmetrical placement, original intricately carved garments and draconic ornaments, calm dignified rather than aggressive faces, visible weathering and tool marks. Their scale should dwarf nearby human guards. Model full silhouettes and details visible from lateral angles. The gate has layered bronze panels, hinges or believable ancient stone mechanisms, huge support posts and relief motifs later recognized in temple/palace.

At the end of the underground passage reveal layered terraces, bridges, lava channels below, warm city windows, moving citizens/riders in middle ground, natural cavern roof and elevated palace silhouette. Use distant simplified geometry while retaining true spatial parallax.

## Living details, audio and routes

Guards patrol slowly and courteously; distant Aetherwings glide above rooftops, Varkhen riders appear on far avenue. No ordinary animals. Firelight and dust move independently. Sound: [08](../08-music-and-sound.md) opening music, wind, stone rumble, wings, distant city sounds. Gate cues must not close while camera crosses or clip on reversals.

Camera route: approach spline → guardian focal tilt → gate centerline → vaulted descent → reveal overlook → descending avenue connector. An optional safe lateral overlook segment offers left/right view once at the terrace. Match sockets to the next district.

## Asset / validation checklist

Hero paired guardian GLBs + LOD, animated gate, stone mechanism, volcanic mountain, causeway, tunnel rock, ceremonial paving, arches/pillars, lanterns, far city models, flight/rider assets, localized sound and original opening score. Validate silhouette/readability, gate alignment and reverse travel, skip and sound behavior, streaming readiness and skyline consistency. This must be the vertical slice's visual benchmark.

Shared: [art](../02-art-direction.md), [architecture](../04-architecture-and-buildings.md), [dragons](../06-dragon-ecosystem.md), [navigation](../07-camera-and-navigation.md), [performance](../10-performance-optimization.md).

## Stage 07 review coordinates

The bridge deck stands at Y 17.84 m. Twelve 180 mm steps climb between Z 8.15 and 1.55 to the Y 20 landing. The doors pivot at X ±4.24, Z −7.045 and swing toward the causeway. The existing descent begins at Z −8. The manual camera waits at Z −2 for clearance. Its X range is ±2.6. [Exterior evidence](../../reviews/stage-07/README.md).

## Stage 08 · The Crossing

Six stone ribs frame the descent between Z −8 and −38. The wider middle bay holds a relief of a drake above three boats on both sides. The stairs drop 16 m to the existing Y 4 terrace. [Route](../07-camera-and-navigation.md) · [review](../../reviews/stage-08/README.md). The city beyond the final arch remains the prior study pending Stage 09.
