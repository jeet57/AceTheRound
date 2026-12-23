# AceTheRound

AceTheRound is an interview preparation and learning platform for frontend engineers. It provides topic-wise question banks (React, JavaScript, TypeScript, Redux, HTML, CSS, GitHub, coding problems, and senior/lead behavioral questions), structured tutorials, a practice code editor, and lightweight progress tracking.

## Main features

- **Interview Prep** — question banks organized by topic with search, difficulty filter, bookmarking, mark-as-completed progress, and pagination.
- **Learning progress** — bookmarks and completed questions persist in the browser (localStorage), with per-topic progress counts and a reset option.
- **Practice editor** — draft your own solutions; drafts persist for 30 days via a first-party cookie and a confirmation guard prevents accidental navigation away with unsaved work.
- **Tutorials** — structured reading paths for Data Structures & Algorithms, System Design Basics, and Database Management Systems.
- **Safe code rendering** — code samples are displayed with a copy button. Code is never executed in the browser (the previous `eval`-based execution was removed for security reasons).

## Technology stack

- React 18 (Create React App / react-scripts 5)
- React Router 6 (client-side routing)
- Material UI 5 (component library)
- react-markdown + remark-gfm (safe markdown rendering, no raw HTML)

## Project structure

```
public/
  index.html            # HTML template
src/
  App.js                # Root: router, theme, error boundary, context
  routes.js             # Explicit route table
  Navbar.js             # Top navigation + mobile drawer
  menuData.js           # Navigation structure (single source for menus)
  contentData.js        # Topic registry: title, description, questions
  CodeBlock.js          # Code display + copy button
  Markdown.js           # Safe markdown renderer (no rehype-raw)
  progress.js           # localStorage progress store
  progressRoute.js      # Navigation-guard context
  AppLink.js            # Link component that respects the guard
  ErrorBoundary.js      # Catch-all render-error boundary
  pages/                # Home, InterviewPrep, Tutorials, TutorialDetail, NotFound
  pages/*Questions.js   # Question datasets (one file per topic)
  __tests__/            # Test suites
```

## Installation

```bash
npm install
```

## Development commands

```bash
npm start        # Start the dev server (http://localhost:3000)
npm test         # Run tests in watch mode
CI=true npm test # Run tests once (CI mode)
npm run lint     # Lint the src directory
```

## Production build

```bash
npm run build
```

Outputs a static site to `build/`. Verify it locally with:

```bash
npx serve -s build
```

## Deployment (Vercel)

The included `vercel.json` rewrites all routes to `/index.html`, which is required for client-side routing (deep links and page refreshes work).

1. Push the repository to GitHub/GitLab/Bitbucket.
2. In Vercel, import the repository — the Vite/CRA defaults are detected automatically (build command `npm run build`, output directory `build`).
3. Deploy. Every subsequent push to the production branch deploys automatically; pull requests get preview deployments.

## Testing

Tests use Jest and React Testing Library (set up in `src/setupTests.js`). Coverage includes app startup, routing, navigation, topic selection via query parameters, pagination, invalid topics, search/filter, progress persistence, clipboard functionality, and unknown routes.

```bash
CI=true npm test
```

## Security considerations

- **No code execution** — question code samples are rendered as text only. Do not reintroduce `eval` or `new Function`; running arbitrary code requires an isolated, server-side sandbox.
- **Markdown is rendered without raw HTML** (`rehype-raw` is intentionally not used), so embedded HTML in content is escaped, preventing XSS from content edits.
- **Personal/private documents must not be placed in `public/`** — everything there is served publicly. This was a real issue in the past (personal PDFs were deployed); keep `public/` limited to assets the site needs.
- **Progress data stays in the browser** (localStorage + a first-party draft cookie). Do not store sensitive user data in either.
- **Dependency audit** — the production bundle has no known reachable vulnerabilities at the time of writing; remaining audit findings are confined to the dev-server toolchain (webpack-dev-server, used only by `npm start`) and require a Create React App replacement to resolve. Migration to Vite is the recommended long-term fix.

## Contribution guidelines

- Add questions to the relevant `src/pages/*Questions.js` file. Give each entry a unique `qID` within its topic, a clear question, and a technically accurate answer. Verify code examples actually run.
- Use markdown formatting in answers; do not paste raw HTML.
- New pages need a route in `src/routes.js` and, if navigable, an entry in `src/menuData.js`. Never ship navigation items that lead to placeholder pages.
- Run `CI=true npm test`, `npm run lint`, and `npm run build` before opening a pull request.
