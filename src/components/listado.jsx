const Listado = ({ clientes, onEditar, onCrear }) => {
  return (
    <div>
      <button onClick={onCrear}>Añadir cliente</button>

      <ul>
        {clientes.map((c) => (
          <li key={c.id}>
            {c.nombre} — {c.telefono}
            <button onClick={() => onEditar(c)} style={{ marginLeft: 10 }}>
              Editar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Listado;