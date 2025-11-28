import React from "react";
import Listado from "./components/listado";
import { FormularioCliente } from "./components/formulario";
import { useClientes } from "./components/crear"; 

export const App = () => {
  const {
    clientes,
    modo,
    clienteEditando,
    iniciarCrear,
    iniciarEditar,
    cancelar,
    agregarCliente,
    actualizarCliente,
  } = useClientes(); 

  return (
    <div>
      <h1>Gestión de Clientes</h1>
      <Listado clientes={clientes} onEditar={iniciarEditar} onCrear={iniciarCrear} />
      
      {modo && (
        <FormularioCliente
          modo={modo}
          clienteEditando={clienteEditando}
          agregarCliente={agregarCliente}
          actualizarCliente={actualizarCliente}
          cancelar={cancelar}
        />
      )}
    </div>
  );
};
