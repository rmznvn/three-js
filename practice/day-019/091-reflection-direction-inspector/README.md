# 091 — Reflection direction inspector

[Day 019](../README.md) · [Chapter 21](../../../handbook/21-environment-maps/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Tags:** Vectors · Normals · Reflection · Environment maps · **Course:** Lesson 24 — Environment Map

**Archive:** Recovered original task requirements; newly authored reference implementation.

## Task
Create a metallic sphere with an environment map. Choose a surface point using an adjustable angle. Calculate and display the incident direction from the camera to the point, the normal, and the reflected direction. Update the arrows as the camera moves.

## Expected result
Camera orbit updates the visible incident and reflection directions, with the normal attached to the point.

## Setup
Run `npm install` and `npm run dev` from the repository root. The [studio helper](../studio.js) makes original procedural lighting with no external HDRI files. No new dependencies are needed.

<details><summary>Hint — try independently first</summary>

For the selected point P, calculate outward normal N=P/r and incident I=normalize(P−C), where C is camera position. Do not treat back-facing points as visible reflections.

</details>

<details><summary>Mathematical explanation</summary>

For radius r, P=(r cos α,r sin α,0). R=I−2(I·N)N. For P=(r,0,0) and camera=(r+4,0,0), I=(−1,0,0), N=(1,0,0), and R=(1,0,0). Incident points towards P; normal and reflection start at P. Flag I·N≥0 as grazing/back-facing.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=091-reflection-direction-inspector)

</details>

## Bonus
Replace the sphere with a rotated plane and calculate its world-space normal using a quaternion.
