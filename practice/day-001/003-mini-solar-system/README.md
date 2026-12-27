# 003 — Mini solar system

[Day 001](../README.md) · [Trigonometry handbook](../../../handbook/01-trigonometry/README.md)

**Level:** Intermediate · **Tags:** orbits, hierarchy, angular velocity

## Task
Create a central star, three orbiting planets with distinct distances and angular speeds, and a moon orbiting the middle planet.

## Expected result
Different orbital periods and a moon that follows its parent planet.

<details><summary>Hint (open after trying)</summary>

Use groups or local child coordinates for the moon; compute planet positions using elapsed time.

</details>

<details><summary>Explanation and solution</summary>

Compute each planet's world XZ orbit from radius and angular velocity; the moon's local orbit is evaluated relative to its planet group. The model is a stylized animation, not an accurate simulation of the solar system.

[Complete commented solution](solution.js). Run the solution using the root Vite viewer; select exercise 003.

</details>

## Bonus
Add orbital guides or inclined rings.
