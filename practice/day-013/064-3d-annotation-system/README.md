# 064 — 3D annotation system

[Day 013](../README.md) · [Theory chapter 14](../../../handbook/14-raycasting/README.md)

**Level:** Intermediate · **Tags:** raycasting

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Attach a screen-space annotation to a moving object and maintain alignment while orbiting.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Project world coordinates through camera to NDC and map to canvas pixels.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Project world coordinates through camera to NDC and map to canvas pixels.

Read [the corresponding theory chapter](../../../handbook/14-raycasting/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 064. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
