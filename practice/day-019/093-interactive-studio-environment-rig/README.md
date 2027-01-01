# 093 — Interactive studio environment rig

[Day 019](../README.md) · [Chapter 21](../../../handbook/21-environment-maps/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Tags:** Trigonometry · Environment rotation · Product design · **Course:** Lesson 24 — Environment Map

**Archive:** Recovered original task requirements; newly authored reference implementation.

## Task
Build a reflective sculptural object with manual environment azimuth, automatic rotation, frame-rate-independent motion, and a visible marker for the primary studio panel. The product must stay fixed.

## Expected result
The highlight and panel marker travel around the product while its transform remains fixed.

## Setup
Run `npm install` and `npm run dev` from the repository root. The [studio helper](../studio.js) makes original procedural lighting with no external HDRI files. No new dependencies are needed.

<details><summary>Hint — try independently first</summary>

Use scene.environmentRotation.y rather than rotating the object. Transform the original primary-panel position by the same Y rotation.

</details>

<details><summary>Mathematical explanation</summary>

Integrate α+=ωΔt (radians/sec). The rotated position (x′,z′)=(x cos α+z sin α,−x sin α+z cos α). A full turn is 2π radians. Keep the product transform unchanged and rotate the marker from its fixed source position; stop automatic rotation when setting a manual angle.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=093-interactive-studio-environment-rig)

</details>

## Bonus
Map a normalized scroll value to a full 360° studio rotation.
