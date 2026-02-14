import { useNavigate } from "react-router-dom";

export default function Layout({ children }) {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  function handleLogout() {
    localStorage.clear();
    navigate("/");
  }

  function handleHome() {
    if (user?.role === "INSTRUCTOR") {
      navigate("/dashboard");
    } else if (user?.role === "COORDINATION") {
      navigate("/coordinator");
    }
  }

  return (
    <div className="d-flex">

      {/* Sidebar */}
      <div
        className="bg-dark text-white p-3"
        style={{ width: "250px", minHeight: "100vh" }}
      >
        <h5 className="mb-4">Sistema de Evasão</h5>

        <button
          className="btn btn-outline-light w-100 mb-2"
          onClick={handleHome}
        >
          🏠 Início
        </button>

        {user?.role === "COORDINATION" && (
          <button
            className="btn btn-outline-warning w-100 mb-2"
            onClick={() => navigate("/coordinator")}
          >
            📊 Acompanhamento
          </button>
        )}

        {user?.role === "INSTRUCTOR" && (
          <button
            className="btn btn-outline-info w-100 mb-2"
            onClick={() => navigate("/dashboard")}
          >
            📚 Minhas Turmas
          </button>
        )}

        <hr />

        <button
          className="btn btn-danger w-100"
          onClick={handleLogout}
        >
          🚪 Sair
        </button>
      </div>

      {/* Conteúdo */}
      <div className="flex-fill p-4 bg-light">
        {children}
      </div>

    </div>
  );
}
