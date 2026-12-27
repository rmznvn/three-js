# 004 — Animated 15×15 wave

[Day 001](../README.md) · [Trigonometry handbook](../../../handbook/01-trigonometry/README.md)

**Level:** Intermediate · **Tags:** grids, waves, spatial phase

## Task
Build a 15×15 grid of spheres and animate their Y values into a traveling wave.

## Expected result
A smooth wave traveling across the grid without shifting its XZ coordinates.

<details><summary>Hint (open after trying)</summary>

Calculate a phase from x and z, then subtract angular-frequency × time.

</details>

<details><summary>Explanation and solution</summary>

The spatial phase gives neighboring points different heights; the time-dependent phase moves the wave. Reuse geometry and materials, or use an InstancedMesh as shown.

[Complete commented solution](solution.js). Run the solution using the root Vite viewer; select exercise 004.

</details>

## Bonus
Expose amplitude and frequency controls.
