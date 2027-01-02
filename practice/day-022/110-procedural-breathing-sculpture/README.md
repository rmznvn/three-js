# 110 — Procedural breathing sculpture

[Day 022](../README.md) · [Chapter 24](../../../handbook/24-gpu-glsl-fundamentals/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Stretch challenge · **Time:** 45 min · **Course:** Lesson 27 — Shaders

**Tags:** vertex displacement, trigonometry, shader composition

## Task
Combine the previous concepts into a continuously deforming sphere with animated color.

## Expected result and acceptance criteria
Use a sufficiently subdivided sphere, one shared uTime uniform, vertex displacement along local normals, and fragment interpolation between two colors. Provide wireframe mode. Adjust amplitude (0–.4) and spatial frequency (1–12); at zero amplitude the sphere is undeformed but colors still animate. Toggle solid/wireframe and orbit.

## Hints
<details><summary>Reveal hints</summary>

1. Use normal as the local movement direction. 2. Compute d=A*sin(f*position.y+ω*uTime), then p=position+normal*d. 3. Use a single shared time uniform in both shader stages. 4. A CPU bounding sphere still needs to enclose the farthest displaced vertex.

</details>

## Explanation
For original p=(0,1,0), n=(0,1,0) and d=.2, p′=(0,1.2,0). The reference uses radius 1.2, 96×64 segments, maximum displacement .4 and bounding radius 1.6. A low segment count undersamples the wave. Wireframe reveals the moving triangles; the constant spatial color in solid mode reveals mainly the silhouette. No lighting or physically correct displaced normals are implemented.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared shader helpers](../shader-tools.js)

Reference implementation newly authored from the recovered task, not a verbatim copy of the original standalone file. Run from repository root with npm install and npm run dev; select 110 in the viewer. See the [day setup](../README.md).

## Bonus
Add a second wave along X. If maximum amplitude increases, use an upper bound on the sum of absolute amplitudes and increase the bounding sphere.
