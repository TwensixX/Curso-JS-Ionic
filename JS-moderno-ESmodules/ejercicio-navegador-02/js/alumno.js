"use strict";

export const alumno = {
  nombre: "Ana",
  edad: 22,
  curso: "Javascript moderno",
  activo: true,
};

export function crearTextoAlumno(alumno) {
  return `El alumno ${alumno.nombre} tiene ${alumno.edad} años, y ${alumno.activo ? "está" : "no está"} matriculada en ${alumno.curso}.`;
}
