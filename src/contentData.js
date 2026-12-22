import { javascriptQuestions } from "./pages/javascriptQuestions";
import { reactQuestions } from "./pages/reactQuestions";
import { reduxQuestions } from "./pages/reduxQuestions";
import { typescriptQuestions } from "./pages/typescriptQuestions";
import { githubQuestions } from "./pages/githubQuestions";
import { htmlQuestions } from "./pages/htmlQuestions";
import { cssQuestions } from "./pages/cssQuestions";
import { codingQuestions } from "./pages/codingQuestions";
import { miscellaneousQuestions } from "./pages/miscellaneousQuestions";

export const contentMap = {
  react: {
    title: "React JS",
    description:
      "React is a JavaScript library for building user interfaces. Hooks, reconciliation, performance, and ecosystem questions for mid-to-senior roles.",
    content: reactQuestions,
  },
  javascript: {
    title: "JavaScript",
    description:
      "JavaScript is a versatile scripting language used on the web. Closures, the event loop, prototypes, and language internals.",
    content: javascriptQuestions,
  },
  redux: {
    title: "Redux",
    description:
      "Redux is a state management library for JavaScript apps. Modern Redux Toolkit patterns, middleware, and when not to use Redux.",
    content: reduxQuestions,
  },
  typescript: {
    title: "TypeScript",
    description:
      "TypeScript is a typed superset of JavaScript. Generics, utility types, and typing React components.",
    content: typescriptQuestions,
  },
  github: {
    title: "GitHub",
    description:
      "GitHub is a platform for hosting and collaborating on code. Workflows, pull requests, and collaboration questions.",
    content: githubQuestions,
  },
  css: {
    title: "CSS",
    description:
      "CSS is used to style HTML content. Layout systems, specificity, and responsive design questions.",
    content: cssQuestions,
  },
  html: {
    title: "HTML",
    description:
      "HTML defines the structure of web pages. Semantics, accessibility, and document structure questions.",
    content: htmlQuestions,
  },
  coding: {
    title: "Coding",
    description:
      "General coding questions for interview preparation. Hands-on problems with working solutions.",
    content: codingQuestions,
  },
  miscellaneous: {
    title: "Miscellaneous",
    description:
      "Behavioral, architecture, and tooling questions for senior and lead frontend roles.",
    content: miscellaneousQuestions,
  },
};
