/* Utilidades comunes: menú de navegación, formato y gráficos SVG sin librerías. */
(function () {
  "use strict";
  var PAGINAS = [["index.html", "Inicio"], ["noticias.html", "Noticias y calidad"], ["sentimiento.html", "Sentimiento"],
                 ["senal-texto.html", "Señal de texto"], ["clustering.html", "Clustering de carteras"]];
  function menu(actual) {
    var h = '<a class="saltar" href="#contenido">Saltar al contenido</a><header class="sitio"><div class="marca">Investing AI · Minería de textos · Laboratorio 14 (DM 2026-II)</div><nav class="menu" aria-label="Navegación principal">';
    PAGINAS.forEach(function (p) { h += '<a href="' + p[0] + '"' + (p[0] === actual ? ' aria-current="page"' : "") + ">" + p[1] + "</a>"; });
    h += "</nav></header>";
    document.body.insertAdjacentHTML("afterbegin", h);
    document.body.insertAdjacentHTML("beforeend", '<footer class="pie"><strong>No es asesoría de inversión.</strong> Material docente con datos reales del 4-dic-2026 (foto, no en vivo). Las recomendaciones del sistema son solo SUBE o BAJA y no garantizan resultados. Material bajo licencia CC BY 4.0 (ver README). Curso Minería de Datos, FISI-UNMSM.</footer>');
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(x, d) { return (x === null || x === undefined || (typeof x === "number" && isNaN(x))) ? "n/d" : Number(x).toFixed(d === undefined ? 2 : d).replace(".", ","); }
  // Barras horizontales SVG. filas: [{etiqueta, valor, texto, clase}] ; opciones: {min, max, ref, refTexto, ancho}
  function barras(filas, o) {
    o = o || {}; var W = o.ancho || 760, fh = 24, mi = 110, md = 120, H = filas.length * fh + 30;
    var min = o.min !== undefined ? o.min : Math.min(0, Math.min.apply(null, filas.map(function (f) { return f.valor; })));
    var max = o.max !== undefined ? o.max : Math.max.apply(null, filas.map(function (f) { return f.valor; }));
    function x(v) { return mi + (v - min) / (max - min) * (W - mi - md); }
    var s = '<svg role="img" aria-label="' + esc(o.alt || "Gráfico de barras") + '" viewBox="0 0 ' + W + " " + H + '" width="100%" style="max-width:' + W + 'px">';
    filas.forEach(function (f, i) {
      var y = 10 + i * fh, x0 = x(Math.min(0, f.valor)), x1 = x(Math.max(0, f.valor)), col = f.color || "#93c5fd";
      s += '<text x="' + (mi - 8) + '" y="' + (y + 16) + '" text-anchor="end" font-size="14">' + esc(f.etiqueta) + "</text>";
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + Math.max(1, x1 - x0) + '" height="18" fill="' + col + '" stroke="#1f2937" stroke-width="1"/>';
      if (f.ee !== undefined) { var a = x(f.valor - 2 * f.ee), b = x(f.valor + 2 * f.ee); s += '<line x1="' + a + '" x2="' + b + '" y1="' + (y + 9) + '" y2="' + (y + 9) + '" stroke="#1f2937" stroke-width="2"/><line x1="' + a + '" x2="' + a + '" y1="' + (y + 3) + '" y2="' + (y + 15) + '" stroke="#1f2937" stroke-width="2"/><line x1="' + b + '" x2="' + b + '" y1="' + (y + 3) + '" y2="' + (y + 15) + '" stroke="#1f2937" stroke-width="2"/>'; }
      s += '<text x="' + (W - md + 8) + '" y="' + (y + 16) + '" font-size="14">' + esc(f.texto) + "</text>";
    });
    if (o.ref !== undefined) s += '<line x1="' + x(o.ref) + '" x2="' + x(o.ref) + '" y1="4" y2="' + (H - 18) + '" stroke="#9d174d" stroke-width="2" stroke-dasharray="6 4"/><text x="' + x(o.ref) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="13" fill="#9d174d">' + esc(o.refTexto || "") + "</text>";
    return s + "</svg>";
  }
  window.Comun = { menu: menu, esc: esc, fmt: fmt, barras: barras };
})();
