# Day 021 — Modular Three.js architecture and lifecycle

[Practice catalog](../README.md) · [Handbook](../../handbook/README.md) · [Course map](../../COURSE-MAP.md)

**Date:** January 1, 2027 (extra requested session) · **Course:** Lesson 26 — Code structuring for bigger projects · **Status:** Newly authored.

## Theory
[Chapter 23 — Project architecture, time, events and resource ownership](../../handbook/23-project-architecture/README.md)

| ID | Exercise | Level | Time |
|---|---|---|---|
| 101 | [Modular orbit installation](101-modular-orbit-installation/README.md) | Intermediate | 20 min |
| 102 | [Fixed-step animation clock](102-fixed-step-clock/README.md) | Intermediate | 25 min |
| 103 | [Event-driven selection system](103-event-driven-selection/README.md) | Intermediate → Advanced | 30 min |
| 104 | [Shared GPU resource pool](104-shared-resource-pool/README.md) | Intermediate → Advanced | 35 min |
| 105 | [Race-safe asynchronous product showroom](105-race-safe-product-showroom/README.md) | Advanced challenge | 50 min |

## Setup
```bash
npm install
npm run dev
```
Select an exercise in the existing viewer. The five [reference builders](../../src/main.js) use `build({THREE,scene,camera,renderer,controls})`, returning an optional `(elapsed,delta)=>{}` update. Shared [core.js](core.js) implements a panel, fixed clock, bus and resource pool. The viewer owns its renderer, camera, controls and render loop. Builders own only their groups, resources and listeners. To run independently, import a solution and call it with your Three.js scene/renderer/camera/OrbitControls; in your single animation loop call the returned function before rendering. No paid assets, GUI library or shaders required. The demo registers cleanup on page exit; in production use an explicit unmount method and call it before switching a scene without a page reload.

## Knowledge check
1. Why should the renderer not be created in every module?
2. How many 1/60 s steps fit into a 1/30 s frame?
3. What does a subscription return?
4. When does a shared GPU resource get disposed?
5. What prevents an older asynchronous request from overwriting a new selection?

<details><summary>Answers</summary>

1. One renderer and loop coordinate the app; modules own only their responsibilities. 2. Two. 3. An unsubscribe callback. 4. When the last owner releases it. 5. Cancellation and a monotonically increasing request ID checked after the await.

</details>

Next: Chapter 04 of the course, shader fundamentals (January 2). Day 020 remains pending archive, not renumbered.
