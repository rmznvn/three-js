# Day 016 — Imported Models & Spatial Mathematics

[Practice catalog](../README.md) · [Archive](../../ARCHIVE.md) · [Course map](../../COURSE-MAP.md)

**Date:** December 28, 2026 · **Course:** Lesson 21 — Imported Models · **Status:** Reconstructed from recovered titles and requirements; newly written reference solutions (not an exact transcript).

## Theory
[Chapter 18 — Imported models, normalization and spatial fitting](../../handbook/18-model-normalization/README.md)

## Exercises
| ID | Title | Level |
|---|---|---|
| 076 | [Universal model normalization](076-universal-model-normalization/README.md) | Intermediate |
| 077 | [Automatic product framing](077-automatic-product-framing/README.md) | Intermediate |
| 078 | [Material variant showroom](078-material-variant-showroom/README.md) | Intermediate → Advanced |
| 079 | [Imported model carousel](079-imported-model-carousel/README.md) | Intermediate → Advanced |
| 080 | [Adaptive exhibition gallery](080-adaptive-exhibition-gallery/README.md) | Advanced challenge |

Use the [3D solution viewer](https://rmznvn.github.io/three-js/) or run `npm install` and `npm run dev` from the root. All exercises import original, self-contained glTF assets generated in the shared module; no downloaded course files are needed. Try the tasks before opening the reference solutions.

## Knowledge check
1. Does uniform scaling preserve proportions?
2. Why use the smaller camera half-angle?
3. Why clone materials separately?

<details><summary>Answers</summary>

1. Yes, all dimensions are multiplied by the same positive factor.
2. The narrower field of view is the limiting axis, especially in portrait layouts.
3. A deep Object3D clone can still share material references.

</details>
