# 083 — Grid-snapping interior planner

[Day 017](../README.md) · [Chapter 19](../../../handbook/19-advanced-spatial-picking/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Tags:** grid snapping, AABB, constraints · **Course:** Lesson 22 — Raycaster and Mouse Events

**Archive:** Reconstructed from the confirmed original requirements; newly authored reference implementation.

## Task
Drag furniture on a floor plan, snap X and Z to integer grid coordinates, prevent furniture overlaps and keep every footprint inside the room.

## Expected result
Furniture moves to legal grid positions only and never overlaps or leaves the floor plan.

## Setup
Run `npm install` then `npm run dev` from the repository root. Select exercise 083 in the viewer. The shared [interaction helpers](../interaction-tools.js) handle canvas coordinates and pointer capture; implement them yourself first if you want extra practice.

<details><summary>Hint — try independently first</summary>

Keep the last legal placement. Snap before testing both footprint constraints.

</details>

<details><summary>Step-by-step explanation</summary>

For center coordinates (x,z) and half extents (hx,hz), require abs(x)+hx ≤ room half-width and abs(z)+hz ≤ room half-depth. Two footprints overlap when both axis distances are less than the sums of their half extents. Reject illegal candidates.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=083-grid-snapping-interior-planner)

</details>

## Bonus
Add 90° rotation and recompute extents.
