# 030 — Particle fountain

[Day 006](../README.md) · [Theory chapter 07](../../../handbook/07-particles/README.md)

**Level:** Stretch challenge · **Tags:** particles

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Simulate particles emitted upward with gravity and recycle particles when below the floor.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Store velocity separately, integrate velocity and position with dt.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Store velocity separately, integrate velocity and position with dt.

Read [the corresponding theory chapter](../../../handbook/07-particles/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 030. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
