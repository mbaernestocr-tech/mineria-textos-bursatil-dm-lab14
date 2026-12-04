# -*- coding: utf-8 -*-
"""Abre las 5 páginas del sitio en Edge (Playwright), revisa que no haya errores de consola, opera el botón «Enviar» y guarda capturas.
Uso: python probar_paginas.py <base>   (base = ruta local de docs/ o URL de GitHub Pages)"""
import sys, os, pathlib
from playwright.sync_api import sync_playwright
base = sys.argv[1]; salida = sys.argv[2] if len(sys.argv) > 2 else "capturas"
os.makedirs(salida, exist_ok=True)
if not base.startswith("http"): base = pathlib.Path(base).resolve().as_uri() + "/"
errores = []
with sync_playwright() as p:
    nav = p.chromium.launch(channel="msedge", args=["--disable-features=LocalNetworkAccessChecks"])
    pg = nav.new_page(viewport={"width": 1200, "height": 900})
    pg.on("console", lambda m: errores.append(("console", m.text)) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errores.append(("pageerror", str(e))))
    for arch, nombre in [("index.html", "01_inicio"), ("noticias.html", "02_noticias"), ("sentimiento.html", "03_sentimiento"), ("senal-texto.html", "04_senal_texto")]:
        pg.goto(base + arch); pg.wait_for_load_state("networkidle")
        pg.screenshot(path=f"{salida}/{nombre}.png", full_page=(arch != "noticias.html"))
        print(arch, "OK", pg.title())
    pg.goto(base + "clustering.html"); pg.wait_for_load_state("networkidle")
    pg.click("text=Enviar al módulo de clustering"); pg.wait_for_selector("#reporte table")
    txt = pg.inner_text("#reporte"); print("Conservador ENC en reporte:", "6,23" in txt, "| coincide con Python:", "Verificación" in txt)
    pg.screenshot(path=f"{salida}/05_clustering_reporte_conservador.png", full_page=True)
    pg.check("input[value='Agresivo']"); pg.click("text=Enviar al módulo de clustering")
    pg.wait_for_function("document.querySelector('#reporte h2').innerText.includes('Agresivo')")
    print("Agresivo ENC 4,43:", "4,43" in pg.inner_text("#reporte"))
    pg.click("text=Comparar las 4 carteras"); pg.wait_for_selector("#comparacion table")
    t = pg.inner_text("#comparacion"); print("Comparación con 4 carteras:", all(n in t for n in ["Conservador", "Moderado", "Agresivo", "Markowitz"]))
    pg.screenshot(path=f"{salida}/06_clustering_comparacion.png", full_page=True)
    # cartera propia
    pg.locator("summary").click()
    for tk in ["AAPL", "MSFT", "XLU", "XLP"]: pg.check(f"#propia input[value='{tk}']")
    pg.click("#b-propia"); pg.click("text=Enviar al módulo de clustering"); pg.wait_for_function("document.querySelector('#reporte h2').innerText.includes('Mi cartera')")
    print("Cartera propia: OK")
    nav.close()
print("ERRORES:", errores if errores else "ninguno")
sys.exit(1 if errores else 0)
