// src/pages/InterviewPrepPage.js
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Box, Typography, Paper, Divider, Pagination, Button } from "@mui/material";
import CodeBlock from "../CodeBlock";
import { contentMap } from "../contentData";

// Hook to get query params
const useQuery = () => new URLSearchParams(useLocation().search);

const ITEMS_PER_PAGE = 5;

const InterviewPrepPage = () => {
  const query = useQuery();
  const topicKey = query.get("topic");
  const topic = contentMap[topicKey];

  const [page, setPage] = useState(1);
  // 🔧 Reset page to 1 when topic changes
  useEffect(() => {
    setPage(1);
  }, [topicKey]); // or [topic] if topicKey isn't available
  // 🔼 Scroll to top when the page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  if (!topic) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h5">
          Please select a topic from the menu.
        </Typography>
      </Box>
    );
  }

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const totalItems = topic.content?.length || 0;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentContent = topic.content.slice(startIndex, endIndex);

const handleOpenPDF = () => {
    window.open("../../best_jscourse_p1.pdf", "_blank", "noopener,noreferrer");
};
const handleOpenDocument = () => {
    window.open("../../Germany_12Month_Plan_Jitendra.docx", "_blank", "noopener,noreferrer");
};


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
{topicKey==="javascript" && (
  <Box sx={{ mb: 3 }}>
    <Button
      variant="contained"
      color="primary"
      onClick={handleOpenPDF}
    >
      View PDF
    </Button>
  </Box>
)}
{topicKey==="other" && (
  <Box sx={{ mb: 3 }}>
    <Button
      variant="contained"
      color="primary"
      onClick={handleOpenDocument}
    >
      View document
    </Button>
  </Box>
)}

      <Paper sx={{ p: 3 }}>
        {currentContent.map((qa, index) => (
          <React.Fragment key={qa.qID || startIndex + index}>
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="body1"
                gutterBottom
                sx={{ whiteSpace: "pre-line" }}
              >
                <strong>Question {startIndex + index + 1}:</strong>{" "}
                {qa.question}
              </Typography>
              <Typography
                variant="body1"
                gutterBottom
                sx={{ whiteSpace: "pre-line" }}
              >
                <strong>Answer {startIndex + index + 1}:</strong> {qa.answer}
              </Typography>
              {qa.code && (
                <Box sx={{ mt: 2 }}>
                  <CodeBlock code={qa.code} />
                </Box>
              )}
            </Box>

            {startIndex + index < totalItems - 1 && <Divider sx={{ my: 4 }} />}
          </React.Fragment>
        ))}

        {totalPages > 1 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
            />
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default InterviewPrepPage;




