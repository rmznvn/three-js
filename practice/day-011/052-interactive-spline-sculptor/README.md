# 052 — Interactive spline sculptor

[Day 011](../README.md) · [Theory chapter 12](../../../handbook/12-curves/README.md)

**Level:** Beginner+ · **Tags:** curves

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Edit the height of one spline control point using a slider and rebuild the curve.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Recreate the spline after control point changes and dispose obsolete buffer geometry.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Recreate the spline after control point changes and dispose obsolete buffer geometry.

Read [the corresponding theory chapter](../../../handbook/12-curves/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 052. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
