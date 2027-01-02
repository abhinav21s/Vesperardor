# Stage approval tracker
No stage is pre-approved. Status: Not started / In progress / Blocked / Ready for review / Needs revision / User approved. User approved is set only after explicit user confirmation, with date/feedback. Existing work may be audited and accepted; no claiming planned work is complete.
| Stage | Scope | Status | Evidence / issues | User approval date / feedback |
|---|---|---|---|---|
| 00 | Audit and align existing project | User approved | [Audit and evidence](stage-00/README.md) · overlook defect carried into Stage 01 | 2027-01-02 · User directed implementation of Stage 01 after the audit |
| 01 | Blender-to-web foundation and routes | User approved | [Evidence and limitations](stage-01/README.md) · Blender round trip, clearance and regional loading | 2027-01-02 · User directed Stage 02 after Stage 01 completion |
| 02 | Shared architecture and material benchmark | Ready for review | [Ashwing](stage-02/README.md) · [Material and motif board](stage-02/materials.md) | — |
| 03 | Colossal guardian statues | Not started | — | — |
| 04 | Aetherwing — flying dragon hero | Not started | — | — |
| 05 | Varkhen — mounted ground dragon | Ready for review | [Blender and Edge evidence](stage-05/README.md) | — |
| 06 | Animated citizens and clothing | Ready for review | [Blender and Edge evidence](stage-06/README.md) | — |
| 07 | Exterior mountain gate and approach | User approved | [Gate build and motion](stage-07/README.md) | 2027-01-02 · User approved proceeding with the temporary guardians and flyer. Stages 03 and 04 remain open. |
| 08 | Threshold and descending tunnel | In progress | — | — |
| 09 | Grand underground city reveal | Not started | — | — |
| 10 | Initial cinematic and scroll handoff | Not started | — | — |
| 11 | Ember Avenue and civic streets | Not started | — | — |
| 12 | Marketplace, merchants and exotic produce | Not started | — | — |
| 13 | Residential homes and courtyards | Not started | — | — |
| 14 | Recreation plaza and communal culture | Not started | — | — |
| 15 | Arts workshops and forges | Not started | — | — |
| 16 | Subterranean gardens, produce and water | Not started | — | — |
| 17 | Transportation yards and dragon cargo | Not started | — | — |
| 18 | Dragon sanctuary and nesting sites | Not started | — | — |
| 19 | Ancient temple, relics and history | Not started | — | — |
| 20 | Royal palace and skyline | Not started | — | — |
| 21 | Royal palace full interior program | Not started | — | — |
| 22 | Concealed royal chamber | Not started | — | — |
| 23 | Two forbidden paths and Nethral reptiles | Not started | — | — |
| 24 | Forgotten Realm and Elder Drakon | Not started | — | — |
| 25 | Physical return and final overlook | Not started | — | — |
| 26 | Original score, environmental audio and living motion | Not started | — | — |
| 27 | Full art refinement, performance and QA | Not started | — | — |
| 28 | Production release and handoff | Not started | — | — |

## Review checklist
- [ ] Read required docs and confirm previous stage approval.
- [ ] Actual Blender source and browser/asset evidence, not generated image substitution.
- [ ] Coherent craft and materials, believable 3D detail and scale.
- [ ] Near/mid/far and lateral views; routes, reverse, independent motion where relevant.
- [ ] Applicable build/test logs and real performance metrics or identified untested checks.
- [ ] Source/runtime/provenance documented, remaining flaws and placeholder status clear.
- [ ] Explicit human approval recorded and next stage requested.

## Review log
Append stage, date, actual evidence paths, tests/device/results, limitations, requested refinement and the user's decision. Never invent an approval, a measured result or a render.

### 2027-01-02 · Stage 00 · Ready for review

[Report and 34 browser captures](stage-00/README.md) · [Blender viewport](stage-00/blender.png) · [Checks](stage-00/checks.txt). Blender 5.3.1 MCP connected. Lint, strict build, 12 unit, five Edge 159 tests and one supplementary position check passed on Windows with Intel UHD. The extra views reveal severe obstruction at both lateral limits. Medium residential p95 reached 28.6 ms. Production art, audio, full clearance and device validation remain open. Awaiting review of the proposed direction. No approval or next-stage request recorded.

### 2027-01-02 · Stage 01 · Ready for review

The subsequent direct request for Stage 01 authorized advancement from Stage 00. [Review](stage-01/README.md) and [checks](stage-01/checks.txt) record 16 unit and seven Edge passes, Blender export and clearance at both limits. Intel UHD Low street p95 10.6 ms. Medium market p95 25 ms. Production assets and physical device review remain open. Awaiting Stage 01 feedback.

### 2027-01-02 · Stage 02 · Ready for review

The request to implement Stage 02 after completing Stage 01 authorized advancement. [Ashwing review](stage-02/README.md) and [logs](stage-02/checks.txt) cover Blender, 16 unit and two Edge passes, build and lint. Intel UHD near p95 27.3 ms. Mobile and sustained performance remain open. Awaiting approval of materials and motifs.

### 2027-01-02 · Stages 05 and 06 · Ready for review

The user requested both builds after the prerequisite discussion. Stages 03 and 04 remain unimplemented and Stage 02 remains open. [Varkhen](stage-05/README.md), [lineup and limitations](stage-06/README.md), [portraits](stage-06/portraits.md), [video](stage-06/activity.webm) and [checks](stage-05/checks.txt). Blender 5.3.1, Windows Edge, 19 unit and ten targeted browser passes. Avenue p95 27.8 ms, activity p95 19.4 ms. Human review of mount, rider and citizen style required before broader population.

### 2027-01-02 · Stage 07 · Needs revision

The user requested Stage 07 following the Stage 05 and 06 builds. No separate aesthetic approval was recorded. [Gate review](stage-07/README.md) · [clip](stage-07/swing.webm) · [checks](stage-07/checks.txt). The two Stage 03 guardians and Stage 04 flyer still need approved assets. Awaiting review before any further stage.

### 2027-01-02 · Stage 07 refinement · Needs revision

[Compact gate](stage-07/compact.jpg) and [rotation test](stage-07/compact.json) verified. Stage 08 requested after completion of Stage 07. Explicit acceptance of the current gate with temporary guardian and flyer studies is pending. No Stage 08 implementation yet.
