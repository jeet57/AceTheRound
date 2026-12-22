import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  Box,
  Typography,
  Paper,
  Divider,
  Pagination,
  Button,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Chip,
  IconButton,
  Tooltip,
  Snackbar,
} from "@mui/material";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import CodeIcon from "@mui/icons-material/Code";
import RefreshIcon from "@mui/icons-material/Refresh";
import CodeBlock from "../CodeBlock";
import Markdown from "../Markdown";
import { contentMap } from "../contentData";
import { useProgressRoute } from "../progressRoute";
import {
  buildProgressKey,
  loadProgress,
  saveProgress,
  getTopicProgress,
  resetTopicProgress,
} from "../progress";
import { EDITOR_COOKIE_NAME, EDITOR_COOKIE_MAX_AGE_SECONDS } from "../editorConfig";

const useQuery = () => new URLSearchParams(useLocation().search);

const ITEMS_PER_PAGE = 5;
const DIFFICULTIES = ["easy", "medium", "hard"];

const getQuestionDifficulty = (q) => {
  if (!q || typeof q !== "object") return "medium";
  const raw = String(q.difficulty || q.level || "").toLowerCase();
  return DIFFICULTIES.includes(raw) ? raw : "medium";
};

const ResumePrompt = ({ onAccept }) => (
  <Box
    sx={{
      p: 2,
      mb: 3,
      borderRadius: 2,
      bgcolor: "#eef6ff",
      border: "1px solid #cfe3ff",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 2,
      flexWrap: "wrap",
    }}
  >
    <Typography variant="body2">
      You have unsaved code from a previous visit. Restore it to continue editing?
    </Typography>
    <Button size="small" variant="contained" onClick={onAccept}>
      Restore draft
    </Button>
  </Box>
);

