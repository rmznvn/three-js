# Day 018 — Custom Models with Blender & Three.js

[Practice catalog](../README.md) · [Archive](../../ARCHIVE.md) · [Course map](../../COURSE-MAP.md)

**Date:** December 30, 2026 · **Course:** Lesson 23 — Custom Models with Blender · **Status:** Original briefs and theory recovered; demo code and original fixtures newly authored (not a verbatim transcript).

## Theory
[Chapter 20 — Mesh topology, local origins and geometric transformations](../../handbook/20-mesh-topology/README.md)

## Exercises
| ID | Title | Level |
|---|---|---|
| 086 | [Custom beveled product pedestal](086-custom-beveled-product-pedestal/README.md) | Intermediate |
| 087 | [Modular architectural screen](087-modular-architectural-screen/README.md) | Intermediate |
| 088 | [Animated mechanical assembly](088-animated-mechanical-assembly/README.md) | Intermediate → Advanced |
| 089 | [Radial pavilion configurator](089-radial-pavilion-configurator/README.md) | Intermediate → Advanced |
| 090 | [Optimized modular city facade](090-optimized-modular-city-facade/README.md) | Advanced challenge |

## Setup
Estimated core practice: 2–3 hours. Use your existing Vite environment or create an independent vanilla project with `npm create vite@latest blender-practice -- --template vanilla`, then `npm install three lil-gui`. For each original Blender asset, export GLB into `public/models/`: pedestal.glb, screen.glb, assembly.glb, panel.glb, facade.glb. Load with `GLTFLoader.loadAsync(new URL('models/filename.glb', new URL(import.meta.env.BASE_URL, location.origin)).href)` if serving from that public directory. Inspect axes, hierarchy, materials and bounds before using the model.

Alternatively run `npm install` and `npm run dev` at this repository root or open the [3D viewer](https://rmznvn.github.io/three-js/). These five reference solutions use original lightweight fixture geometry serialized to GLB and loaded through GLTFLoader, so they run without Blender or external assets. The asset helper accepts an optional URL to use your own GLB instead; ensure its names and local axes match the requirements. Use native range controls in the viewer; no new dependencies required.

## Knowledge check
1. How many triangles are needed for a convex hexagon?
2. What changes if triangle winding is reversed?
3. What is the standard Blender-to-glTF coordinate mapping?
4. Why use Empty objects for joint origins?
5. What must be set after updating all instance matrices?

<details><summary>Answers</summary>

1. Four. 2. The normal reverses. 3. (x,y,z) → (x,z,−y), usually handled by the exporter. 4. Children inherit each joint's local transformation without rotating the parent's geometry. 5. `instanceMatrix.needsUpdate = true`.

</details>
