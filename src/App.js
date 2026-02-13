import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudentAbsencesPage from "./pages/StudentAbsencesPage";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students/:id/absences" element={<StudentAbsencesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
