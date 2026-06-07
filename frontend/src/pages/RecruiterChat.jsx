import { useState } from "react";
import api from "../services/api";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";

function RecruiterChat() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);

  const askAI = async () => {
    if (!query.trim()) return;

    const userMessage = {
      role: "user",
      content: query,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    try {
      const res = await api.get(
        `/recruiter-chat?query=${query}`
      );

      const aiMessage = {
        role: "assistant",
        content: res.data.result,
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

      setQuery("");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#0f172a",
        p: 4,
      }}
    >
      <Typography
        variant="h4"
        color="white"
        mb={3}
      >
        🤖 Recruiter AI Assistant
      </Typography>

      <Paper
        sx={{
          height: "70vh",
          p: 3,
          borderRadius: 4,
          overflowY: "auto",
          background: "#111827",
        }}
      >
        {messages.length === 0 && (
          <Typography color="#94a3b8">
            Ask anything about candidates...
          </Typography>
        )}

        {messages.map((msg, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent:
                msg.role === "user"
                  ? "flex-end"
                  : "flex-start",
              mb: 2,
            }}
          >
            <Paper
              sx={{
                p: 2,
                maxWidth: "70%",
                borderRadius: 3,
                background:
                  msg.role === "user"
                    ? "#2563eb"
                    : "#1e293b",
                color: "white",
              }}
            >
              {msg.content}
            </Paper>
          </Box>
        ))}
      </Paper>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          mt: 3,
        }}
      >
        <TextField
          fullWidth
          placeholder="Ask recruiter AI..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          sx={{
            background: "white",
            borderRadius: 2,
          }}
        />

        <Button
          variant="contained"
          size="large"
          onClick={askAI}
        >
          Send
        </Button>
      </Box>
    </Box>
  );
}

export default RecruiterChat;