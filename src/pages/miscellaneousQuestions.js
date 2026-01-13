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
    question: "",
    answer: ``,
    code: ``,
  },
  {
    qID: 15,
    question: "",
    answer: ``,
    code: ``,
  },
];
