import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const NotFound = ({ title = "Page Not Found" }) => (
  <Box sx={{ p: 4, textAlign: "center" }}>
    <Typography variant="h4" gutterBottom>
      {title}
    </Typography>
    <Typography variant="body1" sx={{ mb: 3 }}>
      The page you are looking for does not exist or has moved.
    </Typography>
    <Button variant="contained" component={RouterLink} to="/">
      Go Home
    </Button>
  </Box>
);

export default NotFound;
