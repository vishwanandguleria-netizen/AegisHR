import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

function Dashboard() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await api.get("/candidates");
      setCandidates(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalCandidates = candidates.length;

  const qualifiedCandidates =
    candidates.filter(
      (c) => c.score >= 80
    ).length;

  const highRiskCandidates =
    candidates.filter(
      (c) => c.score < 60
    ).length;

  const averageScore =
    candidates.length > 0
      ? (
          candidates.reduce(
            (sum, c) => sum + c.score,
            0
          ) / candidates.length
        ).toFixed(1)
      : 0;

  const cards = [
    {
      title: "Total Candidates",
      value: totalCandidates,
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Qualified",
      value: qualifiedCandidates,
      icon: <CheckCircleIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Average Score",
      value: averageScore + "%",
      icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "High Risk",
      value: highRiskCandidates,
      icon: <WarningIcon sx={{ fontSize: 40 }} />,
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
        p: 4,
      }}
    >
      <Typography
        variant="h3"
        fontWeight="bold"
        color="white"
        mb={1}
      >
        AegisHR Analytics
      </Typography>

      <Typography
        color="#94a3b8"
        mb={5}
      >
        Recruitment Intelligence Dashboard
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid
            item
            xs={12}
            md={3}
            key={card.title}
          >
            <Paper
              sx={{
                p: 3,
                borderRadius: 5,
                background:
                  "rgba(255,255,255,0.08)",
                backdropFilter:
                  "blur(12px)",
                color: "white",
                border:
                  "1px solid rgba(255,255,255,0.1)",
                transition: "0.3s",
                "&:hover": {
                  transform:
                    "translateY(-5px)",
                },
              }}
            >
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                {card.icon}

                <Typography
                  variant="h3"
                  fontWeight="bold"
                >
                  {card.value}
                </Typography>
              </Box>

              <Typography
                mt={2}
                color="#cbd5e1"
              >
                {card.title}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Paper
        sx={{
          mt: 5,
          p: 4,
          borderRadius: 5,
          background:
            "rgba(255,255,255,0.08)",
          backdropFilter:
            "blur(12px)",
          color: "white",
        }}
      >
        <Typography
          variant="h5"
          mb={3}
        >
          Recent Candidates
        </Typography>

        {candidates.map((candidate) => (
          <Box
            key={candidate.id}
            sx={{
              display: "flex",
              justifyContent:
                "space-between",
              py: 1.5,
              borderBottom:
                "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Typography>
              {candidate.name}
            </Typography>

            <Typography
              fontWeight="bold"
            >
              {candidate.score}%
            </Typography>
          </Box>
        ))}
      </Paper>
    </Box>
  );
}

export default Dashboard;