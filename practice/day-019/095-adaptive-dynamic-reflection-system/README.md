# 095 — Adaptive dynamic reflection system

[Day 019](../README.md) · [Chapter 21](../../../handbook/21-environment-maps/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Advanced challenge · **Tags:** CubeCamera · Dynamic reflections · Performance · Spatial motion · **Course:** Lesson 24 — Environment Map

**Archive:** Recovered original task requirements; newly authored reference implementation.

## Task
Create a central reflective object with six animated orbiting shapes. Capture the surroundings with one cube camera and cube target. Exclude the reflective object from its own captures; provide 5/15/30/60 Hz and adaptive camera-distance mode. Display selected capture rate while shapes move continuously.

## Expected result
All six orbiters move continuously while reflections update at the selected or adaptive frequency.

## Setup
Run `npm install` and `npm run dev` from the repository root. The [studio helper](../studio.js) makes original procedural lighting with no external HDRI files. No new dependencies are needed.

<details><summary>Hint — try independently first</summary>

Use elapsed time for orbital positions and a separate capture deadline. Skip missed deadlines after a tab resumes; never execute a burst of catch-up captures.

</details>

<details><summary>Mathematical explanation</summary>

Place six shapes at angle φᵢ=2πi/6+ωt, x=r cos φᵢ, z=r sin φᵢ. Select frequency f based on camera distance |C−P| (near:60, mid:30, far:15, very far:5 Hz). Face renders per second at selected rate are theoretically 6f, excluding main render. Update cube camera once when elapsed time exceeds deadline; hide center only during capture and restore in finally. Use actual capture counts separately from target rate.

</details>

<details><summary>Reference solution</summary>

[Commented solution.js](solution.js) · [Open 3D demonstration](https://rmznvn.github.io/three-js/?exercise=095-adaptive-dynamic-reflection-system)

</details>

## Bonus
Compare 128/256/512 cube target resolutions using measured frame times and add hysteresis at distance thresholds.
