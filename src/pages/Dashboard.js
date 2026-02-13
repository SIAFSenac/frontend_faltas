import { useEffect, useState } from "react";
import { api } from "../api";
import ClassSelector from "../components/ClassSelector";
import StudentList from "../components/StudentList";

export default function Dashboard() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [students, setStudents] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    async function fetchClasses() {
      const response = await api.get("/classes");

      const filtered = response.data.filter(
        (c) => c.instructorId === user.id
      );

      setClasses(filtered);
    }

    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      fetchStudents(selectedClass);
    }
  }, [selectedClass]);

  async function fetchStudents(classId) {
    const response = await api.get("/students");

    const filtered = response.data.filter(
      (s) => s.classId === classId
    );

    setStudents(filtered);
  }

  return (
    <div className="container">
      <h2>Minhas Turmas</h2>

      <ClassSelector
        classes={classes}
        onSelect={(id) => setSelectedClass(id)}
      />

      {selectedClass && (
        <StudentList students={students} />
      )}
    </div>
  );
}
