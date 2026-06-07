import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { Box } from "@mui/material";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import UploadResume from "./pages/UploadResume";
import Candidates from "./pages/Candidates";
import RecruiterChat from "./pages/RecruiterChat";
import CandidateDetails from "./pages/CandidateDetails";

function App() {
  return (
    <BrowserRouter>
      <Box sx={{ display: "flex" }}>
        <Sidebar />

        <Box
          sx={{
            flex: 1,
            minHeight: "100vh",
            background: "#0f172a",
          }}
        >
          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/upload"
              element={<UploadResume />}
            />

            <Route
              path="/candidates"
              element={<Candidates />}
            />

            <Route
              path="/candidate/:id"
              element={<CandidateDetails />}
            />

            <Route
              path="/chat"
              element={<RecruiterChat />}
            />

          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  );
}

export default App;