# 085 — Marquee selection editor

[Day 017](../README.md) · [Chapter 19](../../../handbook/19-advanced-spatial-picking/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Advanced challenge · **Tags:** projection, screen-space rectangles, pointer events · **Course:** Lesson 22 — Raycaster and Mouse Events

**Archive:** Reconstructed from the confirmed original requirements; newly authored reference implementation.

## Task
Create 25 cubes. Shift+left-drag draws a selection rectangle; project each cube center to screen coordinates and highlight centers inside it. Preserve normal orbit controls when Shift is not held.

## Expected result
The rectangle tracks the pointer, selected centers change color, normal dragging orbits the camera, and controls recover after cancellation.

## Setup
Run `npm install` then `npm run dev` from the repository root. Select exercise 085 in the viewer. The shared [interaction helpers](../interaction-tools.js) handle canvas coordinates and pointer capture; implement them yourself first if you want extra practice.

<details><summary>Hint — try independently first</summary>

Use canvas-relative CSS pixels, not drawing-buffer coordinates. Test projected NDC depth and rectangle boundaries.

</details>

<details><summary>Step-by-step explanation</summary>

Compute min/max coordinates for the rectangle from drag start and current point. Transform each world center using project(camera); map NDC x/y to the canvas rectangle with inverted Y. Reject points outside clip depth, then test bounds.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=085-marquee-selection-editor)

</details>

## Bonus
Add Ctrl/Command additive selection or a fully enclosed bounding-box test.
