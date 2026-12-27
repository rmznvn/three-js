# 002 — Bouncing sphere

[Day 001](../README.md) · [Trigonometry handbook](../../../handbook/01-trigonometry/README.md)

**Level:** Beginner+ · **Tags:** animation, sine, elapsed time

## Task
Animate a sphere above a floor without a physics engine. Keep its center at least one radius above the floor.

## Expected result
A sphere repeatedly rises and returns to the floor without intersecting it.

<details><summary>Hint (open after trying)</summary>

Use the absolute value of sine and offset Y by the radius.

</details>

<details><summary>Explanation and solution</summary>

The expression r + A |sin(ωt)| keeps height at least r. The apparent bounce is a periodic mathematical motion, not a gravity simulation.

[Complete commented solution](solution.js). Run the solution using the root Vite viewer; select exercise 002.

</details>

## Bonus
Compare the motion to a time-based parabolic bounce.
