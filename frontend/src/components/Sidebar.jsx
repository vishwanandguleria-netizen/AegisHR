import { Link, useLocation } from "react-router-dom";

import {
  Box,
  Typography,
} from "@mui/material";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: "📊",
    },
    {
      name: "Resume Analyzer",
      path: "/upload",
      icon: "📄",
    },
    {
      name: "Candidates",
      path: "/candidates",
      icon: "👥",
    },
    {
      name: "Recruiter AI",
      path: "/chat",
      icon: "🤖",
    },
  ];

  return (
    <Box
      sx={{
        width: 280,
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#0f172a,#111827)",
        color: "white",
        p: 3,
        borderRight:
          "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={1}
      >
        🚀 AegisHR
      </Typography>

      <Typography
        sx={{
          color: "#94a3b8",
          mb: 5,
        }}
      >
        AI Recruitment Platform
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              textDecoration: "none",
            }}
          >
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                background:
                  location.pathname === item.path
                    ? "#2563eb"
                    : "transparent",
                color: "white",
                transition: "0.3s",
                "&:hover": {
                  background: "#1e293b",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 500,
                }}
              >
                {item.icon} {item.name}
              </Typography>
            </Box>
          </Link>
        ))}
      </Box>

      <Box
        sx={{
          position: "absolute",
          bottom: 30,
          width: 220,
        }}
      >
        <Box
          sx={{
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",
            p: 2,
            borderRadius: 3,
          }}
        >
          <Typography
            fontWeight="bold"
          >
            AegisHR Pro
          </Typography>

          <Typography
            variant="body2"
          >
            AI-powered hiring insights
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default Sidebar;