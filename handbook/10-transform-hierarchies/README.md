# 10 — Coordinate systems and transformation hierarchies

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
Compose scene graphs through local transforms. World positions depend on all ancestors; convert pointer or world-space targets to parent-local coordinates before assigning position. Matrix inversion maps a world point into a local frame.

Review [09 — Dot products, cross products, normals and reflections](../../handbook/09-vector-products/README.md) for related foundations.

## Mathematics

$$p_{local}=M_{world}^{-1}p_{world}$$

Parent position (5,0,0) and world target (7,0,0) yield local target (2,0,0) with no rotation or scale.

![Visual explanation: Coordinate systems and transformation hierarchies](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
const local=parent.worldToLocal(world.clone()); child.position.copy(local);
```

## Common mistakes and practical debugging
Do not copy world position into child.position blindly. Non-uniform scale can complicate orientation decomposition.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $p_{local}=M_{world}^{-1}p_{world}$
- APIs: Object3D.worldToLocal, localToWorld, getWorldQuaternion
- Worked reference: Parent position (5,0,0) and world target (7,0,0) yield local target (2,0,0) with no rotation or scale.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

Parent position (5,0,0) and world target (7,0,0) yield local target (2,0,0) with no rotation or scale. Do not copy world position into child.position blindly. Non-uniform scale can complicate orientation decomposition.
</details>

## Related exercises
Individual original exercise titles for this chapter have not been recovered yet. See the linked learning days.

- [Day 003 — Coordinate systems and hierarchies](../../practice/day-003/README.md)
- [Day 009 — Historical titles not recovered](../../practice/day-009/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
