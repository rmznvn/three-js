# Chapter 24 — GPU programming and GLSL fundamentals

[Handbook](../README.md) · [Formula sheet](../FORMULAS.md) · [Day 022](../../practice/day-022/README.md)

**Course:** Lesson 27 — Shaders (Chapter 04). Theory and requirements adapted from the January 2 lesson; diagrams and runnable references newly authored. **Prerequisites:** JavaScript, geometries and materials, vectors, coordinate systems, trigonometry and transformation matrices. Use GLSL with Three.js 0.180.0 and WebGLRenderer; WebGPU/TSL comes later.

## 24.1 CPU, GPU and the graphics pipeline

![From CPU uniforms and geometry through vertex processing, rasterization, fragment processing and framebuffer](assets/pipeline.svg)

A shader is a program executing on the GPU. Built-in materials such as MeshStandardMaterial supply their own shaders and lighting. ShaderMaterial lets you define vertex and fragment programs. The CPU handles application state, scene organization and general computation; the GPU executes many similar operations in parallel. At 1920 × 1080 and 60 fps, the canvas has 2,073,600 pixel locations per frame and about 124.4 million per second. Actual fragment invocations depend on overdraw, samples, coverage and depth testing. Pixel ratio 2 makes each dimension twice as large and the pixel count about four times as large.

1. JavaScript sets geometry attributes and uniform values, and submits draw calls.
2. The vertex shader calculates clip-space positions of processed vertices.
3. Rasterization determines fragment coverage and interpolates data across triangles.
4. The fragment shader calculates color; depth, blending and other pipeline operations determine the final framebuffer. Multiple fragments may correspond to a single pixel.

## 24.2 GLSL types and swizzling

| Concept | JavaScript | GLSL |
|---|---|---|
| Number | 0.5 | float x = 0.5; |
| Integer | 3 | int n = 3; |
| Boolean | true | bool active = true; |
| 2D vector | THREE.Vector2 | vec2(0.0, 0.0) |
| 3D vector | THREE.Vector3 | vec3(0.0, 0.0, 0.0) |
| 4D vector | THREE.Vector4 | vec4(0.0, 0.0, 0.0, 1.0) |
| 4×4 matrix | THREE.Matrix4 | mat4 |

Use floats where GLSL expects floats. A vector's components can be selected and reordered using swizzling: for p=(2,4,6), p.xy=(2,4), p.zyx=(6,4,2). Color component names r,g,b,a alias x,y,z,w. Each shader has a main function and must supply a stage-appropriate output.

```glsl
float square(float value) { return value * value; }
void main() {
  float result = square(3.0);
  gl_FragColor = vec4(vec3(result / 9.0), 1.0);
}
```

This small fragment example has a white output. Do not mix integers and floats implicitly where the operator/function does not allow it.

## 24.3 Color mathematics

![RGB 255,128,64 converted to normalized channels, with alpha beside them](assets/rgb.svg)

Normalize 8-bit RGB values using $c=\operatorname{clamp}(C,0,255)/255$. For RGB(255,128,64), the result is (1.0,0.50196,0.25098). A fourth alpha channel uses 0–1; 1 is opaque. Material transparency generally requires transparent: true in Three.js, not just changing alpha. Today's direct fragment outputs use normalized display RGB values; a linear-light working color space and tone-mapped/output conversion are distinct topics. Do not confuse normalization with sRGB linearization.

```js
const rgb = [255, 128, 64].map(value => value / 255);
// Store exact values; format GLSL floats only for the string representation.
const glsl = 'vec4(' + [...rgb, 1].map(n => n.toFixed(6)).join(', ') + ')';
```

Use [Exercise 106](../../practice/day-022/106-rgb-vector-laboratory/README.md) for the adjustable color lab, clamping, alpha preview and reverse conversion.

## 24.4 Vertex transformations

![Local, model/world, view, clip and normalized device coordinates](assets/transforms.svg)

The default ShaderMaterial vertex program uses $p_{clip}=PVMp_{local}$. Three.js supplies position, modelViewMatrix (= V M) and projectionMatrix. A homogeneous point has w=1, allowing translation through matrix multiplication. A translation of (3,2,1) applied to (1,2,0,1) gives (4,4,1,1). After clipping, perspective division gives $p_{ndc}=p_{clip}.xyz/w$; e.g. (2,1,0,2) becomes (1,.5,0).

```glsl
void main(){
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
```

To scale a geometry only on the GPU, make a local copy of position, multiply p.x by the scale, and transform p. A vertex at (0.8,0.2,0) becomes (2,0.2,0) at scale 2.5. The CPU geometry and mesh transform are unchanged. Frustum culling still uses CPU bounds, so expand its bounding sphere to contain the maximum displacement or disable culling when a safe bound cannot be computed.

## 24.5 Fragment color and depth

![A shaded circle versus a flat constant-color circle](assets/flat-vs-lit.svg)

```glsl
void main() {
  gl_FragColor = vec4(1.0, 0.5, 0.0, 1.0);
}
```

