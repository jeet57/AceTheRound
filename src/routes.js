import React from "react";
import { Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import Tutorials from "../pages/Tutorials";
import TutorialDetail from "../pages/TutorialDetail";
import InterviewPrep from "../pages/InterviewPrep";
import NotFound from "../pages/NotFound";

const appRoutes = (
  <>
    <Route path="/" element={<Home />} />
    <Route path="/tutorials" element={<Tutorials />} />
    <Route path="/tutorials/:id" element={<TutorialDetail />} />
    <Route path="/interview-prep" element={<InterviewPrep />} />
    <Route path="/index.html" element={<Navigate to="/" replace />} />
    <Route path="*" element={<NotFound />} />
  </>
);

export default appRoutes;
