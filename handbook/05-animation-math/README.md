# 05 — Advanced animation mathematics

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
A harmonic oscillator is described by a sine with amplitude, frequency, baseline and phase. Add multiple waves for superposition. Parametric trajectories use independent frequencies on the axes; integer ratios form repeating patterns. Use elapsed seconds, not frame counters.

Review [04 — Coordinate systems and transformations](../../handbook/04-coordinate-systems/README.md) for related foundations.

## Mathematics

$$y=b+A\sin(2\pi ft+\phi),\quad v=2\pi fA\cos(2\pi ft+\phi),\quad a=-(2\pi f)^2(y-b)$$

A=.5 and f=2 Hz give period .5s and maximum speed 2π≈6.28 units/s. For x=sin(3t), z=sin(2t), the Lissajous curve repeats every 2π seconds.

![Visual explanation: Advanced animation mathematics](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
mesh.position.y = base + amplitude * Math.sin(2*Math.PI*frequency*time+phase);
```

## Common mistakes and practical debugging
A sine bounce is not a physical bounce. Avoid inconsistent phase units. Use normalized time for easing a finite animation.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $y=b+A\sin(2\pi ft+\phi),\quad v=2\pi fA\cos(2\pi ft+\phi),\quad a=-(2\pi f)^2(y-b)$
- APIs: Clock, Math.sin, Math.cos, MathUtils.smoothstep
- Worked reference: A=.5 and f=2 Hz give period .5s and maximum speed 2π≈6.28 units/s. For x=sin(3t), z=sin(2t), the Lissajous curve repeats every 2π seconds.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

A=.5 and f=2 Hz give period .5s and maximum speed 2π≈6.28 units/s. For x=sin(3t), z=sin(2t), the Lissajous curve repeats every 2π seconds. A sine bounce is not a physical bounce. Avoid inconsistent phase units. Use normalized time for easing a finite animation.
</details>

## Related exercises
- [016 — Oscillator](../../practice/day-004/016-oscillator/README.md)
- [017 — Breathing animation](../../practice/day-004/017-breathing-animation/README.md)
- [018 — Lissajous trajectory](../../practice/day-004/018-lissajous-trajectory/README.md)
- [019 — Ocean surface](../../practice/day-004/019-ocean-surface/README.md)
- [020 — Particle choreography](../../practice/day-004/020-particle-choreography/README.md)

- [Day 004 — Advanced animation mathematics](../../practice/day-004/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
