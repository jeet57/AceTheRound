import React from "react";
import { Box, Paper, Typography, Chip } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import CssIcon from "@mui/icons-material/Palette";
import JavascriptIcon from "@mui/icons-material/Javascript";
import GitHubIcon from "@mui/icons-material/GitHub";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import QuizIcon from "@mui/icons-material/Quiz";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import DescriptionIcon from "@mui/icons-material/Description";
import TerminalIcon from "@mui/icons-material/Terminal";
import AppLink from "../AppLink";
import menuData from "../menuData";
import { contentMap } from "../contentData";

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
  "React JS": <ReactIcon size={36} />,
  JavaScript: <JavascriptIcon fontSize="large" />,
  Redux: <MenuBookIcon fontSize="large" />,
  TypeScript: <CodeIcon fontSize="large" />,
  Github: <GitHubIcon fontSize="large" />,
  CSS: <CssIcon fontSize="large" />,
  HTML: <CodeIcon fontSize="large" />,
  Coding: <TerminalIcon fontSize="large" />,
  Miscellaneous: <HelpOutlineIcon fontSize="large" />,
  Other: <DescriptionIcon fontSize="large" />,
};

const sectionMeta = {
  "Interview Prep": {
    description: "Topic-wise question banks for frontend interviews.",
    icon: <QuizIcon fontSize="small" sx={{ mr: 1, verticalAlign: "bottom" }} />,
  },
  Tutorials: {
    description: "Guided reading on core engineering topics.",
    icon: <MenuBookIcon fontSize="small" sx={{ mr: 1, verticalAlign: "bottom" }} />,
  },
};

export default function Home() {
  const sections = menuData.filter((main) => main.path !== "/");

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1200, mx: "auto" }}>
      <Box sx={{ textAlign: "center", py: { xs: 4, md: 6 } }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "2rem", md: "3rem" } }}
        >
          AceTheRound
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
          Interview preparation and learning for frontend engineers.
        </Typography>
      </Box>

      {sections.map((main) => {
        const meta = sectionMeta[main.title] || {};
        return (
          <Box key={main.title} sx={{ mb: 6 }}>
            <Typography
              variant="h5"
              sx={{ mb: 0.5, fontWeight: 700 }}
              component={AppLink}
              to={main.path}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              {meta.icon}
              {main.title}
            </Typography>
            {meta.description && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {meta.description}
              </Typography>
            )}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(auto-fit, minmax(220px, 1fr))",
                },
                gap: 2,
              }}
            >
              {(main.subItems || [main]).map((item) => {
                const topicKey = new URLSearchParams(
                  item.path.split("?")[1] || ""
                ).get("topic");
                const count = topicKey
                  ? (contentMap[topicKey]?.content || []).length
                  : null;

                return (
                  <AppLink
                    key={item.title}
                    to={item.path}
                    style={{ textDecoration: "none" }}
                  >
                    <Paper
                      elevation={2}
                      sx={{
                        height: "100%",
                        minHeight: 150,
                        p: 2,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 2,
                        color: "text.primary",
                        textAlign: "center",
                        transition:
                          "transform 0.2s ease, box-shadow 0.2s ease",
                        "&:hover": {
                          transform: "translateY(-4px)",
                          boxShadow: 6,
                        },
                      }}
                    >
                      <Box sx={{ mb: 1 }}>
                        {iconMap[item.title] || <CodeIcon fontSize="large" />}
                      </Box>
                      <Typography sx={{ fontWeight: 700 }}>{item.title}</Typography>
                      {count != null && (
                        <Chip
                          size="small"
                          label={`${count} question${count === 1 ? "" : "s"}`}
                          sx={{ mt: 1 }}
                        />
                      )}
                    </Paper>
                  </AppLink>
                );
              })}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
