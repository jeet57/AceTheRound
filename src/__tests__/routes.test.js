import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import NotFound from "../pages/NotFound";
import routesApp from "../routes";

const renderRoutes = (initialPath) =>
  render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>{routesApp}</Routes>
    </MemoryRouter>
  );

test("unknown routes render the not-found page with a way home", () => {
  render(
    <MemoryRouter initialEntries={["/definitely/not/a/route"]}>
      <Routes>{routesApp}</Routes>
    </MemoryRouter>
  );
  expect(screen.getByText(/page not found/i)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /go home/i })).toHaveAttribute("href", "/");
});

test("routes render their pages on direct URL access", () => {
  const { unmount } = renderRoutes("/interview-prep");
  expect(screen.getByText(/interview prep/i)).toBeInTheDocument();
  unmount();
});

test("old dead routes (/services/*) now fall through to 404 instead of a blank page", () => {
  renderRoutes("/services/web");
  expect(screen.getByText(/page not found/i)).toBeInTheDocument();
});

test("standalone NotFound has a go-home link", () => {
  render(
    <MemoryRouter>
      <NotFound title="Custom" />
    </MemoryRouter>
  );
  expect(screen.getByText("Custom")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /go home/i })).toHaveAttribute("href", "/");
});
