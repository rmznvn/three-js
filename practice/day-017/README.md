# Day 017 — Advanced Raycasting & Mouse Interaction

[Practice catalog](../README.md) · [Archive](../../ARCHIVE.md) · [Course map](../../COURSE-MAP.md)

**Date:** December 29, 2026 · **Course:** Lesson 22 — Raycaster and Mouse Events · **Status:** Reconstructed from today's recovered titles, requirements and theory; reference code newly written.

## Theory
[Chapter 19 — Advanced spatial picking and geometric constraints](../../handbook/19-advanced-spatial-picking/README.md)

## Exercises
| ID | Title | Level |
|---|---|---|
| 081 | [Precision drag controller](081-precision-drag-controller/README.md) | Intermediate |
| 082 | [Occlusion-aware inspection tool](082-occlusion-aware-inspection-tool/README.md) | Intermediate |
| 083 | [Grid-snapping interior planner](083-grid-snapping-interior-planner/README.md) | Intermediate → Advanced |
| 084 | [Depth-cycling object selector](084-depth-cycling-object-selector/README.md) | Intermediate → Advanced |
| 085 | [Marquee selection editor](085-marquee-selection-editor/README.md) | Advanced challenge |

Run `npm install` and `npm run dev` at the root, or use the [3D viewer](https://rmznvn.github.io/three-js/). Estimated core practice: 2–3 hours.

## Knowledge check
1. Why reject a near-zero ray–plane denominator?
2. Why must a blocker be included in the raycast?
3. Why invert NDC Y when projecting to CSS pixels?

<details><summary>Answers</summary>

1. The ray is parallel or nearly parallel to the plane; division is undefined or unstable.
2. Otherwise objects behind it can be incorrectly selected.
3. NDC increases upward while screen Y increases downward.

</details>
