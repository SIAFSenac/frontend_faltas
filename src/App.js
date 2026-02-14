import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CoordinatorDashboard from "./pages/CoordinatorDashboard";
import CoordinatorKanbanStep from "./pages/CoordinatorKanbanStep";
import StudentAbsencesPage from "./pages/StudentAbsencesPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        {/* INSTRUTOR */}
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

        {/* COORDENADOR */}
        <Route
          path="/coordinator"
          element={
            <ProtectedRoute allowedRole="COORDINATION">
              <CoordinatorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/coordinator/kanban/:step"
          element={
            <ProtectedRoute allowedRole="COORDINATION">
              <CoordinatorKanbanStep />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
