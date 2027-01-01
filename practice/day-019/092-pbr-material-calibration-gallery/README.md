# 092 — PBR material calibration gallery

[Day 019](../README.md) · [Chapter 21](../../../handbook/21-environment-maps/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Tags:** PBR · Roughness · Metalness · Procedural grid · **Course:** Lesson 24 — Environment Map

**Archive:** Recovered original task requirements; newly authored reference implementation.

## Task
Construct a centered 5×5 grid of spheres with identical geometry and base color. Horizontal axis: roughness 0–1. Vertical axis: metalness 0–1. Add global environment intensity; hold the camera and lighting consistent.

## Expected result
25 spheres show a systematic visual comparison of roughness and metalness with a shared environment.

## Setup
Run `npm install` and `npm run dev` from the repository root. The [studio helper](../studio.js) makes original procedural lighting with no external HDRI files. No new dependencies are needed.

<details><summary>Hint — try independently first</summary>

Separate row and column indices from material parameters. Scene environmental intensity affects materials that use scene.environment, not explicit material maps.

</details>

<details><summary>Mathematical explanation</summary>

For n=5 use roughness=i/(n−1), metalness=j/(n−1). Both axes have values 0,.25,.5,.75,1. Center positions using x=(i−(n−1)/2)s, y=(j−(n−1)/2)s. Use one shared sphere geometry with different materials. Change environment intensity to verify the whole grid responds.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=092-pbr-material-calibration-gallery)

</details>

## Bonus
Compare the same gallery with MeshPhysicalMaterial and investigate clearcoat.
