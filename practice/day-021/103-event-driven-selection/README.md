# 103 — Event-driven selection system

[Day 021](../README.md) · [Chapter 23](../../../handbook/23-project-architecture/README.md) · [Course map](../../../COURSE-MAP.md)

**Level:** Intermediate → Advanced · **Time:** 30 min · **Course:** Lesson 26 — Code structuring for bigger projects

**Tags:** Events, raycasting, state

## Task
Separate pointer picking, selection state, visual highlighting and the UI with a small event bus.

## Expected result and acceptance criteria
Click a cube to highlight and rotate it; click empty space or Clear to deselect. Dragging the OrbitControls should not select an object.

## Hints
<details><summary>Reveal hints</summary>

Normalize pointer coordinates relative to the canvas, not the screen. A click must move at most 5 pixels. Emit the selected ID rather than coupling the picker to materials.

</details>

## Explanation
xNDC=2(x−left)/width−1; yNDC=1−2(y−top)/height. Raycaster chooses nearest hit. The bus broadcasts the intent to two independent subscribers: one updates state and color, another updates the UI. Object IDs remain stable. Return unsubscribe functions and remove DOM listeners on exit.

## Reference solution
[Complete commented JavaScript solution](solution.js) · [Shared core helpers](../core.js)

Run from repository root with `npm install` and `npm run dev`; choose 103 in the viewer. It supplies the scene, renderer, camera, controls and per-frame update callback. No extra dependency or external assets are required. For independent implementation, use the same viewer context or read [the day setup](../README.md).

## Bonus
Add a third subscriber that shows an object label without changing the raycasting module.
