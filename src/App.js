import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CoordinatorKanban from "./pages/CoordinatorKanban";
import StudentAbsencesPage from "./pages/StudentAbsencesPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRole="INSTRUCTOR">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/students/:id/absences"
          element={
            <ProtectedRoute allowedRole="INSTRUCTOR">
              <StudentAbsencesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/coordinator"
          element={
            <ProtectedRoute allowedRole="COORDINATION">
              <CoordinatorKanban />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
