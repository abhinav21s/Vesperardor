# 05 — Citizens, clothing, movement and culture

## Cultural identity

Vesperardor is a fictional ancient society whose architecture, textiles, rituals and tools reflect draconic coexistence and subterranean living. Develop original motifs, family names, ceremonies, a fictional script, traditional music and coins used only as environmental objects (no economy gameplay). Suggested cultural values: craftsmanship, hospitality, guardianship, stewardship of geothermal water and care of dragons. Religious mythology may depict interconnected Fire, Stone, Water and Dragon, using original symbols rather than direct copies of living faiths.

## Appearance

Design original adults of varied ages, heights, faces and builds. Materials must avoid plastic skin, exaggerated fantasy proportions, duplicate faces and uncanny fixed smiles. Men should look courageous, composed, polite and approachable, including guards. Many adult men have substantial, naturally groomed beards, in black or blonde hair variants. Their traditional clothing includes loose baggy trousers, kurta-inspired short/long tunics, layered fabrics, embroidery, waistcoats, belts and appropriate footwear. Do not design all men as angry, hostile warriors.

Women wear traditional fictional layered dresses, tunics, shawls, embroidered garments, bronze jewelry and practical profession-specific clothing; include black and blonde hair, braids, tied and loose styles. They are represented as scholars, merchants, musicians, gardeners, artisans, caretakers and royal officials, not just background decorations. Include elders, families and children engaged in ordinary public activities. Depict minors appropriately and non-sexually. No modern streetwear or sexualized costume framing.

Royal attire uses richer woven materials and restrained ceremonial jewelry; guards have protective ceremonial garments with calm posture and confident expressions rather than aggression. Vendors dress for trade, craftspeople for work, caretakers for movement, scholars for indoor reading. Reuse modular clothing with variation in embroidery, palette, silhouettes and wear so citizens share a culture but not an identical outfit.

## Moving population

| Role | Typical placement | Animation/behavior |
|---|---|---|
| Citizen | Avenue, residential streets | Walk, pause, greet or carry objects |
| Vendor | Market stall | Arrange produce, gesture, weigh goods |
| Customer | Market aisle | Browse, pause, converse and continue |
| Guard | Gates, palace corridors | Calm patrol and idle posture |
| Artisan | Workshop | Weave, shape pottery, carve, assemble |
| Child/family | Courtyards, recreation | Play with traditional toys, walk together |
| Elder | Public bench, plaza | Sit, read, converse |
| Musician | Plaza | Perform an original fictional instrument |
| Scholar | Temple/palace library | Read, carry books, consult tablets |
| Dragon rider | Avenue, transport yards | Seated movement synchronized to mount |
| Caretaker | Yard, sanctuary | Feed, tend and observe creatures |
| Royal official | Council, palace | Walk, converse, attend ceremonial spaces |

Use distinct idle micro-motion (breathing, blinking, gestures), not exaggerated waving or staring at the camera. Animate task loops with time offsets and varied durations. Keep route movement physically plausible (feet planted, no sliding, believable turning and transitions). People should not synchronize or follow the visitor. Avoid clipping through doors, stalls or each other. Character animations must continue while the camera pauses.

## Implementation

Use shared compatible humanoid rigs, skinning and retargeted walk/idle/work clips; validate garment weights, clipping, proportions and direction. Use deterministic seeded variants, authored pedestrian splines and simple route separation/avoidance, not full NPC AI or a physics engine. For mounts, use a named saddle attachment socket, rider animation synchronized to gait and scale; test turning and ascent.

Create character populations per district manifest with role, rig, clothing variant, route, speed, phase offset, interaction anchor and activation radius. Use nearby skeletal animation, LOD/reduced update rates at distance, cull offscreen updates, and simplified distant representations. Ordinary vegetation and fauna are covered in [06](06-dragon-ecosystem.md); no ordinary animal assets.

Read [02 Art](02-art-direction.md), [04 Architecture](04-architecture-and-buildings.md), [06 Dragons](06-dragon-ecosystem.md), [10 Optimization](10-performance-optimization.md), [11 Assets](11-asset-requirements.md) and relevant district.
