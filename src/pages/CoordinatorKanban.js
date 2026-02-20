import { useEffect, useState } from "react";
import { api } from "../api";
import Layout from "../components/Layout";
import Swal from "sweetalert2";
import RegisterAttemptModal from "../components/RegisterAttemptModal";
import HistoryModal from "../components/HistoryModal";


export default function CoordinatorKanban() {

  const [followUps, setFollowUps] = useState([]);
  const [selectedFollowUp, setSelectedFollowUp] = useState(null);
  const [viewHistory, setViewHistory] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await api.get("/followups");
      setFollowUps(response.data);
    } catch {
      Swal.fire("Erro", "Não foi possível carregar os dados.", "error");
    }
  }

  async function advance(id) {
    const confirmAction = await Swal.fire({
      title: "Avançar etapa?",
      icon: "question",
      showCancelButton: true
    });

    if (!confirmAction.isConfirmed) return;

    await api.put(`/followups/advance/${id}`);
    fetchData();
  }

  async function resolve(id) {
    const confirmAction = await Swal.fire({
      title: "Resolver caso?",
      text: "O aluno voltará para status ativo.",
      icon: "success",
      showCancelButton: true
    });

    if (!confirmAction.isConfirmed) return;

    await api.put(`/followups/resolve/${id}`, {
      resolvedBy: "COORDINATION",
    });
    fetchData();
  }

  async function confirmEvasion(id) {
    const confirmAction = await Swal.fire({
      title: "Confirmar evasão?",
      text: "O aluno será marcado como evadido.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33"
    });

    if (!confirmAction.isConfirmed) return;

    await api.put(`/followups/confirm/${id}`);
    fetchData();
  }

  const steps = [
    { key: "STEP_1_STUDENT_WPP", label: "WhatsApp Aluno", color: "primary" },
    { key: "STEP_2_RESPONSIBLE_WPP", label: "WhatsApp Responsável", color: "warning" },
    { key: "STEP_3_SCHOOL_CONTACT", label: "Contato Escola", color: "info" },
    { key: "STEP_4_HOME_VISIT", label: "Visita Domiciliar", color: "danger" }
  ];

  return (
    <Layout>

      <h4 className="mb-4">MiniKanban - Acompanhamento</h4>

      <div className="row">

        {steps.map(step => (

          <div className="col-md-3" key={step.key}>

            <div className="card shadow-sm h-100">

              <div className={`card-header bg-${step.color} text-white text-center fw-bold`}>
                {step.label}
              </div>

              <div className="card-body">

                {followUps
                  .filter(f => f.currentStep === step.key)
                  .map(followUp => {

                    const student = followUp.student;
                    if (!student) return null;

                    // 🔥 Ordena faltas por data (mais recente primeiro)
                    const absences = (student.absences || [])
                      .sort((a, b) => new Date(b.date) - new Date(a.date));

                    const historyCount = followUp.history?.length || 0;

                    return (
                      <div key={followUp.id} className="card mb-3 border shadow-sm">

                        <div className="card-body">

                          <h6 className="fw-bold">
                            {student.name}
                          </h6>

                          <small className="text-muted d-block">
                            Turma: {student.class?.name || "N/A"}
                          </small>

                          <div className="mt-2">
                            <span className="badge bg-danger">
                              {absences.length} faltas recentes
                            </span>

                            <span className="badge bg-secondary ms-2">
                              {historyCount} tentativas
                            </span>
                          </div>

                          {/* 🔎 Lista de faltas */}
                          <div className="mt-2 small">

                            {absences.length === 0 && (
                              <div className="text-muted">
                                Nenhuma falta registrada
                              </div>
                            )}

                            {absences.slice(0, 5).map(abs => (
                              <div key={abs.id} className="d-flex justify-content-between">

                                <span>
                                  📅 {new Date(abs.date).toLocaleDateString()}
                                </span>

                                {abs.reason ? (
                                  <span className="text-muted">
                                    {abs.reason}
                                  </span>
                                ) : (
                                  <span className="text-muted fst-italic">
                                    Sem justificativa
                                  </span>
                                )}

                              </div>
                            ))}

                            {absences.length > 5 && (
                              <div className="text-muted fst-italic mt-1">
                                + {absences.length - 5} faltas anteriores
                              </div>
                            )}

                          </div>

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
                    );
                  })}

              </div>

            </div>

          </div>

        ))}

      </div>

      {selectedFollowUp && (
        <RegisterAttemptModal
          followUpId={selectedFollowUp.id}
          onClose={() => setSelectedFollowUp(null)}
          onSuccess={fetchData}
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
