# 084 — Depth-cycling object selector

[Day 017](../README.md) · [Chapter 19](../../../handbook/19-advanced-spatial-picking/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Tags:** raycasting, deduplication, state · **Course:** Lesson 22 — Raycaster and Mouse Events

**Archive:** Reconstructed from the confirmed original requirements; newly authored reference implementation.

## Task
Create overlapping objects, collect ordered ray hits, deduplicate by object, and repeatedly click to cycle selection through depth. Reset on pointer or hit-set change.

## Expected result
Repeated clicks at the same position select distinct objects front to back; a new location or hit list resets to the first.

## Setup
Run `npm install` then `npm run dev` from the repository root. Select exercise 084 in the viewer. The shared [interaction helpers](../interaction-tools.js) handle canvas coordinates and pointer capture; implement them yourself first if you want extra practice.

<details><summary>Hint — try independently first</summary>

Remember the previous click coordinates, ordered hit IDs and index. Use a small movement tolerance.

</details>

<details><summary>Step-by-step explanation</summary>

Raycaster returns sorted intersections, sometimes multiple faces per object. Deduplicate while preserving order. Compare ordered IDs and pointer distance before incrementing the index modulo the count.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=084-depth-cycling-object-selector)

</details>

## Bonus
Display the selected object's depth and total hits.
