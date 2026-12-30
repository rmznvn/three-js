# Chapter 20 — Mesh topology, local origins and geometric transformations

[Handbook](../README.md) · [Day 018](../../practice/day-018/README.md) · [Formula cheat sheet](../FORMULAS.md)

**Level:** Advanced · **Course:** Lesson 23 — Custom Models with Blender

**Archive:** Original theory and exercise requirements recovered; static illustrations and runnable demo references newly authored.


**Course alignment:** Lesson 23 — Custom Models with Blender.

### 20.1. Prerequisites

Before starting, review these existing handbook chapters:

| Chapter | Topic |
|--------|--------|
| [04](../04-coordinate-systems/README.md) | Coordinate systems |
| [06](../06-geometry/README.md) | Geometry |
| [09](../09-vector-products/README.md) | Vector products and normals |
| [10](../10-transform-hierarchies/README.md) | Transformation hierarchies |
| [18](../18-model-normalization/README.md) | Imported models and spatial fitting |

Today's chapter connects these mathematical concepts to the Blender asset creation workflow.

## 20.2. Understanding mesh topology

A mesh is a mathematical representation of a surface constructed from vertices, edges and faces.

Three vertices define a triangle. Edges connect vertices, and the face represents the surface between them.

| Term | Meaning |
|--------|--------|
| Vertex | A point in three-dimensional space |
| Edge | A connection between two vertices |
| Face | A polygonal surface |
| Topology | The connectivity of mesh elements |
| Normal | A vector describing surface orientation |
| Winding order | The order in which face vertices are defined |
| Origin | The local reference point of an object |
| Triangulation | Converting polygonal faces into triangles |

Blender supports triangles, quads and polygons with more vertices. Three.js renders mesh surfaces using triangles.

For a simple convex polygon containing $n$ vertices, triangulation produces:

$$
T=n-2
$$

For example, a hexagonal face requires four triangles.

### Three.js example

```js
const geometry = new THREE.BufferGeometry();

// Three vertices, each containing x, y, z
const vertices = new Float32Array([
  0, 0, 0,
  2, 0, 0,
  0, 2, 0,
]);

geometry.setAttribute(
  "position",
  new THREE.BufferAttribute(vertices, 3)
);

geometry.computeVertexNormals();

const material = new THREE.MeshStandardMaterial({
  color: 0x6699ff,
});

const mesh = new THREE.Mesh(geometry, material);

scene.add(mesh);
```

Blender performs much of this geometry construction visually. Understanding the underlying data helps you debug exported models.

## 20.3. Surface normals and winding order

Consider a triangle with vertices $A$, $B$ and $C$\.

First construct two edge vectors:

$$
u=B-A,\qquad v=C-A
$$

Then calculate their cross product:

$$
n=u\times v
$$

Normalize the result to obtain a unit normal:

$$
\hat n=\frac{n}{\|n\|}
$$

### Worked example

Given:

$$
A=(0,0,0),\quad B=(2,0,0),\quad C=(0,3,0)
$$

The edge vectors are:

$$
u=(2,0,0),\quad v=(0,3,0)
$$

Their cross product is:

$$
u\times v=(0,0,6)
$$

The normalized surface normal is:

$$
\hat n=(0,0,1)
$$

Reversing the vertex order reverses the normal.

## Normal direction diagram

![A triangle and two perpendicular normals depending on winding](assets/normals.svg)

Swap B and C to reverse the winding and normal.

### Plain JavaScript implementation

```js
function cross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function normalize(v) {
  const length = Math.hypot(...v);

  if (length === 0) return [0, 0, 0];

  return v.map(value => value / length);
}

console.log(
  normalize(cross([2, 0, 0], [0, 3, 0]))
);

// [0, 0, 1]
```

### Blender debugging

When a model appears to have missing or invisible surfaces:

- Enter Edit Mode.
- Select all vertices.
- Press `Shift + N` to recalculate normals.
- Enable the Face Orientation overlay to inspect the result.
- Export the corrected model again.

Using `THREE.DoubleSide` can be appropriate for intentionally two-sided surfaces, but it should not automatically replace fixing incorrect mesh orientation.

## 20.4. Object origins and pivot mathematics

An object's geometry and its origin are separate concepts.

For example, a door may have its geometry centered, while its rotation origin should be positioned at the hinge.



**Centered origin**

Rotation around the middle.

**Hinge origin**

Rotation around the edge.

To rotate a point $P$ around an arbitrary pivot $C$:

$$
P'=C+R(P-C)
$$

Where:

- $P$ is the original point.
- $C$ is the pivot.
- $R$ is the rotation transformation.
- $P'$ is the transformed point.

For rotation around the Y-axis:

$$
x'=c_x+(x-c_x)\cos\theta+(z-c_z)\sin\theta
$$

$$
z'=c_z-(x-c_x)\sin\theta+(z-c_z)\cos\theta
$$

