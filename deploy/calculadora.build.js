/* Compilado generado automáticamente - Build 6CD (2026-12-17T02:20:22.894Z) */
export function sumar(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Ambos valores deben ser números");
  }
  return a + b;
}

export function calcularTotalConDescuento(subtotal, descuentoPorcentaje = 0) {
  if (subtotal < 0 || descuentoPorcentaje < 0 || descuentoPorcentaje > 100) {
    throw new Error("Parámetros inválidos");
  }
  const total = subtotal - (subtotal * descuentoPorcentaje) / 100;
  return Number(total.toFixed(2));
}
