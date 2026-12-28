# 077 — Automatic product framing

[Day 016](../README.md) · [Chapter 18](../../../handbook/18-model-normalization/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Tags:** camera, bounding sphere, FOV · **Course:** 21 — Imported Models

**Archive:** Reconstructed from the recovered original task title and core requirements; reference implementation newly authored.

## Task
Select different imported products, fit the perspective camera around each and refit after resizing. Keep the entire model visible including in portrait layouts.

## Expected result
No clipping after selection or resize; orbit target is the model center.

## Setup
Run `npm install` then `npm run dev` in the repository root. Select 077 in the viewer. For independent practice, import `GLTFLoader` from `three/addons/loaders/GLTFLoader.js`. The supplied [shared helper](../model-tools.js) creates original embedded glTF fixtures and includes common math utilities. You may also use your own GLB asset via `loader.loadAsync(url)`.

<details><summary>Hint — open after trying</summary>

Convert vertical FOV to radians; derive horizontal FOV from aspect; use the smaller half-angle.

</details>

<details><summary>Step-by-step explanation</summary>

Compute the bounding sphere radius r from the AABB. For a sphere tangent to the view cone, sin(half-angle)=r/d. Use margin × r/sin(min(vertical,horizontal)/2), then update target and clipping planes.

Check the expected result numerically with `new THREE.Box3().setFromObject(object)`, then inspect the result visually. Keep the model's original local hierarchy intact.

</details>

<details><summary>Reference solution</summary>

[Full commented solution.js](solution.js) · [Run interactive solution](https://rmznvn.github.io/three-js/?exercise=077-automatic-product-framing)

</details>

## Bonus
Add an optional smooth transition rather than jumping directly.
