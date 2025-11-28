import * as yup from "yup";

export const validacion = yup.object({
  nombre: yup.string().required("El nombre es obligatorio"),
  telefono: yup
    .string()
    .matches(/^[0-9]+$/, "Debe ser numérico")
    .min(6, "Debe tener al menos 6 dígitos")
    .required("El teléfono es obligatorio"),
});