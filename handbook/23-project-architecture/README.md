# Chapter 23 — Project architecture, time, events and resource ownership

[Handbook](../README.md) · [Formula sheet](../FORMULAS.md) · [Day 021](../../practice/day-021/README.md)

**Course:** Three.js Journey Lesson 26 — Code structuring for bigger projects. **New, original material.** Prerequisites: ES modules, objects/classes, vectors, animation delta time, raycasting, scene graph and promises. Goal: independently reusable components, predictable state and safe GPU ownership. No shaders required yet.

## 23.1 One application, several small systems

![One renderer and frame loop coordinate small modules](assets/architecture.svg)

A small example can be written in one file. Larger applications benefit from explicit responsibility boundaries (not a class for everything). An application creates the renderer, scene and camera, owns one animation loop and passes dependencies to the world. A world owns groups of scene objects. Input emits intent, state stores choices, resource services load assets, and UI displays feedback. A class or function can be a module; depend on a small public interface rather than a mutable global singleton. One renderer avoids duplicate WebGL contexts and conflicting frame loops. Composition means a showroom contains a product controller, lighting rig and camera controls rather than inherits from them.

Suggested independent file layout:

```text
src/
  main.js                 composition root
  core/clock.js           time and updates
  core/events.js          subscriptions
  core/resources.js       loading and ownership
  world/product.js        mesh and animation
  world/lighting.js       lights and environment
  ui/panel.js             DOM controls
```

Lifecycle: create → mount → update many times → dispose. Initialize once, never allocate materials every frame. The caller that creates the dependencies owns their shutdown; child systems must not dispose the shared renderer. Use the existing [core helpers](../../practice/day-021/core.js) and [viewer](../../src/main.js) for today's demos; a production mount/unmount API should also explicitly remove listeners and release resources.

```js
class World {
  constructor(systems) { this.systems = systems; }
  update(dt) { for (const s of this.systems) s.update(dt); }
  dispose() { for (const s of [...this.systems].reverse()) s.dispose(); }
}
// Composition root injects dependencies instead of importing a global scene.
``

## 23.2 Time and simulation

![Fixed steps split frame deltas and leave a remainder](assets/clock.svg)

A frame rate varies by device; incrementing rotation by a fixed number per frame makes motion device-dependent. Use $\theta_{n+1}=\theta_n+\omega\Delta t$ where θ is radians, ω is radians/second and Δt is seconds. At ω=2 rad/s, 30 fps uses Δt=1/30 so 60 frames in two seconds advance 4 radians. 120 fps advances the same 4 radians over 240 frames. An eight-object orbit uses $\theta_i=\theta+2\pi i/N$, then x=r cos θ_i and z=r sin θ_i.

Physics/numerical simulations often use a fixed step h. Accumulate incoming Δt, execute while accumulator ≥ h, subtract h each time. To display a continuous state interpolate: $\alpha=a/h$, $x_r=(1-\alpha)x_{prev}+\alpha x_{current}$. At h=1/60 s and a=0.00833 s, α≈0.5. For positions 3 and 5 render 4. This is visual interpolation, not a change to physics; it lags by one step. Cap accepted frame time and maximum steps if the simulation is a non-authoritative visual demo; an authoritative simulation needs an explicit policy for accumulated backlog rather than silently dropping time. See [fixedClock](../../practice/day-021/core.js) and Exercise 102 for the exact implementation and interactive comparison.

## 23.3 Events and one-way state

![Input publishes intent and independent components subscribe](assets/events.svg)

Input knows how to raycast, not how UI or material highlight should work. An event bus maps an event name to subscribers and returns an unsubscribe callback. Publish selection IDs instead of tightly coupling components or broadcasting mutable mesh state. A state owner stores the selected ID, updates materials and publishes state changes; UI renders it. Synchronous event handlers should be small and should not recursively emit the same event indefinitely. In the demo, selection color and UI listen to an explicit selection event.

```js
const subscriptions = new Set();
const subscribe = fn => { subscriptions.add(fn); return () => subscriptions.delete(fn); };
const emit = value => [...subscriptions].forEach(fn => fn(value));
const unsubscribe = subscribe(id => console.log(id));
emit(2);
unsubscribe();
``

