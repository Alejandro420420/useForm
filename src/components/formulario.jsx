import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { validacion } from "./validacion";

export const FormularioCliente = ({ modo, clienteEditando, agregarCliente, actualizarCliente, cancelar }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(validacion),
    defaultValues: clienteEditando || { nombre: "", telefono: "" },
  });

  const onSubmit = (data) => {
    if (modo === "crear") {
      agregarCliente(data);
    } else if (modo === "editar") {
      actualizarCliente({ ...data, id: clienteEditando.id });
    }
    reset();
    cancelar();
  };

  return (
    <div>
      <h2>{modo === "crear" ? "Añadir Cliente" : "Editar Cliente"}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="nombre">Nombre</label>
          <input
            type="text"
            id="nombre"
            {...register("nombre")}
          />
          {errors.nombre && <p>{errors.nombre.message}</p>}
        </div>

        <div>
          <label htmlFor="telefono">Teléfono</label>
          <input
            type="text"
            id="telefono"
            {...register("telefono")}
          />
          {errors.telefono && <p>{errors.telefono.message}</p>}
        </div>

        <div>
          <button type="submit">Guardar</button>
          <button type="button" onClick={cancelar}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};
