# 104 — Shared GPU resource pool

[Day 021](../README.md) · [Chapter 23](../../../handbook/23-project-architecture/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Time:** 35 min · **Course:** Lesson 26 — Code structuring for bigger projects

**Tags:** Resource ownership, reference counting, memory

## Task
Build a mesh factory that shares a single geometry/material pair and releases it only after the last mesh is removed.

## Expected result and acceptance criteria
Add and remove up to 24 meshes. The panel reports mesh count and number of resource pairs created/disposed. Clearing the last mesh frees the pair; adding again creates a new pair.

## Hints
<details><summary>Reveal hints</summary>

Each acquire returns an idempotent release function. Removing a mesh from its scene does not dispose resources. Resource cleanup belongs to the pool, not individual meshes.

</details>

## Explanation
n = acquisitions − releases. Six meshes start with n=6; removing five leaves n=1 and the resource alive. Releasing the final lease sets n=0 and disposes both resources exactly once. Meshes can still incur distinct draw calls; sharing alone is not instancing. These counters track ownership, not actual GPU bytes.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared core helpers](../core.js)

Run from repository root with `npm install` and `npm run dev`; choose 104 in the viewer. It supplies the scene, renderer, camera, controls and per-frame update callback. No extra dependency or external assets are required. For independent implementation, use the same viewer context or read [the day setup](../README.md).

## Bonus
Replace the meshes with InstancedMesh for a large repeated layout; compare renderer.info.render.calls after rendering.
