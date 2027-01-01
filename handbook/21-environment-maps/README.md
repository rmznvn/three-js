# Chapter 21 — Environment maps, reflection vectors and image-based lighting

[Handbook](../README.md) · [Day 019](../../practice/day-019/README.md) · [Formula cheat sheet](../FORMULAS.md)

**Level:** Advanced · **Course:** Lesson 24 — Environment Map

**Archive:** Original theory and exercise requirements recovered; static illustrations and runnable demo references newly authored.


**Prerequisites:** vectors, normalization, dot products, surface normals, spherical coordinates, materials and coordinate transformations.

Related chapters: [01](../01-trigonometry/README.md), [02](../02-vectors/README.md), [09](../09-vector-products/README.md), [11](../11-quaternions/README.md), [20](../20-mesh-topology/README.md).

## 21.1. What is an environment map?

Imagine placing a polished metal sphere inside a photography studio. Even without a visible light fixture in your camera frame, you can see the studio's windows, walls and softboxes reflected on the sphere.

An environment map represents the surrounding scene as directional image information. Three.js can use this information to calculate reflections and approximate environmental illumination.



**Equirectangular map**

A rectangular image representing the entire surrounding sphere.



**Cube map**

Six images representing six directions along the coordinate axes.

Three.js distinguishes between the environment used for lighting and the image visible behind your objects.

| Property | Purpose |
|--------|--------|
| `scene.background` | Visible background |
| `scene.environment` | Environmental lighting and reflections |
| `scene.environmentIntensity` | Scene-wide environment intensity for materials inheriting scene.environment |
| `scene.environmentRotation` | Environment orientation for materials inheriting scene.environment |
| `material.envMap` | Object-specific environment |
| `material.envMapIntensity` | Intensity of an explicit material environment map |

You can therefore have a plain dark background while your metallic objects reflect an elaborate photography studio.

## 21.2. Reflection vector mathematics

When a ray reaches a reflective surface, its reflection depends on two vectors:

- **I** — normalized incident direction, pointing toward the surface.
- **N** — normalized surface normal, pointing outward.
- **R** — resulting reflection direction.

The reflection formula is:

$$
\boxed{\vec R=\vec I-2(\vec I\cdot\vec N)\vec N}
$$

The dot product determines how much of the incident vector lies along the normal. Subtracting twice that component reverses it while preserving the tangential component.

### Reflection geometry

![Reflection ray, normal and equal angles](assets/reflection.svg)

Rotate the camera in exercise 091 and change the selected surface angle; incident and reflected angles match when the point faces the camera. If I·N≥0, the selected point is grazing or back-facing.

### Worked example

Suppose:

$$
\vec I=(0.6,-0.8,0)
$$

$$
\vec N=(0,1,0)
$$

First calculate the dot product:

$$
\vec I\cdot\vec N=-0.8
$$

Then calculate the reflection:

$$
\vec R=(0.6,-0.8,0)-2(-0.8)(0,1,0)
$$

$$
\boxed{\vec R=(0.6,0.8,0)}
$$

The horizontal component remains unchanged, while the vertical component reverses.

### Plain JavaScript implementation

```js
function reflect(I, N) {
  // Both vectors must be normalized.
  const dot =
    I.x * N.x +
    I.y * N.y +
    I.z * N.z;

  return {
    x: I.x - 2 * dot * N.x,
    y: I.y - 2 * dot * N.y,
    z: I.z - 2 * dot * N.z
  };
}

console.log(
  reflect(
    { x: 0.6, y: -0.8, z: 0 },
    { x: 0, y: 1, z: 0 }
  )
);

// { x: 0.6, y: 0.8, z: 0 }
```

### Three.js implementation

```js
const incident = new THREE.Vector3(0.6, -0.8, 0);
const normal = new THREE.Vector3(0, 1, 0);

const reflection = incident
  .clone()
  .normalize()
  .reflect(normal.normalize());
```

Remember that `.reflect()` modifies the vector on which it is called. Use `.clone()` to preserve the original.

## 21.3. Spherical coordinates and environment directions

An environment surrounds your object in every direction. To identify a direction, we can use two angles instead of three independent Cartesian coordinates.

$$
x=\sin\theta\cos\phi
$$

$$
y=\cos\theta
$$

$$
z=\sin\theta\sin\phi
$$

Where:

| Symbol | Meaning |
|--------|--------|
| $\phi$ | Azimuth — horizontal angle around the Y axis |
| $\theta$ | Polar angle measured from the positive Y axis |
| $x,y,z$ | Components of a unit direction vector |

This is our mathematical convention for the following laboratory; individual texture formats may use different orientations.

### Environment direction explorer

![Spherical unit direction and two angles](assets/direction.svg)

Vary azimuth from 0° to 360° and polar angle from 0° to 180°. The direction length remains one.

### Numerical example

For an azimuth of 45° and polar angle of 60°:

