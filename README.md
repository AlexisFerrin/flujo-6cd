# Flujo 6CD - Proyecto DevOps / Git

Este proyecto implementa un flujo automatizado de 6 etapas en JavaScript/Node.js con control de versiones en Git y respaldo en GitHub.

## Estructura del proyecto
- `src/`: Lógica principal (`calculadora.js`) y pruebas unitarias (`calculadora.test.js`).
- `scripts/`: Scripts de automatización para compilación (`build.js`), generación de informes (`report.js`) y despliegue (`deploy.js`).
- `dist/`: Archivos generados tras la compilación.
- `deploy/`: Artefactos finales publicados junto con `deploy.log`.
- `reporte-6cd.md` y `reporte-6cd.html`: Informes automáticos del flujo.
- `package.json`: Orquestación de todos los comandos del pipeline.

## Cómo ejecutar el flujo completo
Para correr todas las etapas en cadena, ejecuta en la terminal:

```bash
npm run 6cd
npm run build: Compila el código hacia ./dist/.

npm test: Ejecuta las pruebas unitarias.

npm run report: Genera los reportes en Markdown y HTML.

npm run deploy: Publica los artefactos en ./deploy/.
---

### 2. Guion de 30 segundos para explicarlo en clase
> *"Este es mi repositorio `flujo-6cd` en GitHub, donde implementé un pipeline automatizado de 6 etapas con Node.js. En `package.json` orquesté todo para que, con un solo comando —`npm run 6cd`—, el sistema compile el código de `src/` hacia la carpeta `dist/`, ejecute las pruebas unitarias, genere los reportes automáticos en Markdown y HTML, y finalmente despliegue los artefactos junto con su log en la carpeta `deploy/`. Todo quedó versionado con Git y subido a mi repositorio público en GitHub."*

---

Pega primero el `README.md` en GitHub, guarda los cambios y ya lo tienes 10/10 para presentar. ¿Necesitas algo más o ya quedó listo?
