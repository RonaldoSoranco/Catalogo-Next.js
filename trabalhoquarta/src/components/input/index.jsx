export default function Input({ rotulo, tipo, valor, aoMudar, dica }) {
  return (
    <div className="grupo-input">
      <label>{rotulo}</label>
      <input
        type={tipo}
        value={valor}
        onChange={aoMudar}
        placeholder={dica}
      />
    </div>
  );
}
