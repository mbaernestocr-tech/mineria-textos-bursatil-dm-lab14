(function () {
  "use strict"; var D = window.DATOS_TEXTO, E = Comun.esc, F = Comun.fmt;
  Comun.menu("sentimiento.html");
  document.getElementById("base").textContent = F(D.tasa_base * 100, 1) + " %";
  var N = { vader: "VADER", lm: "Loughran-McDonald", finbert: "FinBERT", llm: "LLM libre (Qwen2.5-0.5B)" };
  var h = "<thead><tr><th>Motor</th><th class='num'>Cobertura</th><th class='num'>Exactitud</th><th class='num'>Exactitud balanceada</th><th class='num'>F1 macro</th><th class='num'>Exactitud contando neutral como error</th></tr></thead><tbody>";
  D.motores.forEach(function (m) { h += "<tr><th scope='row'>" + E(N[m.motor]) + "</th><td class='num'>" + F(m.cobertura * 100, 1) + " %</td><td class='num'>" + F(m.exactitud, 3) + "</td><td class='num'>" + F(m.exactitud_balanceada, 3) + "</td><td class='num'>" + F(m.F1_macro, 3) + "</td><td class='num'>" + F(m.exactitud_sobre_todos, 3) + "</td></tr>"; });
  document.getElementById("motores").insertAdjacentHTML("beforeend", h + "</tbody>");
  var col = { vader: "#93c5fd", lm: "#c4b5fd", finbert: "#86efac", llm: "#fdba74" };
  document.getElementById("g-motores").innerHTML = "<h3>Exactitud balanceada (0,5 = azar)</h3>" + Comun.barras(D.motores.map(function (m) { return { etiqueta: N[m.motor].split(" (")[0], valor: m.exactitud_balanceada, texto: F(m.exactitud_balanceada, 3), color: col[m.motor] }; }), { min: 0, max: 1, ref: 0.5, refTexto: "azar 0,5", alt: "Exactitud balanceada por motor" }) +
    "<h3>Cobertura (fracción de mensajes en que el motor opina)</h3>" + Comun.barras(D.motores.map(function (m) { return { etiqueta: N[m.motor].split(" (")[0], valor: m.cobertura, texto: F(m.cobertura * 100, 1) + " %", color: col[m.motor] }; }), { min: 0, max: 1, alt: "Cobertura por motor" });
  var A = D.noticias_por_activo.slice().sort(function (a, b) { return a.sentimiento - b.sentimiento; });
  document.getElementById("g-activos").innerHTML = Comun.barras(A.map(function (a) { return { etiqueta: a.ticker, valor: a.sentimiento, ee: a.ee, texto: F(a.sentimiento, 3) + (Math.abs(a.sentimiento) > 2 * a.ee ? " ★" : ""), color: a.sentimiento < 0 ? "#f9a8d4" : "#93c5fd" }; }), { min: -0.4, max: 0.4, ref: 0, refTexto: "0", ancho: 820, alt: "Sentimiento medio por activo con barras de error de dos errores estándar" }) +
    "<p class='leyenda'>★ = el promedio se aparta de cero más de 2 errores estándar. Rosa = negativo, azul = positivo (además del signo en el texto).</p>";
  var t = "<thead><tr><th>Activo</th><th class='num'>Noticias</th><th class='num'>Promedio</th><th class='num'>Dispersión</th><th class='num'>Error estándar</th><th>¿Distinto de cero?</th></tr></thead><tbody>";
  A.slice().reverse().forEach(function (a) { var s = Math.abs(a.sentimiento) > 2 * a.ee; t += "<tr><th scope='row'>" + E(a.ticker) + "</th><td class='num'>" + a.n_noticias + "</td><td class='num'>" + F(a.sentimiento, 3) + "</td><td class='num'>" + F(a.dispersion, 3) + "</td><td class='num'>" + F(a.ee, 3) + "</td><td><span class='etq " + (s ? "medio" : "info") + "'>" + (s ? "sí (más de 2 EE)" : "no se distingue del ruido") + "</span></td></tr>"; });
  document.getElementById("activos").insertAdjacentHTML("beforeend", t + "</tbody>");
})();
