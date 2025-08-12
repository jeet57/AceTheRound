import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes } from "react-router-dom";
import { appRoutes } from "./routes";
import Navbar from "./Navbar";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>{appRoutes}</Routes>
      </Suspense>
    </Router>
  );
}
