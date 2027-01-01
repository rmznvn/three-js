# Day 019 — Environment Mapping & Reflection Mathematics

[Practice catalog](../README.md) · [Archive](../../ARCHIVE.md) · [Course map](../../COURSE-MAP.md)

**Date:** December 31, 2026 · **Course:** Lesson 24 — Environment Map · **Status:** Original briefs and theory recovered; demo code and illustrations newly authored (not a verbatim transcript).

## Theory
[Chapter 21 — Environment maps, reflection vectors and image-based lighting](../../handbook/21-environment-maps/README.md)

## Exercises
| ID | Title | Level | Time |
|---|---|---|---|
| 091 | [Reflection direction inspector](091-reflection-direction-inspector/README.md) | Intermediate | 20 min |
| 092 | [PBR material calibration gallery](092-pbr-material-calibration-gallery/README.md) | Intermediate | 25 min |
| 093 | [Interactive studio environment rig](093-interactive-studio-environment-rig/README.md) | Intermediate → Advanced | 35 min |
| 094 | [Environment transition configurator](094-environment-transition-configurator/README.md) | Intermediate → Advanced | 40 min |
| 095 | [Adaptive dynamic reflection system](095-adaptive-dynamic-reflection-system/README.md) | Advanced challenge | 50 min |

## Setup
Use the existing repo: `npm install`, `npm run dev`; select your exercise from the viewer. The original [procedural studio helper](studio.js) creates bright geometric panels and prefiltres them into a PMREM environment. The exercises use native controls and Three.js r180, no external HDRI files, paid assets, shaders or Blender required. For an independent project use vanilla Vite, install three and optionally lil-gui, build your scene and camera, and call the exercise builder before the render loop. The viewer invokes the optional returned frame-update callback with elapsed time and delta in seconds.

## Knowledge check
1. What changes if the incident vector is not normalized?
2. How do you change environment orientation without rotating the background?
3. Why is high roughness not a simple blur of the object?
4. Why bake the two presets only once?
5. How many cube-face renders per second does a capture rate of 15 Hz theoretically require?

<details><summary>Answers</summary>

1. The reflected vector preserves its input length for a unit normal; normalize if you need a unit direction. 2. scene.environmentRotation. 3. Roughness changes the distribution of reflected illumination and samples the filtered environment. 4. Reuse resources and avoid allocation on each switch. 5. 90, excluding the main render and processing.

</details>
