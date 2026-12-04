(function () {
  "use strict"; var D = window.DATOS_NOTICIAS, E = Comun.esc;
  Comun.menu("noticias.html");
  document.getElementById("total").textContent = D.total.toLocaleString("es-PE");
  var fu = Object.keys(D.por_fuente).map(function (k) { return { etiqueta: k, valor: D.por_fuente[k], texto: String(D.por_fuente[k]), color: "#93c5fd" }; }).sort(function (a, b) { return b.valor - a.valor; });
  document.getElementById("fuentes").innerHTML = Comun.barras(fu, { min: 0, alt: "Documentos por fuente" });
  var fuentes = Object.keys(D.por_fuente).sort();
  var h = "<thead><tr><th>Activo</th><th class='num'>Documentos</th><th class='num'>Fuentes</th><th class='num'>Repetición</th><th class='num'>Últimos 7 días</th><th>Confianza</th></tr></thead><tbody>";
  var nm = {}; D.items.forEach(function (i) { nm[i.t] = (nm[i.t] || 0) + 1; });
  D.resumen.forEach(function (r) {
    var baja = (nm[r.ticker] || 0) < 20;
    h += "<tr><th scope='row'>" + E(r.ticker) + "</th><td class='num'>" + r.total + "</td><td class='num'>" + r.fuentes + "</td><td class='num'>" + Comun.fmt(r.pct_dup, 1) + " %</td><td class='num'>" + Comun.fmt(r.pct_7d, 1) + " %</td><td><span class='etq " + (baja ? "alerta" : "bueno") + "'>" + (baja ? "baja confianza" : "suficiente") + "</span></td></tr>";
  });
  document.getElementById("calidad").insertAdjacentHTML("beforeend", h + "</tbody>");
  var st = document.getElementById("f-tk"), sf = document.getElementById("f-fu");
  st.innerHTML = "<option value=''>Todos</option>" + D.resumen.map(function (r) { return "<option>" + E(r.ticker) + "</option>"; }).join("");
  sf.innerHTML = "<option value=''>Todas</option>" + fuentes.filter(function (f) { return D.items.some(function (i) { return i.s === f; }); }).map(function (f) { return "<option>" + E(f) + "</option>"; }).join("");
  function ver() {
    var t = st.value, f = sf.value, q = document.getElementById("f-tx").value.toLowerCase();
    var r = D.items.filter(function (i) { return (!t || i.t === t) && (!f || i.s === f) && (!q || i.ti.toLowerCase().indexOf(q) >= 0); });
    document.getElementById("cuenta").textContent = r.length + " titulares encontrados" + (r.length > 100 ? " (se muestran 100)" : "");
    document.querySelector("#lista tbody").innerHTML = r.slice(0, 100).map(function (i) { return "<tr><td>" + E(i.f) + "</td><td>" + E(i.t) + "</td><td>" + E(i.s) + "</td><td>" + (/^https?:/.test(i.u) ? "<a href='" + E(i.u) + "' rel='noopener'>" + E(i.ti) + "</a>" : E(i.ti)) + "</td></tr>"; }).join("");
  }
  document.getElementById("b-ver").addEventListener("click", ver); ver();
})();
