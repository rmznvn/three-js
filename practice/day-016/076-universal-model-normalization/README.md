# 076 — Universal model normalization

[Day 016](../README.md) · [Chapter 18](../../../handbook/18-model-normalization/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Tags:** Box3, GLTFLoader, transforms · **Course:** 21 — Imported Models

**Archive:** Reconstructed from the recovered original task title and core requirements; reference implementation newly authored.

## Task
Import three nested assets with very different source scales and origins. Measure their world AABBs, normalize the largest dimension to 3, center X/Z and ground Y=0. Display originals or normalized versions.

## Expected result
All normalized assets have maximum dimension 3 and floor contact; proportions stay intact.

## Setup
Run `npm install` then `npm run dev` in the repository root. Select 076 in the viewer. For independent practice, import `GLTFLoader` from `three/addons/loaders/GLTFLoader.js`. The supplied [shared helper](../model-tools.js) creates original embedded glTF fixtures and includes common math utilities. You may also use your own GLB asset via `loader.loadAsync(url)`.

<details><summary>Hint — open after trying</summary>

Measure before moving; wrap the imported hierarchy instead of editing each mesh; translate the inner pivot before scaling the outer group.

</details>

<details><summary>Step-by-step explanation</summary>

Compute size=max−min and center=(min+max)/2. Apply inner translation (−Cx,−minY,−Cz) and outer uniform scale 3/max(W,H,D). Then lay the roots out with equal gaps.

Check the expected result numerically with `new THREE.Box3().setFromObject(object)`, then inspect the result visually. Keep the model's original local hierarchy intact.

</details>

<details><summary>Reference solution</summary>

[Full commented solution.js](solution.js) · [Run interactive solution](https://rmznvn.github.io/three-js/?exercise=076-universal-model-normalization)

</details>

## Bonus
Switch between original and normalized assets or inspect their bounds.
