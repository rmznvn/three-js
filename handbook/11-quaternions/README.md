# 11 — Euler angles, quaternions and orientation

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
Euler angles apply rotations in a chosen axis order and may suffer gimbal lock. Unit quaternions represent rotations without Euler singularities. A rotation through angle θ about unit axis n is encoded using a half-angle. Slerp interpolates orientations along a spherical arc.

Review [10 — Coordinate systems and transformation hierarchies](../../handbook/10-transform-hierarchies/README.md) for related foundations.

## Mathematics

$$q=(n_x\sin(\theta/2),n_y\sin(\theta/2),n_z\sin(\theta/2),\cos(\theta/2))$$

A 90° rotation around Y is (0,√.5,0,√.5); quaternion magnitude is 1.

![Visual explanation: Euler angles, quaternions and orientation](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI/2); object.quaternion.slerp(q,alpha);
```

## Common mistakes and practical debugging
Normalize axes, don't linearly interpolate Euler angles across wrap-around, and don't multiply in the wrong order.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $q=(n_x\sin(\theta/2),n_y\sin(\theta/2),n_z\sin(\theta/2),\cos(\theta/2))$
- APIs: Quaternion.setFromAxisAngle, slerp, multiply, Euler
- Worked reference: A 90° rotation around Y is (0,√.5,0,√.5); quaternion magnitude is 1.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

A 90° rotation around Y is (0,√.5,0,√.5); quaternion magnitude is 1. Normalize axes, don't linearly interpolate Euler angles across wrap-around, and don't multiply in the wrong order.
</details>

## Related exercises
- [046 — Quaternion mathematics laboratory](../../practice/day-010/046-quaternion-mathematics-laboratory/README.md)
- [047 — Diagonal-axis rotating crystal](../../practice/day-010/047-diagonal-axis-rotating-crystal/README.md)
- [048 — Animated product orientation viewer](../../practice/day-010/048-animated-product-orientation-viewer/README.md)
- [049 — Target-tracking spacecraft](../../practice/day-010/049-target-tracking-spacecraft/README.md)
- [050 — Scroll-driven quaternion keyframes](../../practice/day-010/050-scroll-driven-quaternion-keyframes/README.md)

- [Day 010 — Quaternions and orientation](../../practice/day-010/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
