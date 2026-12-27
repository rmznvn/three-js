# 07 — Particle systems and spatial distributions

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
Uniform random coordinates are not automatically uniform over a curved surface. Disk area grows with radius squared, so sample r=R√u. For a sphere surface, sample vertical coordinate uniformly and choose an independent azimuth. Store points in typed arrays for efficient rendering.

Review [06 — Geometry and procedural mathematics](../../handbook/06-geometry/README.md) for related foundations.

## Mathematics

$$r=R\sqrt{u},\quad \phi=2\pi v,\quad y=R(2u-1)$$

For a disk of radius 4, u=.25 gives r=2. Half the points should lie inside radius R/√2, not R/2.

![Visual explanation: Particle systems and spatial distributions](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
const r=R*Math.sqrt(Math.random()); const a=Math.random()*2*Math.PI; positions.push(r*Math.cos(a),0,r*Math.sin(a));
```

## Common mistakes and practical debugging
Uniform polar radius crowds points in the center; update BufferAttribute.needsUpdate after mutation.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $r=R\sqrt{u},\quad \phi=2\pi v,\quad y=R(2u-1)$
- APIs: Points, BufferGeometry, PointsMaterial, Float32BufferAttribute
- Worked reference: For a disk of radius 4, u=.25 gives r=2. Half the points should lie inside radius R/√2, not R/2.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

For a disk of radius 4, u=.25 gives r=2. Half the points should lie inside radius R/√2, not R/2. Uniform polar radius crowds points in the center; update BufferAttribute.needsUpdate after mutation.
</details>

## Related exercises
- [026 — Particle system basics](../../practice/day-006/026-particle-system-basics/README.md)
- [027 — Random distributions](../../practice/day-006/027-random-distributions/README.md)
- [028 — Uniform disk distribution](../../practice/day-006/028-uniform-disk-distribution/README.md)
- [029 — Uniform sphere distribution](../../practice/day-006/029-uniform-sphere-distribution/README.md)
- [030 — Particle fountain](../../practice/day-006/030-particle-fountain/README.md)

- [Day 006 — Particles and distributions](../../practice/day-006/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
