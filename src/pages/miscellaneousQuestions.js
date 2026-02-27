export const miscellaneousQuestions = [
  {
    qID: 1,
    question: "Tell me about yourself and your 9.6 years of experience",
    answer: `I'm a Senior Frontend Engineer with nearly a decade of experience in building scalable, high-performance web applications. 
    My expertise lies primarily in the React ecosystem, including Next.js, TypeScript, and state management with Redux and GraphQL. 
    I have a strong track record of improving application performance—for instance, I improved load times by 30% at Cognizant using lazy loading and code splitting. 
    I thrive in Agile environments, leading code reviews, implementing testing strategies for high coverage, and focusing on reusable component architecture. 
    My recent work has involved migrating large-scale applications to modern stacks like Next.js/Tailwind CSS and implementing micro-frontend architectures.`,
    code: ``,
  },
   {
    qID: 2,
    question: "Can you describe a challenging technical problem you solved, specifically regarding performance",
    answer: `Beyond implementing lazy loading and code splitting that improved load times by 30% in a previous role, I focus on several other advanced techniques. 
    I also use React's built-in performance optimizations like React.memo and useCallback/useMemo to prevent unnecessary re-renders in complex components.`,
    code: ``,
  },
   {
    qID: 3,
    question: "You mention implementing over 80% test coverage. What testing strategies did you use with Jest and React Testing Library?",
    answer: `We established robust unit and integration testing strategies. 
    For unit tests, we focused on testing individual components and utility functions in isolation using Jest and React Testing Library. 
    We used mocking techniques to simulate API responses and ensure components rendered correctly based on different states and props. 
    Our integration tests focused on critical user flows, ensuring that interactions between components and API integrations (both REST and GraphQL) worked seamlessly within the application context.`,
    code: ``,
  },
   {
    qID: 4,
    question: "How do you handle state management across different micro-frontends when using a micro-frontend architecture",
    answer: `In a micro-frontend architecture, we aim to minimize shared state to maintain independent deployment cycles. 
    For truly global concerns like authentication status or themes, we used a shared mechanism—often a simple shared observable stream or a lightweight custom hook wrapper around React's Context API—rather than a heavy global state manager like Redux for everything. 
    This approach prevents excessive inter-app communication and keeps the individual applications loosely coupled.`,
    code: ``,
  },
   {
    qID: 5,
    question: "You've worked with both REST and GraphQL APIs. What are the key differences, and when would you choose one over the other?",
    answer: `REST typically uses multiple endpoints for different resources and can lead to over- or under-fetching data. GraphQL, on the other hand, uses a single endpoint and a strong type system, allowing the client to request exactly the data it needs, which is great for performance and flexibility. 
    I prefer GraphQL for complex applications with nested data requirements or when working with microservices, as it simplifies data aggregation.
    I would use REST for simpler applications with straightforward resource management.`,
    code: ``,
  },
   {
    qID: 6,
    question: "You have experience with Redux and the Context API. When do you choose one over the other for state management?",
    answer: `For simple, application-wide concerns like themes or user authentication status, I use the Context API as it's lighter and less boilerplate-heavy. 
    However, for complex global state, especially involving business logic, asynchronous data fetching, and predictable state changes that require robust debugging tools, I rely on libraries like Redux Toolkit (which I used at Cognizant for API integrations). 
    The structure and predictability of Redux are essential for managing large, maintainable applications with many interconnected parts.`,
    code: ``,
  },
  {
    qID: 7,
    question: "Can you explain the benefits of using TypeScript in a large project, based on your experience?",
    answer: `TypeScript adds static typing to JavaScript, which is invaluable in large, complex codebases like those I've worked on. 
    It allows us to catch type-related errors during development rather than at runtime, leading to fewer bugs and more stable applications. 
    It significantly improves code maintainability and refactoring efforts, especially when collaborating with multiple developers, as it clearly defines interfaces for data structures and components.`,
    code: ``,
  },
  {
    qID: 8,
    question: "How do you handle data fetching with both REST and GraphQL APIs, and what are the trade-offs?",
    answer: `I've integrated both REST and GraphQL APIs using libraries like React Query and Redux Toolkit. 
    REST is great for simple, resource-based interactions but can lead to over- or under-fetching data. GraphQL is ideal for complex data requirements, allowing the client to specify exactly what data is needed in a single request, which is very efficient for performance. 
    I would choose GraphQL for data-intensive UIs and REST for simpler API interactions.`,
    code: ``,
  },
  {
    qID: 9,
    question: "Describe your approach to ensuring high code quality and test coverage (e.g., the 80% coverage you mentioned)",
    answer: `Achieving high code quality is a multi-faceted approach. 
    We enforce standards through rigorous code reviews, which I have led to introduce modular and reusable component standards. 
    For testing, we use Jest and React Testing Library for unit and integration tests to ensure logic and component interactions work correctly. 
    This strategy, which achieved over 80% test coverage in a recent role, helps prevent regressions and ensures a maintainable codebase.`,
    code: ``,
  },
  {
    qID: 10,
    question: "Tell me about a time you had to migrate a legacy application to a modern stack. What challenges did you face?",
    answer: `At DXC Technology, I was responsible for migrating legacy AngularJS and jQuery applications to React.js. 
    The main challenges were dealing with the deeply intertwined jQuery logic and ensuring a seamless transition for users. 
    We tackled this by adopting a strangler fig pattern, migrating one module at a time rather than a 'big bang' approach. 
    We built new features in React and integrated them with the legacy parts using a micro-frontend architecture approach where applicable, which allowed us to manage the complexity and gradually phase out the old code.`,
    code: ``,
  },
  {
    qID: 11,
    question: "Describe a situation where you had a technical disagreement with a colleague or manager. How was it resolved?",
    answer: `I once had a disagreement with a team member about the best approach for implementing a complex feature's styling—they favored a global CSS approach, while I advocated for Tailwind CSS and CSS modules to ensure scope and maintainability. 
    To resolve this, I scheduled a meeting where we both presented the pros and cons of our approaches, backed by data on performance and scalability. 
    We decided to conduct a small proof-of-concept for both methods. The results showed my approach provided better long-term maintainability. 
    My colleague was receptive to the data-driven decision, and we adopted a hybrid solution that incorporated the best aspects of both ideas.`,
    code: ``,
  },
  {
    qID: 12,
    question: "How do you handle working with cross-functional teams (e.g., QA, UAT, backend) and ensure smooth communication?",
    answer: `I collaborate closely with cross-functional Agile teams, including QA, UAT, and product owners.
    I ensure smooth communication through regular stand-ups, clear documentation of APIs and component usage, and using project management tools like Jira. 
    For example, when integrating complex APIs, I involve the backend team early in the process to ensure alignment on schema design and error handling, which proactively addresses potential integration issues before UAT or production.`,
    code: ``,
  },
  {
    qID: 13,
    question: "What is the most constructive feedback you have received in your career?",
    answer: `Early in my senior role, I received feedback that while my code was technically sound, my documentation and comments could be improved for junior team members to onboard faster.
    I took this feedback to heart and started implementing detailed component documentation using tools like Storybook and ensuring all complex logic had clear explanations.
    This experience taught me that clarity and communication are as important as the code itself, a lesson I carry with me to this day.`,
    code: ``,
  },
  {
    qID: 14,
    question: "A user reports that 'the app is slow sometimes.' How do you go about investigating and fixing this kind of intermittent production issue?",
    answer: `Investigating intermittent performance issues requires a systematic and data-driven approach that moves from observation to resolution.
Step 1: Scoping and Reproducing the Issue
The first step is to get concrete details about the vague "slow sometimes" report.
Gather Information: Ask the user specific questions:
When does this happen (time of day, day of week)?
Which specific page or feature are they using?
What kind of device and browser are they using?
Does it happen every time they perform an action, or just occasionally?
Check Recent Changes: Consult version control (Git) to see what code changes have gone into production recently around the time the issue was reported.
Attempt Local Reproduction: Use the gathered details to try and replicate the issue in a staging or local environment. This is often difficult for intermittent problems but is a crucial first step.
Step 2: Monitoring and Data Gathering
Since local reproduction might fail, you rely on production data.
Leverage Monitoring Tools: Use Application Performance Monitoring (APM) tools (like New Relic, Datadog, or Sentry) to analyze performance metrics (e.g., page load times, API response latency, JavaScript error rates).
Analyze User Data: Look for trends in specific regions, device types, or user segments that match the user's report.
Use Browser DevTools: For potential frontend bottlenecks, use the performance tabs in Chrome DevTools to record a session on a potentially slow page. Look for long-running tasks, layout shifts, or excessive network requests.
Focus on Specific Areas: Based on your resume, you've optimized load times with lazy loading and code splitting; you'd check if these are working as expected or if a new feature is bypassing them. You'd check GraphQL/REST API integration performance (React Query/Redux Toolkit).
Step 3: Analysis and Root Cause Identification
Once data is gathered, you look for the cause.
Identify Bottlenecks: Pinpoint the exact part of the system that is slowing down (e.g., a specific API call is timing out, a large image is loading slowly, an expensive React component is re-rendering too often).
Isolate Variables: Determine what changes when the app is fast versus when it is slow (e.g., network latency, server load, specific user actions).
Hypothesize and Test: Formulate a hypothesis about the root cause (e.g., "The server is overloaded during peak hours") and test it using data analysis.
Step 4: Implementation and Verification
Once the cause is found, you fix and verify the solution.
Implement a Fix: This might involve optimizing a database query, compressing an image, optimizing a React component using useMemo or memo, or implementing a caching strategy.
Verify in Staging: Deploy the fix to a staging environment and run performance tests to ensure the issue is resolved and no new issues are introduced.
Monitor in Production: Deploy to production with confidence and closely monitor APM tools to confirm the intermittent issue is gone and performance metrics are stable.
Answer:
The process involves scoping the issue with user details, monitoring production data with APM tools, analyzing performance using browser DevTools to find the root cause, and then implementing and verifying a targeted fix.
`,
    code: ``,
  },
  {
    qID: 15,
    question: "How do you collaborate with backend or design teams to shape APIs or designs that make the frontend implementation simpler and more performant?",
    answer: `I ensure collaboration through proactive communication during the design phase, working with designers to prioritize critical data and with backend teams to advocate for aggregated API endpoints (like GraphQL) that minimize network requests and simplify data fetching.`,
    code: ``,
  },
  {
    qID: 16,
    question: "Describe a situation where you proactively identified a significant performance bottleneck or technical problem that needed addressing, even though it wasn't assigned to you. What did you do, and what was the impact?",
    answer: `I proactively identified a significant performance bottleneck related to a large initial bundle size and implemented lazy loading and code splitting, which resulted in a 30% improvement in application load times.`,
    code: ``,
  },
  {
    qID: 17,
    question: "What is your approach to running effective code reviews and providing constructive feedback that improves the overall code quality of the team?",
    answer: `My approach to effective code reviews focuses on a blameless culture, clear standards, and continuous learning, aiming to improve code quality without slowing down velocity. Your resume already notes that you have "led code reviews and introduced modular, reusable component standards" (p. 1), so you have practical experience to back this up.
Key Principles
Blameless & Educational: The review is about the code, not the coder. Feedback should be delivered constructively, framing suggestions as opportunities to align with team standards or best practices.
Focus on Impact & Risk: Prioritize comments that address potential bugs, performance issues, security vulnerabilities, or major maintainability problems. Avoid nitpicking formatting (which should be handled by automated tools like Prettier).
Maintainable Standards: Ensure the code aligns with established architectural guidelines and reusable component standards (p. 1).
The Review Process
1. Proactive Preparation (Reviewer)
Understand Context: Read the pull request (PR) description, linked Jira ticket (p. 1), and any test instructions. Understand why the change is being made.
Run Locally (If necessary): For complex UI changes, pull the branch down and test it visually or run the tests (Jest, React Testing Library (p. 1)) locally to verify functionality and ensure the changes work as intended.
2. Providing Feedback (Reviewer)
Be Specific & Actionable: Instead of "This code is messy," say, "Consider abstracting this logic into a helper function named formatTotal() to improve readability and reusability."
Use Questions: Phrasing feedback as questions invites dialogue rather than dictating solutions (e.g., "Have you considered how this might affect X feature?" or "What are your thoughts on using a useCallback here to prevent unnecessary re-renders?").
Acknowledge the Good: Positive reinforcement is crucial. A comment like "Great use of React.memo here for performance optimization!" builds morale and highlights good practices.
3. Receiving & Iterating (Author)
Be Open-Minded: The author needs to understand that feedback is a tool for improvement.
Clarify & Discuss: If the feedback is unclear or there is disagreement, a quick sync or discussion (in a blameless way) is better than a long comment chain.
Iterate: The PR is updated, and the process repeats until approved.
4. Team-Wide Improvement
Retrospectives: Discuss recurring issues in team retrospectives to identify patterns (e.g., "We keep missing a specific edge case in data fetching").
Documentation & Standards: Use recurring feedback to update documentation or create an engineering standard that prevents the same issue from appearing in future PRs.
Answer:
My approach involves creating a blameless culture focused on impactful feedback and adhering to team standards, using questions and specific, actionable suggestions to improve code quality educationally.
`,
    code: ``,
  },
  {
    qID: 18,
    question: "How do you ensure consistent design and behavior across different modules or teams?",
    answer: `Ensuring consistent design and behavior across different modules and teams primarily relies on the implementation of a robust Design System and a shared Component Library.
Design System and Component Library
The most effective approach is a centralized system that acts as the single source of truth for design tokens, styles, and reusable components.
Consistency in Design (UI/UX):
Design Tokens: This defines all visual constants (colors, typography, spacing, shadows, etc.) that are used universally.
Shared Component Library: Building reusable, well-tested components (like buttons, input fields, modals, and data tables) that everyone uses ensures visual consistency. Your resume mentions using Material-UI and Tailwind CSS, which are excellent tools for implementing this library effectively across various projects.
Documentation: Clear, accessible documentation (e.g., using Storybook) that provides usage guidelines, examples, and do's/don'ts.
Consistency in Behavior (Functionality & Standards):
Reusable Logic: The component library should encapsulate behavioral logic, such as form validation patterns or data fetching states, ensuring they behave the same everywhere.
Coding Standards & Review: Enforcing clear coding standards through automated linting tools and code reviews ensures consistent code quality and practices across teams.
Architectural Guidelines: Establishing clear architectural patterns (e.g., how to handle state management with Redux, how to integrate with APIs using GraphQL/REST) provides a consistent framework for all teams to follow.
Collaboration and Governance
Dedicated Guild or Working Group: Often, a dedicated group of engineers and designers owns and maintains the design system and component library, reviewing contributions from other teams and ensuring quality control.
Knowledge Sharing: Regular syncs or "guild" meetings to discuss updates, challenges, and new standards foster cross-team alignment.
Answer:
Consistency is primarily maintained through a centralized Design System and shared Component Library, reinforced by clear documentation and regular code reviews that enforce established coding standards.`,
    code: ``,
  },
  {
    qID: 19,
    question: "Describe a time you successfully refactored a risky legacy part of an application without stopping ongoing feature delivery. How did you ensure safety?",
    answer: `Here is a structured answer for the question: "Describe a time you successfully refactored a risky legacy part of an application without stopping ongoing feature delivery. How did you ensure safety?"
Refactoring a Risky Legacy System: Sample Answer
Situation:
In a previous role at DXC Technology, we had a critical cargo management and booking application built on a legacy stack of AngularJS and jQuery. This codebase was a significant technical debt burden: it was hard to maintain, difficult to add new features to, and highly prone to bugs. Feature delivery was slow because every change was risky.
Task:
I was tasked with migrating this legacy application to a modern React.js based platform without disrupting the ongoing business operations or stopping new feature development that was already in the pipeline.
Action:
The core of my approach was a strategy of incremental migration and a robust safety net of testing.
Incremental Migration: Instead of a risky "big bang" rewrite, we used a micro-frontend architecture approach (mentioned in your resume). We started by identifying isolated modules (like the "booking modules") and rebuilt them from scratch in React. We then used a "strangler fig pattern" approach, serving the new React app for those specific routes while the rest of the application remained in the legacy stack.
Ensuring Safety (Testing Strategy): Safety was our top priority:
Comprehensive Test Coverage: Before touching any code, we ensured we had extensive automated end-to-end (E2E) tests covering the existing legacy functionality. This gave us a safety net to immediately detect regressions.
Unit & Integration Tests: As we built the new React modules, we implemented robust unit and integration testing strategies (using Jest and React Testing Library, as noted on your resume), achieving high test coverage for the new code.
Feature Flags & Dark Launching: We used feature flags to release the new functionality to internal users first (dark launch) before exposing it to all customers. This allowed us to monitor for any production defects efficiently without impacting the main user base.
Result:
We successfully migrated the core application modules to React.js without any major production outages or disruption to the ongoing feature delivery schedule. The new architecture was significantly more stable and performant, allowing the team to address QA, UAT, and production defects more efficiently moving forward.
Answer:
I successfully migrated a legacy application using an incremental migration strategy combined with a robust safety net of comprehensive end-to-end tests, feature flags, and high unit and integration test coverage for all new modules.`,
    code: ``,
  },
  {
    qID: 20,
    question: "How do you balance the need for short-term delivery pressure against ensuring the long-term technical health (managing technical debt) of the codebase?",
    answer: `Balancing delivery pressure and technical health is a core responsibility of a senior IC engineer, and my approach is centered on visibility, data-driven decisions, and incremental change.
Balancing Delivery Pressure and Technical Debt: Sample Answer
Situation:
In a previous project, we were under immense pressure to deliver a set of new features to meet a critical market launch deadline. Simultaneously, our engineering team was struggling with an aging codebase that had a lot of hidden technical debt, leading to slow development times and increased bug frequency in critical areas.
Task:
My task was to manage expectations and ensure we could meet the short-term deadline while also addressing the most critical technical debt issues to prevent the project from becoming unmaintainable immediately after launch.
Action:
I approached this by making the invisible visible and prioritizing strategically.
Visibility & Quantification: I worked with the team to identify and quantify the highest-risk areas of technical debt. I highlighted specific instances where the debt directly impacted the current feature development timeline (e.g., "This feature will take 3 days in the current codebase vs. 1 day if we do a 1-day refactor first").
Data-Driven Prioritization: I presented these findings to the product and project management teams. We agreed to allocate a small percentage (around 15-20%) of each sprint to "engineering health" tasks. This wasn't a large, multi-week refactor but small, incremental improvements.
Incremental Refactoring: We used the "boy scout rule" ("Always leave the campground cleaner than you found it"). Engineers were empowered to fix small pieces of debt while working on a related feature. We also used the agreed-upon 20% time to tackle the highest-impact debt items, such as improving core API integrations or enhancing UI performance. Your resume mentions enhancing UI/UX and reducing technical debt through modernization initiatives, which is a great example of this in action.
Result:
We successfully met our market launch deadline, and we did so with a much healthier codebase than we would have otherwise had. By proactively communicating and allocating specific time for technical debt, we maintained velocity while improving the developer experience and reducing the frequency of post-launch bugs.
Answer:
I balance the need by making technical debt visible and quantifiable to stakeholders, allocating a consistent percentage of each sprint to incremental refactoring, and using the "boy scout rule" to improve code health while delivering features.
`,
    code: ``,
  },
  {
    qID:21,
    question:`project`,
    answer:`Our current project is a Configurable Form Engine used to build complex enterprise forms without rewriting UI code every time. 
The earlier version was built in Angular, and we migrated it to React using a metadata-driven approach. 
Forms are driven by configuration, which controls validations, field visibility, and workflows. 
This significantly improved maintainability and reduced development time while allowing teams to focus on core business features instead of repetitive UI work.`
  },
  {
    qID:22,
    question:`Webpack`,
    answer:`Webpack is a dependency graph builder + bundler.
    
    It:

Starts from entry file(s)
Follows import / require
Builds a dependency graph
Transforms files via loaders
Emits optimized bundles via plugins

Key concepts to master:

Entry
Output
Dependency graph
Loaders vs Plugins (VERY important difference)
Build lifecycle (compile → emit → done)

Level 2: Configuration Fundamentals (hands-on)
entry
output
module.rules
resolve
mode
devtool
target

Level 3: Loaders (how code becomes bundle-able)
Loaders transform files before bundling.

Focus on:

Loader order (right → left, bottom → top)
Common loaders:
babel-loader
ts-loader
css-loader
style-loader
sass-loader

How loaders receive and return code
🔥 Power move:
Write a custom loader (even a simple one)
Example: replace text, inject console.log, etc.

📌 Goal: You understand why a loader breaks, not just how to fix it.

Level 4: Plugins (this is where mastery starts)

Plugins interact with Webpack internals.
Learn:

Plugin lifecycle hooks
Compiler vs Compilation
emit, done, afterCompile
Popular plugins:
HtmlWebpackPlugin
MiniCssExtractPlugin
DefinePlugin
CleanWebpackPlugin

🔥 Power move:

Write a simple custom plugin
Example: log build time
Example: modify output files

📌 Goal: Understand when plugins run and what they can touch.

Level 5: Optimization & Performance (senior-level skill)

This is what separates “user” from “master”.

Learn deeply:

mode: production vs development
Tree shaking (ESM only!)
Code splitting
  import()
  splitChunks
Caching strategies
  contenthash
  long-term caching
Bundle analysis
  webpack-bundle-analyzer

Exercises:
Reduce bundle size by 30–50%
Turn one huge bundle into lazy-loaded chunks
Optimize rebuild speed

📌 Goal: You know why the bundle is big and how to fix it.

Level 6: Dev Experience & Tooling

Make Webpack pleasant to work with.

Learn:

webpack-dev-server
HMR (Hot Module Replacement)
Source maps (cheap vs eval vs hidden)
Environment configs
  webpack.common.js
  webpack.dev.js
  webpack.prod.js

📌 Goal: Fast reloads, clean builds, zero mystery.

Level 7: Advanced & Modern Webpack

Now you’re playing at expert level.

Focus on:

Module Federation (micro-frontends)
Webpack 5 caching (filesystem cache)
Monorepos
Dynamic public paths
SSR + Webpack
Handling legacy browsers

🔥 Power move:

Build two apps sharing code via Module Federation
Migrate Webpack 4 → 5 manually

📌 Goal: You can design build architecture, not just config files.

How to ACTUALLY master it (most important advice)

Do not:
❌ Memorize configs
❌ Blindly copy boilerplates
❌ Tie learning only to React/Vue

Do:
✅ Read Webpack error messages carefully
✅ Break builds on purpose, then fix them
✅ Build small demos:
      pure JS app
      CSS-heavy app
      image-heavy app
      micro-frontend demo
`
  },
   {
    qID:23,
    question:`10 Year React Developer – Expected Skill Matrix`,
    answer:`1️⃣ React Mastery (Surface Knowledge नहीं चलेगा)

You should know:

Core Deep Concepts:

Reconciliation algorithm

Fiber architecture basics

Rendering phases

Concurrent features

Strict mode behavior

Suspense & lazy loading

Error boundaries

Hooks Advanced:

useEffect lifecycle edge cases

useMemo vs useCallback difference

Custom hooks abstraction patterns

Avoiding stale closures

👉 Explanation level: You must explain why, not just how.

2️⃣ Architecture Level Thinking

At 10 years, expected:

Feature-based folder structure

Scalable state design

Domain driven components

Reusable component library

API layer abstraction

Role-based routing

Code splitting strategy

Micro-frontend understanding

If company is large (finance, IoT, logistics):

Real-time dashboards

Handling large data sets

WebSocket handling

3️⃣ Performance Optimization (Very Important in Bangalore)

You should confidently talk about:

Re-render debugging

React DevTools Profiler

Virtualization (large lists)

Memoization strategies

Bundle size optimization

Lighthouse metrics

They may ask:

App slow ho gaya, what will you do?

You must answer in structured step-by-step way.

4️⃣ JavaScript Strong Foundation

Bangalore interviews check JS depth heavily.

You must know:

Closure

Event loop

Microtask vs Macrotask

Promise chain behavior

Hoisting

Prototype inheritance

This binding

Debounce & throttle implementation

5️⃣ TypeScript (Now Expected)

At 10 years level:

Generics

Utility types (Pick, Omit, Partial, Record)

Type inference

Interface vs Type

Strict mode benefits

Many companies won’t consider Senior React without TS now.

6️⃣ State Management Strategy

You should explain:

Redux Toolkit architecture

Middleware concept

Context limitations

Server state management (React Query / RTK Query)

Caching strategy

7️⃣ Testing (Senior Level Expected)

Jest

React Testing Library

Mocking APIs

Integration tests

Why not test implementation details

8️⃣ DevOps Awareness

Senior level expectation:

CI/CD basic understanding

Docker basics (optional but plus)

Environment-based builds

Versioning strategy

👑 10 Year Level Behaviour Expectation

At 10 years, interviewer assumes:

You can handle production bugs

You have faced real failures

You have led decisions

You can mentor

You understand trade-offs

They don’t want:
❌ “I only worked on tickets”
❌ “Backend did that, I don’t know”

They want:
✅ “I designed this”
✅ “I proposed this improvement”
✅ “I optimized performance by X%”

🧠 Typical Bangalore 10+ Year Questions

Design a scalable frontend architecture.

How to avoid unnecessary re-renders?

Explain reconciliation deeply.

How would you structure micro-frontend?

Tell me about a big production issue.

How do you handle conflicting requirements?

When not to use Redux?

How do you structure code review as lead?

Accessibility strategy?

How do you measure frontend performance?`,
    code:``
   }
];
