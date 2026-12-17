import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const fecha = new Date().toLocaleString("es-EC");
let testOutput = "";
let testPassed = true;

try {
  testOutput = execSync("node --test", { encoding: "utf8" });
} catch (err) {
  testPassed = false;
  testOutput = (err.stdout || "") + "\n" + (err.stderr || "");
}

const buildExiste = fs.existsSync(path.resolve("dist/calculadora.build.js"));

const contenidoMd = `# Informe del Flujo 6CD

- **Fecha:** ${fecha}
- **Lenguaje:** JavaScript (Node.js)
- **Estado del Compilado (Build):** ${buildExiste ? "EXITOSO" : "FALLIDO"}
- **Estado del Testing:** ${testPassed ? "APROBADO" : "CON FALLOS"}

## Salida de Pruebas (Testing)
\`\`\`text
${testOutput.trim()}
\`\`\`
`;

const contenidoHtml = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Informe Flujo 6CD</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; background: #f8fafc; color: #0f172a; }
    .card { background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 20px; max-width: 760px; }
    pre { background: #0f172a; color: #e2e8f0; padding: 14px; border-radius: 6px; overflow-x: auto; }
    .ok { color: #15803d; font-weight: bold; }
    .err { color: #b91c1c; font-weight: bold; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Informe del Flujo 6CD</h1>
    <p><strong>Fecha:</strong> ${fecha}</p>
    <p><strong>Compilado (Build):</strong> <span class="${buildExiste ? "ok" : "err"}">${buildExiste ? "EXITOSO" : "FALLIDO"}</span></p>
    <p><strong>Testing:</strong> <span class="${testPassed ? "ok" : "err"}">${testPassed ? "APROBADO" : "CON FALLOS"}</span></p>
    <h2>Resultado de Pruebas</h2>
    <pre>${testOutput.trim()}</pre>
  </div>
</body>
</html>`;

fs.writeFileSync(path.resolve("reporte-6cd.md"), contenidoMd, "utf8");
fs.writeFileSync(path.resolve("reporte-6cd.html"), contenidoHtml, "utf8");
console.log("INFORME OK -> reporte-6cd.md y reporte-6cd.html generados");