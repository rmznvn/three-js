# 001 — Circle distribution

[Day 001](../README.md) · [Trigonometry handbook](../../../handbook/01-trigonometry/README.md)

**Level:** Beginner · **Tags:** trigonometry, transforms

## Task
Place 12 identical spheres at equal angular intervals around a radius-4 ring in the XZ plane. Keep all spheres at y = 0.

## Expected result
A evenly spaced, closed ring viewed with OrbitControls.

<details><summary>Hint (open after trying)</summary>

Iterate from 0 to 11 and map each index to 2π × index / count.

</details>

<details><summary>Explanation and solution</summary>

Use sine and cosine for the two horizontal components; every point has the same radius. Share a single geometry and material across the meshes.

[Complete commented solution](solution.js). Run the solution using the root Vite viewer; select exercise 001.

</details>

## Bonus
Add a second ring of 24 objects with a phase offset.
