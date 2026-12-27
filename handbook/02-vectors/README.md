# 02 — Vectors, distances and directions

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Beginner · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
A vector is a displacement with components in three dimensions. Subtract positions to obtain a direction; divide by its length to obtain a unit vector. A unit vector describes direction without carrying distance.

Review [Chapter 01](../01-trigonometry/README.md) for Cartesian coordinates and trigonometry.

## Mathematics

$$d=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2},\quad \hat{v}=v/\|v\|$$

A=(1,0,2), B=(4,0,6): B−A=(3,0,4), length 5 and unit direction (0.6,0,0.8).

![Visual explanation: Vectors, distances and directions](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
const direction = b.clone().sub(a); const distance = direction.length(); if (distance > 0) direction.divideScalar(distance);
```

## Common mistakes and practical debugging
Do not normalize zero vectors. clone before modifying a position. Use squared distance for threshold tests.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $d=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2},\quad \hat{v}=v/\|v\|$
- APIs: Vector3.subVectors, length, normalize, distanceToSquared
- Worked reference: A=(1,0,2), B=(4,0,6): B−A=(3,0,4), length 5 and unit direction (0.6,0,0.8).

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

A=(1,0,2), B=(4,0,6): B−A=(3,0,4), length 5 and unit direction (0.6,0,0.8). Do not normalize zero vectors. clone before modifying a position. Use squared distance for threshold tests.
</details>

## Related exercises
- [006 — Distance detector](../../practice/day-002/006-distance-detector/README.md)
- [007 — Elliptical movement and orientation](../../practice/day-002/007-elliptical-movement-and-orientation/README.md)

- [Day 002 — Vectors and interpolation](../../practice/day-002/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
