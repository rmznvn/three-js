# Day 022 — Your first shaders: From CPU to GPU

[Practice catalog](../README.md) · [Handbook](../../handbook/README.md) · [Course map](../../COURSE-MAP.md)

**Date:** January 2, 2027 · **Course:** Lesson 27 — Shaders · **Status:** Recovered original theory and exercise requirements; newly authored runnable references and diagrams (full original standalone solutions were unavailable).

Begin Chapter 04: vertex and fragment shaders, GLSL types, color normalization, clip-space transformations, uniforms and trigonometry. No WebGPU/TSL yet. Estimated total practice 2h15m, plus theory and bonuses.

## Theory
[Chapter 24 — GPU programming and GLSL fundamentals](../../handbook/24-gpu-glsl-fundamentals/README.md)

| ID | Exercise | Level | Time |
|---|---|---|---|
| 106 | [RGB vector laboratory](106-rgb-vector-laboratory/README.md) | Beginner | 15 min |
| 107 | [Your first custom material](107-your-first-custom-material/README.md) | Beginner+ | 20 min |
| 108 | [GPU-powered geometry scaling](108-gpu-powered-geometry-scaling/README.md) | Intermediate | 25 min |
| 109 | [Animated chromatic oscillator](109-animated-chromatic-oscillator/README.md) | Intermediate | 30 min |
| 110 | [Procedural breathing sculpture](110-procedural-breathing-sculpture/README.md) | Stretch challenge | 45 min |

## Setup and shared starter
```bash
npm install
npm run dev
```
Try each exercise before revealing the hints and solution. Select the corresponding exercise in the existing viewer. For 106 the result is a DOM calculator in the stage; 107–110 are WebGL demos. Use [shared shader tools](shader-tools.js) for the helpers. The viewer already owns a scene, camera, renderer, controls and animation loop. The standalone contract is:

```js
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import build from './solution.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color('#101722');
const camera = new THREE.PerspectiveCamera(45, 1, .1, 100);
camera.position.set(0, 0, 6);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

function resize() {
  const width = Math.max(1, innerWidth), height = Math.max(1, innerHeight);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}
resize();
addEventListener('resize', resize);
const update = build({ THREE, scene, camera, renderer, controls });
const start = performance.now();
let last = start;
renderer.setAnimationLoop(() => {
  const now = performance.now();
  update?.((now-start)/1000,(now-last)/1000);
  last = now;
  controls.update();
  renderer.render(scene, camera);
});
```

For independent use, keep file paths to shader-tools.js correct, use a Vite vanilla project with three@0.180.0, an HTML module entry and body margin 0. No external assets or new dependencies. The viewer reloads when switching exercises; for a production SPA add explicit cleanup of owned resources/listeners.

## Knowledge check
1. What is the difference between vertex and fragment shaders?
2. Why is a fragment not necessarily a final visible pixel?
3. What vector represents RGB(255,128,64) and alpha 1?
4. Which output transforms a local vertex to clip space?
5. What is the normalized sine at 3π/2?
6. What result is mix(2,10,.25)?
7. Why must the CPU bounding sphere contain the maximum GPU deformation?

<details><summary>Answers</summary>

1. Vertex shaders calculate clip-space positions; fragment shaders calculate fragment outputs such as color. 2. Multiple fragments may map to the same pixel location; depth and blending affect the final output. 3. (1, .50196, .25098, 1). 4. gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0). 5. Zero. 6. Four. 7. CPU frustum culling occurs without knowing GPU-displaced positions.

</details>

Next: Day 023, exercises 111–115, Chapter 25, shader data and coordinate systems (UVs, varyings, spatial patterns and interactive uniforms). Day 020 remains separately pending.
