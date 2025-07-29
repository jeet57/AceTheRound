import React from "react";
import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Link } from "react-router-dom";

const tutorials = [
  { id: "dsa", title: "Data Structures & Algorithms" },
  { id: "system-design", title: "System Design Basics" },
  { id: "dbms", title: "Database Management Systems" },
];

const Tutorials = () => {
  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 4, mb: 2 }}>
        Tutorials
      </Typography>
      <List>
        {tutorials.map((tut) => (
          <ListItem
            key={tut.id}
            button
            component={Link}
            to={`/tutorials/${tut.id}`}
          >
            <ListItemText primary={tut.title} />
          </ListItem>
        ))}
      </List>
    </Container>
  );
};

export default Tutorials;
