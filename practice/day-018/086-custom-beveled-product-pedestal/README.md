# 086 — Custom beveled product pedestal

[Day 018](../README.md) · [Chapter 20](../../../handbook/20-mesh-topology/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Tags:** Blender, bevels, dimensions, bounding boxes · **Course:** Lesson 23 — Custom Models with Blender

**Archive:** Recovered original task requirements; newly authored reference solution and original embedded demo asset.

## Task
Create a cube in Blender with dimensions 3 × 3 × 0.6 (Z-up). Apply scale with Ctrl+A → Scale, add a Bevel modifier with amount 0.12 and three segments, apply the modifier and export `pedestal.glb`. Import the model, measure its world-space bounding box, and place a procedural sphere of radius 0.65 on the upper surface. Do not hardcode the height. The sphere must still touch when the pedestal dimensions change.

## Expected result
The sphere touches the pedestal at every height without a gap or penetration.

## Setup
Create your own asset using File → Export → glTF 2.0, choose GLB format, and use the shared [setup guide](../README.md). Run `npm install` and `npm run dev` from the repository root; the hosted reference uses an original self-contained demo fixture rather than a proprietary or downloaded asset. Try with your exported asset independently.

<details><summary>Hint — try independently first</summary>

Use `Box3.setFromObject` after updating world matrices. The sphere center must lie one radius above the maximum Y.

</details>

<details><summary>Step-by-step mathematical explanation</summary>

Find the world bounds, take the X/Z midpoint and set Y to `max.y + radius`. Example: for max.y=0.6, the center of the 0.65-radius sphere is 1.25. For the demo, change the height slider to simulate re-exporting a different pedestal and check contact. Camera-fit only the objects, not the grid.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=086-custom-beveled-product-pedestal) · [Asset tools](../asset-tools.js)

</details>

## Bonus
Replace the sphere with an original Blender product; align its minimum Y with pedestal maximum Y.
