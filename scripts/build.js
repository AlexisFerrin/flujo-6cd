import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
fs.mkdirSync(distDir, { recursive: true });

const sourceCode = fs.readFileSync(path.resolve("src/calculadora.js"), "utf8");
const compiledHeader = `/* Compilado generado automáticamente - Build 6CD (${new Date().toISOString()}) */\n`;
const compiledOutput = compiledHeader + sourceCode.trim() + "\n";

fs.writeFileSync(path.join(distDir, "calculadora.build.js"), compiledOutput, "utf8");
console.log("BUILD OK -> dist/calculadora.build.js generado");