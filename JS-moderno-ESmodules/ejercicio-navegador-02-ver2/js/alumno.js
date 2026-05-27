"use strict";

export const alumnos = [
  { nombre: "Ana", edad: 22, curso: "Javascript moderno", activo: true },
  { nombre: "Lola", edad: 30, curso: ".NET", activo: false },
  { nombre: "Adriana", edad: 18, curso: "Spring Boot", activo: true },
  { nombre: "Andrea", edad: 32, curso: "Python", activo: false },
];

export function crearTextoAlumno(alumno) {
  return `El alumno ${alumno.nombre} tiene ${alumno.edad} años, y ${alumno.activo ? "está" : "no está"} matriculada en ${alumno.curso}.`;
}
