# 105 — Race-safe asynchronous product showroom

[Day 021](../README.md) · [Chapter 23](../../../handbook/23-project-architecture/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Advanced challenge · **Time:** 50 min · **Course:** Lesson 26 — Code structuring for bigger projects

**Tags:** Async, AbortController, lifecycle, modular architecture

## Task
Build a product switcher that loads procedural products asynchronously, cancels old requests and commits only the current selection.

## Expected result and acceptance criteria
Copper intentionally takes 1000 ms; Blue takes 200 ms. Click Race test or switch rapidly: Blue must remain selected, no late overwrite. Retain the previous product until a new one succeeds.

## Hints
<details><summary>Reveal hints</summary>

Give each request an increasing ID; abort earlier timers; check the ID even after the await. Dispose stale or replaced models, not the still-visible one.

</details>

## Explanation
At t=0 request 1 asks for Copper. At t=.1 request 2 asks for Blue. At t=.3 Blue resolves; without cancellation or generation checking Copper could overwrite it at t=1.0. Only accept result if id===latestId and not closed. This mock loader is abortable; third-party loaders may not cancel all underlying work, so the ID guard and stale-result disposal still matter.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared core helpers](../core.js)

Run from repository root with `npm install` and `npm run dev`; choose 105 in the viewer. It supplies the scene, renderer, camera, controls and per-frame update callback. No extra dependency or external assets are required. For independent implementation, use the same viewer context or read [the day setup](../README.md).

## Bonus
Replace the procedural loader with an authorized local GLB loader; include texture ownership and a loading/error state.
