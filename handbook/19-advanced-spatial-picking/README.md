# 19 — Advanced spatial picking and geometric constraints

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Advanced · **Course:** Lesson 22 — Raycaster and Mouse Events · **Archive:** Recovered theory and confirmed tasks from December 29; reference implementations and diagrams recreated.

Review [Chapter 14](../14-raycasting/README.md) and [Chapter 15](../15-collision/README.md). Prerequisites: vectors, dot products, coordinate transformations, bounding volumes.

## 19.1 Ray–plane intersection

A ray has origin $O$, normalized direction $D$ and distance parameter $t$:

$$P(t)=O+tD$$

A plane has point $Q$ and normal $N$:

$$N\cdot(P-Q)=0$$

Substitute the ray equation and isolate t:

$$t=\frac{N\cdot(Q-O)}{N\cdot D}$$

Reject a near-zero denominator (parallel ray) or negative t (behind the origin). For $O=(2,5,3)$, $D=(0.6,-0.8,0)$, $Q=(0,0,0)$ and $N=(0,1,0)$, t=6.25 and P=(5.75,0,3).

![Ray and plane](assets/ray-plane.svg)

```js
function intersectRayPlane(origin, direction, point, normal) {
  const denominator = normal.dot(direction);
  if (Math.abs(denominator) < 1e-8) return null;
  const t = normal.dot(point.clone().sub(origin)) / denominator;
  return t < 0 ? null : origin.clone().addScaledVector(direction, t);
}
const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const hit = raycaster.ray.intersectPlane(plane, new THREE.Vector3());
```


## 19.2 Drag without jumps

On pointer down, store the vector $\Delta=P_{object}-P_{hit}$. On movement:

$$P_{new}=P_{hit,new}+\Delta$$

![Drag offset](assets/drag-offset.svg)

The positions must be expressed in the same space. If a mesh lives inside a transformed parent, compute the new world position and convert it with parent.worldToLocal. Intersect a plane at the object's starting height for constant Y. Capture the pointer so the drag continues outside the canvas. Disable OrbitControls before its own pointerdown handler starts; restore it on release, cancel and lost capture.

## 19.3 Grid snapping

$$x_{snap}=s\operatorname{round}(x/s)$$

s is grid spacing; at x=2.7, step 1 gives 3 and step .5 gives 2.5. Snap each horizontal coordinate separately. Test room bounds and collisions after snapping, not before. For axis-aligned rectangular footprints, overlap requires both $|x_a-x_b|<h_{xa}+h_{xb}$ and $|z_a-z_b|<h_{za}+h_{zb}$. Equality is edge contact; allow it if desired.

Real uses: furniture planners, level editors and architectural configurators.

## 19.4 Occlusion and depth cycling

Raycaster returns intersections sorted by distance. Its query set determines what it can see. Include blockers if selection must respect occlusion; select the nearest hit only if selectable. Depth cycling intentionally includes the hidden objects and deduplicates repeated faces by object ID. Keep an ordered hit signature and reset on pointer location or list change.

![Occlusion and hit ordering](assets/occlusion.svg)

## 19.5 Screen-space selection

Project a world point with Vector3.project(camera) to normalized device coordinates. Convert to canvas-relative CSS pixels:

$$x_s=(x_{ndc}+1)W/2,\qquad y_s=(1-y_{ndc})H/2$$

W and H are the CSS dimensions, not renderer drawing-buffer dimensions. Reject points outside clip depth [-1,1] or behind the camera. A center is selected when its screen coordinates fall inside the rectangle. Center-based selection is not the same as selecting any overlapping bounding box, and it does not inherently test occlusion.

![Marquee selection](assets/marquee.svg)

## 19.6 Debugging checklist

- Normalize mouse coordinates using getBoundingClientRect; subtract canvas left/top.
- Update camera and object matrices before raycasting or projection.
- Raycaster may hit multiple faces of one mesh: deduplicate when cycling.
- Avoid mixing world and local coordinates or leaking hover material state.
- Use pointer capture and pointercancel to prevent stuck controls.
- If high-DPI placement is wrong, use CSS pixels throughout interaction calculations.

## Formula / API cheat sheet
| Concept | Formula / API |
|---|---|
| Ray | $P=O+tD$ |
| Plane intersection | $t=N\cdot(Q-O)/(N\cdot D)$ |
| Dragging | $P_{new}=P_{hit,new}+\Delta$ |
| Snapping | $x_s=s\operatorname{round}(x/s)$ |
| Picking | Raycaster.intersectObjects, nearest hit |
| Projection | Vector3.project, NDC to CSS pixels |
| Pointer ownership | setPointerCapture, releasePointerCapture, pointercancel |

Try the ray–plane and snapping experiments in the [formula lab](https://rmznvn.github.io/three-js/lab.html).

## Related exercises

- [081 — Precision drag controller](../../practice/day-017/081-precision-drag-controller/README.md)
- [082 — Occlusion-aware inspection tool](../../practice/day-017/082-occlusion-aware-inspection-tool/README.md)
- [083 — Grid-snapping interior planner](../../practice/day-017/083-grid-snapping-interior-planner/README.md)
- [084 — Depth-cycling object selector](../../practice/day-017/084-depth-cycling-object-selector/README.md)
- [085 — Marquee selection editor](../../practice/day-017/085-marquee-selection-editor/README.md)

[Day 017](../../practice/day-017/README.md) · [Raycaster reference](https://threejs.org/docs/#Raycaster) · [Plane reference](https://threejs.org/docs/#Plane)
