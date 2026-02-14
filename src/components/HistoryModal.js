export default function HistoryModal({ followUp, onClose }) {

  return (
    <div className="custom-modal-overlay">
      <div className="custom-modal">

        <h5>Histórico de Tentativas</h5>

        {followUp.history?.length === 0 ? (
          <p>Nenhuma tentativa registrada.</p>
        ) : (
          followUp.history.map((item) => (
            <div key={item.id} className="border p-2 mb-2 rounded">

              <strong>{item.step.replaceAll("_", " ")}</strong>

              <div>
                {new Date(item.contactedAt).toLocaleDateString()}
              </div>

              <div>
                {item.notes || "Sem observação"}
              </div>

              <div>
                Status: {item.success ? "Sucesso" : "Sem retorno"}
              </div>

            </div>
          ))
        )}

        <div className="text-end mt-3">
          <button className="btn btn-secondary" onClick={onClose}>
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
}
