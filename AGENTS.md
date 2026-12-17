# NurByte project

Read `/Users/robertmichalski/Workspace/projects/NurByte/.nurbyte/shared/ESSENTIALS.md` once for task/model/UI/verification rules. Shared configuration access is authorized; application work stays in this assigned repo. Read `.nurbyte/policies/CONTEXT-BUDGET.md` only for long-chat or usage problems. Preserve local task state and edits.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project-specific architecture

- One React component per source file. Do not define multiple view components in a single file.
- Extract non-trivial state, effects, domain logic and data transformations into dedicated feature modules or hooks; keep view components focused on rendering.
- Use Tailwind CSS utilities and local assets; retain the reference design in szablon/.
- Internationalization: Polish (pl), English (en), Indonesian (id), selected from browser language preferences by default; explicit user choice overrides detection. Use next-i18next with the App Router, and keep translation resources out of component source. Do not present untranslated locales as complete.
- Check off OpenSpec tasks as soon as all of their stated acceptance criteria pass; record the exact commit and verification result.
