# 070 — Spatially optimized particle exercise

[Day 014](../README.md) · [Theory chapter 15](../../../handbook/15-collision/README.md)

**Level:** Stretch challenge · **Tags:** collision

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Assign moving particles to spatial hash cells; compare only neighboring cells and highlight close particles.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Floor positions by cell size; query 27 adjacent cells in 3D; verify true distance.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Floor positions by cell size; query 27 adjacent cells in 3D; verify true distance.

Read [the corresponding theory chapter](../../../handbook/15-collision/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 070. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
