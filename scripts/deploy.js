import fs from "node:fs";
import path from "node:path";

const deployDir = path.resolve("deploy");
fs.mkdirSync(deployDir, { recursive: true });

const archivosADesplegar = [
  "dist/calculadora.build.js",
  "reporte-6cd.md",
  "reporte-6cd.html"
];

for (const archivo of archivosADesplegar) {
  const origen = path.resolve(archivo);
  if (fs.existsSync(origen)) {
    const destino = path.join(deployDir, path.basename(archivo));
    fs.copyFileSync(origen, destino);
  }
}

const logDeploy = `Despliegue completado: ${new Date().toISOString()}\nArtefactos desplegados: ${archivosADesplegar.join(", ")}\n`;
fs.writeFileSync(path.join(deployDir, "deploy.log"), logDeploy, "utf8");
console.log("DEPLOY OK -> Archivos publicados en ./deploy/");