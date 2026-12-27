# 12 — Curves, splines and path-following mathematics

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
A Bézier curve interpolates control points through polynomial weights. A spline connects multiple segments. Equal parameter steps do not imply equal arc length; use arc-length mapping for constant-speed traversal. Tangent vectors establish local forward directions.

Review [11 — Euler angles, quaternions and orientation](../../handbook/11-quaternions/README.md) for related foundations.

## Mathematics

$$B(t)=(1-t)^2P_0+2t(1-t)P_1+t^2P_2$$

With P0=(0,0), P1=(2,4), P2=(4,0), t=.5 yields (2,2). The tangent determines the direction of travel.

![Visual explanation: Curves, splines and path-following mathematics](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
const p=curve.getPointAt(progress); const tangent=curve.getTangentAt(progress); object.position.copy(p); object.lookAt(p.clone().add(tangent));
```

## Common mistakes and practical debugging
getPoint(t) is parameter-based; getPointAt(u) approximates arc length. Avoid using a zero tangent.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $B(t)=(1-t)^2P_0+2t(1-t)P_1+t^2P_2$
- APIs: QuadraticBezierCurve3, CatmullRomCurve3, getPointAt, getTangentAt
- Worked reference: With P0=(0,0), P1=(2,4), P2=(4,0), t=.5 yields (2,2). The tangent determines the direction of travel.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

With P0=(0,0), P1=(2,4), P2=(4,0), t=.5 yields (2,2). The tangent determines the direction of travel. getPoint(t) is parameter-based; getPointAt(u) approximates arc length. Avoid using a zero tangent.
</details>

## Related exercises
- [051 — Build your own Bézier calculator](../../practice/day-011/051-build-your-own-b-zier-calculator/README.md)
- [052 — Interactive spline sculptor](../../practice/day-011/052-interactive-spline-sculptor/README.md)
- [053 — Constant-speed racing laboratory](../../practice/day-011/053-constant-speed-racing-laboratory/README.md)
- [054 — Procedural light-trail installation](../../practice/day-011/054-procedural-light-trail-installation/README.md)
- [055 — Cinematic architectural flythrough](../../practice/day-011/055-cinematic-architectural-flythrough/README.md)

- [Day 011 — Curves and paths](../../practice/day-011/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
