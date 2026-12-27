# 16 — Forces, impulses, torque and rotational dynamics

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Advanced · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. **Course:** Three.js Journey Lesson 20 — Physics.

## Intuition and prerequisites
A rendering mesh is separate from a physical body. Copy position and quaternion after stepping the physics world. Force changes momentum continuously; impulse changes momentum instantly. An impulse at an offset from the center of mass also produces angular momentum. Rotational inertia resists angular acceleration.

Review [15 — Bounding volumes, collision detection and spatial constraints](../../handbook/15-collision/README.md) for related foundations.

## Mathematics

$$F=ma,\quad J=\Delta p=m\Delta v,\quad \tau=r\times F,\quad \Delta L=r\times J$$

A 6 N·s impulse on a 2 kg body gives Δv=3 m/s. Applied .5m perpendicular to its center, it also produces 3 kg·m²/s angular impulse. If the principal inertia is .4 kg·m², Δω=7.5 rad/s about that axis.

![Visual explanation: Forces, impulses, torque and rotational dynamics](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
body.applyImpulse(new CANNON.Vec3(6,0,0),new CANNON.Vec3(0,.5,0)); world.step(1/60,dt,5); mesh.position.copy(body.position); mesh.quaternion.copy(body.quaternion);
```

## Common mistakes and practical debugging
Cannon relative point is an offset in world orientation from body center, not an arbitrary absolute world point. Apply forces on simulation steps. Avoid mixing frame rate and fixed simulation steps.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $F=ma,\quad J=\Delta p=m\Delta v,\quad \tau=r\times F,\quad \Delta L=r\times J$
- APIs: CANNON.World, Body.applyForce, Body.applyImpulse, angularVelocity, inertia
- Worked reference: A 6 N·s impulse on a 2 kg body gives Δv=3 m/s. Applied .5m perpendicular to its center, it also produces 3 kg·m²/s angular impulse. If the principal inertia is .4 kg·m², Δω=7.5 rad/s about that axis.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

A 6 N·s impulse on a 2 kg body gives Δv=3 m/s. Applied .5m perpendicular to its center, it also produces 3 kg·m²/s angular impulse. If the principal inertia is .4 kg·m², Δω=7.5 rad/s about that axis. Cannon relative point is an offset in world orientation from body center, not an arbitrary absolute world point. Apply forces on simulation steps. Avoid mixing frame rate and fixed simulation steps.
</details>

## Related exercises
- [071 — Interactive impulse launcher](../../practice/day-015/071-interactive-impulse-launcher/README.md)
- [072 — Physics-driven magnetic attraction](../../practice/day-015/072-physics-driven-magnetic-attraction/README.md)
- [073 — Off-center impact laboratory](../../practice/day-015/073-off-center-impact-laboratory/README.md)

- [Day 015 — Advanced Physics — forces, impulses and springs](../../practice/day-015/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [cannon-es documentation](https://pmndrs.github.io/cannon-es/docs/)
