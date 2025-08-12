// routes.js
import React from "react";
import { Route } from "react-router-dom";
import menuData from "./menuData";

// Lazily load components by a consistent key (title or custom ID)
const componentMap = {
  home: React.lazy(() => import("./pages/Home")),
  tutorials: React.lazy(() => import("./pages/TutorialsPage")),
  "web development": React.lazy(() => import("./pages/WebDevelopmentPage")),
  seo: React.lazy(() => import("./pages/SEOPage")),
  "interview prep": React.lazy(() => import("./pages/InterviewPrep")),
};

// Recursively flatten menuData into a unique set of base paths
const extractUniquePaths = (items, seen = new Set()) => {
  for (const item of items) {
    const basePath = item.path.split("?")[0]; // remove query params
    seen.add(JSON.stringify({ path: basePath, title: item.title }));

    if (item.subItems) {
      extractUniquePaths(item.subItems, seen);
    }
  }
  return Array.from(seen).map((entry) => JSON.parse(entry));
};

// Generate <Route> elements from unique path list
const generateRoutes = () => {
  const uniqueItems = extractUniquePaths(menuData);

  return uniqueItems.map(({ path, title }) => {
    const key = title.toLowerCase();
    const Component =
      componentMap[key] || (() => <h1>{title} (Page Not Found)</h1>);

    if (path === "/") {
      return <Route index key="home" element={<Component />} />;
    }
    return <Route key={path} path={path} element={<Component />} />;
  });
};

export const appRoutes = generateRoutes();
