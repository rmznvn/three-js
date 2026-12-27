# 033 — Procedural spiral staircase

[Day 007](../README.md) · [Theory chapter 06](../../../handbook/06-geometry/README.md)

**Level:** Intermediate · **Tags:** geometry

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Arrange 40 steps along a helix, with constant angular and height increments.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Position steps with sin/cos and increase Y linearly.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Position steps with sin/cos and increase Y linearly.

Read [the corresponding theory chapter](../../../handbook/06-geometry/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 033. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
