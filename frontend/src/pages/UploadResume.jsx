import { useState } from "react";
import api from "../services/api";

import {
  Container,
  Paper,
  Typography,
  Button,
  Chip,
  Box,
  LinearProgress,
  TextField,
} from "@mui/material";

function UploadResume() {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    try {
      if (!file) {
        alert("Please upload a resume");
        return;
      }

      if (!jdText.trim()) {
        alert("Please enter Job Description");
        return;
      }

      const formData = new FormData();

      formData.append("file", file);
      formData.append("jd_text", jdText);

      const res = await api.post(
        "/match-with-jd",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setResult(res.data);

    } catch (error) {
      console.log(error);
      alert("Analysis Failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b)",
        py: 5,
      }}
    >
      <Container maxWidth="lg">

        <Typography
          variant="h3"
          fontWeight="bold"
          color="white"
          align="center"
        >
          AegisHR
        </Typography>

        <Typography
          color="gray"
          align="center"
          mb={5}
        >
          AI Powered Resume & JD Matching
        </Typography>

        <Paper
          elevation={8}
          sx={{
            p: 4,
            borderRadius: 4,
            mb: 4,
          }}
        >
          <Typography
            variant="h5"
            mb={3}
          >
            Upload Resume
          </Typography>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          <TextField
            fullWidth
            multiline
            rows={8}
            label="Paste Job Description"
            value={jdText}
            onChange={(e) =>
              setJdText(e.target.value)
            }
            sx={{
              mt: 3,
              mb: 3,
            }}
          />

          <Button
            variant="contained"
            size="large"
            onClick={handleUpload}
          >
            Analyze Resume
          </Button>
        </Paper>

        {result && (
          <>
            <Paper
              elevation={8}
              sx={{
                p: 4,
                borderRadius: 4,
                mb: 3,
              }}
            >
              <Typography
                variant="h5"
                gutterBottom
              >
                Match Score
              </Typography>

              <Typography
                variant="h2"
                fontWeight="bold"
                color="success.main"
              >
                {result.match_score}%
              </Typography>

              <LinearProgress
                variant="determinate"
                value={result.match_score}
                sx={{
                  height: 12,
                  borderRadius: 10,
                  mt: 2,
                }}
              />
            </Paper>

            <Paper
              elevation={8}
              sx={{
                p: 4,
                borderRadius: 4,
                mb: 3,
              }}
            >
              <Typography
                variant="h5"
                gutterBottom
              >
                ✅ Matched Skills
              </Typography>

              {result.matched_skills?.map(
                (skill) => (
                  <Chip
                    key={skill}
                    label={skill}
                    color="success"
                    sx={{ m: 1 }}
                  />
                )
              )}
            </Paper>

            <Paper
              elevation={8}
              sx={{
                p: 4,
                borderRadius: 4,
              }}
            >
              <Typography
                variant="h5"
                gutterBottom
              >
                ❌ Missing Skills
              </Typography>

              {result.missing_skills?.map(
                (skill) => (
                  <Chip
                    key={skill}
                    label={skill}
                    color="error"
                    sx={{ m: 1 }}
                  />
                )
              )}
            </Paper>
          </>
        )}
      </Container>
    </Box>
  );
}

export default UploadResume;