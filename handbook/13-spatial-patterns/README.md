# 13 — Spatial grids and procedural patterns

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
An index in a flat array maps to row and column with division and remainder. Hexagonal grids offset alternate rows and use tighter vertical spacing. Patterns emerge when each item's phase, size or color depends on its spatial coordinate.

Review [12 — Curves, splines and path-following mathematics](../../handbook/12-curves/README.md) for related foundations.

## Mathematics

$$row=\lfloor i/C\rfloor,\quad col=i\bmod C$$

For six columns, index 17 is row 2, column 5. A centered X coordinate is (5−2.5)×spacing.

![Visual explanation: Spatial grids and procedural patterns](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
const row=Math.floor(i/cols); const col=i%cols; mesh.position.set((col-(cols-1)/2)*spacing,0,row*spacing);
```

## Common mistakes and practical debugging
Avoid using the number of rows as stride. Center using (count−1)/2. Reuse meshes or use instances for large grids.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $row=\lfloor i/C\rfloor,\quad col=i\bmod C$
- APIs: InstancedMesh, setMatrixAt, Matrix4, Math.floor
- Worked reference: For six columns, index 17 is row 2, column 5. A centered X coordinate is (5−2.5)×spacing.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

For six columns, index 17 is row 2, column 5. A centered X coordinate is (5−2.5)×spacing. Avoid using the number of rows as stride. Center using (count−1)/2. Reuse meshes or use instances for large grids.
</details>

## Related exercises
- [056 — Spatial index decoder](../../practice/day-012/056-spatial-index-decoder/README.md)
- [057 — Procedural radial mosaic](../../practice/day-012/057-procedural-radial-mosaic/README.md)
- [058 — Hexagonal breathing surface](../../practice/day-012/058-hexagonal-breathing-surface/README.md)
- [059 — Interactive ripple field](../../practice/day-012/059-interactive-ripple-field/README.md)
- [060 — Morphing generative sculpture](../../practice/day-012/060-morphing-generative-sculpture/README.md)

- [Day 012 — Spatial patterns](../../practice/day-012/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
