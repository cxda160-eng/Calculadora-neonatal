#!/usr/bin/env node
// Cambia el número de versión de toda la app en un solo paso.
// Uso:  node tools/version.js v125
// Actualiza VERSION en sw.js y el ?v= de cada script y hoja de estilos local en los .html de la raíz,
// para que los celulares descarguen todos los archivos nuevos (no solo los que alguien recordó cambiar).
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const v = process.argv[2];
if (!/^v\d+$/.test(v || "")) { console.error("Uso: node tools/version.js v125"); process.exit(1); }
const sw = path.join(root, "sw.js");
fs.writeFileSync(sw, fs.readFileSync(sw, "utf8").replace(/const VERSION = "v\d+";/, `const VERSION = "${v}";`));
let n = 0;
for (const f of fs.readdirSync(root).filter(f => f.endsWith(".html"))) {
  const p = path.join(root, f), a = fs.readFileSync(p, "utf8");
  const b = a.replace(/((?:src|href)="(?!https?:|\/\/)[^"?]+\.(?:js|css))\?v=[^"]*"/g, (m, u) => { n++; return `${u}?v=${v}"`; });
  if (a !== b) fs.writeFileSync(p, b);
}
console.log(`Versión ${v}: sw.js y ${n} referencias actualizadas.`);
