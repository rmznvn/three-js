# 007 — Elliptical movement and orientation

[Day 002](../README.md) · [Theory chapter 02](../../../handbook/02-vectors/README.md)

**Level:** Beginner+ · **Tags:** vectors

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Animate a marker along an ellipse with radii 4 and 2; orient it along the tangent.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Derivative of (a cos t, b sin t) is (−a sin t,b cos t).

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Derivative of (a cos t, b sin t) is (−a sin t,b cos t).

Read [the corresponding theory chapter](../../../handbook/02-vectors/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 007. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
