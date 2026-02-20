import { useEffect, useState } from "react";
import { api } from "../api";
import StudentList from "../components/StudentList";
import Layout from "../components/Layout";


export default function Dashboard() {

  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [students, setStudents] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      fetchStudents(selectedClass);
    }
  }, [selectedClass]);

  async function fetchClasses() {
    const response = await api.get("/classes");
    const filtered = response.data.filter(
      (c) => c.instructorId === user.id
    );
    setClasses(filtered);
  }

async function fetchStudents(classId) {
  const response = await api.get(`/students/class/${classId}`);
  setStudents(response.data);
}


  function handleLogout() {
    localStorage.clear();
    window.location.href = "/";
  }

return (
  <Layout>

    <div className="card shadow-sm">
      <div className="card-body">

        <h4 className="mb-4">Minhas Turmas</h4>

        <select
          className="form-select mb-4"
          onChange={(e) => setSelectedClass(Number(e.target.value))}
        >
          <option value="">Selecione a turma</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {selectedClass && (
          <StudentList
            students={students}
            onRefresh={() => fetchStudents(selectedClass)}
          />
        )}

      </div>
    </div>

  </Layout>
);

}
