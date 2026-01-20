import React, { useState, useEffect, Suspense } from "react";
import { Link } from "react-router-dom";
import { Box, Paper, Typography } from "@mui/material";
import menuData from "../menuData";

// Lazy MUI icons
const CodeIcon = React.lazy(() => import("@mui/icons-material/Code"));
const StorageIcon = React.lazy(() => import("@mui/icons-material/Storage"));
const JavascriptIcon = React.lazy(() =>
  import("@mui/icons-material/Javascript")
);
const CssIcon = React.lazy(() => import("@mui/icons-material/Palette"));
const HtmlIcon = React.lazy(() => import("@mui/icons-material/Html"));
const GitHubIcon = React.lazy(() => import("@mui/icons-material/GitHub"));

// Custom React icon (fast, no need to lazy load)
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

// Map title → COMPONENT (not JSX)
const iconMap = {
  "Web Development": CodeIcon,
  SEO: StorageIcon,
  JavaScript: JavascriptIcon,
  Redux: CodeIcon,
  TypeScript: CodeIcon,
  Github: GitHubIcon,
  CSS: CssIcon,
  HTML: HtmlIcon,
  Coding: CodeIcon,
  "React JS": ReactIcon,
};

export default function Home() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return <Box sx={{ p: 3 }} />;
  }

  const colors = ["#f6f8fa", "#eaecef", "#e1e4e8", "#d1d5da", "#c6cbd1"];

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
              {(main.subItems || [main]).map((item, subIndex) => {
                const IconComponent =
                  iconMap[item.title] || CodeIcon;

                return (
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
                      }}
                    >
                      {IconComponent === ReactIcon ? (
                        <ReactIcon size={36} />
                      ) : (
                        <Suspense fallback={null}>
                          <IconComponent fontSize="large" />
                        </Suspense>
                      )}
                      {item.title}
                    </Paper>
                  </Link>
                );
              })}
            </Box>
          </Box>
        ))}
    </Box>
  );
}
