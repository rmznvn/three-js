# 080 — Adaptive exhibition gallery

[Day 016](../README.md) · [Chapter 18](../../../handbook/18-model-normalization/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Advanced challenge · **Tags:** GLTF, layout, fitting, recovery · **Course:** 21 — Imported Models

**Archive:** Reconstructed from the recovered original task title and core requirements; reference implementation newly authored.

## Task
Load four model variants independently; handle failed imports without blocking others. Normalize, calculate pedestal dimensions from footprints, position adjacent objects with a configurable gap, and frame the complete gallery.

## Expected result
Four exhibits sit on matching pedestals, bounds do not overlap, and a failed import leaves an explicit placeholder; camera includes all exhibits.

## Setup
Run `npm install` then `npm run dev` in the repository root. Select 080 in the viewer. For independent practice, import `GLTFLoader` from `three/addons/loaders/GLTFLoader.js`. The supplied [shared helper](../model-tools.js) creates original embedded glTF fixtures and includes common math utilities. You may also use your own GLB asset via `loader.loadAsync(url)`.

<details><summary>Hint — open after trying</summary>

Use Promise.allSettled, bounding boxes in world space, and a running cursor based on each model's half width.

</details>

<details><summary>Step-by-step explanation</summary>

After measuring normalized assets, calculate each pedestal width as width+2padding and depth likewise. Lay them out using cumulative widths plus gap, center the group, then fit its bounding sphere. A placeholder participates in the same layout.

Check the expected result numerically with `new THREE.Box3().setFromObject(object)`, then inspect the result visually. Keep the model's original local hierarchy intact.

</details>

<details><summary>Reference solution</summary>

[Full commented solution.js](solution.js) · [Run interactive solution](https://rmznvn.github.io/three-js/?exercise=080-adaptive-exhibition-gallery)

</details>

## Bonus
Change target sizes, padding or gaps and recompute layout.
