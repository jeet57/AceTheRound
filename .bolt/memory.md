# Project memory

## Product intent & audience

- Interview-prep learning app (React): tutorials plus an Interview Prep section with question datasets by topic and difficulty.
- Audience: developers preparing for technical and behavioral interviews; content spans CSS, HTML, JavaScript, React, GitHub topics.

## Brand personality & voice

- Educational and encouraging; behavioral answers were scrubbed of AI-artifact phrasing to feel authentic.
- Correctness matters: ten technical errors were caught and fixed, so content should be verified before edits.

## Visual design & UX direction

- Create React App + React Router SPA; markdown rendered safely (raw HTML escaped — never allow user-editable code execution in the code viewer).
- Interview Prep UX patterns: search, difficulty filter, bookmarks, per-topic progress (mark completed) persisted in browser localStorage, reset-progress, empty-state and invalid-topic screens, question counts shown.
- Draft practice editor auto-survives reloads with an unsaved-work warning; clipboard copy supported.
- Custom 404/catch-all page and error boundary; correct page title and current branding.
- Weak/placeholder Home page was flagged as an area for improvement.

## Decisions, constraints & rationale

- No backend: all user progress lives in browser storage only — accepted limitation, backend is a future step.
- Dev-server (webpack-dev-server) dependency vulnerabilities remain: fixing them requires breaking CRA; documented as a recommended Vite migration instead. Production bundle has no known vulnerabilities.
- Personal documents previously in the public folder were deleted for privacy; keep private assets out of `public/`.
- Explicit route table with fixed dropdown/tutorial links; three full tutorials written to replace broken pages.
- Duplicate question IDs were a recurring data-quality issue — enforce unique IDs when adding datasets.
- Deployment target: Vercel (build command, output folder, and client-routing rewrite already configured; deploy = push to connected repo).

## Open questions & assumptions

- Vite migration timing (to clear dev-server audit noise) — not yet scheduled.
- Whether a backend/auth layer will ever be added for cross-device progress sync.
- Home page redesign is desired but unstarted.
- 7 pre-existing lint warnings remain; harmless but could be cleaned up.