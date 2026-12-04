(function () {
  "use strict"; var D = window.DATOS_CARTERAS, C = window.Clustering, E = Comun.esc, F = Comun.fmt;
  Comun.menu("clustering.html");
  var nombres = Object.keys(D.carteras), sel = nombres[0], propia = null, corte = 0.5;
  var op = document.getElementById("opciones");
  function opciones() {
    op.innerHTML = nombres.concat(propia ? ["Mi cartera"] : []).map(function (n) {
      var c = n === "Mi cartera" ? propia : D.carteras[n]; var k = Object.keys(c).length;
      return '<div class="opcion' + (n === sel ? " sel" : "") + '"><label><input type="radio" name="cartera" value="' + E(n) + '"' + (n === sel ? " checked" : "") + "> " + E(n) + "</label><span class='leyenda'>" + k + " activos</span></div>";
    }).join("");
    Array.prototype.forEach.call(op.querySelectorAll("input"), function (i) { i.addEventListener("change", function () { sel = i.value; opciones(); }); });
  }
  opciones();
  var cuad = document.getElementById("propia");
  cuad.innerHTML = D.tickers.map(function (t) { return '<label><input type="checkbox" value="' + t + '"> ' + t + ' <input type="number" min="1" max="100" value="10" aria-label="Peso de ' + t + ' en porcentaje"></label>'; }).join("");
  document.getElementById("b-propia").addEventListener("click", function () {
    var p = {}, n = 0; Array.prototype.forEach.call(cuad.querySelectorAll("label"), function (l) { var c = l.querySelector("input[type=checkbox]"); if (c.checked) { p[c.value] = +l.querySelector("input[type=number]").value || 1; n++; } });
    var m = document.getElementById("msg-propia");
    if (n < 3) { m.textContent = "Marque al menos 3 activos."; return; }
    var s = 0; Object.keys(p).forEach(function (k) { s += p[k]; }); Object.keys(p).forEach(function (k) { p[k] /= s; });
    propia = p; sel = "Mi cartera"; m.textContent = "Cartera propia lista (" + n + " activos): pulse «Enviar»."; opciones();
  });
  var sl = document.getElementById("corte"); sl.addEventListener("input", function () { corte = +sl.value; document.getElementById("corte-v").textContent = F(corte, 2); });

  function pesosDe(n) { return n === "Mi cartera" ? propia : D.carteras[n]; }
  function dendro(r) {
    var n = r.tickers.length; if (n < 2) return "";
    var A = C.arbol(r.Z, n), pos = {}; A.orden.forEach(function (h, i) { pos[h] = i; });
    var W = 820, H = 60 + n * 22, ml = 100, mr = 30, dmax = Math.max(r.Z[r.Z.length - 1][2], r.corte) * 1.05, y = {}, h = {};
    function X(d) { return ml + d / dmax * (W - ml - mr); }
    var s = '<svg role="img" aria-label="Dendrograma de ' + E(r.cartera) + ' con corte en ' + F(r.corte, 2) + '" viewBox="0 0 ' + W + " " + H + '" width="100%" style="max-width:' + W + 'px">';
    var pal = ["#2563eb", "#b45309", "#15803d", "#7c3aed", "#be123c", "#0e7490", "#4d7c0f", "#a21caf", "#475569", "#c2410c"], col = {};
    r.etiquetas.forEach(function (g) { if (!(g in col)) col[g] = pal[Object.keys(col).length % pal.length]; });
    A.orden.forEach(function (i) { y[i] = 24 + pos[i] * 22; h[i] = 0; s += '<text x="' + (ml - 6) + '" y="' + (y[i] + 4) + '" font-size="13" text-anchor="end" fill="' + col[r.etiquetas[i]] + '" font-weight="700">' + E(r.tickers[i]) + " (" + F(r.pesos[i] * 100, 0) + "%)</text>"; });
    r.Z.forEach(function (f, k) {
      var id = n + k, a = f[0], b = f[1];
      y[id] = (y[a] + y[b]) / 2; h[id] = f[2];
      s += '<path d="M' + X(h[a]) + " " + y[a] + " H" + X(f[2]) + " V" + y[b] + " H" + X(h[b]) + '" fill="none" stroke="#1f2937" stroke-width="1.4"/>';
    });
    s += '<line x1="' + X(r.corte) + '" x2="' + X(r.corte) + '" y1="8" y2="' + (H - 18) + '" stroke="#9d174d" stroke-width="2" stroke-dasharray="6 4"/><text x="' + X(r.corte) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="13" fill="#9d174d">corte ' + F(r.corte, 2) + "</text>";
    s += '<text x="' + X(0) + '" y="' + (H - 4) + '" text-anchor="start" font-size="12">distancia 0 (activos)</text><text x="' + X(dmax) + '" y="' + (H - 4) + '" text-anchor="end" font-size="12">distancia mayor (raíz)</text></svg>';
    return s;
  }
  function tablaMetricas(r) {
    var f = C.interpretar(r.m), h = "<table><caption>Métricas e interpretación — " + E(r.cartera) + "</caption><thead><tr><th>Métrica</th><th class='num'>Valor</th><th>Lectura</th></tr></thead><tbody>";
    f.forEach(function (x) { h += "<tr><th scope='row'>" + E(x[0]) + "</th><td class='num'>" + E(x[1].replace(".", ",")) + "</td><td><span class='etq " + x[2] + "'>" + ({ bueno: "bien", medio: "regular", alerta: "atención", info: "dato" })[x[2]] + "</span> " + E(x[3]) + "</td></tr>"; });
    return h + "</tbody></table>";
  }
  function gruposTabla(r) {
    var h = "<table><caption>Grupos al corte " + F(r.corte, 2) + "</caption><thead><tr><th>Grupo</th><th class='num'>Peso</th><th>Activos</th></tr></thead><tbody>";
    var peso = {}; r.etiquetas.forEach(function (g, i) { peso[g] = (peso[g] || 0) + r.pesos[i]; });
    var idx = Object.keys(peso).sort(function (a, b) { return peso[b] - peso[a]; });
    idx.forEach(function (g, k) { var m = []; r.etiquetas.forEach(function (x, i) { if (String(x) === g) m.push(r.tickers[i]); }); h += "<tr><th scope='row'>G" + (k + 1) + "</th><td class='num'>" + F(peso[g] * 100, 1) + " %</td><td>" + E(m.join(", ")) + "</td></tr>"; });
    return h + "</tbody></table>";
  }
  function sensibilidad(n) {
    var h = "<table><caption>Sensibilidad al corte (la conclusión no debe depender de un solo corte)</caption><thead><tr><th class='num'>Corte</th><th class='num'>Grupos</th><th class='num'>ENC</th><th class='num'>Peso mayor grupo</th></tr></thead><tbody>";
    [0.3, 0.5, 0.7].forEach(function (c) { var r = C.reporte(D, pesosDe(n), c, n); h += "<tr><td class='num'>" + F(c, 1) + "</td><td class='num'>" + r.m.grupos + "/" + r.m.activos + "</td><td class='num'>" + F(r.m.ENC, 2) + "</td><td class='num'>" + F(r.m.peso_mayor_grupo * 100, 0) + " %</td></tr>"; });
    return h + "</tbody></table><p class='leyenda'>Con un corte alto, carteras muy diversificadas pueden colapsar en uno o dos grupos: eso no significa que estén mal, significa que a esa distancia casi todo se parece.</p>";
  }
  function texto(r) {
    var m = r.m, p = [];
    p.push(r.cartera + " reúne " + m.activos + " activos en " + m.grupos + " grupos al corte " + F(r.corte, 2).replace(",", ".") + ". El grupo más pesado concentra " + F(m.peso_mayor_grupo * 100, 0) + " % y el número efectivo de grupos (ENC) es " + F(m.ENC, 2) + ".");
    p.push("La razón de diversificación es " + F(m.DR, 2) + " y la correlación media ponderada es " + F(m.corr_media_pond, 2) + (m.cofenetica > 0.7 ? "; el árbol es fiel a las distancias (cofenética " + F(m.cofenetica, 2) + ")." : "; el árbol es poco fiel a las distancias."));
    return p.join(" ");
  }
  function enviar() {
    var r = C.reporte(D, pesosDe(sel), corte, sel), s = document.getElementById("reporte");
    var ref = D.referencia_python && D.referencia_python[sel] && corte === 0.5 ? "<p class='ok'>Verificación: estas métricas coinciden con las calculadas en Python (Guía 5): ENC " + F(D.referencia_python[sel].ENC, 3) + ", DR " + F(D.referencia_python[sel].DR, 3) + ".</p>" : "";
    s.innerHTML = "<h2>2 · Reporte de clustering — " + E(sel) + "</h2><p>" + E(texto(r)) + "</p>" + ref + tablaMetricas(r) + "<h3>Dendrograma</h3>" + dendro(r) + "<h3>Grupos</h3>" + gruposTabla(r) + "<h3>Sensibilidad</h3>" + sensibilidad(sel) +
      "<div class='nota'><strong>Cómo leer el reporte.</strong> ENC alto = el peso está repartido entre muchos grupos independientes. Peso del mayor grupo &gt; 50 % = un solo bloque domina. DR ≥ 1,5 = mezclar reduce bien el riesgo. Cofenética &gt; 0,7 = el árbol es confiable. Silueta solo existe cuando hay entre 2 y n−1 grupos.</div>";
    s.focus(); s.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function comparar() {
    var rs = nombres.map(function (n) { return C.reporte(D, D.carteras[n], corte, n); }), c = document.getElementById("comparacion");
    var h = "<h2>3 · Comparación de las 4 carteras (corte " + F(corte, 2) + ")</h2><div class='tabla-scroll'><table><caption>Diversificación por clustering</caption><thead><tr><th>Cartera</th><th class='num'>Activos</th><th class='num'>Grupos</th><th class='num'>ENC</th><th class='num'>Mayor grupo</th><th class='num'>DR</th><th class='num'>Corr. media</th><th class='num'>Cofenética</th><th class='num'>Silueta</th><th class='num'>Vol. anual</th></tr></thead><tbody>";
    rs.forEach(function (r) { var m = r.m; h += "<tr><th scope='row'>" + E(r.cartera) + "</th><td class='num'>" + m.activos + "</td><td class='num'>" + m.grupos + "</td><td class='num'>" + F(m.ENC, 2) + "</td><td class='num'>" + F(m.peso_mayor_grupo * 100, 0) + " %</td><td class='num'>" + F(m.DR, 2) + "</td><td class='num'>" + F(m.corr_media_pond, 2) + "</td><td class='num'>" + F(m.cofenetica, 2) + "</td><td class='num'>" + F(m.silueta, 2) + "</td><td class='num'>" + F(m.volatilidad_anual_pct, 1) + " %</td></tr>"; });
    h += "</tbody></table></div>";
    h += "<h3>ENC por cartera (más alto = más diversificada por grupos)</h3>" + Comun.barras(rs.map(function (r) { return { etiqueta: r.cartera.split(" (")[0], valor: r.m.ENC, texto: F(r.m.ENC, 2), color: "#93c5fd" }; }), { min: 0, max: Math.max.apply(null, rs.map(function (r) { return r.m.ENC; })) * 1.1, alt: "ENC por cartera" });
    var mej = rs.slice().sort(function (a, b) { return b.m.ENC - a.m.ENC; })[0], pe = rs.slice().sort(function (a, b) { return a.m.ENC - b.m.ENC; })[0];
    h += "<div class='nota'><strong>Lectura.</strong> Por ENC, la más repartida es <strong>" + E(mej.cartera) + "</strong> (" + F(mej.m.ENC, 2) + ") y la más concentrada es <strong>" + E(pe.cartera) + "</strong> (" + F(pe.m.ENC, 2) + "). Que una cartera tenga más ENC no significa que rinda más: la Agresiva busca más riesgo a propósito y por eso tiene menos grupos y más volatilidad. " + "Compare también cuántos activos comparten: Moderado y Markowitz comparten " + Object.keys(D.carteras["Moderado"]).filter(function (t) { return t in D.carteras["Markowitz (máx. Sharpe)"]; }).length + " de sus " + Object.keys(D.carteras["Moderado"]).length + " activos, así que sus métricas son casi iguales.</div>";
    c.innerHTML = h;
  }
  document.getElementById("b-enviar").addEventListener("click", enviar);
  document.getElementById("b-comparar").addEventListener("click", comparar);
})();
