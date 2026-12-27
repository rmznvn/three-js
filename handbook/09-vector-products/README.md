# 09 — Dot products, cross products, normals and reflections

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
The dot product measures directional alignment; for normalized vectors it equals cos θ. The cross product yields a perpendicular vector with orientation given by the right-hand rule. Reflect an incoming direction across a unit normal by subtracting twice its normal component.

Review [08 — Velocity, acceleration and motion simulation](../../handbook/08-motion/README.md) for related foundations.

## Mathematics

$$a\cdot b=\|a\|\|b\|\cos\theta,\quad r=v-2(v\cdot n)n$$

v=(1,−1,0), n=(0,1,0) gives dot=−1; reflection=(1,1,0). For perpendicular unit vectors dot=0.

![Visual explanation: Dot products, cross products, normals and reflections](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
const reflected = velocity.clone().reflect(normal.clone().normalize());
```

## Common mistakes and practical debugging
Normalize normals before reflection; cross products of parallel vectors vanish. Clamp dot to [−1,1] before acos.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $a\cdot b=\|a\|\|b\|\cos\theta,\quad r=v-2(v\cdot n)n$
- APIs: Vector3.dot, cross, reflect, normalize
- Worked reference: v=(1,−1,0), n=(0,1,0) gives dot=−1; reflection=(1,1,0). For perpendicular unit vectors dot=0.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

v=(1,−1,0), n=(0,1,0) gives dot=−1; reflection=(1,1,0). For perpendicular unit vectors dot=0. Normalize normals before reflection; cross products of parallel vectors vanish. Clamp dot to [−1,1] before acos.
</details>

## Related exercises
Individual original exercise titles for this chapter have not been recovered yet. See the linked learning days.

- [Day 008 — Historical titles not recovered](../../practice/day-008/README.md)
- [Day 009 — Historical titles not recovered](../../practice/day-009/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
