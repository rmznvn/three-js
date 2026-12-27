# Learning library conventions

[Home](README.md) · [Handbook](handbook/README.md) · [Practice](practice/README.md)

## Local setup
Use Node.js 20+ and npm. Run `npm install`, `npm run dev`, and choose a solution in the local viewer. Run `npm run check` to inspect local Markdown links and `npm run build` before pushing code changes.

## Content contract
- Handbook: `handbook/NN-topic-slug/README.md`, with GitHub-compatible math, worked examples, terminology, commented code, common errors, cheat sheet, official API references, and links to all relevant exercises. Use `assets/` next to the chapter for self-contained SVG illustrations (accessible labels, no scripts).
- Practice: `practice/day-NNN/README.md`, then `NNN-topic-slug/README.md` for each exercise. Include level, tags, requirements, expected result, collapsible hints, detailed reasoning, solution link, bonus, and relevant handbook/course links.
- Sources: `solution.js` next to the exercise. Export a default function accepting the shared viewer context (see an existing Day 1 solution) and returning an optional frame update function. For incompatible exercises use a dedicated runnable folder and document installation, exact dependencies and commands; they need not appear in the shared viewer.
- Keep exercise numbers and handbook chapter numbers independent. Never renumber existing work.
- A daily commit includes the complete set, all newly introduced handbook chapters, updated indices, course map and archive state. Use relative links and valid paths; avoid linking to content not yet published.
- Preserve this repository's original text and code. Do not copy paid Three.js Journey lesson content, proprietary starter projects, or assets into this public repository.
- Mark historical material **Imported** only when the original response is recovered; otherwise mark **Reconstructed** and identify which parts are missing. Never claim a generated reconstruction is an exact transcript.
- Keep user notes, solutions, and progress intact. Practice on your own branch if you wish to modify reference solutions.

## Publishing
The scheduled assistant publishes new sets using the current branch head, one logical commit per daily set, and validates links and numbering. It must not force-push, overwrite user edits, or silently skip a failed publish. If an earlier build cannot be verified, report that clearly. Record backfill separately in the archive.

## Expanded indexes and website
- Update TOPICS.md and handbook/FORMULAS.md with new topics/formulas; append newly published entries to PROGRESS.md without changing existing checkmarks.
- The local docs interface discovers Markdown pages and diagrams automatically at build time. New exercise levels should use the existing names; new exercises may include optional TypeScript extensions in examples/.
- Keep the existing /docs.html, /lab.html and /index.html entry points working; run npm run check, npm run typecheck and npm run build where possible. Never claim an untested reference implementation was browser-verified.
