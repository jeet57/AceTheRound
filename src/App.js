import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import menuData from "./menuData";
import InterviewPrepPage from "./pages/InterviewPrep";

// Dummy renderer (replace with real components later)
const Page = ({ title }) => <h2>{title} Page</h2>;

// Route generator (skip duplicate /interview-prep subroutes)
const generateRoutes = (menu) =>
  menu.flatMap((item) => {
    // Avoid generating duplicate /interview-prep routes for subItems
    if (item.subItems && item.path === "/interview-prep") {
      return []; // Skip; handle with dedicated InterviewPrepPage route
    }

    if (item.subItems) {
      return item.subItems.map((sub) => (
        <Route
          key={sub.path}
          path={sub.path}
          element={<Page title={sub.title} />}
        />
      ));
    }

    return (
      <Route
        key={item.path}
        path={item.path}
        element={<Page title={item.title} />}
      />
    );
  });

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Dynamically generated routes */}
        {generateRoutes(menuData)}

        {/* Dedicated handler for interview-prep */}
        <Route path="/interview-prep" element={<InterviewPrepPage />} />
      </Routes>
    </Router>
  );
}

export default App;
