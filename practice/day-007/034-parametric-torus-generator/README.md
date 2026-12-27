# 034 — Parametric torus generator

[Day 007](../README.md) · [Theory chapter 06](../../../handbook/06-geometry/README.md)

**Level:** Intermediate · **Tags:** geometry

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Generate a torus with adjustable major and minor radii; rebuild safely when changed.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Map two angular parameters and dispose old geometry on rebuild.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Map two angular parameters and dispose old geometry on rebuild.

Read [the corresponding theory chapter](../../../handbook/06-geometry/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 034. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
