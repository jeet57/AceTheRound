import React from "react";
import { Container, Typography, Box } from "@mui/material";

const Home = () => {
  return (
    <Container>
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" gutterBottom>
          Welcome to AceTheRound
        </Typography>
        <Typography variant="h6">
          Master your interviews with top-notch tutorials and real-world
          guidance.
        </Typography>
      </Box>
    </Container>
  );
};

export default Home;
