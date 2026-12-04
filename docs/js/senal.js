(function () {
  "use strict"; var D = window.DATOS_TEXTO, E = Comun.esc, F = Comun.fmt, S = D.senal;
  Comun.menu("senal-texto.html");
  var m = S.modelo, ic = m.auc_ic95;
  document.getElementById("advertencia").innerHTML = "<strong>Señal débil.</strong> AUC del modelo en la prueba: <strong>" + F(m.auc_prueba, 3) + "</strong> (IC 95 %: " + F(ic[0], 3) + " a " + F(ic[1], 3) + "), medido en los 166 mensajes más recientes (3 y 4 de diciembre) tras entrenar con los 385 anteriores; la tasa base de «alcista» en esa prueba fue " + F(m.tasa_base_prueba, 3) + ". " + E(S.advertencia);
  var A = Object.keys(S.activos).map(function (k) { return { t: k, p: S.activos[k].prob_texto, n: S.activos[k].n_docs, c: S.activos[k].confianza }; }).sort(function (a, b) { return a.p - b.p; });
  var med = A.map(function (a) { return a.p; }).sort(function (a, b) { return a - b; }); med = (med[12] + med[13]) / 2;
  document.getElementById("g-senal").innerHTML = Comun.barras(A.map(function (a) { return { etiqueta: a.t, valor: a.p - 0.5, texto: F(a.p, 3) + " · " + a.c, color: a.p >= med ? "#86efac" : "#fdba74" }; }), { min: -0.1, max: 0.2, ref: med - 0.5, refTexto: "mediana " + F(med, 3), ancho: 820, alt: "Señal de texto por activo respecto de 0,5" }) +
    "<p class='leyenda'>Barras medidas desde 0,5. Verde = voto ▲ (mayor o igual que la mediana); naranja = voto ▼. Confianza: alta (80 o más documentos y 4 o más fuentes) o media.</p>";
  // Calibración
  var W = 420, H = 380, P = 50, s = '<svg role="img" aria-label="Curva de calibración: probabilidad predicha frente a fracción real de alcistas" viewBox="0 0 ' + W + " " + H + '" width="100%" style="max-width:' + W + 'px">';
  function X(v) { return P + v * (W - P - 14); } function Y(v) { return H - P + 10 - v * (H - P - 14); }
  s += '<rect x="' + P + '" y="4" width="' + (W - P - 14) + '" height="' + (H - P + 6) + '" fill="#fff" stroke="#6b7280"/>';
  [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (v) { s += '<text x="' + (P - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="13">' + F(v, 1) + '</text><text x="' + X(v) + '" y="' + (H - P + 28) + '" text-anchor="middle" font-size="13">' + F(v, 1) + "</text>"; });
  s += '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(1) + '" y2="' + Y(1) + '" stroke="#1f2937" stroke-dasharray="6 4"/>';
  s += '<polyline fill="none" stroke="#1d4ed8" stroke-width="2.5" points="' + D.calibracion.map(function (c) { return X(c[0]) + "," + Y(c[1]); }).join(" ") + '"/>';
  D.calibracion.forEach(function (c) { s += '<circle cx="' + X(c[0]) + '" cy="' + Y(c[1]) + '" r="5" fill="#93c5fd" stroke="#1f2937"/><text x="' + (X(c[0]) + 8) + '" y="' + (Y(c[1]) + 16) + '" font-size="12">' + F(c[0], 2) + "→" + F(c[1], 2) + "</text>"; });
  s += '<text x="' + (W / 2 + 20) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="14">probabilidad predicha</text><text transform="translate(14,' + (H / 2 - 10) + ') rotate(-90)" text-anchor="middle" font-size="14">fracción real de alcistas</text></svg>';
  document.getElementById("g-calib").innerHTML = s + "<p class='leyenda'>Línea punteada = calibración perfecta; línea azul = modelo en la prueba (166 mensajes, 3 y 4 de diciembre).</p>";
  // Tabla
  var R = D.recomendacion.map(function (r) { return Object.assign({}, r, { p: S.activos[r.ticker] ? S.activos[r.ticker].prob_texto : null }); });
  function pintar() {
    var o = document.getElementById("orden").value;
    R.sort(function (a, b) { return o === "t" ? a.ticker.localeCompare(b.ticker) : o === "p" ? b.p - a.p : b.votos4 - a.votos4 || a.ticker.localeCompare(b.ticker); });
    var h = "<thead><tr><th>Activo</th><th>Clasificadores</th><th>Regresión</th><th>Tendencia</th><th>Texto</th><th class='num'>Votos ▲</th><th class='num'>Texto (prob.)</th><th>Recomendación</th><th>Fuerza</th><th>Confianza del texto</th></tr></thead><tbody>";
    R.forEach(function (r) { var f = r.rec4.indexOf("SUBE") === 0 ? r.votos4 : 4 - r.votos4; h += "<tr><th scope='row'>" + E(r.ticker) + "</th><td>" + r.clasificadores + "</td><td>" + r.regresion + "</td><td>" + r.tendencia + "</td><td>" + r.texto + "</td><td class='num'>" + r.votos4 + "/4</td><td class='num'>" + F(r.p, 3) + "</td><td><strong>" + E(r.rec4) + "</strong></td><td><span class='etq " + (f >= 4 ? "bueno" : f === 3 ? "medio" : "info") + "'>" + f + " de 4 apoyan</span></td><td>" + E(r.confianza) + "</td></tr>"; });
    var t = document.getElementById("rec"); t.innerHTML = "<caption>Las cuatro señales por activo (▲ sube, ▼ baja)</caption>" + h + "</tbody>";
  }
  document.getElementById("orden").addEventListener("change", pintar); pintar();
  var p = D.permutacion;
  document.getElementById("perm").innerHTML = "<strong>Resultado honesto:</strong> al agregar el texto, <strong>" + p.cambios_reales + " de 26</strong> recomendaciones cambian. Con el voto de texto barajado al azar " + F(p.barajadas, 0) + " veces, también hay " + F(p.azar_media, 0) + " cambios (percentil 95 = " + p.azar_p95 + "): la probabilidad de ver tantos cambios o más por azar es <strong>" + F(p.probabilidad, 1) + "</strong>. Las 26 recomendaciones de tres señales eran SUBE; cambiar una exigiría 2 votos y clasificadores ▼, y ninguna cumple. El texto <strong>modula la fuerza</strong> (discrepa en " + D.recomendacion.filter(function (r) { return r.texto === "▼" && r.rec4.indexOf("SUBE") === 0; }).length + " de " + D.recomendacion.length + "), no la dirección.";
  document.getElementById("valid").innerHTML = "<strong>Validación prospectiva:</strong> hay <strong>" + D.validacion.fotos + "</strong> foto diaria; se necesitan al menos <strong>" + D.validacion.minimo + "</strong>. <strong>Todavía no se puede afirmar que el texto predice el precio.</strong> La correlación con el rendimiento <em>ya ocurrido</em> (Spearman " + F(D.validacion.spearman["5_sesiones"][0], 2) + " con 5 sesiones y " + F(D.validacion.spearman["1_mes"][0], 2) + " con un mes, n = " + D.validacion.spearman.n + ") no es significativa y es contemporánea.";
})();
