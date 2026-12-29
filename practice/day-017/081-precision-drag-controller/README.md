# 081 — Precision drag controller

[Day 017](../README.md) · [Chapter 19](../../../handbook/19-advanced-spatial-picking/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Tags:** ray-plane intersection, pointer capture · **Course:** Lesson 22 — Raycaster and Mouse Events

**Archive:** Reconstructed from the confirmed original requirements; newly authored reference implementation.

## Task
Drag a cube on an XZ plane, preserving the initial pointer offset and constant Y. Disable OrbitControls during dragging; keep dragging outside the canvas using pointer capture.

## Expected result
The object follows the pointer with no jump; Y never changes; orbit works again after release.

## Setup
Run `npm install` then `npm run dev` from the repository root. Select exercise 081 in the viewer. The shared [interaction helpers](../interaction-tools.js) handle canvas coordinates and pointer capture; implement them yourself first if you want extra practice.

<details><summary>Hint — try independently first</summary>

Intersect a horizontal plane at the object's center height. Capture the pointer and disable orbit before it receives the down event.

</details>

<details><summary>Step-by-step explanation</summary>

Store the difference between the object's world position and the initial plane intersection. On move, add the offset to the new intersection. On pointerup, cancel or lost capture, restore controls.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=081-precision-drag-controller)

</details>

## Bonus
Add an axis lock.
