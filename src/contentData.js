import { javascriptQuestions } from "./pages/javascriptQuestions";
import { reactQuestions } from "./pages/reactQuestions";
import { reduxQuestions } from "./pages/reduxQuestions";
import { typescriptQuestions } from "./pages/typescriptQuestions";
import { githubQuestions } from "./pages/githubQuestions";
import { htmlQuestions } from "./pages/htmlQuestions";
import { cssQuestions } from "./pages/cssQuestions";
import { codingQuestions } from "./pages/codingQuestions";
import { miscellaneousQuestions } from "./pages/miscellaneousQuestions";
import { OtherQuestions } from "./pages/OtherQuestions";


export const contentMap = {
  react: {
    title: "React JS",
    description: "React is a JavaScript library for building user interfaces.",
    content: reactQuestions,
  },
  javascript: {
    title: "JavaScript",
    description:
      "JavaScript is a versatile scripting language used on the web.",
    content: javascriptQuestions,
  },
  redux: {
    title: "Redux",
    description: "Redux is a state management library for JavaScript apps.",
    content: reduxQuestions,
  },
  typescript: {
    title: "TypeScript",
    description: "TypeScript is a typed superset of JavaScript.",
    content: typescriptQuestions,
  },
  github: {
    title: "GitHub",
    description: "GitHub is a platform for hosting and collaborating on code.",
    content: githubQuestions,
  },
  css: {
    title: "CSS",
    description: "CSS is used to style HTML content.",
    content: cssQuestions,
  },
  html: {
    title: "HTML",
    description: "HTML defines the structure of web pages.",
    content: htmlQuestions,
  },
  coding: {
    title: "Coding",
    description: "General coding questions for interview preparation.",
    content: codingQuestions,
  },
  miscellaneous: {
    title: "Miscellaneous",
    description: "General Question Answers",
    content: miscellaneousQuestions,
  },
  other: {
    title: "Other",
    description: "General Question Answers",
    content: OtherQuestions,
  }
};

