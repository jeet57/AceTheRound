import React from "react";
import { useParams, Link } from "react-router-dom";
import { Box, Typography, Button, Paper, Divider } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const tutorialContent = {
  dsa: {
    title: "Data Structures & Algorithms",
    sections: [
      {
        heading: "Why this matters in interviews",
        body: "Interviewers use data structure questions to test how you translate a vague problem into a concrete model. The language matters less than your ability to state trade-offs: which structure you picked, why, and what it costs in time and memory.",
      },
      {
        heading: "Core structures to master",
        body: "Arrays and strings (indexing, two-pointer patterns), hash maps (O(1) average lookup, the workhorse of most solutions), stacks and queues (undo history, BFS traversal), linked lists (pointer manipulation), trees (DOM is a tree; traversal order matters), and graphs (dependency graphs, module resolution).",
      },
      {
        heading: "Complexity in practice",
        body: "State complexity as O(n) time / O(n) space and justify it. Interviewers penalize hand-waving: if your solution sorts first, say it is O(n log n) and note that the sort dominates for large inputs.",
      },
      {
        heading: "A repeatable approach",
        body: "1) Restate the problem and constraints. 2) Work through one example by hand. 3) State a brute-force solution and its complexity. 4) Improve it (usually with a hash map or two-pointer technique). 5) Write the solution, then test edge cases: empty input, one element, duplicates, maximum size.",
      },
      {
        heading: "Common mistakes",
        body: "Jumping to code before stating an approach, ignoring edge cases until the interviewer asks, claiming O(1) space when building an auxiliary object, and not verifying the solution against the original example.",
      },
    ],
  },
  "system-design": {
    title: "System Design Basics",
    sections: [
      {
        heading: "What frontend system design actually tests",
        body: "Not distributed systems trivia, but whether you can structure a large application: where state lives, how components compose, how data flows, and what breaks at scale (bundle size, re-render storms, cache invalidation).",
      },
      {
        heading: "State boundaries",
        body: "Server state (data fetched from APIs) and client state (UI interactions) are different problems. Server state needs caching, invalidation, and retry semantics. Client state often needs nothing more than local component state plus a few contexts. Naming this distinction explicitly is a senior-level signal.",
      },
      {
        heading: "Component architecture",
        body: "Prefer feature-based structure over type-based structure (group by feature, not by 'components/hooks/utils'). Keep components either presentation-heavy or behavior-heavy, not both. Extract shared logic into hooks, not base classes.",
      },
      {
        heading: "Performance at scale",
        body: "Bundle size (code splitting, tree shaking), rendering cost (memoization, virtualization for long lists), and data cost (pagination, debounced search, optimistic updates). Quantify each: 'we cut initial bundle by 40% by splitting route-level chunks.'",
      },
      {
        heading: "Trade-offs to state out loud",
        body: "Every design choice gives something up. Redux gives predictable state at the cost of boilerplate. A single-page app gives instant navigation at the cost of bundle weight and SEO work. Naming the trade-off, not just the choice, is what interviewers score.",
      },
    ],
  },
  dbms: {
    title: "Database Management Systems",
    sections: [
      {
        heading: "Relational fundamentals",
        body: "Tables, rows, primary and foreign keys, and normalization (avoiding duplicate data). Most frontend engineers can skip normalization theory but must understand joins: you will debug API responses built from them.",
      },
      {
        heading: "Indexing",
        body: "An index is a lookup structure (usually a B-tree) that makes reads on a column fast at the cost of slower writes and extra storage. Queries filtering or joining on an indexed column avoid full table scans; that is why a missing index is the most common 'the API is slow' root cause.",
      },
      {
        heading: "Transactions and ACID",
        body: "A transaction groups writes so they either all succeed or all fail (atomicity). ACID (Atomicity, Consistency, Isolation, Durability) is why a failed payment does not leave an order half-created.",
      },
      {
        heading: "What this means for frontend work",
        body: "API latency, pagination shapes (offset vs cursor), and error semantics (409 conflict vs 404 missing) all originate in the data layer. Understanding this lets you design UIs that fail gracefully instead of freezing on unbounded lists.",
      },
    ],
  },
};

const TutorialDetail = () => {
  const { id } = useParams();
  const tutorial = tutorialContent[id];

  if (!tutorial) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h5" gutterBottom>
          Tutorial not found
        </Typography>
        <Button
          variant="contained"
          component={Link}
          to="/tutorials"
          sx={{ mt: 2 }}
          startIcon={<ArrowBackIcon />}
        >
          All Tutorials
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 800, mx: "auto" }}>
      <Button
        component={Link}
        to="/tutorials"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2 }}
      >
        All Tutorials
      </Button>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        {tutorial.title}
      </Typography>
      {tutorial.sections.map((section, i) => (
        <Paper key={section.heading} elevation={0} sx={{ mb: 3, p: 0 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            {i + 1}. {section.heading}
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
            {section.body}
          </Typography>
          {i < tutorial.sections.length - 1 && <Divider sx={{ mt: 3 }} />}
        </Paper>
      ))}
    </Box>
  );
};

export default TutorialDetail;
