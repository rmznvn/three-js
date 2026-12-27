# 04 — Coordinate systems and transformations

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
Local positions are relative to a parent. A group's world transform composes its translation, rotation and scale with its ancestors. A child rotates around the parent's origin, so use intermediate groups for custom pivots.

Review [03 — Interpolation and smooth movement](../../handbook/03-interpolation/README.md) for related foundations.

## Mathematics

$$p_{world}=M_{parent}M_{local}p,\quad M=TRS$$

Translate a parent 3 units on X; a child at X=2 becomes X=5 (without rotation or scale). Rotate the parent 90° around Y; the child's offset now points along −Z.

![Visual explanation: Coordinate systems and transformations](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
group.add(mesh); group.updateMatrixWorld(true); const p=mesh.getWorldPosition(new THREE.Vector3());
```

## Common mistakes and practical debugging
Never assume mesh.position is world space. Matrix multiplication order matters. Update world matrices before querying after edits.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $p_{world}=M_{parent}M_{local}p,\quad M=TRS$
- APIs: Group, Object3D.localToWorld, worldToLocal, Matrix4
- Worked reference: Translate a parent 3 units on X; a child at X=2 becomes X=5 (without rotation or scale). Rotate the parent 90° around Y; the child's offset now points along −Z.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

Translate a parent 3 units on X; a child at X=2 becomes X=5 (without rotation or scale). Rotate the parent 90° around Y; the child's offset now points along −Z. Never assume mesh.position is world space. Matrix multiplication order matters. Update world matrices before querying after edits.
</details>

## Related exercises
- [011 — Coordinate calculator](../../practice/day-003/011-coordinate-calculator/README.md)
- [012 — 3D carousel](../../practice/day-003/012-3d-carousel/README.md)
- [013 — Hierarchical planets](../../practice/day-003/013-hierarchical-planets/README.md)
- [014 — Robotic arm](../../practice/day-003/014-robotic-arm/README.md)
- [015 — Kinetic sculpture](../../practice/day-003/015-kinetic-sculpture/README.md)

- [Day 003 — Coordinate systems and hierarchies](../../practice/day-003/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
