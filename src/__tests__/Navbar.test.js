import React from "react";
import { render, screen } from "@testing-library/react";
import Navbar from "../Navbar";
import { MemoryRouter, Routes, Route, useLocation } from "react-router-dom";

const LocationProbe = () => {
  const loc = useLocation();
  return <div data-testid="loc">{loc.pathname}</div>;
};

const renderNav = (initialPath = "/") =>
  render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Navbar />
      <Routes>
        <Route path="*" element={<LocationProbe />} />
      </Routes>
    </MemoryRouter>
  );

test("renders branding link to home", () => {
  renderNav("/");
  const brand = screen.getByText("AceTheRound");
  expect(brand.closest("a")).toHaveAttribute("href", "/");
});

test("renders the three top-level menu items", () => {
  renderNav("/");
  ["Home", "Tutorials", "Interview Prep"].forEach((label) => {
    expect(screen.getAllByText(label).length).toBeGreaterThan(0);
  });
});

test("interview prep subitems link to query-string topics", () => {
  renderNav("/");
  const reactLink = screen
    .getAllByText("React JS")
    .map((el) => el.closest("a"))
    .find(Boolean);
  expect(reactLink).toHaveAttribute("href", "/interview-prep?topic=react");
});

test("no menu item links to a dead route", () => {
  renderNav("/");
  screen.getAllByRole("link").forEach((link) => {
    const href = link.getAttribute("href");
    expect(href).not.toMatch(/\/services\//);
  });
});
