# 01 — Trigonometry and circular motion

[Handbook index](../README.md) · [Practice day 001](../../practice/day-001/README.md)

**Level:** Beginner → Intermediate. **Course alignment:** lessons 4, 5, 8, 17, 18. **Archive:** Reconstructed from the confirmed Day 1 topic; original wording was unavailable.

## Why it matters
Angles and periodic functions let us place objects on a ring, animate smooth oscillations, construct orbits and generate spirals without manually storing coordinates.

## Radians and Cartesian coordinates
A full turn is $2\pi$ radians = 360 degrees. Convert degrees to radians with $\theta = d\pi/180$.

A circle of radius $r$ centered at the origin in the XZ plane is defined by:

$$x=r\cos\theta,\quad z=r\sin\theta$$

Here $\theta$ is an angle in radians, $r$ is the distance from the center, and $x,z$ are coordinate components. The identity $\cos^2\theta+\sin^2\theta=1$ guarantees every point is at radius $r$.

![Circle diagram showing angle, radius and coordinate projections](assets/circle.svg)

Example: $r=4$, $\theta=\pi/3$ gives $x=2$, $z\approx3.464$.

```js
const angle = Math.PI / 3;
const r = 4;
const x = r * Math.cos(angle); // 2
const z = r * Math.sin(angle); // ~3.464
```

## Uniform distribution on a ring
For $N$ equally spaced objects, object $i$ (from 0 to $N-1$) gets $\theta_i=2\pi i/N$. Do not include index $N$, because that repeats the first point.

## Time-based motion
For angular velocity $\omega$ in radians/second, elapsed time $t$ and initial phase $\phi$:

$$\theta(t)=\omega t+\phi$$

The period is $T=2\pi/|\omega|$ when $\omega\ne0$. At $\omega=1.5$, one revolution takes about 4.19 seconds. Rotate using elapsed time rather than incrementing a fixed amount per frame; this yields consistent speed across different frame rates.

## Oscillations and waves
For an amplitude $A$, angular frequency $\omega$, baseline $b$:

$$y(t)=b+A\sin(\omega t+\phi)$$

![A sine curve with amplitude and period labels](assets/wave.svg)

For a grid, add a spatial phase: $y(x,z,t)=A\sin(k_x x+k_z z-\omega t)$. The sign of the time term establishes propagation direction. Here $k_x,k_z$ are spatial angular frequencies (radians per unit).

A visual bouncing sphere can use $y=r+A|\sin(\omega t)|$, but this is not physical gravity or a collision simulation. We will cover physical bouncing separately.

## Spiral patterns
Let a normalized radial parameter $u$ vary from 0 to 1. Use $r=Ru$ and $\theta=2\pi Tu+\phi$ for a spiral with radius $R$, $T$ turns and phase $\phi$. Multiple arms have separate starting phases. For particles, add small random offsets.

```js
function spiral(u, radius, turns, phase = 0) {
  const r = radius * u;
  const angle = 2 * Math.PI * turns * u + phase;
  return { x: r * Math.cos(angle), z: r * Math.sin(angle) };
}
```

## Debugging
- JavaScript trigonometric functions use radians, not degrees.
- For XZ-plane orbits, vertical height is Y.
- A fixed increment per frame changes speed on different displays.
- Duplicating the first circle point creates an uneven seam.
- For a moving camera or parent object, distinguish local from world positions.

## Quick reference
| Concept | Formula / API |
|---|---|
| Angle conversion | degrees × π / 180 |
| Ring angle | 2π × index / count |
| Circle position | r cos θ, r sin θ |
| Period | 2π / magnitude of angular velocity |
| Oscillation | baseline + amplitude × sin(ωt + phase) |
| Three.js position | mesh.position.set(x, y, z) |

## Knowledge check
1. Why is the final ring index $N-1$? 2. What is the period of an oscillation with angular frequency $\pi$? 3. How does amplitude affect motion?
<details><summary>Answers</summary>

1. Index $N$ duplicates index 0. 2. Two seconds. 3. It scales the maximum displacement from the baseline.
</details>

## Practice
- [001 — Circle distribution](../../practice/day-001/001-circle-distribution/README.md)
- [002 — Bouncing sphere](../../practice/day-001/002-bouncing-sphere/README.md)
- [003 — Mini solar system](../../practice/day-001/003-mini-solar-system/README.md)
- [004 — Animated 15×15 wave](../../practice/day-001/004-animated-wave/README.md)
- [005 — Procedural spiral galaxy](../../practice/day-001/005-spiral-galaxy/README.md)

References: [Math.sin](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sin), [Vector3](https://threejs.org/docs/#api/en/math/Vector3).
