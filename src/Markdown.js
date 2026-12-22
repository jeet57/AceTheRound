import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Renders trusted, repo-authored markdown. rehype-raw is intentionally NOT
// used so raw HTML in content is escaped rather than executed.
const Markdown = ({ children }) => (
  <ReactMarkdown remarkPlugins={[remarkGfm]}>{children || ""}</ReactMarkdown>
);

export default Markdown;
