import React from "react";
import { Link } from "react-router-dom";
import { Box, Paper, Typography } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import HtmlIcon from "@mui/icons-material/Html";
import CssIcon from "@mui/icons-material/Palette";
import JavascriptIcon from "@mui/icons-material/Javascript";
import StorageIcon from "@mui/icons-material/Storage";
import GitHubIcon from "@mui/icons-material/GitHub";
import menuData from "../menuData";

export const ReactIcon = ({ size = 40, color = "#61DAFB" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="-11.5 -10.23174 23 20.46348"
    width={size}
    height={size}
  >
    <circle r="2.05" fill={color} />
    <g stroke={color} fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const iconMap = {
  "Web Development": <CodeIcon fontSize="large" />,
  SEO: <StorageIcon fontSize="large" />,
  "React JS": <ReactIcon size={36} />,
  JavaScript: <JavascriptIcon fontSize="large" />,
  Redux: <CodeIcon fontSize="large" />,
  TypeScript: <CodeIcon fontSize="large" />,
  Github: <GitHubIcon fontSize="large" />,
  CSS: <CssIcon fontSize="large" />,
  HTML: <HtmlIcon fontSize="large" />,
  Coding: <CodeIcon fontSize="large" />,
};

export default function Home() {
  // CodeBlock-inspired color palette
  const colors = [
    "#f6f8fa", // light code background
    "#eaecef", // output background
    "#e1e4e8", // header bg in CodeBlock
    "#d1d5da", // subtle darker gray
    "#c6cbd1", // even darker for variety
  ];

  return (
    <Box sx={{ p: 3, minHeight: "100vh" }}>
      {menuData
        .filter((main) => main.path !== "/")
        .map((main) => (
          <Box key={main.title} sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
              <Link
                to={main.path}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                {main.title}
              </Link>
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 2,
              }}
            >
              {(main.subItems || [main]).map((item, subIndex) => (
                <Link
                  key={item.title}
                  to={item.path}
                  style={{ textDecoration: "none" }}
                >
                  <Paper
                    elevation={2}
                    sx={{
                      height: 150,
                      bgcolor: colors[subIndex % colors.length],
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 2,
                      fontWeight: "bold",
                      fontSize: "1.25rem",
                      color: "#000",
                      textAlign: "center",
                      transition: "transform 0.2s ease, box-shadow 0.2s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: 4,
                      },
                    }}
                  >
                    {iconMap[item.title] || <CodeIcon fontSize="large" />}
                    {item.title}
                  </Paper>
                </Link>
              ))}
            </Box>
          </Box>
        ))}
    </Box>
  );
}
