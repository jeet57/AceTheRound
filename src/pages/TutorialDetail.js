import React from "react";
import { useParams } from "react-router-dom";
import { Container, Typography } from "@mui/material";

const tutorialContent = {
  dsa: "This is a detailed tutorial about Data Structures and Algorithms...",
  "system-design":
    "Learn the fundamentals of System Design including scalability...",
  dbms: "Understand the core concepts of Database Management Systems...",
};

const TutorialDetail = () => {
  const { id } = useParams();
  const content = tutorialContent[id];

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 4, mb: 2 }}>
        {id.replace("-", " ").toUpperCase()}
      </Typography>
      <Typography variant="body1">
        {content || "Tutorial not found."}
      </Typography>
    </Container>
  );
};

export default TutorialDetail;
