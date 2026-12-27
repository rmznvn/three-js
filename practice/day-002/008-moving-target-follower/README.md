# 008 — Moving-target follower

[Day 002](../README.md) · [Theory chapter 03](../../../handbook/03-interpolation/README.md)

**Level:** Intermediate · **Tags:** interpolation

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Follow a moving target at a maximum speed of 2 units/s without overshooting.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Normalize the displacement, cap the step by the remaining distance.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Normalize the displacement, cap the step by the remaining distance.

Read [the corresponding theory chapter](../../../handbook/03-interpolation/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 008. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
