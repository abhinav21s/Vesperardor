# 08 — Original score and spatial sound

## Musical identity

Commission or create a wholly original cinematic score for Vesperardor: deep strings, measured percussion, resonant low orchestral tones, original fictional traditional instrumentation and subtle choral-like textures without borrowing recognizable melodies or hooks. Establish an original short motif and transform its orchestration, tempo and texture across zones. No protected recordings, music excerpts or imitation of a specific soundtrack. Use only authorized original assets with provenance in the inventory. This document specifies sound design; no score files have been produced yet.

The opening should feel intense, purposeful and grand, not simply loud. Start with cavern rumble and sparse low tones, gradually introduce percussion, swell as the gate opens, and reveal the kingdom with a controlled orchestral crescendo. The final panorama reprises the original motif in a calmer arrangement.

| Zone | Music direction | Environmental sound |
|---|---|---|
| Approach / gate | Dark low strings, drums, mounting scale | Distant wings, wind, stone gate movement |
| Avenue | Noble pulse, less dense orchestration | Footsteps, mount gait, lanterns, distant city chatter |
| Marketplace | Lively original acoustic/percussive texture | Basket/ceramic sounds, soft vendor chatter |
| Residential | Warm, intimate, quiet | Courtyard activity, water, domestic drakes |
| Recreation | Gentle traditional instrument rhythm | Performers, conversation, fountain |
| Artisans | Light rhythmic texture | Pottery wheel, weaving, tool taps |
| Gardens | Airy, subtle melodic atmosphere | Irrigation, dripping water, tiny drake calls |
| Transportation | Grounded rhythm, restrained | Saddles, cart rolls, large mount breaths |
| Sanctuary | Majestic spacious layers | Echoed dragon calls, wings, resting breaths |
| Temple | Quiet reverent atmospheric original vocals/textures | Echo, flames, subtle water |
| Palace | Regal orchestral arrangement | Hall reflections, footsteps, attendants |
| Secret chamber | Motif dissolves into mystery | Opening mechanism, distant resonance |
| Forbidden passage | Low tension, sparse pulses | Reptile movement, dripping water, remote cavern calls |
| Forgotten Realm | Ethereal, luminous, gentle | Waterfalls, soft dragon calls, aquatic movement |
| Return / final | Peaceful warmth, motif reprise | Familiar city layers returning |

## Audio implementation

Browser policies may block sound until explicit user action. Initial presentation loads silently with a discreet "Enable sound" control. On activation, resume the AudioContext and start/fade in the appropriate score at the current scene; never force loud autoplay. Offer mute, volume and a visible accessible control. Keep input responsive when audio is unavailable; no sound should be required for navigation.

Use Web Audio API buses: master, music, ambience, localized effects and UI; optional Howler.js for non-spatial tracks if it does not conflict with the audio graph. Avoid duplicate playback engines. Preload compressed current and next zone audio; do not download all tracks upfront. Use supported audio formats and verify decoding across target browsers. Store source/stem files outside the runtime package; master at consistent perceived loudness with peak headroom.

Music is non-spatial and crossfades smoothly between zone tracks or stems (e.g., 2–5 seconds tuned by ear). Use zone hysteresis so scrubbing at a threshold does not constantly reset music. Preserve the current track during short reverse travel where appropriate. Use positional emitters for nearby stalls, fountains, gates, dragon calls, footsteps and breeze. Attenuate by distance, cap concurrent sources and avoid stacking repeated sounds. Simulate cavern echo with lightweight shared reverberation, not individual expensive effects on every emitter. Use subtle original non-identifying ambient conversation rather than unintelligible synthetic noise or recognizable records.

World audio continues when scroll pauses. Pause or reduce audio on hidden tab based on accessible user preference, and dispose of emitters safely during unloading. Test repeated zone crossing, reverse navigation, mute persistence, enable-after-load, asset failure and mobile audio restrictions. Avoid startling spikes; maintain comfortable sound defaults.

See [07 camera zones](07-camera-and-navigation.md), [09 audio system](09-technical-architecture.md), [10 budgets](10-performance-optimization.md), [11 audio deliverables](11-asset-requirements.md) and each district.

## Stage 08 acoustic study

[Wind](../src/wind.ts) stays behind audio activation. The same unpitched source continues through the door, with a lower cutoff under stone and two early reflections at 47 and 114 ms that recede at the overlook. The mix follows route position in either direction. This is a temporary acoustic study. The score and complete entrance soundscape remain outstanding.
