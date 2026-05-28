export function contarProductos(lista) {
  return lista.length;
}

export function calcularPrecioTotal(lista) {
  let total = 0;
  for (const producto of lista) {
    total += producto.precio;
  }
  return total;
}

export function obtenerNombres(lista) {
    const nombres = lista.map(lista => lista.nombre);
    return nombres;
}

export function crearTextoResumen(lista) {
    return `Hay ${contarProductos(lista)} productos y el precio total es de ${calcularPrecioTotal(lista)}€`
}
