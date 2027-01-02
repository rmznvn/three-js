# 109 — Animated chromatic oscillator

[Day 022](../README.md) · [Chapter 24](../../../handbook/24-gpu-glsl-fundamentals/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Time:** 30 min · **Course:** Lesson 27 — Shaders

**Tags:** fragment shaders, sine waves, color interpolation

## Task
Create a material that continuously transitions between blue and orange using time and trigonometry inside the fragment shader.

## Expected result and acceptance criteria
Pass uTime from JavaScript; calculate a normalized sine wave inside GLSL and mix two RGB vectors. Keep the geometry static. The color reaches blue at t=3π/2 and orange at t=π/2 for frequency 1, with the blend displayed numerically. Optional frequency slider changes angular speed.

## Hints
<details><summary>Reveal hints</summary>

1. sin returns −1 to 1, so remap to .5+.5*sin(uTime). 2. mix accepts the two vec3 colors and a scalar blend factor. 3. Update uniforms before calling renderer.render.

</details>

## Explanation
Vertex shader is unchanged. Fragment shader computes s=.5+.5*sin(uTime*uFrequency) and gl_FragColor=vec4(mix(blue,orange,s),1.0). At s=.25, mix(2,10,.25)=4. For the demo colors (.12,.42,.95) and (1,.5,.08), midpoint is (.56,.46,.515). Changing the slider changes angular frequency directly, so a change can jump phase; the next refinement would integrate phase for continuity.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared shader helpers](../shader-tools.js)

Reference implementation newly authored from the recovered task, not a verbatim copy of the original standalone file. Run from repository root with npm install and npm run dev; select 109 in the viewer. See the [day setup](../README.md).

## Bonus
Expose uFrequency (rad/s), adjustable from JavaScript. Included in the reference.
