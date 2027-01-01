# 094 — Environment transition configurator

[Day 019](../README.md) · [Chapter 21](../../../handbook/21-environment-maps/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Tags:** Interpolation · Smooth transitions · Resource reuse · **Course:** Lesson 24 — Environment Map

**Archive:** Recovered original task requirements; newly authored reference implementation.

## Task
Create warm and cool environmental lighting presets. Generate both exactly once. Switch using controls by smoothly fading environmental intensity down, swapping the texture near zero, then restoring intensity. Handle rapid requests without allocating additional textures.

## Expected result
The studio transitions smoothly to the most recently requested lighting preset, without allocating new textures after warm-up.

## Setup
Run `npm install` and `npm run dev` from the repository root. The [studio helper](../studio.js) makes original procedural lighting with no external HDRI files. No new dependencies are needed.

<details><summary>Hint — try independently first</summary>

Maintain the active preset and the latest requested preset separately. Only swap once intensity is sufficiently near zero.

</details>

<details><summary>Mathematical explanation</summary>

On each frame use v+= (target−v)(1−exp(−λΔt)). If requested differs from active, fade toward zero; when intensity <0.025, swap to the latest requested already-baked texture. Fade toward one when active=requested. Rapid switches should never restart a stale request. This is fade-through-dark, not texture blending.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=094-environment-transition-configurator)

</details>

## Bonus
Add three HTML preset cards and implement a neutral environment.
