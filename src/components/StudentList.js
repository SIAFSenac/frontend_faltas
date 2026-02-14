import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AbsenceModal from "./AbsenceModal";

export default function StudentList({ students }) {

  const navigate = useNavigate();
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div>

      {students.map((student) => (
        <div key={student.id} className="card mb-3 shadow-sm">

          <div className="card-body d-flex justify-content-between align-items-center">

            <div>
              <h6 className="mb-1">{student.name}</h6>

              {student.riskFlag && (
                <span className="badge bg-danger">
                  Em Risco
                </span>
              )}
            </div>

            <div className="d-flex gap-2">

            <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() =>
                  navigate(`/students/${student.id}/absences`, {
                  state: { studentName: student.name }
                })
                }
>
  Ver Faltas
</button>


              <button
                className="btn btn-primary btn-sm"
                onClick={() => setSelectedStudent(student)}
              >
                Lançar Falta
              </button>

            </div>

          </div>
        </div>
      ))}

      {selectedStudent && (
        <AbsenceModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}

    </div>
  );
}
