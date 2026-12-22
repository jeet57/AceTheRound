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
  const brand = screen.getByRole("link", { name: "AceTheRound" });
  expect(brand).toHaveAttribute("href", "/");
});

test("renders the three top-level menu items", () => {
  renderNav("/");
  ["Home", "Tutorials", "Interview Prep"].forEach((label) => {
    expect(screen.getAllByText(label).length).toBeGreaterThan(0);
  });
});

test("no menu item links to a dead route (regression: /services/*)", () => {
  renderNav("/");
  screen.queryAllByRole("link").forEach((link) => {
    expect(link.getAttribute("href")).not.toMatch(/\/services\//);
  });
});