$$
x=0.866\times0.707\approx0.612
$$

$$
y=\cos60^\circ=0.5
$$

$$
z=0.866\times0.707\approx0.612
$$

The vector length is approximately 1.

```js
function sphericalDirection(azimuth, polar) {
  return new THREE.Vector3(
    Math.sin(polar) * Math.cos(azimuth),
    Math.cos(polar),
    Math.sin(polar) * Math.sin(azimuth)
  );
}

const direction = sphericalDirection(
  Math.PI / 4,
  Math.PI / 3
);
```

This mathematics is useful when creating rotating studio lights, procedural environments, product highlights and panoramic interfaces.

## 21.4. Roughness, metalness and environmental illumination


Roughness determines how concentrated or scattered specular reflections appear.

| Roughness | Typical appearance |
|--------|--------|
| 0.0 | Sharp, mirror-like reflection |
| 0.25 | Polished surface |
| 0.5 | Moderately rough metal |
| 0.75 | Broad, blurred reflection |
| 1.0 | Very rough surface |

Metalness describes whether the material behaves more like a conductor or a dielectric. It is not simply another reflection intensity control.

### Material comparison

![Grid of material parameters (conceptual)](assets/material-grid.svg)

Compare actual materials under the same generated studio with exercise 092. The diagram is a guide to parameter ordering, not a physical PBR render.

## 21.5. PMREM — prefiltered environment maps

A physically based material with high roughness needs to sample incoming illumination across a wider range of directions.

Calculating all those samples directly for every rendered pixel would be expensive.

Three.js uses PMREM — Prefiltered Mipmapped Radiance Environment Map — to prepare environment information at different levels of reflection blur.

![Conceptual prefiltered environment](assets/pmrem.svg)

Actual PMREM uses a specialized CubeUV representation.

The important practical distinction is that **roughness is a material property, not a CSS-style blur applied to the rendered object.**

Three.js handles environment preprocessing for supported textures internally. You can also explicitly generate an environment using `PMREMGenerator`, which we'll do with a procedural studio today.

## 21.6. Dynamic environment maps

A static environment map cannot reflect objects that move around your model unless the environment is captured again.

`THREE.CubeCamera` captures the surrounding scene from six directions.

Each capture renders six faces. A simplified estimate of the number of face renders per second is:

$$
C=6f
$$

Where $f$ is the capture frequency.

| Capture frequency | Face renders per second |
|--------|--------|
| 5 Hz | 30 |
| 10 Hz | 60 |
| 30 Hz | 180 |
| 60 Hz | 360 |

This excludes the main camera render and additional processing. Dynamic reflections can therefore be expensive, especially on mobile devices.

## 21.7. Common mistakes and debugging

| Problem | Possible cause |
|--------|--------|
| Metal appears black | Missing environment or lighting |
| Reflections appear too blurry | High roughness or limited environment resolution |
| Background rotates but reflections do not | Background and environment rotations are separate |
| Reflection looks spatially incorrect | Capture position differs from the reflective object |
| Severe performance drop | Cube camera updates too frequently |
| Increasing intensity has no effect | Changing the wrong scene/material property |
| GPU memory grows | Old render targets or textures are not disposed |

## 21.8. Formula and API cheat sheet

| Concept | Formula / API |
|--------|--------|
| Reflection | `I - 2 * dot(I, N) * N` |
| Vector reflection | `I.clone().reflect(N)` |
| Degrees to radians | `degrees * Math.PI / 180` |
| Vector length | `Math.hypot(x, y, z)` |
| Scene environment | `scene.environment` |
| Environment orientation | `scene.environmentRotation.y` |
| Prefiltering | `THREE.PMREMGenerator` |
| Dynamic capture | `THREE.CubeCamera` |
| Cube texture storage | `THREE.WebGLCubeRenderTarget` |
| Capture interval | `1 / frequency` |
| Face renders per second | `6 * frequency` |

Official documentation: [Scene](https://threejs.org/docs/#api/en/scenes/Scene), [MeshStandardMaterial](https://threejs.org/docs/#api/en/materials/MeshStandardMaterial), [PMREMGenerator](https://threejs.org/docs/#api/en/extras/PMREMGenerator), [CubeCamera](https://threejs.org/docs/#api/en/cameras/CubeCamera), [Vector3](https://threejs.org/docs/#api/en/math/Vector3)\.


## Related exercises
- [091 — Reflection direction inspector](../../practice/day-019/091-reflection-direction-inspector/README.md)
- [092 — PBR material calibration gallery](../../practice/day-019/092-pbr-material-calibration-gallery/README.md)
- [093 — Interactive studio environment rig](../../practice/day-019/093-interactive-studio-environment-rig/README.md)
- [094 — Environment transition configurator](../../practice/day-019/094-environment-transition-configurator/README.md)
- [095 — Adaptive dynamic reflection system](../../practice/day-019/095-adaptive-dynamic-reflection-system/README.md)
