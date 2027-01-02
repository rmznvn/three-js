# 108 — GPU-powered geometry scaling

[Day 022](../README.md) · [Chapter 24](../../../handbook/24-gpu-glsl-fundamentals/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Time:** 25 min · **Course:** Lesson 27 — Shaders

**Tags:** vertex transformations, uniforms

## Task
Create a plane whose width is controlled entirely through its vertex shader.

## Expected result and acceptance criteria
Create uScale, multiply the local X coordinate of each vertex and animate smoothly. Do not mutate mesh.scale or the position buffer. Compare the animated blue plane with the white original outline. Scale cycles from .25 to 2.5. Pause or use the slider to inspect a value; resume animation afterwards.

## Hints
<details><summary>Reveal hints</summary>

1. Create a uniform object once. 2. Copy position into a local vec3 before editing X. 3. Normalize sin(time) into [0,1], then remap it to the desired range.

</details>

## Explanation
The CPU sets uScale=.25+2.25(.5+.5 sin(1.5t)). At t=0 scale is 1.375; at a sine peak it is 2.5. Vertex shader stores vec3 p=position, multiplies p.x by uScale and applies the same matrices. For a plane with half-width .8 and half-height .8 the bounding radius must be at least hypot(.8×2.5,.8)≈2.154. Only the uniform changes; CPU transform and source data are untouched.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared shader helpers](../shader-tools.js)

Reference implementation newly authored from the recovered task, not a verbatim copy of the original standalone file. Run from repository root with npm install and npm run dev; select 108 in the viewer. See the [day setup](../README.md).

## Bonus
Add uScaleY with a different phase; recompute safe bounds if its maximum exceeds the original height.