Constant fragment color does not implement lighting, reflection or shadows. A sphere may look like a flat circle even though the geometry is three-dimensional. The built-in lights in the viewer do not automatically affect a custom ShaderMaterial. DoubleSide renders a plane's back as well as front; precisely edge-on it covers almost no pixels. See [Exercise 107](../../practice/day-022/107-your-first-custom-material/README.md).

## 24.6 Uniforms: JavaScript to GPU

A uniform is supplied by the CPU and constant across shader invocations within a draw call. It may change across draws. A shared time value drives both stages, while each vertex has a different position. The CPU updates a value rather than rebuilding the material or geometry.

```js
const material = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 } },
  vertexShader,
  fragmentShader
});
// Each frame, before renderer.render:
material.uniforms.uTime.value = elapsedSeconds;
```

```glsl
uniform float uTime;
void main(){
  float value = 0.5 + 0.5 * sin(uTime);
  gl_FragColor = vec4(vec3(value), 1.0);
}
```

## 24.7 Sine, normalized sine and interpolation

![Sine normalized into [0,1], with a blue-to-orange color strip](assets/oscillator.svg)

A sine wave is $y=A\sin(\omega t+\phi)$. With t in seconds, ω is radians/second; frequency in cycles/s is ω/(2π). Normalize with $s=0.5+0.5\sin(t)$. Use GLSL mix(a,b,s) for $a(1-s)+bs$.

| Phase | sin | s |
|---|---|---|
| 0 | 0 | .5 |
| π/2 | 1 | 1 |
| π | 0 | .5 |
| 3π/2 | −1 | 0 |
| 2π | 0 | .5 |

mix(2.0,10.0,0.25)=4.0. At s=0 the color is blue, at s=1 orange; intermediate values interpolate component-wise. These introductory examples interpolate direct RGB, not perceptually uniform color. [Exercise 108](../../practice/day-022/108-gpu-powered-geometry-scaling/README.md) changes geometry with time and [Exercise 109](../../practice/day-022/109-animated-chromatic-oscillator/README.md) changes only color.

## 24.8 Normal displacement

![Radial normal arrows between original circle and a displaced cross-section](assets/displacement.svg)

With original vertex p, unit local normal n and displacement d, the displaced vertex is $p'=p+nd$. In today's sculpture, $d=A\sin(fy+\omega t)$, where y is local vertical coordinate, f is spatial angular frequency in radians per model unit, A is amplitude in model units and ω is radians per second. A=.2, p=(0,1,0), n=(0,1,0), d=.2 produces p'=(0,1.2,0).

```glsl
uniform float uTime;
void main(){
  float d = 0.24 * sin(6.0 * position.y + 2.0 * uTime);
  vec3 p = position + normal * d;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0);
}
```

For a sphere of radius R with unit normals and |d| ≤ A, a safe bounding radius is R+A. The reference uses radius 1.2 and A≤.4, so bounds radius 1.6. Sufficient subdivisions sample the wave; the fragment shader cannot add vertices. Wireframe reveals the topology. With lighting, deformed surface normals may need separate reconstruction later. [Exercise 110](../../practice/day-022/110-procedural-breathing-sculpture/README.md) includes amplitude, frequency and wireframe controls.

## 24.9 Debugging

| Symptom | Check |
|---|---|
| Nothing renders | WebGL developer console for compile/link errors |
| Invisible geometry | Clip-space calculation, camera and material side |
| Animation frozen | Update uniform .value before drawing |
| GLSL type mismatch | Float literals, constructor argument counts |
| Sphere looks flat | No lighting is implemented |
| Angular deformation | More geometry subdivisions or lower frequency |
| Alpha does not blend | transparent material and depth/blending behavior |
| Mesh disappears near edge | CPU bounds cover all GPU-displaced positions |
| Color differs | Color space, tone mapping and output transforms |

Replace the fragment shader temporarily with magenta vec4(1.0,0.0,1.0,1.0). If visible, investigate the intended fragment math. Visualize scalar values as grayscale vec4(vec3(value),1.0). There is no JavaScript console.log inside GLSL.

## Cheat sheet

| Concept | Formula / API |
|---|---|
| RGB normalize | c=C/255 |
| Vertex transformation | pclip=PVMp |
| Perspective division | pndc=pclip.xyz/w |
| Normalized sine | .5+.5 sin(t) |
| Interpolation | mix(a,b,t) |
| Local scale | p.x *= uScale |
| Normal offset | p'=p+nd |
| Outputs | gl_Position, gl_FragColor |
| Material | THREE.ShaderMaterial |
| Uniform | uniform float uTime; / uniforms.uTime.value |
| Swizzling | .xy, .xyz, .rgb |

[ShaderMaterial](https://threejs.org/docs/#api/en/materials/ShaderMaterial) · [GLSL ES reference](https://registry.khronos.org/OpenGL/index_es.php) · [The Book of Shaders](https://thebookofshaders.com/) · [Earlier trigonometry](../01-trigonometry/README.md) · [Coordinate systems](../04-coordinate-systems/README.md) · [Normals](../09-vector-products/README.md).

Next: UVs, varyings, spatial patterns and interactive uniforms.
