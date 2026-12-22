import React from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
} from "@mui/material";
import { Link } from "react-router-dom";

const tutorials = [
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    description:
      "Core data structures (arrays, linked lists, trees, graphs, hash maps) and the algorithms and complexity analysis you need for frontend and full-stack interviews.",
  },
  {
    id: "system-design",
    title: "System Design Basics",
    description:
      "Frontend-leaning system design: component architecture, state boundaries, caching layers, API design trade-offs, and scaling concerns for large applications.",
  },
  {
    id: "dbms",
    title: "Database Management Systems",
    description:
      "Relational fundamentals, indexing, transactions, and how frontend engineers interact with data layers through APIs and ORMs.",
  },
];

const Tutorials = () => {
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 900, mx: "auto" }}>
      <Typography variant="h4" sx={{ mt: 2, mb: 1, fontWeight: 700 }}>
        Tutorials
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Structured reading paths. Each tutorial breaks a topic into the concepts
        interviewers actually probe.
      </Typography>
      <List>
        {tutorials.map((tut) => (
          <Paper key={tut.id} elevation={1} sx={{ mb: 2, borderRadius: 2 }}>
            <ListItemButton component={Link} to={`/tutorials/${tut.id}`}>
              <ListItemText
                primary={tut.title}
                secondary={tut.description}
                primaryTypographyProps={{ fontWeight: 600 }}
              />
            </ListItemButton>
          </Paper>
        ))}
      </List>
    </Box>
  );
};

export default Tutorials;
