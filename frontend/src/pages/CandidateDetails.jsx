import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

import {
  Box,
  Paper,
  Typography,
  Chip,
  Divider,
  CircularProgress,
} from "@mui/material";

function CandidateDetails() {
  const { id } = useParams();

  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    fetchCandidate();
  }, []);

  const fetchCandidate = async () => {
    try {
      const res = await api.get(`/candidate/${id}`);
      setCandidate(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!candidate) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  const status =
    candidate.score >= 80
      ? "Qualified"
      : candidate.score >= 60
      ? "Review"
      : "Rejected";

  const risk =
    candidate.score >= 80
      ? "Low Risk"
      : candidate.score >= 60
      ? "Medium Risk"
      : "High Risk";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
        p: 4,
      }}
    >
      <Paper
        sx={{
          maxWidth: 900,
          mx: "auto",
          p: 4,
          borderRadius: 5,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          mb={3}
        >
          👤 Candidate Profile
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Typography variant="h6" mb={2}>
          Candidate ID: {candidate.id}
        </Typography>

        <Typography mb={2}>
          <strong>Name:</strong> {candidate.name}
        </Typography>

        <Typography mb={2}>
          <strong>Email:</strong> {candidate.email}
        </Typography>

        <Typography mb={2}>
          <strong>Match Score:</strong> {candidate.score}%
        </Typography>

        <Typography mb={2}>
          <strong>Status:</strong>
        </Typography>

        <Chip
          label={status}
          color={
            status === "Qualified"
              ? "success"
              : status === "Review"
              ? "warning"
              : "error"
          }
          sx={{ mb: 3 }}
        />

        <Typography
          variant="h6"
          mb={2}
        >
          Skills
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 1,
            flexWrap: "wrap",
            mb: 4,
          }}
        >
          {candidate.skills
            .split(",")
            .map((skill, index) => (
              <Chip
                key={index}
                label={skill}
              />
            ))}
        </Box>

        <Typography
          variant="h6"
          mb={2}
        >
          Risk Level
        </Typography>

        <Chip
          label={risk}
          color="primary"
          sx={{ mb: 4 }}
        />

        <Typography
          variant="h6"
          mb={2}
        >
          Recruiter Notes
        </Typography>

        <Paper
          sx={{
            p: 2,
            background: "#f8fafc",
          }}
        >
          Candidate has a match score of{" "}
          {candidate.score}% and skills in{" "}
          {candidate.skills}.
        </Paper>
      </Paper>
    </Box>
  );
}

export default CandidateDetails;