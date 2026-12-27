# 17 — Springs, oscillations and damping

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Advanced · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. **Course:** Three.js Journey Lesson 20 — Physics.

## Intuition and prerequisites
Hooke's law pulls a displaced spring toward rest length; a damping term opposes relative velocity. The damping ratio predicts oscillation behavior in a linear mass-spring-damper system. Structural springs link neighbors, diagonal springs resist shearing; fixed anchors constrain a network.

Review [16 — Forces, impulses, torque and rotational dynamics](../../handbook/16-forces-impulses/README.md) for related foundations.

## Mathematics

$$F=-kx-cv,\quad \omega_n=\sqrt{k/m},\quad \zeta=c/(2\sqrt{km})$$

For mass 2kg and stiffness 18 N/m, natural frequency is 3 rad/s. Critical damping c=12 N·s/m; c=6 yields ζ=.5 (underdamped).

![Visual explanation: Springs, oscillations and damping](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
const springForce=-k*displacement-c*velocity; body.applyForce(new CANNON.Vec3(springForce,0,0));
```

## Common mistakes and practical debugging
Damping is not stiffness. Very stiff springs need small steps; do not apply a force once per render frame if multiple physics steps occur.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $F=-kx-cv,\quad \omega_n=\sqrt{k/m},\quad \zeta=c/(2\sqrt{km})$
- APIs: CANNON.Spring, applyForce, World.addEventListener('preStep'), damping ratio
- Worked reference: For mass 2kg and stiffness 18 N/m, natural frequency is 3 rad/s. Critical damping c=12 N·s/m; c=6 yields ζ=.5 (underdamped).

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

For mass 2kg and stiffness 18 N/m, natural frequency is 3 rad/s. Critical damping c=12 N·s/m; c=6 yields ζ=.5 (underdamped). Damping is not stiffness. Very stiff springs need small steps; do not apply a force once per render frame if multiple physics steps occur.
</details>

## Related exercises
- [074 — Spring-driven floating product](../../practice/day-015/074-spring-driven-floating-product/README.md)
- [075 — Interactive elastic sculpture](../../practice/day-015/075-interactive-elastic-sculpture/README.md)

- [Day 015 — Advanced Physics — forces, impulses and springs](../../practice/day-015/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [cannon-es documentation](https://pmndrs.github.io/cannon-es/docs/)
