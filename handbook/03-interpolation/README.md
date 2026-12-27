# 03 — Interpolation and smooth movement

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Beginner+ · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
Interpolation blends between start and endpoint. A fixed blend per rendered frame makes motion frame-rate dependent; exponential damping uses elapsed time to make the response consistent. The parameter t for a finite transition is normalized, whereas a damping factor is recomputed each frame.

Review [02 — Vectors, distances and directions](../../handbook/02-vectors/README.md) for related foundations.

## Mathematics

$$L(a,b,t)=a+(b-a)t,\quad \alpha=1-e^{-\lambda\Delta t}$$

From 2 to 10 at t=.25 gives 4. With λ=5 and Δt=.1, α≈.393; the remaining distance is multiplied by .607.

![Visual explanation: Interpolation and smooth movement](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
position.lerp(target, 1 - Math.exp(-5 * delta));
```

## Common mistakes and practical debugging
Clamp finite t if extrapolation is unwanted. Do not mix normalized progress with elapsed seconds.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $L(a,b,t)=a+(b-a)t,\quad \alpha=1-e^{-\lambda\Delta t}$
- APIs: Vector3.lerp, MathUtils.lerp, MathUtils.damp
- Worked reference: From 2 to 10 at t=.25 gives 4. With λ=5 and Δt=.1, α≈.393; the remaining distance is multiplied by .607.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

From 2 to 10 at t=.25 gives 4. With λ=5 and Δt=.1, α≈.393; the remaining distance is multiplied by .607. Clamp finite t if extrapolation is unwanted. Do not mix normalized progress with elapsed seconds.
</details>

## Related exercises
- [008 — Moving-target follower](../../practice/day-002/008-moving-target-follower/README.md)
- [009 — Smooth camera movement](../../practice/day-002/009-smooth-camera-movement/README.md)
- [010 — Interactive particle attraction](../../practice/day-002/010-interactive-particle-attraction/README.md)

- [Day 002 — Vectors and interpolation](../../practice/day-002/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