### Pivot diagram

![A door rotating from its hinge and its center](assets/pivots.svg)

Compare both origins at 0°, 45°, and 90°. The hinge stays fixed in the edge-pivot case.

### Three.js equivalent

```js
const pivot = new THREE.Group();

const door = new THREE.Mesh(
  new THREE.BoxGeometry(2, 3, 0.1),
  new THREE.MeshStandardMaterial()
);

// Move the geometry relative to the hinge
door.position.x = 1;

pivot.add(door);
scene.add(pivot);

// Rotate around the hinge
pivot.rotation.y = Math.PI / 4;
```

The parent group supplies the rotation origin, while the mesh maintains its local offset.

## 20.5. Blender and Three.js coordinate systems

![blender axes](assets/blender-axes.svg)

**Blender**

Z-up

![gltf axes](assets/gltf-axes.svg)

**Three.js / glTF**

Y-up

A conventional conversion from Blender's Z-up coordinates to glTF's Y-up coordinates can be represented as:

$$
(x,y,z)\rightarrow(x,z,-y)
$$

For example:

$$
(2,3,4)\rightarrow(2,4,-3)
$$

The Blender glTF exporter normally handles this conversion. Do not manually rotate every imported model by 90 degrees without first checking its exported orientation.

## 20.6. Applied transformations

An object's local transformation can be expressed as:

$$
M=TRS
$$

| Symbol | Transformation |
|--------|--------|
| $T$ | Translation |
| $R$ | Rotation |
| $S$ | Scale |
| $M$ | Combined local transformation matrix |

For a child object, its world matrix is the parent world matrix multiplied by its local matrix.

Applying scale in Blender incorporates the object scale into its underlying geometry while preserving its visible shape.

For example, a cube with local width 2 and object scale 3 has a visible width of 6.

After applying scale:

$$
\text{geometry width}=6,\qquad s_x=1
$$

This is especially helpful before using bevel modifiers or preparing consistently sized modular assets.

## 20.7. Repeated geometry and angular spacing

Imagine a custom Blender panel that you want to repeat around a circular installation.

For $N$ evenly spaced objects:

$$
\Delta\theta=\frac{2\pi}{N}
$$

$$
\theta_i=i\Delta\theta
$$

$$
x_i=r\cos\theta_i,\quad z_i=r\sin\theta_i
$$

Where $r$ is the installation radius and $i$ is the object index.

## Radial modular construction

![Six modules and the chord between neighboring centers](assets/radial.svg)

The straight-line distance between adjacent objects is the chord length:

$$
d=2r\sin\left(\frac{\pi}{N}\right)
$$

This is useful for estimating spacing and preventing overlapping modules.

## 20.8. Formula and API cheat sheet

| Concept | Formula or API |
|--------|--------|
| Polygon triangulation | $T=n-2$ |
| Face normal | $u\times v$ |
| Unit normal | `vector.normalize()` |
| Arbitrary pivot | $C+R(P-C)$ |
| World transformation | $M=TRS$ |
| Angular spacing | $2\pi/N$ |
| Circular placement | $x=r\cos\theta,\ z=r\sin\theta$ |
| Chord length | $2r\sin(\pi/N)$ |
| Model loading | `GLTFLoader.loadAsync()` |
| Geometry normals | `computeVertexNormals()` |
| World coordinates | `getWorldPosition()` |
| Named model parts | `getObjectByName()` |
| Repeated geometry | `InstancedMesh` |

Official documentation: [Blender glTF exporter](https://docs.blender.org/manual/en/latest/addons/import_export/scene_gltf2.html), [Three.js GLTFLoader](https://threejs.org/docs/#GLTFLoader), [Object3D](https://threejs.org/docs/#Object3D), [InstancedMesh](https://threejs.org/docs/#InstancedMesh)\.


## Practical checks

- Use Face Orientation and recalculate normals before reaching for DoubleSide.
- Inspect the glTF hierarchy and world bounds after export; named pivots should remain at the joints.
- Test real GLB assets separately from demo fixtures. A fresh export may change bounds or local orientation.
- When instancing, update instance matrices after every transform change; compare draw calls only for equivalent scenes.

## Related exercises
- [086 — Custom beveled product pedestal](../../practice/day-018/086-custom-beveled-product-pedestal/README.md)
- [087 — Modular architectural screen](../../practice/day-018/087-modular-architectural-screen/README.md)
- [088 — Animated mechanical assembly](../../practice/day-018/088-animated-mechanical-assembly/README.md)
- [089 — Radial pavilion configurator](../../practice/day-018/089-radial-pavilion-configurator/README.md)
- [090 — Optimized modular city facade](../../practice/day-018/090-optimized-modular-city-facade/README.md)

Try the [interactive formula laboratory](https://rmznvn.github.io/three-js/lab.html): choose the Blender pivot or winding experiment to explore these transformations.
