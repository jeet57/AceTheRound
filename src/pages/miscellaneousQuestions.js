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
    answer: ``,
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
    question: "",
    answer: ``,
    code: ``,
  },
  {
    qID: 7,
    question: "",
    answer: ``,
    code: ``,
  },
  {
    qID: 8,
    question: "",
    answer: ``,
    code: ``,
  },
  {
    qID: 9,
    question: "",
    answer: ``,
    code: ``,
  },
  {
    qID: 10,
    question: "",
    answer: ``,
    code: ``,
  },
];
