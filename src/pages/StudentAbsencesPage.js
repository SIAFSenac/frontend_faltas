import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";
import Layout from "../components/Layout";
import Swal from "sweetalert2";

export default function StudentAbsencesPage() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [absences, setAbsences] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editDate, setEditDate] = useState("");
  const [editReason, setEditReason] = useState("");

  useEffect(() => {
    fetchAbsences();
  }, []);

  async function fetchAbsences() {
    try {
      const response = await api.get(`/absences/student/${id}`);
      setAbsences(response.data);
    } catch {
      Swal.fire("Erro", "Não foi possível carregar as faltas.", "error");
    }
  }

  async function handleDelete(absenceId) {

    const result = await Swal.fire({
      title: "Tem certeza?",
      text: "Essa falta será removida.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Sim, excluir",
      cancelButtonText: "Cancelar"
    });

    if (!result.isConfirmed) return;

    try {
      await api.delete(`/absences/${absenceId}`);

      Swal.fire({
        icon: "success",
        title: "Excluído!",
        text: "Falta removida com sucesso.",
        timer: 1500,
        showConfirmButton: false
      });

      fetchAbsences();

    } catch {
      Swal.fire("Erro", "Não foi possível excluir.", "error");
    }
  }

  function startEdit(absence) {
    setEditingId(absence.id);

    const date = new Date(absence.date);

    const formattedDate =
      date.getFullYear() +
      "-" +
      String(date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(date.getDate()).padStart(2, "0");

    setEditDate(formattedDate);
    setEditReason(absence.reason || "");
  }

  async function handleUpdate(absenceId) {
    try {
      await api.put(`/absences/${absenceId}`, {
        date: editDate,
        reason: editReason
      });

      Swal.fire({
        icon: "success",
        title: "Atualizado!",
        text: "Falta atualizada com sucesso.",
        timer: 1500,
        showConfirmButton: false
      });

      setEditingId(null);
      fetchAbsences();

    } catch (err) {
      Swal.fire(
        "Erro",
        err.response?.data?.error || "Erro ao atualizar falta.",
        "error"
      );
    }
  }

  return (
    <Layout>

      {/* Header da página */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          Histórico de Faltas
        </h4>

        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate(-1)}
        >
          ← Voltar
        </button>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">

          {absences.length === 0 ? (
            <div className="alert alert-info">
              Nenhuma falta registrada.
            </div>
          ) : (
            absences.map((absence) => (
              <div
                key={absence.id}
                className="card mb-3 shadow-sm"
              >
                <div className="card-body">

                  {editingId === absence.id ? (
                    <div className="row align-items-end">

                      <div className="col-md-4 mb-3">
                        <label className="form-label">
                          Data
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label className="form-label">
                          Motivo
                        </label>
                        <input
                          className="form-control"
                          value={editReason}
                          onChange={(e) => setEditReason(e.target.value)}
                        />
                      </div>

                      <div className="col-md-4 mb-3 d-flex gap-2">
                        <button
                          className="btn btn-success"
                          onClick={() => handleUpdate(absence.id)}
                        >
                          Salvar
                        </button>

                        <button
                          className="btn btn-secondary"
                          onClick={() => setEditingId(null)}
                        >
                          Cancelar
                        </button>
                      </div>

                    </div>
                  ) : (
                    <div className="d-flex justify-content-between align-items-center">

                      <div>
                        <h6 className="mb-1">
                          {new Date(absence.date).toLocaleDateString()}
                        </h6>
                        <div className="text-muted">
                          {absence.reason || "Sem motivo informado"}
                        </div>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => startEdit(absence)}
                        >
                          Editar
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(absence.id)}
                        >
                          Excluir
                        </button>
                      </div>

                    </div>
                  )}

                </div>
              </div>
            ))
          )}

        </div>
      </div>

    </Layout>
  );
}
