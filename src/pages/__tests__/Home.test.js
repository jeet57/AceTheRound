import React from "react";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";
import { contentMap } from "../contentData";

const renderHome = () =>
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

test("renders the application identity", () => {
  renderHome();
  expect(screen.getByRole("heading", { level: 1, name: /acetheround/i })).toBeInTheDocument();
});

test("shows every interview prep topic with a question count", () => {
  renderHome();
  Object.entries(contentMap).forEach(([key, topic]) => {
    const link = screen.getByRole("link", { name: new RegExp(topic.title, "i") });
    expect(link).toHaveAttribute("href", `/interview-prep?topic=${key}`);
  });
  const reactCount = contentMap.react.content.length;
  expect(
    screen.getByText(new RegExp(`${reactCount} questions?`, "i"))
  ).toBeInTheDocument();
});

test("does not link to topics that no longer exist", () => {
  renderHome();
  expect(screen.queryByRole("link", { name: /other/i })).not.toBeInTheDocument();
  const allLinks = screen.getAllByRole("link").map((l) => l.getAttribute("href"));
  allLinks.forEach((href) => {
    expect(href).toMatch(/^\/(interview-prep\?topic=[a-z]+|tutorials(\/[a-z-]+)?)$/);
  });
});

test("interview prep section heading links to the prep page", () => {
  renderHome();
  const heading = screen.getByRole("heading", { name: /interview prep/i });
  expect(heading.closest("a")).toHaveAttribute("href", "/interview-prep");
});

test("renders tutorial cards that point at real detail routes", () => {
  renderHome();
  ["Data Structures & Algorithms", "System Design Basics", "Database Management Systems"].forEach(
    (title) => {
      const link = screen.getByRole("link", { name: new RegExp(title, "i") });
      expect(link.getAttribute("href")).toMatch(/^\/tutorials\//);
    }
  );
});

test("topic links within the prep section use query strings", () => {
  renderHome();
  const jsLink = screen.getByRole("link", { name: /javascript/i });
  expect(jsLink).toHaveAttribute("href", "/interview-prep?topic=javascript");
});
