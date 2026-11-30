import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import { Routes, Route, Navigate } from "react-router";
import NavBar from "./components/NavBar";
import CustomerList from "./components/CustomerList";
import TrainingList from "./components/TrainingList";
import TrainingCalendar from "./components/TrainingCalendar";
import TrainingStatistics from "./components/TrainingStatistics";

function App() {
  return (
    <Container maxWidth="xl">
      <CssBaseline />
      <NavBar />
      <Routes>
        <Route path="/" element={<Navigate to="/customers" />} />
        <Route path="/customers" element={<CustomerList />} />
        <Route path="/trainings" element={<TrainingList />} />
        <Route path="/calendar" element={<TrainingCalendar />} />
        <Route path="/statistics" element={<TrainingStatistics />} />
      </Routes>
    </Container>
  )
}

export default App