Picking coordinate conversion: xNDC=2(x−left)/width−1; yNDC=1−2(y−top)/height. See [Chapter 19](../19-advanced-spatial-picking/README.md). Use click-vs-drag discrimination so OrbitControls drag does not select a mesh. Remove pointer handlers on disposal.

## 23.4 Resource ownership

![Reference counts from three active mesh leases to no owners](assets/resources.svg)

Removing a mesh from the scene changes rendering membership, not GPU resource lifetime. Geometry, material, texture and render targets have explicit disposal APIs. Shared resources must not be destroyed by one mesh while other meshes use them. A pool creates on the first lease, tracks $n=A-R$ where A is acquisitions and R is releases, and disposes at n=0. Releasing the same lease twice must be harmless. Distinguish owned resources from borrowed ones. Traverse a truly owned group and deduplicate geometry/materials with sets; textures need separate ownership handling, since material.dispose() does not dispose its textures. Disposing a renderer or controls is the responsibility of the top-level application. In an SPA check subscriptions, timers, DOM event handlers and asynchronous loads too. Resource reuse does not automatically reduce draw calls: use instancing for large identical layouts. Use renderer.info as a diagnostic, not an exact byte measurement. See Exercise 104 and createPool in the shared core.

## 23.5 Async resources and stale requests

![Slow older request vs faster newest request](assets/race.svg)

When a user switches a product twice, a slow first request can complete after the second. Use AbortController when supported for cancellation, plus a generation ID for correctness even when cancellation cannot stop the underlying work. Increment ID before loading; after await, accept if id===latest and owner is alive; otherwise dispose the stale result. Do not destroy the previous visible object until the new one succeeds. Cancellation is not a user-facing error; actual failures should preserve a usable current view and display feedback. Ex 105 uses local procedural mock models with an abortable artificial delay, deliberately avoiding network assets. The same acceptance rule applies to a GLTFLoader with non-cancelable work and explicit texture ownership.

## 23.6 Debugging and application to future shaders

| Symptom | Check |
|---|---|
| Animation faster on a fast monitor | Use seconds and angular velocity instead of frame increments |
| Jumps after tab suspension | Cap visual delta or use a bounded fixed step |
| Clicking once fires twice | Duplicate listeners/mounts; unsubscribe on unmount |
| Another mesh loses material | Disposed borrowed resource; pool ownership |
| Old showroom version reappears | Need a request generation check |
| GPU count grows after switching | Dispose owned geometry, materials, textures and targets |

In shader projects an application should own frame time, and shader modules should expose uniforms instead of creating independent render loops. An asset service can own textures; an effect system can update time and mouse uniforms, a world can manage geometry and material lifecycle; UI sends state changes. This is the bridge from vanilla Three.js to GLSL and later Astro/React integration.

## API/formula cheat sheet

| Concept | API / relation |
|---|---|
| Dependency injection | pass scene, renderer and services to constructors/functions |
| Angular motion | $\theta+=\omega\Delta t$ |
| Fixed step interpolation | $\alpha=a/h$; $x_r=(1-\alpha)x_{prev}+\alpha x_{curr}$ |
| Event subscription | on(type,fn) returns unsubscribe |
| Reference count | $n=A-R$; dispose when n=0 |
| Asset race | accept only id===latestId && !closed |
| GPU lifetime | geometry.dispose(), material.dispose(), texture.dispose(), renderTarget.dispose() |

## Practice links
- [101 — Modular orbit installation](../../practice/day-021/101-modular-orbit-installation/README.md)
- [102 — Fixed-step animation clock](../../practice/day-021/102-fixed-step-clock/README.md)
- [103 — Event-driven selection system](../../practice/day-021/103-event-driven-selection/README.md)
- [104 — Shared GPU resource pool](../../practice/day-021/104-shared-resource-pool/README.md)
- [105 — Race-safe asynchronous product showroom](../../practice/day-021/105-race-safe-product-showroom/README.md)
