# 06 — Geometry and procedural mathematics

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
A BufferGeometry stores vertices in typed arrays; indexed triangles reuse vertices. Winding determines which side faces outward, and normals describe surface orientation. Parametric geometry samples a mathematical surface on a grid.

Review [05 — Advanced animation mathematics](../../handbook/05-animation-math/README.md) for related foundations.

## Mathematics

$$p(u,v)=( (R+r\cos v)\cos u,\ r\sin v,\ (R+r\cos v)\sin u )$$

R=3, r=1, u=0, v=0 gives (4,0,0); v=π gives (2,0,0). Each grid cell becomes two triangles.

![Visual explanation: Geometry and procedural mathematics](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3)); geometry.setIndex(indices); geometry.computeVertexNormals();
```

## Common mistakes and practical debugging
Do not mix element counts with float counts. Use consistent winding and matching index ranges; update normals after changing geometry.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $p(u,v)=( (R+r\cos v)\cos u,\ r\sin v,\ (R+r\cos v)\sin u )$
- APIs: BufferGeometry, BufferAttribute, setIndex, computeVertexNormals
- Worked reference: R=3, r=1, u=0, v=0 gives (4,0,0); v=π gives (2,0,0). Each grid cell becomes two triangles.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

R=3, r=1, u=0, v=0 gives (4,0,0); v=π gives (2,0,0). Each grid cell becomes two triangles. Do not mix element counts with float counts. Use consistent winding and matching index ranges; update normals after changing geometry.
</details>

## Related exercises
- [021 — Polygon](../../practice/day-005/021-polygon/README.md)
- [022 — Pyramid](../../practice/day-005/022-pyramid/README.md)
- [023 — Staircase](../../practice/day-005/023-staircase/README.md)
- [024 — Torus](../../practice/day-005/024-torus/README.md)
- [025 — Terrain](../../practice/day-005/025-terrain/README.md)
- [031 — Regular polygon generator](../../practice/day-007/031-regular-polygon-generator/README.md)
- [032 — Build a mesh from scratch](../../practice/day-007/032-build-a-mesh-from-scratch/README.md)
- [033 — Procedural spiral staircase](../../practice/day-007/033-procedural-spiral-staircase/README.md)
- [034 — Parametric torus generator](../../practice/day-007/034-parametric-torus-generator/README.md)
- [035 — Procedural terrain landscape](../../practice/day-007/035-procedural-terrain-landscape/README.md)

- [Day 005 — Procedural geometry](../../practice/day-005/README.md)
- [Day 007 — Procedural geometry laboratory](../../practice/day-007/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
