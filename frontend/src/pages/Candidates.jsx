import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from "@mui/material";

function Candidates() {
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("desc");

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
  
  const deleteCandidate = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this candidate?"
      );
  
      if (!confirmDelete) {
        return;
      }
  
      await api.delete(`/candidate/${id}`);
  
      alert("Candidate deleted successfully");
  
      fetchCandidates();
  
    } catch (error) {
      console.log(error);
  
      alert("Failed to delete candidate");
    }
  };
 
  
    
  const getStatus = (score) => {
    if (score >= 80) {
      return {
        label: "Qualified",
        color: "success",
      };
    }

    if (score >= 60) {
      return {
        label: "Review",
        color: "warning",
      };
    }

    return {
      label: "Rejected",
      color: "error",
    };
  };

  const filteredCandidates = candidates
    .filter((candidate) => {
      const matchesSearch =
        candidate.name
          .toLowerCase()
          .includes(search.toLowerCase());

      if (filter === "All")
        return matchesSearch;

      if (filter === "Qualified")
        return (
          candidate.score >= 80 &&
          matchesSearch
        );

      if (filter === "Review")
        return (
          candidate.score >= 60 &&
          candidate.score < 80 &&
          matchesSearch
        );

      if (filter === "Rejected")
        return (
          candidate.score < 60 &&
          matchesSearch
        );

      return true;
    })
    .sort((a, b) =>
      sortOrder === "desc"
        ? b.score - a.score
        : a.score - b.score
    );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b)",
        p: 4,
      }}
    >
      <Typography
  variant="h4"
  fontWeight="bold"
  color="white"
  mb={3}
>
  👥 Candidates Management
</Typography>

      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 4,
        }}
      >
        <TextField
          fullWidth
          label="Search Candidate"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          sx={{ mb: 3 }}
        />

        <FormControl
          fullWidth
          sx={{ mb: 3 }}
        >
          <InputLabel>
            Status Filter
          </InputLabel>

          <Select
            value={filter}
            label="Status Filter"
            onChange={(e) =>
              setFilter(e.target.value)
            }
          >
            <MenuItem value="All">
              All
            </MenuItem>

            <MenuItem value="Qualified">
              Qualified
            </MenuItem>

            <MenuItem value="Review">
              Review
            </MenuItem>

            <MenuItem value="Rejected">
              Rejected
            </MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>
            Sort By Score
          </InputLabel>

          <Select
            value={sortOrder}
            label="Sort By Score"
            onChange={(e) =>
              setSortOrder(e.target.value)
            }
          >
            <MenuItem value="desc">
              Highest First
            </MenuItem>

            <MenuItem value="asc">
              Lowest First
            </MenuItem>
          </Select>
        </FormControl>
      </Paper>

      <Paper
  sx={{
    borderRadius: 4,
    overflow: "hidden",
    boxShadow:
      "0 10px 30px rgba(0,0,0,0.15)",
  }}
>
        <Table>
        <TableHead>
          <TableRow
            sx={{
              background: "#f8fafc",
            }}
          >
            <TableCell>
              <b>ID</b>
            </TableCell>
      
            <TableCell>
              <b>Name</b>
            </TableCell>
      
            <TableCell>
              <b>Score</b>
            </TableCell>
      
            <TableCell>
              <b>Status</b>
            </TableCell>
      
            <TableCell>
              <b>Skills</b>
            </TableCell>
      
            <TableCell>
              <b>Actions</b>
            </TableCell>
          </TableRow>
        </TableHead>
      
        <TableBody>
          {filteredCandidates.map((candidate) => {
            const status = getStatus(
              candidate.score
            );
      
            return (
              <TableRow
                key={candidate.id}
                hover
              >
                <TableCell>
                  {candidate.id}
                </TableCell>
      
                <TableCell>
                  <Link
                    to={`/candidate/${candidate.id}`}
                    style={{
                      textDecoration: "none",
                      color: "#2563eb",
                      fontWeight: "bold",
                    }}
                  >
                    {candidate.name}
                  </Link>
                </TableCell>
      
                <TableCell>
                  <Typography fontWeight="bold">
                    {candidate.score}%
                  </Typography>
                </TableCell>
      
                <TableCell>
                  <Chip
                    label={status.label}
                    color={status.color}
                  />
                </TableCell>
      
                <TableCell>
                  {candidate.skills}
                </TableCell>
      
                <TableCell>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() =>
                      deleteCandidate(
                        candidate.id
                      )
                    }
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      </Paper>
</Box>
);
}

export default Candidates;