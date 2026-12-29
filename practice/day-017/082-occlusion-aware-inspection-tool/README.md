# 082 — Occlusion-aware inspection tool

[Day 017](../README.md) · [Chapter 19](../../../handbook/19-advanced-spatial-picking/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Tags:** raycasting, occlusion, materials · **Course:** Lesson 22 — Raycaster and Mouse Events

**Archive:** Reconstructed from the confirmed original requirements; newly authored reference implementation.

## Task
Create four selectable cubes and one non-selectable wall. Highlight the closest visible selectable cube only when no blocking wall comes first. Restore its material on leave.

## Expected result
Moving over exposed cubes highlights them; the wall stops selections behind it; moving away clears the highlight.

## Setup
Run `npm install` then `npm run dev` from the repository root. Select exercise 082 in the viewer. The shared [interaction helpers](../interaction-tools.js) handle canvas coordinates and pointer capture; implement them yourself first if you want extra practice.

<details><summary>Hint — try independently first</summary>

Raycast against both selectable objects and blockers, not just the selectable collection.

</details>

<details><summary>Step-by-step explanation</summary>

Intersections are sorted by distance. Take the first hit; if its object is the wall, clear the highlight, otherwise highlight the cube. Save the original color and restore it when the hovered object changes.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=082-occlusion-aware-inspection-tool)

</details>

## Bonus
Add a tooltip showing the selected object's distance.
