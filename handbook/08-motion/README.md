# 08 — Velocity, acceleration and motion simulation

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
Velocity changes position; acceleration changes velocity. Semi-implicit Euler updates velocity before position. Keep integration steps small and fixed for stability, and distinguish frame time from physics time.

Review [07 — Particle systems and spatial distributions](../../handbook/07-particles/README.md) for related foundations.

## Mathematics

$$v_{n+1}=v_n+a\Delta t,\quad x_{n+1}=x_n+v_{n+1}\Delta t$$

Starting at rest, a=−9.82 and Δt=.1 gives v=−.982 and Δy=−.0982 in one semi-implicit step. Analytic displacement over that interval is −.0491.

![Visual explanation: Velocity, acceleration and motion simulation](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
velocity.addScaledVector(acceleration,dt); position.addScaledVector(velocity,dt);
```

## Common mistakes and practical debugging
Large Δt causes tunneling or unstable springs. Clamp frame time, use a fixed-step accumulator, and avoid assigning acceleration directly to position.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $v_{n+1}=v_n+a\Delta t,\quad x_{n+1}=x_n+v_{n+1}\Delta t$
- APIs: Vector3.addScaledVector, Clock, fixed time step
- Worked reference: Starting at rest, a=−9.82 and Δt=.1 gives v=−.982 and Δy=−.0982 in one semi-implicit step. Analytic displacement over that interval is −.0491.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

Starting at rest, a=−9.82 and Δt=.1 gives v=−.982 and Δy=−.0982 in one semi-implicit step. Analytic displacement over that interval is −.0491. Large Δt causes tunneling or unstable springs. Clamp frame time, use a fixed-step accumulator, and avoid assigning acceleration directly to position.
</details>

## Related exercises
Individual original exercise titles for this chapter have not been recovered yet. See the linked learning days.

- [Day 006 — Particles and distributions](../../practice/day-006/README.md)
- [Day 008 — Historical titles not recovered](../../practice/day-008/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
