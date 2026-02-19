import { useEffect, useState } from "react";
import { api } from "../api";
import Layout from "../components/Layout";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { getStepLabel } from "../utils/follow-up-steps";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function DashboardAnalytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const response = await api.get("/dashboard/analytics");
    setData(response.data);
  }

  if (!data) return <Layout><p>Carregando...</p></Layout>;

  const chartData = {
    labels: Object.keys(data.steps).map((step) => getStepLabel(step)),
    datasets: [
      {
        label: "Casos por Etapa",
        data: Object.values(data.steps),
        backgroundColor: "rgba(30, 58, 138, 0.7)",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <Layout>
      <div className="container" style={{ maxWidth: "1080px" }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h4 className="mb-1">Dashboard Analítico</h4>
            <small className="text-muted">Visão geral dos indicadores</small>
          </div>
        </div>

        <div className="kpi-grid mb-4">
          {[
            { label: "Em Monitoramento", value: data.kpis.monitoring },
            { label: "Resolvidos no Mês", value: data.kpis.resolvedMonth },
            { label: "Evasões Confirmadas", value: data.kpis.evasion },
            { label: "Acompanhamento Ativo", value: data.kpis.activeFollowUps },
          ].map((item, index) => (
            <div className="kpi-card" key={index}>
              <div className="kpi-title">{item.label}</div>
              <div className="kpi-value kpi-accent">{item.value}</div>
            </div>
          ))}
        </div>

        <div className="card shadow-sm p-3">
          <div style={{ height: "340px" }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
