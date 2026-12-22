import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import TutorialDetail from "../TutorialDetail";
import Tutorials from "../Tutorials";

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/tutorials" element={<Tutorials />} />
        <Route path="/tutorials/:id" element={<TutorialDetail />} />
        <Route path="*" element={<div>fallback</div>} />
      </Routes>
    </MemoryRouter>
  );

test("tutorials index links to every detail page", () => {
  renderAt("/tutorials");
  ["Data Structures & Algorithms", "System Design Basics", "Database Management Systems"].forEach(
    (title) => {
      expect(screen.getByRole("link", { name: new RegExp(title, "i") })).toBeInTheDocument();
    }
  );
});

test("renders full content for a valid tutorial", () => {
  renderAt("/tutorials/dsa");
  expect(screen.getByText(/Data Structures & Algorithms/i)).toBeInTheDocument();
  expect(screen.getByText(/Why this matters in interviews/i)).toBeInTheDocument();
});

test("shows a not-found state for an unknown tutorial id", () => {
  renderAt("/tutorials/nope");
  expect(screen.getByText(/tutorial not found/i)).toBeInTheDocument();
});
