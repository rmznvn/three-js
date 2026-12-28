# 078 — Material variant showroom

[Day 016](../README.md) · [Chapter 18](../../../handbook/18-model-normalization/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Tags:** GLTF, materials, cloning · **Course:** 21 — Imported Models

**Archive:** Reconstructed from the recovered original task title and core requirements; reference implementation newly authored.

## Task
Load one model, create three variants, clone materials independently (including arrays), and let the user change one selected variant's color.

## Expected result
Changing one product's color does not change the other two; geometry may remain shared.

## Setup
Run `npm install` then `npm run dev` in the repository root. Select 078 in the viewer. For independent practice, import `GLTFLoader` from `three/addons/loaders/GLTFLoader.js`. The supplied [shared helper](../model-tools.js) creates original embedded glTF fixtures and includes common math utilities. You may also use your own GLB asset via `loader.loadAsync(url)`.

<details><summary>Hint — open after trying</summary>

Object3D.clone(true) does not duplicate materials. Traverse meshes and clone each material.

</details>

<details><summary>Step-by-step explanation</summary>

Clone the hierarchy and replace each material reference with its own clone. Change only the selected copy and keep the geometry shared for memory efficiency.

Check the expected result numerically with `new THREE.Box3().setFromObject(object)`, then inspect the result visually. Keep the model's original local hierarchy intact.

</details>

<details><summary>Reference solution</summary>

[Full commented solution.js](solution.js) · [Run interactive solution](https://rmznvn.github.io/three-js/?exercise=078-material-variant-showroom)

</details>

## Bonus
Preserve material names and add a roughness control.
