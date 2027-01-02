# 107 — Your first custom material

[Day 022](../README.md) · [Chapter 24](../../../handbook/24-gpu-glsl-fundamentals/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Beginner+ · **Time:** 20 min · **Course:** Lesson 27 — Shaders

**Tags:** ShaderMaterial, GLSL

## Task
Create a plane using your own vertex and fragment shaders, without any built-in lighting material.

## Expected result and acceptance criteria
Use PlaneGeometry and ShaderMaterial. Transform the geometry using projectionMatrix and modelViewMatrix; output a constant blue fragment color. Orbit to the back: the plane is visible from both faces, although it is nearly invisible precisely edge-on. The scene lights do not change the blue.

## Hints
<details><summary>Reveal hints</summary>

1. Think about local versus clip coordinates. 2. Start with gl_Position and gl_FragColor only. 3. Inspect the material side if the plane disappears from behind.

</details>

## Explanation
The GPU receives position and built-in matrices from ShaderMaterial. Multiply projectionMatrix * modelViewMatrix * vec4(position,1.0) in that order. The fragment program writes vec4(.2,.5,.9,1.0), independent of normals or lights. DoubleSide renders both sides. No color conversion or lighting is applied in this introductory example.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared shader helpers](../shader-tools.js)

Reference implementation newly authored from the recovered task, not a verbatim copy of the original standalone file. Run from repository root with npm install and npm run dev; select 107 in the viewer. See the [day setup](../README.md).

## Bonus
Swap PlaneGeometry for a sphere, torus or box and compare depth cues.
