# 005 — Procedural spiral galaxy

[Day 001](../README.md) · [Trigonometry handbook](../../../handbook/01-trigonometry/README.md)

**Level:** Stretch challenge · **Tags:** particles, BufferGeometry, polar coordinates

## Task
Generate 6,000 points distributed across three spiral arms, with small random offsets and a visually denser center.

## Expected result
A recognizable stylized spiral galaxy with three arms, optionally rotating slowly.

<details><summary>Hint (open after trying)</summary>

Choose a radius, assign one of three starting phases, add twist proportional to radius, and fill a Float32Array.

</details>

<details><summary>Explanation and solution</summary>

Polar coordinates convert the spiral to Cartesian coordinates. A squared random sample concentrates particles toward the center. Noise thickens each arm; BufferGeometry stores all positions in one draw-friendly array.

[Complete commented solution](solution.js). Run the solution using the root Vite viewer; select exercise 005.

</details>

## Bonus
Add radial vertex colors and a configurable arm count.
