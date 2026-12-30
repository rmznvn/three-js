# 090 — Optimized modular city facade

[Day 018](../README.md) · [Chapter 20](../../../handbook/20-mesh-topology/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Advanced challenge · **Tags:** Imported geometry, instancing, transformation matrices, procedural variation · **Course:** Lesson 23 — Custom Models with Blender

**Archive:** Recovered original task requirements; newly authored reference solution and original embedded demo asset.

## Task
Create a single facade module (a beveled window frame or architectural relief tile) in Blender. Keep it one mesh and one material, apply modifiers and scale, export `facade.glb`. Build a 20-column × 15-row grid of 300 modules with `THREE.InstancedMesh`. Animate individual depth offsets with a 2D mathematical wave. Add controls for amplitude 0–1 and spatial frequency 0.1–1.5.

## Expected result
A 20 × 15 grid of 300 modules shows smoothly changing depth while sharing one geometry and material.

## Setup
Create your own asset using File → Export → glTF 2.0, choose GLB format, and use the shared [setup guide](../README.md). Run `npm install` and `npm run dev` from the repository root; the hosted reference uses an original self-contained demo fixture rather than a proprietary or downloaded asset. Try with your exported asset independently.

<details><summary>Hint — try independently first</summary>

One InstancedMesh stores a transform matrix for every module. Reuse a single temporary Object3D to calculate matrices.

</details>

<details><summary>Step-by-step mathematical explanation</summary>

Center X and Y using column/row offsets. Compute depth as `A*sin(k*x + k*y + omega*t)`. For each index, update the temporary transform and call `setMatrixAt`; set `instanceMatrix.needsUpdate = true` after the loop. One instanced draw per material/pass is not the same as one draw for the whole scene. Verify exactly 300 instances and moving depth.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=090-optimized-modular-city-facade) · [Asset tools](../asset-tools.js)

</details>

## Bonus
Compare an equivalent independent-mesh version using `renderer.info.render.calls`; then try 1,000 modules and measure performance.
