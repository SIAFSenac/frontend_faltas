import { useEffect, useState } from "react";
import { api } from "../api";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

export default function CoordinatorDashboard() {

  const [summary, setSummary] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSummary();
  }, []);

  async function fetchSummary() {
    const response = await api.get("/followups/summary");
    setSummary(response.data);
  }

  if (!summary) return <Layout>Carregando...</Layout>;

  const steps = [
    { key: "STEP_1_STUDENT_WPP", label: "WhatsApp Aluno" },
    { key: "STEP_2_RESPONSIBLE_WPP", label: "WhatsApp Responsável" },
    { key: "STEP_3_SCHOOL_CONTACT", label: "Contato Escola" },
    { key: "STEP_4_HOME_VISIT", label: "Visita Domiciliar" }
  ];

  return (
    <Layout>

      <h4 className="mb-4">Dashboard Acompanhamento</h4>

      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <h5>Total em Acompanhamento</h5>
              <h2>{summary.total}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {steps.map(step => (
          <div className="col-md-3" key={step.key}>
            <div
              className="card shadow-sm cursor-pointer"
              style={{ cursor: "pointer" }}
              onClick={() =>
                navigate(`/coordinator/kanban/${step.key}`)
              }
            >
              <div className="card-body text-center">
                <h6>{step.label}</h6>
                <h3>{summary.steps[step.key]}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

    </Layout>
  );
}
