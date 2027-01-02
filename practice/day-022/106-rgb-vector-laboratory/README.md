# 106 — RGB vector laboratory

[Day 022](../README.md) · [Chapter 24](../../../handbook/24-gpu-glsl-fundamentals/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Beginner · **Time:** 15 min · **Course:** Lesson 27 — Shaders

**Tags:** JavaScript, vectors, normalization

## Task
Build a JavaScript utility converting conventional RGB to GLSL-compatible normalized vectors.

## Expected result and acceptance criteria
Accept R,G,B and optional alpha (defaults to 1); clamp RGB to 0–255 and alpha to 0–1. Return a four-component array and valid GLSL vec4 expression.

| Input | Expected normalized vector |
|---|---|
| 255,0,0 | (1,0,0,1) |
| 0,128,255 | (0,.50196,1,1) |
| 300,−20,128 | (1,0,.50196,1) |
| 255,128,64,−.2 | (1,.50196,.25098,0) |

Try changing the numeric controls: the preview and source expression update together; alpha blends over a checkerboard. Reject non-finite numeric values rather than generate invalid GLSL.

## Hints
<details><summary>Reveal hints</summary>

1. Apply min and max before division. 2. Divide only RGB by 255, not alpha. 3. Ensure each string literal has a decimal point.

</details>

## Explanation
Each channel is independent, so map [r,g,b] with clamp(n,0,255)/255 and append clamped alpha. Return the full-precision values; format the GLSL expression with toFixed(6). For 128 the exact result is 128/255≈.501960784. The reverse helper rounds n×255; convert each channel to a two-digit hex string. This is display RGB normalization, not linear-light conversion.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared shader helpers](../shader-tools.js)

Reference implementation newly authored from the recovered task, not a verbatim copy of the original standalone file. Run from repository root with npm install and npm run dev; select 106 in the viewer. See the [day setup](../README.md).

## Bonus
Create a reverse function returning integer RGB and hexadecimal color. The reference includes this bonus.
