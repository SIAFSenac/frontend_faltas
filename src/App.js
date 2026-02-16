import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CoordinatorDashboard from "./pages/CoordinatorDashboard";
import CoordinatorKanbanStep from "./pages/CoordinatorKanbanStep";
import StudentAbsencesPage from "./pages/StudentAbsencesPage";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardAnalytics from "./pages/DashboardAnalytics"
import InstructorManagement from "./pages/InstructorManagement";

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

        <Route
          path="/analytics"
          element={
            <ProtectedRoute allowedRole="COORDINATION">
                <DashboardAnalytics />
            </ProtectedRoute>
          }
        />


<Route
  path="/instructors"
  element={
    <ProtectedRoute allowedRole="COORDINATION">
      <InstructorManagement />
    </ProtectedRoute>
  }
/>



      </Routes>
    </BrowserRouter>
  );
}

export default App;
