import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Paper,
  Tooltip,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";

const CodeBlock = ({ language = "js", code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        bgcolor: "#f6f8fa",
        fontFamily: "monospace",
        position: "relative",
        overflow: "auto",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography
          variant="caption"
          sx={{
            background: "#e1e4e8",
            borderRadius: 1,
            px: 1,
            py: 0.25,
            fontSize: "0.75rem",
          }}
        >
          {language}
        </Typography>

        <Tooltip title={copied ? "Copied!" : "Copy"}>
          <IconButton onClick={handleCopy} size="small" aria-label="Copy code">
            {copied ? (
              <CheckIcon fontSize="small" />
            ) : (
              <ContentCopyIcon fontSize="small" />
            )}
          </IconButton>
        </Tooltip>
      </Box>

      <Box
        component="pre"
        sx={{
          m: 0,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {code}
      </Box>
    </Paper>
  );
};

export default CodeBlock;
