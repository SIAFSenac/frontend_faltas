import { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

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

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      if (response.data.user.role === "COORDINATION") {
        navigate("/coordinator");
      } else {
        navigate("/dashboard");
      }

    } catch {
      alert("Login inválido");
    }
  }

  return (
    <div className="login-page">

      <div className="login-container">

        <img
          src={logo}
          alt="SIMF"
          style={{ width: "180px", marginBottom: "20px" }}
        />

        <h4 className="mb-4">
          Sistema Inteligente para Monitoramento de Frequência
        </h4>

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
