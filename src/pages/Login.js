import { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin() {
    try {

      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

    
      if (user.role === "COORDINATION") {
        navigate("/coordinator");
      } else {
        navigate("/dashboard");
      }

    } catch {
      Swal.fire("Erro", "Login inválido", "error");
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">

        <h2>Sistema de Evasão</h2>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Entrar
        </button>

      </div>
    </div>
  );
}
