export default function ClassSelector({ classes, onSelect }) {
  return (
    <select onChange={(e) => onSelect(Number(e.target.value))}>
      <option value="">Selecione a turma</option>

      {classes.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name}
        </option>
      ))}
    </select>
  );
}
