import { useNavigate } from "react-router-dom";

export default function Layout({ children }) {

  const navigate = useNavigate();

  function handleLogout() {
    localStorage.clear();
    navigate("/");
  }

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>

      {/* Sidebar */}
      <div
        className="bg-primary text-white p-4"
        style={{ width: "250px" }}
      >
        <h5 className="mb-4">
          Sistema de Evasão
        </h5>

        <ul className="nav flex-column">

          <li className="nav-item mb-2">
            <button
              className="btn btn-link text-white text-start w-100"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>
          </li>

          <li className="nav-item mt-4">
            <button
              className="btn btn-outline-light w-100"
              onClick={handleLogout}
            >
              Sair
            </button>
          </li>

        </ul>
      </div>

      {/* Conteúdo */}
      <div className="flex-grow-1 bg-light p-4">
        {children}
      </div>

    </div>
  );
}
