import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import InterviewPrep from "../InterviewPrep";
import { contentMap } from "../../contentData";
import { buildProgressKey, resetTopicProgress } from "../../progress";

const renderPrep = (url) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/interview-prep" element={<InterviewPrep />} />
        <Route path="*" element={<div>fallback</div>} />
      </Routes>
    </MemoryRouter>
  );

beforeEach(() => {
  localStorage.clear();
});

test("with no topic query it lists all available topics", () => {
  renderPrep("/interview-prep");
  Object.values(contentMap).forEach((topic) => {
    expect(screen.getByText(topic.title)).toBeInTheDocument();
  });
});

test("renders questions for a valid topic, paginated", () => {
  renderPrep("/interview-prep?topic=react");
  expect(screen.getByText(/Question 1:/i)).toBeInTheDocument();
  expect(screen.getByText(/Answer 1:/i)).toBeInTheDocument();
  expect(screen.getByRole("navigation")).toBeInTheDocument(); // pagination
});

test("shows a not-found state for an unknown topic", () => {
  renderPrep("/interview-prep?topic=doesnotexist");
  expect(screen.getByText(/topic not found/i)).toBeInTheDocument();
});

test("filters questions by search text", async () => {
  const user = userEvent.setup();
  renderPrep("/interview-prep?topic=javascript");
  const topic = contentMap.javascript;
  const firstQ = topic.content[0].question;

  await user.type(screen.getByLabelText(/search questions/i), firstQ.slice(0, 12));
  expect(screen.getAllByText(/Question 1:/i).length).toBeGreaterThan(0);
  expect(screen.queryByText(/Question 2:/i)).not.toBeInTheDocument();
});

test("shows the empty state when search matches nothing", async () => {
  const user = userEvent.setup();
  renderPrep("/interview-prep?topic=react");
  await user.type(screen.getByLabelText(/search questions/i), "zzzz-no-match-zzzz");
  expect(
    screen.getByText(/no questions match your filters/i)
  ).toBeInTheDocument();
});

test("bookmarking and completing persist to localStorage", async () => {
  const user = userEvent.setup();
  renderPrep("/interview-prep?topic=css");
  await user.click(screen.getAllByRole("button", { name: /bookmark question/i })[0]);
  await user.click(screen.getAllByRole("button", { name: /mark as completed/i })[0]);

  const stored = JSON.parse(localStorage.getItem("acetheround.progress.v1"));
  const key = buildProgressKey("css", contentMap.css.content[0].qID);
  expect(stored[key]).toMatchObject({ bookmarked: true, completed: true });
});

test("reset progress clears the topic but keeps other topics", async () => {
  const user = userEvent.setup();
  const seed = {
    [buildProgressKey("react", 1)]: { completed: true, bookmarked: false },
    [buildProgressKey("css", 1)]: { completed: true, bookmarked: true },
  };
  localStorage.setItem("acetheround.progress.v1", JSON.stringify(seed));

  renderPrep("/interview-prep?topic=react");
  await user.click(screen.getByRole("button", { name: /reset progress/i }));

  const stored = JSON.parse(localStorage.getItem("acetheround.progress.v1"));
  expect(stored[buildProgressKey("react", 1)]).toBeUndefined();
  expect(stored[buildProgressKey("css", 1)]).toEqual({ completed: true, bookmarked: true });
});

test("resetTopicProgress only removes the given topic", () => {
  const seed = {
    [buildProgressKey("react", 1)]: { completed: true },
    [buildProgressKey("css", 1)]: { bookmarked: true },
  };
  const next = resetTopicProgress(seed, "react");
  expect(Object.keys(next)).toEqual([buildProgressKey("css", 1)]);
});

test("bookmarked filter shows only bookmarked questions", async () => {
  const user = userEvent.setup();
  localStorage.setItem(
    "acetheround.progress.v1",
    JSON.stringify({ [buildProgressKey("css", 999)]: { bookmarked: true } })
  );
  renderPrep("/interview-prep?topic=css");
  await user.click(screen.getByRole("button", { name: /bookmarked only/i }));
  expect(screen.queryByText(/Question 1:/i)).not.toBeInTheDocument();
});
