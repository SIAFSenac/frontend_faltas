import { useEffect, useState } from "react";
import { api } from "../api";
import Layout from "../components/Layout";
import Swal from "sweetalert2";
import { buildErrorHtml, isBlank, isEmail } from "../utils/validation";

export default function InstructorManagement() {

  const [instructors, setInstructors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "INSTRUCTOR"
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const response = await api.get("/instructors");
    setInstructors(response.data);
  }

  async function handleSubmit() {

    try {
      const errors = [];

      if (isBlank(form.name)) {
        errors.push("Nome é obrigatório.");
      }

      if (!editingId && !isEmail(form.email)) {
        errors.push("Informe um email válido.");
      }

      if (!editingId && isBlank(form.password)) {
        errors.push("Senha é obrigatória.");
      }

      if (!editingId && String(form.password || "").trim().length < 6) {
        errors.push("Senha deve ter ao menos 6 caracteres.");
      }

      if (isBlank(form.role)) {
        errors.push("Selecione uma função.");
      }

      if (errors.length > 0) {
        Swal.fire({
          icon: "warning",
          title: "Campos inválidos",
          html: buildErrorHtml(errors),
        });
        return;
      }

      if (editingId) {

        await api.put(`/instructors/${editingId}`, {
          name: form.name,
          role: form.role
        });

        Swal.fire("Atualizado com sucesso");
        setEditingId(null);

      } else {

        await api.post("/instructors", form);
        Swal.fire("Instrutor criado com sucesso");

      }

      setForm({
        name: "",
        email: "",
        password: "",
        role: "INSTRUCTOR"
      });

      fetchData();

    } catch (err) {
      Swal.fire("Erro", err.response?.data?.error || "Erro inesperado", "error");
    }
  }

  async function handleDelete(id) {

    const confirm = await Swal.fire({
      title: "Excluir instrutor?",
      icon: "warning",
      showCancelButton: true
    });

    if (!confirm.isConfirmed) return;

    await api.delete(`/instructors/${id}`);
    fetchData();
  }

  async function handleResetPassword(id) {

    const confirm = await Swal.fire({
      title: "Resetar senha?",
      text: "Senha será redefinida para 123456",
      icon: "question",
      showCancelButton: true
    });

    if (!confirm.isConfirmed) return;

    await api.put(`/instructors/${id}/reset-password`);
    Swal.fire("Senha resetada para 123456");
  }

  function handleEdit(instructor) {

    setEditingId(instructor.id);
    setForm({
      name: instructor.name,
      email: instructor.email,
      password: "",
      role: instructor.role
    });
  }

  return (
    <Layout>

      <h3 className="mb-4">Gestão de Instrutores</h3>

      {/* FORM */}
      <div className="card shadow-sm p-4 mb-4">

        <div className="row">

          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Nome"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </div>

          {!editingId && (
            <>
              <div className="col-md-3">
                <input
                  className="form-control"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </div>

              <div className="col-md-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Senha"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </div>
            </>
          )}

          <div className="col-md-2">
            <select
              className="form-select"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option value="INSTRUCTOR">Instrutor</option>
              <option value="COORDINATION">Coordenação</option>
            </select>
          </div>

          <div className="col-md-1">
            <button
              className="btn btn-primary w-100"
              onClick={handleSubmit}
            >
              {editingId ? "Salvar" : "Criar"}
            </button>
          </div>

        </div>

      </div>

      {/* LISTAGEM */}
      <div className="card shadow-sm p-4">

        <table className="table table-hover">

          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Role</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {instructors.map(inst => (
              <tr key={inst.id}>
                <td>{inst.name}</td>
                <td>{inst.email}</td>
                <td>{inst.role}</td>
                <td>

                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => handleEdit(inst)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-sm btn-outline-warning me-2"
                    onClick={() => handleResetPassword(inst.id)}
                  >
                    Resetar Senha
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(inst.id)}
                  >
                    Excluir
                  </button>

                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </Layout>
  );
}
