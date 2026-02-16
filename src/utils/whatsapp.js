export function openWhatsApp(phone, message = "") {
  if (!phone) return;

  const formattedPhone = phone.replace(/\D/g, "");

  const url = `https://wa.me/55${formattedPhone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}
function openWhatsApp(student) {

  let phone = null;

  if (step === "STEP_1_STUDENT_WPP") {
    phone = student?.phone;
  }

  if (step === "STEP_2_RESPONSIBLE_WPP") {
    phone = student?.responsibles?.[0]?.phone;
  }

  if (!phone) {
    Swal.fire("Telefone não encontrado");
    return;
  }

  const cleanPhone = phone.replace(/\D/g, "");

  const absences = student?.absences ?? [];
  const className = student?.class?.name ?? "Não informada";

  const message = `
Olá, aqui é do Sistema Inteligente de Monitoramento de Frequência do Senac.

Identificamos que o(a) aluno(a) ${student.name}, da turma ${className}, possui ${absences.length} faltas recentes.

Gostaríamos de entender se está tudo bem e oferecer apoio, se necessário.

Ficamos no aguardo do seu retorno.
  `.trim();

  const encodedMessage = encodeURIComponent(message);

  window.open(
    `https://wa.me/55${cleanPhone}?text=${encodedMessage}`,
    "_blank"
  );
}
