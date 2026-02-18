import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Layout({ children }) {

  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  function logout() {
    localStorage.clear();
    navigate("/");
  }

  function isActive(path) {
    return location.pathname.startsWith(path);
  }

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="sidebar-header">

          <img src={logo} alt="SIMF" className="sidebar-logo" />

          <div className="sidebar-title">
            Sistema Inteligente
            <br />
            Monitoramento Frequência
          </div>

        </div>

        <nav className="sidebar-menu">

          {user?.role === "INSTRUCTOR" && (
            <button
              className={`menu-item ${isActive("/dashboard") ? "active" : ""}`}
              onClick={() => navigate("/dashboard")}
            >
              📚 Minhas Turmas
            </button>
          )}

          {user?.role === "COORDINATION" && (
            <>
              <button
                className={`menu-item ${isActive("/coordinator") ? "active" : ""}`}
                onClick={() => navigate("/coordinator")}
              >
                📋 Acompanhamento
              </button>

              <button
              className={`menu-item ${isActive("/instructors") ? "active" : ""}`}
              onClick={() => navigate("/instructors")}
              >
                👨‍🏫 Instrutores
              </button>

              <button
              className={`menu-item ${isActive("/classes") ? "active" : ""}`}
              onClick={() => navigate("/classes")}
              >
                🏫 Turmas
              </button>

              <button
              className={`menu-item ${isActive("/students") ? "active" : ""}`}
              onClick={() => navigate("/students")}
              >
                👨‍🎓 Alunos
              </button>
              
              <button
                className={`menu-item ${isActive("/analytics") ? "active" : ""}`}
                onClick={() => navigate("/analytics")}
              >
                📊 Dashboard Analítico
              </button>
            </>
          )}

        </nav>

        <div className="sidebar-footer">

          <div className="user-info">
            👤 {user?.name}
          </div>

          <button className="logout-btn" onClick={logout}>
            Sair
          </button>

        </div>

      </aside>

      {/* CONTEÚDO */}
      <main className="main-content">
        {children}
      </main>

    </div>
  );
}
