# 087 — Modular architectural screen

[Day 018](../README.md) · [Chapter 20](../../../handbook/20-mesh-topology/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Tags:** Array modifiers, dimensions, modular placement · **Course:** Lesson 23 — Custom Models with Blender

**Archive:** Recovered original task requirements; newly authored reference solution and original embedded demo asset.

## Task
Create a slat in Blender (width 0.2, depth 0.3, vertical height 3). Apply scale, add a small bevel, center its origin, and export `screen.glb`. Import it once, clone it 3–20 times, and give the user controls for slat count and gap (0.05–0.50). Rebuild symmetrically around X=0.

## Expected result
The screen stays horizontally centered for both odd and even counts, including when the gap changes.

## Setup
Create your own asset using File → Export → glTF 2.0, choose GLB format, and use the shared [setup guide](../README.md). Run `npm install` and `npm run dev` from the repository root; the hosted reference uses an original self-contained demo fixture rather than a proprietary or downloaded asset. Try with your exported asset independently.

<details><summary>Hint — try independently first</summary>

Measure module width and use the centered index, not an absolute position per slat.

</details>

<details><summary>Step-by-step mathematical explanation</summary>

Spacing is width + gap; center of slat i is `(i - (n - 1)/2) * spacing`. Total width is `n * width + (n-1) * gap`. With 4 slats of width .2 and gap .1, centers are −.45, −.15, .15, .45, total width 1.10. Reuse geometry/material; remove the previous instances from the parent group on rebuild.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=087-modular-architectural-screen) · [Asset tools](../asset-tools.js)

</details>

## Bonus
Alternate slat rotations with `Math.sin(i * frequency)` for a wave-like facade.
