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
  Legend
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
    labels: Object.keys(data.steps).map(step =>
      getStepLabel(step)
    ),
    datasets: [
      {
        label: "Casos por Etapa",
        data: Object.values(data.steps),
        backgroundColor: "rgba(30, 58, 138, 0.7)"
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    }
  };

  return (
    <Layout>

      <div className="container" style={{ maxWidth: "1000px" }}>

        <h4 className="mb-4">Dashboard Analítico</h4>

        {/* KPIs MAIS COMPACTOS */}
        <div className="row mb-4">

          {[
            { label: "Em Monitoramento", value: data.kpis.monitoring },
            { label: "Resolvidos no Mês", value: data.kpis.resolvedMonth },
            { label: "Evasões Confirmadas", value: data.kpis.evasion },
            { label: "Acompanhamento Ativo", value: data.kpis.activeFollowUps }
          ].map((item, index) => (

            <div className="col-md-3 col-sm-6 mb-3" key={index}>
              <div className="card shadow-sm text-center p-2">
                <small className="text-muted">{item.label}</small>
                <h5 className="fw-bold mt-1">{item.value}</h5>
              </div>
            </div>

          ))}

        </div>

        {/* GRÁFICO MENOR */}
        <div className="card shadow-sm p-3">
          <div style={{ height: "300px" }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>

      </div>

    </Layout>
  );
}
