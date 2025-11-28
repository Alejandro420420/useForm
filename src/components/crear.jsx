import { useState } from "react";

export const useClientes = () => {
  const [clientes, setClientes] = useState([
    { id: 1, nombre: "Juan", telefono: "123456" },
    { id: 2, nombre: "Ana", telefono: "987654" },
  ]);

  const [modo, setModo] = useState(null);
  const [clienteEditando, setClienteEditando] = useState(null);

  const iniciarCrear = () => {
    setModo("crear");
    setClienteEditando(null);
  };

  const iniciarEditar = (cliente) => {
    setModo("editar");
    setClienteEditando(cliente);
  };

  const cancelar = () => {
    setModo(null);
    setClienteEditando(null);
  };

  const agregarCliente = (data) => {
    setClientes([...clientes, { id: Date.now(), ...data }]);
  };

  const actualizarCliente = (data) => {
    setClientes(clientes.map((c) => (c.id === data.id ? data : c)));
  };

  return {
    clientes,
    modo,
    clienteEditando,
    iniciarCrear,
    iniciarEditar,
    cancelar,
    agregarCliente,
    actualizarCliente,
  };
};
