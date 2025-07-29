// src/components/CodeBlock.js
import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Paper,
  Tooltip,
  TextField,
  Button,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import EditIcon from "@mui/icons-material/Edit";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const CodeBlock = ({ language = "js", code }) => {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [codeValue, setCodeValue] = useState(code);
  const [output, setOutput] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const handleRun = () => {
    let result = "";
    const originalLog = console.log;

    try {
      const logs = [];
      console.log = (...args) => logs.push(args.join(" "));

      eval(codeValue); // just run it, no capturing evalResult

      result = logs.join("\n");
    } catch (err) {
      result = "Error: " + err.message;
    } finally {
      console.log = originalLog;
      setOutput(result);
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
      {/* Header with language and action buttons */}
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

        <Box>
          <Tooltip title={copied ? "Copied!" : "Copy"}>
            <IconButton onClick={handleCopy} size="small">
              {copied ? (
                <CheckIcon fontSize="small" />
              ) : (
                <ContentCopyIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>

          {/* <Tooltip title={isEditing ? "Stop Editing" : "Edit"}>
            <IconButton onClick={() => setIsEditing(!isEditing)} size="small">
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip> */}
        </Box>
      </Box>

      {/* Editable or static code view */}
      {isEditing ? (
        <>
          <TextField
            multiline
            fullWidth
            minRows={5}
            maxRows={20}
            variant="outlined"
            size="small"
            value={codeValue}
            onChange={(e) => setCodeValue(e.target.value)}
            sx={{ fontFamily: "monospace", mt: 1 }}
          />
          <Button
            variant="contained"
            color="primary"
            size="small"
            startIcon={<PlayArrowIcon />}
            onClick={handleRun}
            sx={{ mt: 1 }}
          >
            Run
          </Button>
        </>
      ) : (
        <Box
          component="pre"
          sx={{
            m: 0,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{codeValue}</ReactMarkdown>
        </Box>
      )}

      {/* Output */}
      {output && (
        <Box
          sx={{
            mt: 2,
            p: 1,
            background: "#eaecef",
            borderRadius: 1,
            fontFamily: "monospace",
            whiteSpace: "pre-wrap",
          }}
        >
          <strong>Output:</strong>
          <Box component="pre" sx={{ m: 0 }}>
            {output}
          </Box>
        </Box>
      )}
    </Paper>
  );
};

export default CodeBlock;
