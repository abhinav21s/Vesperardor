# 03 — World geography and connected navigation map

## Geography

The city occupies a series of basalt shelves in an enormous cavern. Its exterior gate opens in the volcanic mountain face above the lower terrace. A vaulted descent connects the gate to the terrace, the commercial and residential city occupies the middle level, and the royal palace stands on an elevated geological formation overlooking them. Natural pillars support the cavern visually. Slow geothermal channels run around and below the streets; bridges cross them with credible supports, parapets and accessible slopes. A clean underground river feeds agriculture and domestic water systems; lava is confined to separate channels. A cavern roof and distant rock masses establish that the world is underground.

The following layout is an authored proposal to be block-tested and refined, not a surveyed map. Keep the palace visible from selected public terraces and recognize landmark silhouettes from the final balcony.

```text
                            [PALACE / upper terrace]
                           /     |             \
                 [TEMPLE]       [SECRET]      [FINAL OVERLOOK]
                     |             |                 ^
             [SANCTUARY]      [FORBIDDEN A/B]         |
                     |             |                 |
             [TRANSPORT]       [FORGOTTEN REALM]--[RETURN]
                    /      	
            [GARDENS]--[ARTISANS]
                |           |
          [RESIDENTIAL]--[RECREATION / plaza]
                |            |
            [MARKET]--------[EMBER AVENUE]
                                   |
                       [CITY REVEAL / DESCENT]
                                   |
                          [EXTERIOR GATE / CAUSEWAY]
```

The default forward journey is exterior causeway → mountain gate → underground passage → overlook → avenue → market → residential → recreation → artisans → gardens → transportation → sanctuary → temple → palace → secret chamber → forbidden passages → Forgotten Realm → return → palace courtyard/final overlook. Horizontal branches add adjacent lanes, courtyards and interiors; the route graph may revisit junctions. A single connected spatial world is required even when chunks stream separately.

The [connected study](../src/geography.ts) follows this order with 32 m between district centers, an eastward turn around the lake and a second, rising path to the palace balcony. The public districts presently share a straight spine. The diagram's additional lateral links and full palace program remain goals. See [D-016](planning/DECISIONS.md).

## District connections

| District ID | Main outgoing progression | Lateral connections / views |
|---|---|---|
| entrance | ember-avenue | gate threshold, overlook terrace |
| ember-avenue | marketplace | short side streets; plaza view |
| marketplace | residential | stall aisles, road to central plaza |
| residential | recreation | home courtyards and selected interiors; garden view |
| recreation | artisans | board games, fountain, plaza connector |
| artisans | gardens | workshop frontage, market service path |
| gardens | transportation | terraces and irrigation overlook |
| transportation | dragon-sanctuary | rest yards, carriage lane |
| dragon-sanctuary | ancient-temple | nesting overlook; side observation ledge |
| ancient-temple | royal-palace | circular hall, shrine alcove |
| royal-palace | secret-chamber | throne, library, council, gallery, gardens, balcony |
| secret-chamber | forbidden-passages | map alcove; routes A and B |
| forbidden-passages | forgotten-realm | reptilian passage A; ruin passage B; both merge |
| forgotten-realm | return-passage | lakeside observation routes |
| return-passage | royal-palace/final-overlook | final courtyard and panoramic terrace |

All transitions must be physically authored; every directed main edge permits reverse traversal. Additional lateral links are optional until designed and tested. No fake portal swaps masquerading as geography; natural occlusion can hide loading.

## World metadata and routing

Use a consistent world coordinate frame (right-handed Three.js convention, Y-up, 1 unit = 1 meter). Define each chunk root transform, bounds, entry/exit socket positions/orientations and named camera path IDs. Shared borders must agree on road height, widths, materials, lighting, audio and scale. Maintain a single graph of route nodes, edges, arc-length samples, direction mappings, junction zones and asset dependencies; see [07](07-camera-and-navigation.md) and [09](09-technical-architecture.md).

Plan visitor camera clearance near rails, doors and moving fauna, and travel lanes for citizens/mounts distinct from camera routes. Elevation changes occur at ramps, stairways, overlooks or smoothly composed camera rises, never abrupt teleports. If a secret route is revealed during forward movement, make it reverse-safe.

## Landmark and history continuity

The guardians depict ancient protectors; visual motifs reappear in temple murals and palace artifacts. Market produce originates in the gardens. Bronze, carved stone and fabrics originate in workshops. Transport yards explain the street mounts. The sanctuary bridges citizen life and wild dragons. The hidden ruins share older motifs with the city's founding symbols, hinting at its ancestry without text exposition.

Read all relevant [district specs](../README.md#district-specifications), [04](04-architecture-and-buildings.md), [07](07-camera-and-navigation.md), [10](10-performance-optimization.md).
