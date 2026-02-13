import { useEffect, useState } from "react";
import { api } from "../api";

export default function StudentAbsencesModal({ student, onClose }) {

  const [absences, setAbsences] = useState([]);

  useEffect(() => {
    if (student?.id) {
      fetchAbsences();
    }
  }, [student]);

  async function fetchAbsences() {
    try {
      const response = await api.get(`/absences/student/${student.id}`);
      setAbsences(response.data);
    } catch (err) {
      alert("Erro ao carregar faltas.");
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Deseja realmente excluir esta falta?")) return;

    try {
      await api.delete(`/absences/${id}`);
      fetchAbsences();
    } catch (err) {
      alert("Erro ao excluir falta.");
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h4>Faltas - {student.name}</h4>

        {absences.length === 0 ? (
          <p>Nenhuma falta registrada.</p>
        ) : (
          absences.map((absence) => (
            <div key={absence.id} style={{ marginBottom: 12 }}>

              <strong>
                {new Date(absence.date).toLocaleDateString()}
              </strong>

              <div>
                {absence.reason || "Sem motivo informado"}
              </div>

              <div style={{ marginTop: 5 }}>
                <button
                  style={{ marginRight: 5 }}
                  onClick={() => handleDelete(absence.id)}
                >
                  🗑 Excluir
                </button>
              </div>

            </div>
          ))
        )}

        <div style={{ marginTop: 15 }}>
          <button onClick={onClose}>
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
}
