# 14 — Raycasting, projection and spatial intersections

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Intermediate · **Archive:** Reconstructed from the confirmed chapter topic; original wording and interactive widgets were not fully recoverable. 

## Intuition and prerequisites
A ray begins at an origin and proceeds along a unit direction. Mouse coordinates are converted into normalized device coordinates relative to the canvas. Three.js unprojects these through the camera, intersects scene objects, and returns sorted hits.

Review [13 — Spatial grids and procedural patterns](../../handbook/13-spatial-patterns/README.md) for related foundations.

## Mathematics

$$R(t)=o+td,\quad t\ge0;\quad x_{NDC}=2(x-left)/width-1$$

Canvas at left=100, width=800; pointer x=500 maps to NDC x=0. For y, invert the screen direction.

![Visual explanation: Raycasting, projection and spatial intersections](assets/concept.svg)

## Implementation

```js
// Example fragment: use the relevant objects from the accompanying exercise.
pointer.set(2*(event.clientX-rect.left)/rect.width-1,1-2*(event.clientY-rect.top)/rect.height); raycaster.setFromCamera(pointer,camera);
```

## Common mistakes and practical debugging
Use canvas bounds, not window size. Intersections may return nested children. Distinguish face normals in local space from world normals.

Use the solution viewer to observe the result while changing parameters. Inspect numeric values separately from visual movement; this is particularly useful when a rendered object and its mathematical representation disagree.

## Cheat sheet
- Formula: $R(t)=o+td,\quad t\ge0;\quad x_{NDC}=2(x-left)/width-1$
- APIs: Raycaster.setFromCamera, intersectObjects, Plane, Ray
- Worked reference: Canvas at left=100, width=800; pointer x=500 maps to NDC x=0. For y, invert the screen direction.

## Knowledge check
Explain the formula in your own words, predict the worked example without running code, and identify one failure case.

<details><summary>Reference answer</summary>

Canvas at left=100, width=800; pointer x=500 maps to NDC x=0. For y, invert the screen direction. Use canvas bounds, not window size. Intersections may return nested children. Distinguish face normals in local space from world normals.
</details>

## Related exercises
- [061 — Mathematical ray explorer](../../practice/day-013/061-mathematical-ray-explorer/README.md)
- [062 — Interactive material gallery](../../practice/day-013/062-interactive-material-gallery/README.md)
- [063 — Magnetic surface placement](../../practice/day-013/063-magnetic-surface-placement/README.md)
- [064 — 3D annotation system](../../practice/day-013/064-3d-annotation-system/README.md)
- [065 — Interactive modular sculpture editor](../../practice/day-013/065-interactive-modular-sculpture-editor/README.md)

- [Day 013 — Raycasting and interaction](../../practice/day-013/README.md)

## Official documentation
- [Three.js documentation](https://threejs.org/docs/)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
