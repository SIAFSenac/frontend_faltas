import { useState } from "react";
import AbsenceModal from "./AbsenceModal";

export default function StudentList({ students }) {
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div className="container">
      <h3>Alunos</h3>

      {students.map((student) => (
        <div key={student.id} className="student-card">
          <div>
            {student.name}

            {student.riskFlag && (
              <span className="risk-badge">
                ⚠ Em Risco
              </span>
            )}
          </div>

          <button
            className="primary"
            onClick={() => setSelectedStudent(student)}
          >
            ➕ Lançar Falta
          </button>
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
