# Minería de textos para Investing AI y clustering de carteras — Laboratorio 14 (Minería de Datos)

[![Licencia: CC BY 4.0](https://img.shields.io/badge/licencia-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
![Python 3.10](https://img.shields.io/badge/python-3.10-blue.svg)
![Notebooks ejecutados](https://img.shields.io/badge/notebooks-5%20ejecutados-brightgreen.svg)
![No es asesoría de inversión](https://img.shields.io/badge/no%20es-asesor%C3%ADa%20de%20inversi%C3%B3n-red.svg)

## ▶ Sitio web publicado (GitHub Pages)

**[Abrir el sitio: https://mbaernestocr-tech.github.io/mineria-textos-bursatil-dm-lab14/](https://mbaernestocr-tech.github.io/mineria-textos-bursatil-dm-lab14/)**

| Página | Qué hace |
|---|---|
| [**Inicio**](https://mbaernestocr-tech.github.io/mineria-textos-bursatil-dm-lab14/) | Presenta las cuatro páginas y la advertencia de uso |
| [**1 · Noticias y calidad**](https://mbaernestocr-tech.github.io/mineria-textos-bursatil-dm-lab14/noticias.html) | 2 166 documentos de 8 fuentes sobre 26 activos: fuentes, cobertura, repetición, antigüedad y buscador de titulares |
| [**2 · Sentimiento**](https://mbaernestocr-tech.github.io/mineria-textos-bursatil-dm-lab14/sentimiento.html) | VADER, Loughran-McDonald, FinBERT y un LLM libre contra 551 mensajes con etiqueta real; promedio por activo con su error estándar |
| [**3 · Señal de texto**](https://mbaernestocr-tech.github.io/mineria-textos-bursatil-dm-lab14/senal-texto.html) | Probabilidad por activo, calibración, recomendación con cuatro señales y prueba contra el azar |
| [**4 · Clustering de carteras**](https://mbaernestocr-tech.github.io/mineria-textos-bursatil-dm-lab14/clustering.html) | Elija una cartera (o arme la suya), pulse **Enviar al módulo de clustering** y obtenga el reporte con métricas e interpretación; **Comparar las 4 carteras** |

[![Módulo de clustering de carteras: reporte de la cartera Conservador](capturas/05_clustering_reporte_conservador.png)](https://mbaernestocr-tech.github.io/mineria-textos-bursatil-dm-lab14/clustering.html)

Los datos van **incrustados** en las páginas (sin servidores ni librerías externas), así que también se ven abriendo `docs/index.html` en local. Es una **foto del 4-dic-2026**, no un tablero en vivo. Los cálculos del clustering se hacen en su navegador con JavaScript y **reproducen los de Python** (prueba en `scripts/`).

**ES** · Cinco notebooks de Python, ya ejecutados, que agregan un **módulo de texto** al sistema *Investing AI*: recolectan noticias de varias fuentes, las preparan con NLP, comparan cuatro motores de sentimiento (VADER, Loughran-McDonald, FinBERT de Hugging Face y un LLM libre), construyen una **señal de texto** (probabilidad de 0 a 1), la integran como cuarta señal de la recomendación (solo **SUBE** o **BAJA**) y comparan la **diversificación por clustering** de las carteras Conservador, Moderado, Agresivo y de Markowitz. La regla que recorre todo: **toda cifra sale de una ejecución y se compara con una referencia ingenua**.

**EN** · Five executed Python notebooks that add a **text-mining module** to the *Investing AI* system: multi-source news collection, NLP preprocessing, four sentiment engines (VADER, Loughran-McDonald, Hugging Face FinBERT and a free LLM), a **text signal** (probability 0–1) integrated as a fourth vote in the UP/DOWN recommendation, and a **clustering-based diversification report** for four portfolios. Every figure comes from a run and is compared with a naive baseline.

Material para el curso de Minería de Datos de la FISI-UNMSM (semestre 2026-II, Tema 15: Minería de textos), por Ernesto D. Cancho-Rodríguez. Continúa el [Laboratorio 13 (interpretabilidad)](https://github.com/mbaernestocr-tech/interpretabilidad-bursatil-dm-lab13) y se apoya en la [línea base Investing AI](https://github.com/mbaernestocr-tech/w14-investing-ai-linea-base).

## Contenido

- [Sitio web](#-sitio-web-publicado-github-pages)
- [Resultados en una mirada](#resultados-en-una-mirada)
- [Notebooks](#notebooks)
- [Guías y presentación en PDF](#guías-y-presentación-en-pdf)
- [Figuras, diagramas y capturas](#figuras-diagramas-y-capturas)
- [Datos de respaldo](#datos-de-respaldo)
- [Prompts ESLBHP](#prompts-eslbhp)
- [Cómo ejecutarlo](#cómo-ejecutarlo)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Alcance y advertencias](#alcance-y-advertencias)
- [Cómo citar y licencia](#cómo-citar-y-licencia)

## Resultados en una mirada

Datos reales del **4-dic-2026** (26 activos de la línea base). Las cifras salen de los notebooks.

| Pregunta | Resultado | Referencia o contraste | Lectura |
|---|---|---|---|
| ¿Cuántos textos hay y cuán repetidos? | **2 166** documentos únicos de 8 fuentes | Duplicados 2,6 % (2 223 crudos); NVDA 129 documentos, EPU 65 | La cobertura es desigual: la confianza por activo debe reflejarlo |
| ¿La lista estándar de *stopwords* daña el sentido? | Altera **123 de 1 835** titulares (6,7 %) | Contiene 15 negaciones: «not good» pierde el «not» | Se usa una lista que conserva la negación |
| ¿Qué motor de sentimiento es mejor? (551 mensajes con etiqueta del autor) | FinBERT: exactitud balanceada **0,766**, pero opina solo en el **32,5 %** | LLM libre 0,697 (cobertura 72,6 %); VADER 0,659 (67,7 %); LM 0,656 (35,0 %); tasa base «alcista» 70,8 % | No hay ganador sin decir si se valora cobertura o precisión |
| ¿El clasificador de texto predice? (prueba cronológica de 166 mensajes) | TF-IDF: AUC **0,655**, IC 95 % 0,572 a 0,736 | Tasa base 81,6 % → 45,8 % (cambio de régimen); solo-activo AUC 0,441 | Señal débil; la calibración sobrestima unos 10 puntos |
| ¿El texto cambia la recomendación? | **0 de 26** cambian | Permutación (2 000 barajadas): también 0 | Es un modulador de confianza (discrepa en 13 activos), no un predictor demostrado |
| ¿Se puede afirmar que el texto anticipa el precio? | **No todavía** | Hay 1 foto diaria; se necesitan 20 | Spearman +0,19 (p = 0,36) y −0,30 (p = 0,14) con n = 26: no significativos y contemporáneos |
| ¿Qué cartera está más repartida por grupos? | ENC: Moderado **6,33**, Markowitz **6,33**, Conservador **6,23**, Agresivo **4,43** | DR 2,13 / 2,15 / 2,43 / 1,55; Moderado y Markowitz comparten 8 de 9 activos | Con corte 0,7 la Agresiva colapsa en 1 grupo: se reporta la sensibilidad al corte |

## Notebooks

Cinco notebooks con las salidas incluidas, en [`notebooks/`](notebooks/). Semilla 2026; división cronológica; corren en Google Colab (CPU).

| Notebook | Tema |
|---|---|
| [`G1`](notebooks/26.12.04.Lab14-G1_WebMining_Noticias.ipynb) | Web mining de noticias de varias fuentes |
| [`G2`](notebooks/26.12.04.Lab14-G2_NLP_Titulares.ipynb) | NLP de titulares: negación, stemming, TF-IDF |
| [`G3`](notebooks/26.12.04.Lab14-G3_Sentimiento_VADER_LM_FinBERT_LLM.ipynb) | Cuatro motores de sentimiento contra etiquetas reales |
| [`G4`](notebooks/26.12.04.Lab14-G4_Clasificador_Texto_Senal.ipynb) | Clasificador de texto y señal de texto con validación honesta |
| [`G5`](notebooks/26.12.04.Lab14-G5_Integracion_Clustering_Carteras.ipynb) | Integración en la recomendación, prueba contra el azar y clustering de carteras |

## Guías y presentación en PDF

- Guías de laboratorio (solo PDF) en [`guias_pdf/`](guias_pdf/): G1 (17 págs.), G2 (21), G3 (19), G4 (21) y G5 (25).
- Presentación de la sesión (solo PDF): [`presentacion/26.12.04.DM_S15_MineriaTextos.pdf`](presentacion/26.12.04.DM_S15_MineriaTextos.pdf) (23 láminas).

## Figuras, diagramas y capturas

- [`figuras/`](figuras/): las figuras producidas por los notebooks (11 PNG).
- [`diagramas/`](diagramas/) y [`diagramas_misiones/`](diagramas_misiones/): UML en blanco (imprimible) ya **renderizado en PNG** con sus **fuentes PlantUML** (`.puml`): componentes, secuencia, clases, actividades y casos de uso, más los cuatro diagramas de las misiones del trabajo grupal.
- [`capturas/`](capturas/): capturas de pantalla del sitio publicado (inicio, noticias, sentimiento, señal de texto, clustering con reporte y comparación).

## Datos de respaldo

En [`datos/`](datos/), con el prefijo `26.12.04.`; los notebooks los leen de aquí si no los encuentran en local:

| Archivo | Contenido |
|---|---|
| `noticias_26_activos.csv`, `noticias_meta.json` | Foto del día: titulares y resúmenes de RSS y foros públicos, con enlace a la fuente |
| `G2_resumen_por_activo.csv` | Documentos, fuentes y repetición por activo |
| `G3_comparacion_motores.csv`, `G3_sentimiento_por_activo.csv`, `G3_noticias_con_sentimiento_finbert.csv` | Resultados de sentimiento |
| `G4_senal_texto.json` | Señal de texto por activo (contrato del sistema) |
| `G5_recomendacion_consolidada.csv`, `G5_historial_senal_texto.csv` | Recomendación con cuatro señales e historial de la señal |
| `G5_reporte_diversificacion.csv`, `G5_reporte_carteras.json` | Métricas de clustering de las cuatro carteras (referencia de Python) |
| `carteras_clustering_entrada.json` | Correlación, covarianza anual y pesos de las cuatro carteras que recibe el módulo de clustering |
| `stocktwits_mensajes_26_activos.csv` | 2 701 mensajes públicos de StockTwits (id, activo, texto, etiqueta del autor y fecha; sin nombres de usuario), 652 con etiqueta Bullish/Bearish: son la verdad de referencia de G3 y G4 |

Los mensajes son de terceros y se incluyen solo con fines educativos; se pueden regenerar con `scripts/ampliar_stocktwits.py`. Con este archivo en `datos/`, G3 y G4 corren en Colab sin pasos adicionales.

## Prompts ESLBHP

[`prompts-eslbhp/`](prompts-eslbhp/): prompts hiperdetallados con etiquetas (XML) para pedir a un asistente de IA cada pieza del laboratorio (auditoría, recolector, NLP, sentimiento, clasificador, integración, **módulo de clustering con el botón «Enviar»**, despliegue de los modelos del curso y guion del video). Hay un archivo maestro y uno por prompt. Verifique siempre lo que devuelva la IA.

## Cómo ejecutarlo

```bash
pip install -r requirements.txt            # o abrir los notebooks en Google Colab
node scripts/probar_clustering_contra_python.js datos/26.12.04.G5_reporte_carteras.json   # JavaScript = Python
python scripts/probar_paginas.py docs capturas_nuevas                                      # prueba las 5 páginas con Edge (Playwright)
```

Para ver el sitio en local, abra `docs/index.html` en el navegador.

## Estructura del repositorio

```text
docs/                  sitio de GitHub Pages (index + 4 páginas, css/, js/ con los datos incrustados)
notebooks/             5 notebooks ejecutados (G1–G5)
guias_pdf/             guías de laboratorio, solo PDF
presentacion/          presentación de la sesión, solo PDF
diagramas/             UML en blanco: PNG + fuentes .puml
diagramas_misiones/    UML de las 4 misiones del trabajo grupal: PNG + .puml
figuras/               figuras producidas por los notebooks
datos/                 CSV y JSON precargables
prompts-eslbhp/        prompts hiperdetallados (XML)
capturas/              capturas de pantalla del sitio
scripts/               recolectores de datos y pruebas
```

## Alcance y advertencias

- **No es asesoría de inversión.** El sistema solo emite **SUBE** o **BAJA** y no garantiza resultados.
- La señal de texto es **débil** y **no se ha validado en forma prospectiva** (1 foto diaria de 20 necesarias). Las correlaciones con el rendimiento ya ocurrido son contemporáneas.
- Las etiquetas de sentimiento son las que puso cada autor en StockTwits: son ruidosas y cambian de régimen (81,6 % alcistas en entrenamiento y 45,8 % en prueba).
- Los motores se comparan con su **cobertura**; ningún motor supera con claridad a «siempre alcista» en exactitud simple.
- El clustering describe la **diversificación según la correlación histórica**; más ENC no implica más rentabilidad, y la conclusión depende del corte del árbol.
- Una fuente puede fallar el día de la recolección (ese día GDELT respondió HTTP 429 y SEC EDGAR se omitió): se documenta y no se inventan datos.
- **Videos del trabajo final:** se puede usar IA en el desarrollo, los diagramas y la presentación; el **video** debe ser grabado por los integrantes (no generado con IA).

## Cómo citar y licencia

Cancho-Rodríguez, E. D. (2026). *Minería de textos para el sistema Investing AI y clustering de carteras — Laboratorio 14 (Minería de Datos, FISI-UNMSM)* [Material docente]. https://github.com/mbaernestocr-tech/mineria-textos-bursatil-dm-lab14

Licencia **CC BY 4.0** (ver [`LICENSE`](LICENSE)); [`CITATION.cff`](CITATION.cff) incluye los metadatos.
