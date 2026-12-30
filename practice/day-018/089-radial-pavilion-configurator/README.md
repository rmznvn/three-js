# 089 — Radial pavilion configurator

[Day 018](../README.md) · [Chapter 20](../../../handbook/20-mesh-topology/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Tags:** Trigonometry, custom assets, radial orientation · **Course:** Lesson 23 — Custom Models with Blender

**Archive:** Recovered original task requirements; newly authored reference solution and original embedded demo asset.

## Task
Create a tall architectural panel in Blender with a bevel or gently angled top. Center it horizontally, apply scale, and export `panel.glb`. Clone it into a circular pavilion. Add controls for radius, number of panels and angular offset. Each panel faces outward from the center.

## Expected result
The pavilion responds to the three controls with equal angular spacing and all front markers facing outward.

## Setup
Create your own asset using File → Export → glTF 2.0, choose GLB format, and use the shared [setup guide](../README.md). Run `npm install` and `npm run dev` from the repository root; the hosted reference uses an original self-contained demo fixture rather than a proprietary or downloaded asset. Try with your exported asset independently.

<details><summary>Hint — try independently first</summary>

Use equal angular steps. If the panel faces positive Z in its local frame, use atan2(x,z) for its yaw.

</details>

<details><summary>Step-by-step mathematical explanation</summary>

For N panels, angle i is `offset + i * 2 * PI / N`, position is `(r*cos(angle), 0, r*sin(angle))`. Use `atan2(x,z)` for positive-Z orientation. At r=2,N=6, the chord is 2. Add a visible front marker for orientation. Rebuild when count changes and reuse the original geometry.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=089-radial-pavilion-configurator) · [Asset tools](../asset-tools.js)

</details>

## Bonus
Calculate chord length and warn if the spacing is too small for the module width.
