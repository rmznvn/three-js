# 18 — Imported models, normalization and spatial fitting

[Handbook index](../README.md) · [Practice catalog](../../practice/README.md)

**Level:** Advanced · **Course:** Lesson 21 — Imported Models · **Archive:** Reconstructed from the December 28 lesson (recovered theory and task requirements; wording and code newly authored where unavailable).

## 18.1 Import a scene, not just a mesh
A glTF scene can contain nested groups, meshes, materials, textures, animations and transforms. A child's world transform is the product of its ancestors' transforms and its own. Review [coordinate systems](../04-coordinate-systems/README.md) and [bounding volumes](../15-collision/README.md). Unlike a BoxGeometry you construct, an imported model may have arbitrary dimensions, orientation and origin.

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const gltf = await new GLTFLoader().loadAsync('/models/product.glb');
scene.add(gltf.scene);
gltf.scene.traverse(child => {
  if (child.isMesh) console.log(child.name, child.geometry);
});
```

| Feature | glTF | GLB |
|---|---|---|
| Storage | JSON, possibly external buffers/images | Binary container; resources can be embedded |
| Inspection | Human-readable structure | Binary |
| Distribution | May require several files | Commonly a single file |

## 18.2 Measure bounds
An axis-aligned bounding box (AABB) is defined by minimum and maximum world coordinates.

$$S=P_{max}-P_{min},\qquad C=(P_{min}+P_{max})/2$$

S is the size vector (width, height, depth); C is its center. For min=(-2,1,-1) and max=(4,5,3), size=(6,4,4) and center=(1,3,1). An AABB may change when an object rotates.

```js
model.updateWorldMatrix(true, true);
const box = new THREE.Box3().setFromObject(model);
const size = box.getSize(new THREE.Vector3());
const center = box.getCenter(new THREE.Vector3());
```

![Bounds, normalization and grounding](assets/normalization.svg)

## 18.3 Uniform normalization and grounding
Uniform scaling preserves proportions. Let L be the target maximum dimension and W,H,D the measured dimensions:

$$s=L/\max(W,H,D),\qquad S'=sS$$

For L=3 and S=(6,4,4), s=.5 and S'=(3,2,2). To ground and center the model, shift the inner pivot by (-Cx,-minY,-Cz), then scale its outer wrapper. This preserves source transforms and makes the root suitable for layout.

```js
function normalizeDimensions(width,height,depth,target) {
  const max = Math.max(width,height,depth);
  if (!(max > 0) || !(target > 0)) throw new Error('Invalid size');
  const scale = target/max;
  return {scale, width:width*scale, height:height*scale, depth:depth*scale};
}
```

See [model-tools.js](../../practice/day-016/model-tools.js) for the Three.js hierarchy implementation. Measure before attaching the root to a transformed parent; world offsets and local offsets are not interchangeable. Reject empty or degenerate models. Grounding does not redefine the original mesh origin, but creates a useful wrapper pivot.

## 18.4 Camera fitting
A bounding sphere gives a conservative orientation-independent fit. Let r be its radius, v the vertical FOV in radians, a the aspect ratio, and h the horizontal FOV.

$$h=2\arctan(a\tan(v/2)),\qquad \alpha=\min(v,h)/2,\qquad d=r/\sin(\alpha)$$

The ray from the camera tangent to the sphere creates a right triangle with opposite side r and hypotenuse d. Multiply d by a margin (for example 1.15). With v=50°, a=1 and r=2, d≈4.73; margin 1.15 gives about 5.44. In portrait, horizontal FOV is smaller and the required distance increases.

![Camera sphere tangent and limiting FOV](assets/camera-fit.svg)

Aim the camera and OrbitControls at the sphere center; update projection and near/far clipping. Refitting after resize should keep the same viewing direction. For precise tight fitting, project every box corner rather than using a conservative sphere.

## 18.5 Independent material variants
Cloning a scene with `clone(true)` duplicates the object hierarchy but shares geometry and material references. Clone materials on each mesh before changing color or roughness. Handle arrays:

```js
const copy = model.clone(true);
copy.traverse(obj => {
  if (!obj.isMesh) return;
  obj.material = Array.isArray(obj.material)
    ? obj.material.map(m => m.clone()) : obj.material.clone();
});
```

Textures remain shared unless explicitly cloned; sharing is desirable when only scalar material properties change. For skinned meshes, use SkeletonUtils.clone rather than this simple static model technique.

## 18.6 Spatial layout
For a circular carousel, with N objects and radius R, $\theta_i=2\pi i/N$, $x_i=R\sin\theta_i$, $z_i=R\cos\theta_i$. Set Y rotation to θ for a model whose forward axis is +Z. For adjacent pedestals, width=footprint+2padding, and each next center advances by half the previous width + gap + half its own width. Use Promise.allSettled to isolate failed loads.

## Common mistakes
- Measuring before matrices update; using local positions for world measurements.
- Scaling each axis separately and distorting proportions.
- Fitting only vertical FOV; portrait view crops the model.
- Forgetting to update camera projection and OrbitControls target.
- Mutating shared materials or disposing resources still used by variants.
- Using absolute URLs for local models on a GitHub Pages subpath; use Vite asset imports or an appropriate base URL.

## Formula / API cheat sheet
| Goal | Formula / API |
|---|---|
| Dimensions | Box3.getSize; max−min |
| Center | Box3.getCenter; (min+max)/2 |
| Normalize | L/max(W,H,D) |
| Ground | inner pivot offset (−Cx,−minY,−Cz) |
| Frame | margin × r/sin(min(v,h)/2) |
| Clone | Object3D.clone, Material.clone |
| Recover partial loads | Promise.allSettled |

Real applications: product configurators, architecture exhibits, 3D portfolios, and digital showrooms.

## Practice
- [076 — Universal model normalization](../../practice/day-016/076-universal-model-normalization/README.md)
- [077 — Automatic product framing](../../practice/day-016/077-automatic-product-framing/README.md)
- [078 — Material variant showroom](../../practice/day-016/078-material-variant-showroom/README.md)
- [079 — Imported model carousel](../../practice/day-016/079-imported-model-carousel/README.md)
- [080 — Adaptive exhibition gallery](../../practice/day-016/080-adaptive-exhibition-gallery/README.md)

[Day 016](../../practice/day-016/README.md) · [GLTFLoader](https://threejs.org/docs/#GLTFLoader) · [Box3](https://threejs.org/docs/#Box3) · [PerspectiveCamera](https://threejs.org/docs/#PerspectiveCamera)
