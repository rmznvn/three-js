# 088 — Animated mechanical assembly

[Day 018](../README.md) · [Chapter 20](../../../handbook/20-mesh-topology/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Tags:** Hierarchies, origins, rotation, interpolation · **Course:** Lesson 23 — Custom Models with Blender

**Archive:** Recovered original task requirements; newly authored reference solution and original embedded demo asset.

## Task
Create an original simplified articulated desk lamp using separate Blender parts. Use Empty objects at the shoulder and elbow pivots; parent visible arm meshes to their corresponding empties. Name the hierarchy `Base → Shoulder → Elbow → LampHead` exactly and export `assembly.glb`. In Three.js, provide independent shoulder (−60° to 60°) and elbow (−90° to 90°) controls and smoothly interpolate toward both angles.

## Expected result
Shoulder rotation carries the elbow and lamp head; elbow rotation changes only its downstream parts.

## Setup
Create your own asset using File → Export → glTF 2.0, choose GLB format, and use the shared [setup guide](../README.md). Run `npm install` and `npm run dev` from the repository root; the hosted reference uses an original self-contained demo fixture rather than a proprietary or downloaded asset. Try with your exported asset independently.

<details><summary>Hint — try independently first</summary>

Retrieve the named nodes and rotate the groups in their own local coordinate systems, not the individual visible arm meshes.

</details>

<details><summary>Step-by-step mathematical explanation</summary>

Convert degrees to radians. A child world matrix is parent world matrix times local matrix. Interpolate each joint with `alpha = 1 - exp(-lambda * dt)` so both joints ease at the same rate independently of frame rate. Verify the shoulder moves both downstream parts and the elbow's movement leaves the base and shoulder unchanged.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=088-animated-mechanical-assembly) · [Asset tools](../asset-tools.js)

</details>

## Bonus
Add reset and an automatic demonstration animation that cycles through several poses.
