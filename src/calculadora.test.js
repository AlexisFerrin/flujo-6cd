import test from "node:test";
import assert from "node:assert/strict";
import { sumar, calcularTotalConDescuento } from "../src/calculadora.js";

test("sumar dos números correctamente", () => {
  assert.equal(sumar(4, 6), 10);
});

test("sumar lanza error si el argumento no es número", () => {
  assert.throws(() => sumar("4", 6), /Ambos valores deben ser números/);
});

test("calcularTotalConDescuento aplica descuento correctamente", () => {
  assert.equal(calcularTotalConDescuento(100, 15), 85);
});

test("calcularTotalConDescuento lanza error con valores inválidos", () => {
  assert.throws(() => calcularTotalConDescuento(-10, 10), /Parámetros inválidos/);
});