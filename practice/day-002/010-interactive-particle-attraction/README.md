# 010 — Interactive particle attraction

[Day 002](../README.md) · [Theory chapter 03](../../../handbook/03-interpolation/README.md)

**Level:** Stretch challenge · **Tags:** interpolation

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Move 200 particles toward a pointer-defined position in the ground plane, using smooth attraction; return toward their original positions on pointer exit.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Map cursor through a ray-plane intersection; damp positions toward target.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Map cursor through a ray-plane intersection; damp positions toward target.

Read [the corresponding theory chapter](../../../handbook/03-interpolation/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 010. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
