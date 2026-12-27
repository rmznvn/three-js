# 017 — Breathing animation

[Day 004](../README.md) · [Theory chapter 05](../../../handbook/05-animation-math/README.md)

**Level:** Beginner+ · **Tags:** animation math

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Animate the scale of a sphere continuously between .7 and 1.3.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Offset sin by a baseline of 1 and amplitude .3.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Offset sin by a baseline of 1 and amplitude .3.

Read [the corresponding theory chapter](../../../handbook/05-animation-math/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 017. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
