// Prueba: el núcleo JavaScript reproduce las métricas de Python (G5_reporte_carteras.json de la Guía 5); tolerancia relativa 1e-5 (los pesos del JSON van redondeados a 6 decimales)
const fs = require("fs"), path = require("path");
const C = require("../docs/js/clustering_core.js");
const datos = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "datos", "carteras_clustering_entrada.json"), "utf8"));
const ref = JSON.parse(fs.readFileSync(process.argv[2], "utf8")).carteras;   // G5_reporte_carteras.json
let ok = true;
for (const [nombre, pesos] of Object.entries(datos.carteras)) {
  const r = C.reporte(datos, pesos, 0.5, nombre), p = ref[nombre], m = r.m;
  const pares = [["grupos", m.grupos, p.grupos], ["ENC", m.ENC, p.ENC], ["peso_mayor_grupo", m.peso_mayor_grupo, p.peso_mayor_grupo], ["DR", m.DR, p.DR],
    ["corr_media_pond", m.corr_media_pond, p.corr_media_pond], ["cofenetica", m.cofenetica, p.cofenetica], ["silueta", m.silueta, p.silueta], ["vol", m.volatilidad_anual_pct, p.volatilidad_anual_pct]];
  pares.forEach(([k, a, b]) => {
    const bn = (b === null || b === undefined) ? NaN : b;
    const bien = (isNaN(a) && isNaN(bn)) || Math.abs(a - bn) < 1e-5 * Math.max(1, Math.abs(bn));
    if (!bien) { ok = false; console.log("DIFERENCIA", nombre, k, a, bn); }
  });
  console.log(nombre.padEnd(26), "grupos", m.grupos, "ENC", m.ENC.toFixed(3), "DR", m.DR.toFixed(3), "cof", m.cofenetica.toFixed(3), "sil", isNaN(m.silueta) ? "n/d" : m.silueta.toFixed(3));
}
console.log(ok ? "PRUEBA APROBADA: JavaScript = Python en las 4 carteras" : "PRUEBA FALLIDA");
process.exit(ok ? 0 : 1);
