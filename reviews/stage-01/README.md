# Stage 01 · Blender-to-web foundation and routes

**Ready for review · 2027-01-02** · [Checks and measurements](checks.txt) · [Source and rebuild steps](../../art/foundation/README.md) · [Tracker](../STAGE-TRACKER.md)

The camera can now move five metres either side of the overlook with a clear view of Ember Avenue. The exit flares around the last tunnel fixtures. The camera follows the same connected route and uses one writer. A rapid series of scroll inputs advances at most four route metres per update.

| [West, −5 m](overlook-left.jpg) | [Center](overlook.jpg) | [East, +5 m](overlook-right.jpg) |
|---|---|---|
| ![West](overlook-left.jpg) | ![Center](overlook.jpg) | ![East](overlook-right.jpg) |

Compare [previous west](../stage-00/left-limit.jpg) and [previous east](../stage-00/right-limit.jpg). Both new endpoint frames above use the normal route. A ray sweep against the actual tunnel mesh sampled 41 distances between 57 and 67 m, both directions across the road and three eye heights. It checks 18 cm beyond the allowed lateral range. Other route tests cover floor, vertex and lane samples. Moving actor contact and all possible views still need production QA.

## Calibration and independent activity

| [Blender neutral](neutral.png) | [WebGL street approach](fixture-mid.jpg) |
|---|---|
| ![Neutral Blender render](neutral.png) | ![Runtime blockout](fixture-mid.jpg) |

Blender MCP responded with protocol 23, add-on 2.12 and the existing pillar scene. An isolated Blender 5.3.1 process saved the editable source, exported and reimported the GLB. The [source](../../art/foundation/route-test.blend) and [interchange](../../art/foundation/route-test.glb) yielded a 38,664-byte [Meshopt GLB](../../public/assets/route-test.glb). Node inspection confirmed finite positions, tangents, normals and UVs. The browser initialized the Basis loader, decoded the GLB and checked three sockets within 1 mm. Actual KTX2 content remains untested.

Run npm run dev and open the local origin with /?foundation. The temporary arch checks scale at (0,0,−58). Compare [far](fixture-far.jpg), [mid](fixture-mid.jpg), [near](fixture-near.jpg), [left](left-limit.jpg) and [right](right-limit.jpg). Its two PBR slots and one-metre bronze markers are test geometry. The normal route omits the fixture.

At d = 88 the camera stayed fixed through a 10.1 s wait while the red pedestrian receded and the rider turned. [Before](pause-a.jpg) · [After](pause-b.jpg)

## Runtime and verification

- The two startup layout leases feed the opening graph. Thirteen city manifests give station bounds, asset dependencies, neighboring districts, route IDs, entry and exit sockets and floor tangents. Fork boundaries carry both paths. Shared model leases preload within 96 m and expire beyond 128 m. Missing dependencies hold travel 48 m before the center. A failed load cancels queued travel past that limit. Retry resumes loading and new input advances. The gardener and Elder use this path. Core models, cliffs and shared maps stay resident. District scenery is still assembled locally.
- Early tests exposed redundant disposal during fast jumps. Incoming leases now acquire before outgoing releases. The route test now allows for capped travel time and checks each step and exact arrival. The final run passed lint, 16 unit tests, strict TypeScript, Vite and seven single-worker Edge tests in 2.7 minutes. Vite flagged the 1,296.98 kB minified JS chunk, 377.74 kB gzip.
- Browser checks included full intro, skip, reduced motion, horizontal and vertical wheel, Shift, emulated touch, height, drag, Low quality, audio activation and mute, resize, context loss, burst input, layout, startup and regional 503 retries, both branches, the return balcony and reversal. Regional model count reached zero at the balcony and two when revisiting the fork. [Reverse](reverse.jpg) · [Home](sitting-room.jpg) · [Council](council.jpg) · [Left route](forbidden-passages.jpg) · [Right route](ruin-gallery.jpg) · [Return](final-overlook.jpg)
- Windows, i5-12450H, 8 GiB, headless Edge 159, Intel UHD D3D11, 900 × 540 CSS. Local Resource Timing transfer through the street was 3,765,115 B. Low street d = 92, 585 × 351 buffer, averaged 7.88 ms with p95 10.6 ms, 36 draws, 281,974 triangles, 51 geometries, 24 textures, three mounted city districts and one regional model. Medium 900 × 540 market p95 reached 25 ms and sanctuary 24.2 ms, above the 16.7 ms goal. Rolling windows include movement and construction. GPU timings, memory bytes, physical touch, High, Safari, Firefox and sustained eviction tests remain open.
- Current architecture, character and dragon studies are placeholders. Temporary filtered wind supplies the sound controls. Original audio, production art and listening review remain open.

## Changed files

Runtime in src/{cast,city,main,world}.tsx and src/{exterior,route,residency,models}.ts. Tests in tests/{core.test,foundation.test,foundation.spec,world.spec}.ts. Pipeline in tools/foundation.py and tools/pack-foundation.mjs, art/foundation and public/assets/route-test.glb. Documentation in README, specs 07 and 09, planning logs, tracker and this review directory with 38 browser frames, neutral render and checks.

Next milestone after approval is the Stage 02 architecture and material benchmark. **Do you approve this stage, or what should I refine?**
