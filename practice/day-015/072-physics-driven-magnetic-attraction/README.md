# 072 — Physics-driven magnetic attraction

[Day 015](../README.md) · [Theory chapter 16](../../../handbook/16-forces-impulses/README.md)

**Level:** Intermediate · **Tags:** forces impulses · Course lesson 20 (Physics)

**Archive:** Reconstructed solution based on the recovered historical exercise title/topic; not a verbatim copy.

## Task
Create 25 physical spheres and a pointer-controlled magnet. Toggle attraction and repulsion, soften the inverse-square singularity and cap the force.

## Expected result
A runnable 3D demonstration that satisfies the requirements above. Verify the numeric behavior as well as the rendered result; experiment with controls when provided.

<details><summary>Hints — try the task first</summary>

Use normalized direction times min(Fmax,k/(d²+ε²)); apply every physics substep.

1. Start with the minimal scene and the mathematical variables.
2. Create the objects and map their numerical state to the scene.
3. Update time-dependent state using elapsed seconds or a stable time step.
</details>

<details><summary>Explanation and reference solution</summary>

Use normalized direction times min(Fmax,k/(d²+ε²)); apply every physics substep.

Read [the corresponding theory chapter](../../../handbook/16-forces-impulses/README.md) for the formula and worked example. The [reference implementation](solution.js) uses the shared Three.js viewer.

Run `npm install` and `npm run dev` from the root, then choose exercise 072. Inspect the JavaScript before changing numerical parameters.
</details>

## Bonus
Expose one additional parameter, compare two parameter settings, and describe the resulting visual or numeric change.
