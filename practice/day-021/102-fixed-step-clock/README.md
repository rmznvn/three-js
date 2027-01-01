# 102 — Fixed-step animation clock

[Day 021](../README.md) · [Chapter 23](../../../handbook/23-project-architecture/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate · **Time:** 25 min · **Course:** Lesson 26 — Code structuring for bigger projects

**Tags:** Time, accumulator, interpolation

## Task
Use a fixed 1/60-second simulation step and render with interpolation. Compare with an analytically positioned reference sphere.

## Expected result and acceptance criteria
Blue fixed-step sphere and amber analytic reference orbit at similar speeds; toggle simulated 15 fps input and inspect step counters. Reset clears all state.

## Hints
<details><summary>Reveal hints</summary>

Accumulate frame delta, subtract fixed steps until the remainder is smaller than h. Keep previous and current simulation states. Cap the accepted time.

</details>

## Explanation
At 30 fps, Δt≈.0333 s means two steps at h≈.0167. At 15 fps, normally four steps. α=accumulator/h; render phase=(1−α)previous+αcurrent. Interpolation deliberately lags up to one simulation step; the analytical reference uses input time. Capping at five steps discards excessive input after a stall rather than allowing a spiral of death (not suitable for authoritative elapsed-time bookkeeping). The blue sphere demonstrates fixed-step visual interpolation; the amber reference is not a physics integrator.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared core helpers](../core.js)

Run from repository root with `npm install` and `npm run dev`; choose 102 in the viewer. It supplies the scene, renderer, camera, controls and per-frame update callback. No extra dependency or external assets are required. For independent implementation, use the same viewer context or read [the day setup](../README.md).

## Bonus
Add a constant-velocity update, then simulate a long frame and document the tradeoff between catch-up and discarded time.
