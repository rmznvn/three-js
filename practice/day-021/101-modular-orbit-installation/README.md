# 101 — Modular orbit installation

[Day 021](../README.md) · [Chapter 23](../../../handbook/23-project-architecture/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Time:** 20 min · **Course:** Lesson 26 — Code structuring for bigger projects

**Tags:** ES modules, encapsulation, trigonometry

## Task
Build a reusable orbit system whose constructor creates its own group, update(dt) moves eight spheres and dispose() removes its owned resources.

## Expected result and acceptance criteria
Toggle radius 2/3 and pause/resume without reconstructing any mesh. Spheres stay evenly spaced while orbiting and bobbing.

## Hints
<details><summary>Reveal hints</summary>

Store angle separately from frame count. Use a group as the ownership boundary. Share geometry and material within this group.

</details>

## Explanation
θ advances by ωΔt; sphere i uses θ+2πi/N. At N=8, spacing is 45°. With ω=.8 rad/s and Δt=.025 s, phase advances .02 rad. The viewer remains responsible for animation loop, camera and renderer; the class handles only its own objects. Dispose each shared geometry/material once, with a Set.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared core helpers](../core.js)

Run from repository root with `npm install` and `npm run dev`; choose 101 in the viewer. It supplies the scene, renderer, camera, controls and per-frame update callback. No extra dependency or external assets are required. For independent implementation, use the same viewer context or read [the day setup](../README.md).

## Bonus
Instantiate a second OrbitSystem with a different speed and radius; dispose one while the other continues.
