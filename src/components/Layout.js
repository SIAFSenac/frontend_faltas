import { useNavigate } from "react-router-dom";

export default function Layout({ children }) {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  function goHome() {
    if (!user) return;

    if (user.role === "INSTRUCTOR") {
      navigate("/dashboard");
    } else if (user.role === "COORDINATION") {
      navigate("/coordinator");
    }
  }

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>

      {/* Sidebar */}
      <div
        className="bg-dark text-white p-3"
        style={{ width: "250px" }}
      >

        <h5
          style={{ cursor: "pointer" }}
          onClick={goHome}
        >
          Sistema Evasão
        </h5>

        <hr />

        <div className="mb-3">
          <small>Usuário:</small>
          <div className="fw-bold">{user?.name}</div>
          <small className="text-muted">{user?.role}</small>
        </div>

        <hr />

        {user?.role === "INSTRUCTOR" && (
          <button
            className="btn btn-outline-light w-100 mb-2"
            onClick={() => navigate("/dashboard")}
          >
            Minhas Turmas
          </button>
        )}

        {user?.role === "COORDINATION" && (
          <>
            <button
              className="btn btn-outline-light w-100 mb-2"
              onClick={() => navigate("/coordinator")}
            >
              Dashboard
            </button>
          </>
        )}

        <hr />

        <button
          className="btn btn-danger w-100"
          onClick={handleLogout}
        >
          Sair
        </button>

      </div>

      {/* Conteúdo */}
      <div className="flex-grow-1 p-4 bg-light">
        {children}
      </div>

    </div>
  );
}
