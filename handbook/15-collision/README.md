# 15 — Bounding volumes, collision detection and spatial constraints

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
Bounding spheres and axis-aligned boxes approximate meshes. Sphere overlap compares center distance to combined radii. AABB overlap requires intersection on every axis. Resolution separates overlapping objects; response alters their velocities. Bounding volumes are conservative approximations, not exact mesh collisions.

Review [14 — Raycasting, projection and spatial intersections](../../handbook/14-raycasting/README.md) for related foundations.

## Mathematics

$$\|a-b\|^2\le(r_a+r_b)^2,\quad penetration=r_a+r_b-d$$

Centers 5 units apart with radii 2 and 3.5 overlap by .5. Compare 25 with 30.25 to avoid sqrt for detection.

![Visual explanation: Bounding volumes, collision detection and spatial constraints](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
const box = new THREE.Box3().setFromObject(mesh); const hit=box.intersectsBox(otherBox);
```

## Common mistakes and practical debugging
Update bounds after transform changes. Avoid testing every triangle when a coarse volume is enough. Large simulation steps may skip collisions.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $\|a-b\|^2\le(r_a+r_b)^2,\quad penetration=r_a+r_b-d$
- APIs: Box3, Sphere, intersectsBox, intersectsSphere, distanceToSquared
- Worked reference: Centers 5 units apart with radii 2 and 3.5 overlap by .5. Compare 25 with 30.25 to avoid sqrt for detection.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

Centers 5 units apart with radii 2 and 3.5 overlap by .5. Compare 25 with 30.25 to avoid sqrt for detection. Update bounds after transform changes. Avoid testing every triangle when a coarse volume is enough. Large simulation steps may skip collisions.
</details>

## Related exercises
- [066 — Orbital collision laboratory](../../practice/day-014/066-orbital-collision-laboratory/README.md)
- [067 — Dynamic bounding volume inspector](../../practice/day-014/067-dynamic-bounding-volume-inspector/README.md)
- [068 — Interactive collision-aware layout](../../practice/day-014/068-interactive-collision-aware-layout/README.md)
- [069 — Procedural bouncing ball chamber](../../practice/day-014/069-procedural-bouncing-ball-chamber/README.md)
- [070 — Spatially optimized particle exercise](../../practice/day-014/070-spatially-optimized-particle-exercise/README.md)

- [Day 014 — Collision detection](../../practice/day-014/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
