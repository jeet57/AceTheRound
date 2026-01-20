import React from "react";
import { Route } from "react-router-dom";
import menuData from "./menuData";

const componentMap = {
  home: React.lazy(() => import("./pages/Home")),
  tutorials: React.lazy(() => import("./pages/Tutorials")),
  "interview prep": React.lazy(() => import("./pages/InterviewPrep")),
};

const NotFound = ({ title }) => (
  <h1>{title} (Page Not Found)</h1>
);

const extractUniquePaths = (items, seen = new Set()) => {
  for (const item of items) {
    const basePath = item.path.split("?")[0];
    seen.add(JSON.stringify({ path: basePath, title: item.title }));

    if (item.subItems) {
      extractUniquePaths(item.subItems, seen);
    }
  }
  return Array.from(seen).map((e) => JSON.parse(e));
};

const withSuspense = (Component) => (
  <React.Suspense fallback={<div>Loading...</div>}>
    <Component />
  </React.Suspense>
);

export const appRoutes = extractUniquePaths(menuData).map(
  ({ path, title }) => {
    const key = title.toLowerCase();
    const Component = componentMap[key];

    if (path === "/") {
      return (
        <Route
          index
          key="home"
          element={
            Component
              ? withSuspense(Component)
              : <NotFound title={title} />
          }
        />
      );
    }

    return (
      <Route
        key={path}
        path={path}
        element={
          Component
            ? withSuspense(Component)
            : <NotFound title={title} />
        }
      />
    );
  }
);
