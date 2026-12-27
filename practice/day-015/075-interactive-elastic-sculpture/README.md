# 075 — Interactive elastic sculpture

[Day 015](../README.md) · [Theory chapter 17](../../../handbook/17-springs-damping/README.md)

**Level:** Advanced challenge · **Tags:** springs damping · Course lesson 20 (Physics)

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Construct a 7×7 sphere network with four fixed corner anchors, structural and diagonal springs, visible links and click impulses.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Connect neighboring nodes in a grid, use structural spring rest length and diagonal length √2 times spacing, apply springs in preStep, and click a selected dynamic body to apply impulse.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Connect neighboring nodes in a grid, use structural spring rest length and diagonal length √2 times spacing, apply springs in preStep, and click a selected dynamic body to apply impulse.

Read [the corresponding theory chapter](../../../handbook/17-springs-damping/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 075. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