const CodePlayground = () => {
  const { setConfirmIfEditing } = useProgressRoute();
  const [code, setCode] = useState("");
  const [output, setOutput] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [showRestore, setShowRestore] = useState(false);
  const [snack, setSnack] = useState("");
  const restoreRef = useRef(null);

  useEffect(() => {
    try {
      const name = `${EDITOR_COOKIE_NAME}=`;
      const match = document.cookie
        .split("; ")
        .find((c) => c.startsWith(name));
      if (match) {
        const raw = decodeURIComponent(match.slice(name.length));
        if (raw) {
          restoreRef.current = raw;
          setShowRestore(true);
        }
      }
    } catch {
      /* ignore malformed cookie */
    }
    return () => {
      if (setConfirmIfEditing) setConfirmIfEditing(null);
    };
  }, [setConfirmIfEditing]);

  const confirmUnsaved = useCallback(() => {
    if (!isEditing) return true;
    // eslint-disable-next-line no-alert
    const ok = window.confirm(
      "You have unsaved changes in the code editor. Discard them and navigate away?"
    );
    return ok;
  }, [isEditing]);

  useEffect(() => {
    if (setConfirmIfEditing) setConfirmIfEditing(() => confirmUnsaved);
  }, [confirmUnsaved, setConfirmIfEditing]);

  const persistDraft = (value) => {
    try {
      document.cookie = `${EDITOR_COOKIE_NAME}=${encodeURIComponent(
        value
      )}; path=/; max-age=${EDITOR_COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
    } catch {
      /* ignore storage errors */
    }
  };

  const handleRestore = () => {
    if (restoreRef.current !== null) {
      setCode(restoreRef.current);
      setIsEditing(true);
    }
    setShowRestore(false);
  };

  const handleSave = () => {
    persistDraft(code);
    setIsEditing(false);
    setSnack("Draft saved for 30 days.");
  };

  const handleClear = () => {
    setCode("");
    setOutput([]);
    setIsEditing(false);
    persistDraft("");
    setSnack("Draft cleared.");
  };

  return (
    <Paper sx={{ p: 3, mb: 4 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
        <CodeIcon fontSize="small" />
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Practice Editor
        </Typography>
        {isEditing ? (
          <>
            <Button size="small" variant="contained" onClick={handleSave}>
              Save Draft
            </Button>
            <Button size="small" color="error" onClick={handleClear}>
              Clear
            </Button>
          </>
        ) : (
          <Button
            size="small"
            variant="outlined"
            onClick={() => {
              if (code) setIsEditing(true);
              else setSnack("Paste or write your code first.");
            }}
          >
            Edit
          </Button>
        )}
      </Box>

      {showRestore && !code && (
        <ResumePrompt onAccept={handleRestore} />
      )}

      {isEditing ? (
        <TextField
          multiline
          fullWidth
          minRows={6}
          maxRows={16}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste or write your solution here. Saved locally as a draft for 30 days."
          sx={{ fontFamily: "monospace" }}
        />
      ) : (
        <Box
          component="pre"
          sx={{
            m: 0,
            p: 2,
            bgcolor: "#f6f8fa",
            borderRadius: 1,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            fontFamily: "monospace",
            minHeight: 60,
          }}
        >
          {code || "Use this space to draft your own solution. Click Edit to start."}
        </Box>
      )}

      <Snackbar
        open={Boolean(snack)}
        autoHideDuration={2500}
        onClose={() => setSnack("")}
        message={snack}
      />
    </Paper>
  );
};

const InterviewPrepPage = () => {
  const query = useQuery();
  const topicKey = query.get("topic");
  const topic = contentMap[topicKey];

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [showCompleted, setShowCompleted] = useState(true);
  const [progress, setProgress] = useState(() => loadProgress());
  const [snackMsg, setSnackMsg] = useState("");

  useEffect(() => {
    setPage(1);
    setSearch("");
    setDifficulty("all");
    setOnlyBookmarked(false);
  }, [topicKey]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const allQuestions = useMemo(() => topic?.content || [], [topic]);

  const filteredQuestions = useMemo(() => {
    let list = allQuestions;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (item) =>
          (item.question || "").toLowerCase().includes(q) ||
          (item.answer || "").toLowerCase().includes(q)
      );
    }
    if (difficulty !== "all") {
      list = list.filter(
        (item) => getQuestionDifficulty(item) === difficulty
      );
    }
    if (onlyBookmarked) {
      list = list.filter((item) =>
        Boolean(
          progress[buildProgressKey(topicKey, item.qID)]?.bookmarked
        )
      );
    }
    if (!showCompleted) {
      list = list.filter(
        (item) =>
          !progress[buildProgressKey(topicKey, item.qID)]?.completed
      );
    }
    return list;
  }, [
    allQuestions,
    search,
    difficulty,
    onlyBookmarked,
    showCompleted,
    progress,
    topicKey,
  ]);

  const totalItems = filteredQuestions.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const currentContent = filteredQuestions.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const topicProgress = useMemo(
    () => getTopicProgress(progress, topicKey),
    [progress, topicKey]
  );

  const toggleBookmark = (qID) => {
    setProgress((prev) => {
      const key = buildProgressKey(topicKey, qID);
      const entry = prev[key] || {};
      return { ...prev, [key]: { ...entry, bookmarked: !entry.bookmarked } };
    });
  };

  const toggleCompleted = (qID) => {
    setProgress((prev) => {
      const key = buildProgressKey(topicKey, qID);
      const entry = prev[key] || {};
      return { ...prev, [key]: { ...entry, completed: !entry.completed } };
    });
  };

  const resetProgress = () => {
    setProgress((prev) => resetTopicProgress(prev, topicKey));
    setSnackMsg("Progress for this topic has been reset.");
  };

  if (!topicKey) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Interview Prep
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Choose a topic from the menu above to start preparing.
        </Typography>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          {Object.keys(contentMap).map((key) => (
            <Chip
              key={key}
              label={contentMap[key].title}
              component="a"
              href={`/interview-prep?topic=${key}`}
              clickable
              variant="outlined"
            />
          ))}
        </Box>
      </Box>
    );
  }

  if (!topic) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h5" gutterBottom>
          Topic not found
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          No interview questions exist for “{topicKey}”.
        </Typography>
        <Button
          variant="contained"
          href="/interview-prep"
          onClick={(e) => {
            e.preventDefault();
            window.location.assign("/interview-prep");
          }}
        >
          Browse All Topics
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        {topic.title || "Interview Prep"}
      </Typography>
      {topic.description && (
        <Typography variant="body1" gutterBottom>
          {topic.description}
        </Typography>
      )}

      <Box sx={{ display: "flex", alignItems: "center", gap: 2, my: 2, flexWrap: "wrap" }}>
        <Typography variant="body2" color="text.secondary">
          {topicProgress.completedCount} of {topicProgress.totalCount} questions completed
        </Typography>
        <Tooltip title="Reset progress for this topic">
          <IconButton size="small" onClick={resetProgress} aria-label="Reset progress">
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
          <TextField
            label="Search questions"
            variant="outlined"
            size="small"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            sx={{ flexGrow: 1, minWidth: 220 }}
          />
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Difficulty</InputLabel>
            <Select
              value={difficulty}
              label="Difficulty"
              onChange={(e) => {
                setDifficulty(e.target.value);
                setPage(1);
              }}
            >
              <MenuItem value="all">All</MenuItem>
              {DIFFICULTIES.map((d) => (
                <MenuItem key={d} value={d}>
                  {d.charAt(0).toUpperCase() + d.slice(1)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            size="small"
            variant={onlyBookmarked ? "contained" : "outlined"}
            onClick={() => {
              setOnlyBookmarked(!onlyBookmarked);
              setPage(1);
            }}
          >
            Bookmarked Only
          </Button>
          <Button
            size="small"
            variant={showCompleted ? "outlined" : "contained"}
            onClick={() => {
              setShowCompleted(!showCompleted);
              setPage(1);
            }}
          >
            {showCompleted ? "Hide Completed" : "Show Completed"}
          </Button>
        </Box>
      </Paper>

      <CodePlayground />

      <Paper sx={{ p: 3 }}>
        {currentContent.length === 0 ? (
          <Typography variant="body1" sx={{ py: 4, textAlign: "center" }}>
            No questions match your filters. Try clearing the search or difficulty filter.
          </Typography>
        ) : (
          currentContent.map((qa, index) => {
            const key = buildProgressKey(topicKey, qa.qID ?? startIndex + index);
            const isBookmarked = Boolean(progress[key]?.bookmarked);
            const isCompleted = Boolean(progress[key]?.completed);

            return (
              <React.Fragment key={key}>
                <Box sx={{ mb: 4 }}>
                  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                    <Typography
                      variant="body1"
                      gutterBottom
                      sx={{ whiteSpace: "pre-line", flexGrow: 1 }}
                    >
                      <strong>Question {startIndex + index + 1}:</strong>{" "}
                      {qa.question}
                    </Typography>
                    <Tooltip title={isBookmarked ? "Remove bookmark" : "Bookmark"}>
                      <IconButton
                        size="small"
                        onClick={() => toggleBookmark(qa.qID ?? startIndex + index)}
                        aria-label={isBookmarked ? "Remove bookmark" : "Bookmark question"}
                      >
                        {isBookmarked ? (
                          <BookmarkIcon color="primary" />
                        ) : (
                          <BookmarkBorderIcon />
                        )}
                      </IconButton>
                    </Tooltip>
                  </Box>
                  <Typography
                    variant="body1"
                    gutterBottom
                    sx={{ whiteSpace: "pre-line" }}
                  >
                    <strong>Answer {startIndex + index + 1}:</strong>{" "}
                    <Markdown>{qa.answer}</Markdown>
                  </Typography>
                  {qa.code && (
                    <Box sx={{ mt: 2 }}>
                      <CodeBlock code={qa.code} />
                    </Box>
                  )}
                  <Button
                    size="small"
                    variant={isCompleted ? "contained" : "outlined"}
                    onClick={() => toggleCompleted(qa.qID ?? startIndex + index)}
                    sx={{ mt: 1 }}
                  >
                    {isCompleted ? "Completed" : "Mark as Completed"}
                  </Button>
                </Box>
                {startIndex + index < totalItems - 1 && <Divider sx={{ my: 4 }} />}
              </React.Fragment>
            );
          })
        )}

        {totalPages > 1 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Pagination
              count={totalPages}
              page={safePage}
              onChange={(_e, v) => setPage(v)}
              color="primary"
            />
          </Box>
        )}
      </Paper>

      <Snackbar
        open={Boolean(snackMsg)}
        autoHideDuration={2500}
        onClose={() => setSnackMsg("")}
        message={snackMsg}
      />
    </Box>
  );
};

export default InterviewPrepPage;
