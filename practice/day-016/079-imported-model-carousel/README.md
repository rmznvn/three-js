# 079 — Imported model carousel

[Day 016](../README.md) · [Chapter 18](../../../handbook/18-model-normalization/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Tags:** GLTF, circular positions, interpolation · **Course:** 21 — Imported Models

**Archive:** Reconstructed from the recovered original task title and core requirements; reference implementation newly authored.

## Task
Arrange six normalized imported models around a circle. Orient each outward and navigate with next/previous buttons using smooth shortest-path rotation.

## Expected result
Six equally spaced models rotate smoothly; selected model moves toward the front; no sudden jumps at wrap-around.

## Setup
Run `npm install` then `npm run dev` in the repository root. Select 079 in the viewer. For independent practice, import `GLTFLoader` from `three/addons/loaders/GLTFLoader.js`. The supplied [shared helper](../model-tools.js) creates original embedded glTF fixtures and includes common math utilities. You may also use your own GLB asset via `loader.loadAsync(url)`.

<details><summary>Hint — open after trying</summary>

Use θ=2πi/N and (x,z)=(R sinθ,R cosθ). Local +Z should point outward. Rotate the parent group.

</details>

<details><summary>Step-by-step explanation</summary>

A navigation step changes the target angle by 2π/N. Interpolate using 1−exp(−λΔt), independent of frame rate. Keep target angles unwrapped for continuous navigation.

Check the expected result numerically with `new THREE.Box3().setFromObject(object)`, then inspect the result visually. Keep the model's original local hierarchy intact.

</details>

<details><summary>Reference solution</summary>

[Full commented solution.js](solution.js) · [Run interactive solution](https://rmznvn.github.io/three-js/?exercise=079-imported-model-carousel)

</details>

## Bonus
Add keyboard navigation or a model title overlay.
