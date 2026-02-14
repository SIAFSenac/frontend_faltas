import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";
import Layout from "../components/Layout";
import Swal from "sweetalert2";
import RegisterAttemptModal from "../components/RegisterAttemptModal";
import HistoryModal from "../components/HistoryModal";

export default function CoordinatorKanbanStep() {

  const { step } = useParams();
  const navigate = useNavigate();

  const [followUps, setFollowUps] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedFollowUp, setSelectedFollowUp] = useState(null);
  const [viewHistory, setViewHistory] = useState(null);

  useEffect(() => {
    fetchData(1);
  }, [step]);

  async function fetchData(pageNumber) {

    const response = await api.get(
      `/followups?step=${step}&page=${pageNumber}&limit=20`
    );

    setFollowUps(response.data.data);
    setPage(response.data.page);
    setTotalPages(response.data.totalPages);
  }

  async function advance(id) {
    await api.put(`/followups/advance/${id}`);
    fetchData(page);
  }

  async function resolve(id) {
    await api.put(`/followups/resolve/${id}`);
    fetchData(page);
  }

  async function confirmEvasion(id) {
    await api.put(`/followups/confirm/${id}`);
    fetchData(page);
  }

  return (
    <Layout>

      {/* Topo */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h4>
          Etapa: {step.replaceAll("_", " ")}
        </h4>

        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/coordinator")}
        >
          ← Voltar para Dashboard
        </button>

      </div>

      {/* Cards */}
      <div className="row">

        {followUps.map(followUp => {

          const student = followUp.student;
          if (!student) return null;

          return (
            <div key={followUp.id} className="col-md-4 mb-3">

              <div className="card shadow-sm h-100">

                <div className="card-body">

                  <h6 className="fw-bold">
                    {student.name}
                  </h6>

                  <small className="text-muted d-block">
                    Turma: {student.class?.name}
                  </small>

                  <div className="mt-3 d-grid gap-2">

                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => setSelectedFollowUp(followUp)}
                    >
                      Registrar Tentativa
                    </button>

                    <button
                      className="btn btn-sm btn-outline-dark"
                      onClick={() => setViewHistory(followUp)}
                    >
                      Ver Histórico
                    </button>

                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => advance(followUp.id)}
                    >
                      Avançar Etapa
                    </button>

                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => resolve(followUp.id)}
                    >
                      Resolver
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => confirmEvasion(followUp.id)}
                    >
                      Confirmar Evasão
                    </button>

                  </div>

                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* Paginação fixa no rodapé da página */}
      <div className="d-flex justify-content-center align-items-center mt-4">

        <button
          className="btn btn-outline-secondary me-3"
          disabled={page === 1}
          onClick={() => fetchData(page - 1)}
        >
          Anterior
        </button>

        <span>
          Página {page} de {totalPages}
        </span>

        <button
          className="btn btn-outline-secondary ms-3"
          disabled={page === totalPages}
          onClick={() => fetchData(page + 1)}
        >
          Próxima
        </button>

      </div>

      {/* Modais */}
      {selectedFollowUp && (
        <RegisterAttemptModal
          followUpId={selectedFollowUp.id}
          onClose={() => setSelectedFollowUp(null)}
          onSuccess={() => fetchData(page)}
        />
      )}

      {viewHistory && (
        <HistoryModal
          followUpId={viewHistory.id}
          onClose={() => setViewHistory(null)}
        />
      )}

    </Layout>
  );
}
