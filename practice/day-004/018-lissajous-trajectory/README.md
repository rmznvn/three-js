# 018 — Lissajous trajectory

[Day 004](../README.md) · [Theory chapter 05](../../../handbook/05-animation-math/README.md)

**Level:** Intermediate · **Tags:** animation math

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Trace a 3:2 planar Lissajous curve and animate an object along it.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Use separate frequencies and a phase offset on two axes.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Use separate frequencies and a phase offset on two axes.

Read [the corresponding theory chapter](../../../handbook/05-animation-math/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 018. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
