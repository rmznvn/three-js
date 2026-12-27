# 059 — Interactive ripple field

[Day 012](../README.md) · [Theory chapter 13](../../../handbook/13-spatial-patterns/README.md)

**Level:** Intermediate · **Tags:** spatial patterns

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Click the ground plane to launch a ripple across points; decay outward and over time.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Use distance from clicked origin and elapsed time for spatially delayed waves.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Use distance from clicked origin and elapsed time for spatially delayed waves.

Read [the corresponding theory chapter](../../../handbook/13-spatial-patterns/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 059. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
