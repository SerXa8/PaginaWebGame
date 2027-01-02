# Retrospectiva · diciembre 2026 (Día 31) — SoloQ Challenge

**Fecha de cierre:** 2027-01-02 (cierre del Día 31, que en el calendario era el jue 31 dic). El Día 30 fue colchón: se usó para cerrar el registro del Día 29 y adelantar este cierre.

## Retrospectiva en tres líneas

- **Qué costó más:** las dependencias que cambian fuera del repo (workflow de Deadlock caído desde el 7-dic por un 504 de la API, `live.json` con directos ya offline, ficha de OP.GG que devuelve 404, las 208 respuestas 404 de `valorantLineups.html` —207 JSON inexistentes más una imagen—) y la verificación en Chrome headless de cada página, estado y viewport.
- **Qué sobró:** trabajo fuera de las 5 URLs del sitemap (6 páginas `noindex`, 3 legales, 404 y el arreglo de lineups) y un kit de lanzamiento con 3 mensajes + mensaje para participantes y previews, que al cierre sigue sin publicarse.
- **Qué faltó:** publicar el anuncio (Día 26), el correo real en `aviso-legal.html` y `privacidad.html` (FB-01), la captura de Search Console (sitemap en «Couldn't fetch» y cobertura en «Processing data») y feedback externo; los rankings de CS2 y Deadlock siguen en modo demo.

## Los números del mes (sin interpretarlos)

| Indicador | Valor | Fuente |
|---|---|---|
| Visitas GoatCounter (semana 24–31 dic) | **51** (incluye visitas propias de verificación con `?dia28=...`) | `qa\dia29\capturas\goatcounter-totales-semana-2026-12-24-a-31.png` |
| Páginas top | `valorant.html` 5 · `lol.html` 4 · home 4 · `deadlockMeta.html` 3 · `deadlockHeroes.html` 3 · `deadlock.html` 3 · `cs2.html` 2; la lista visible suma 27 de 51 visitas | `qa\dia29\capturas\goatcounter-paginas-semana-2026-12-24-a-31.png` |
| Clics salientes (`is:event`) | **0 reales**; 1 evento de prueba `ext-test-local-dia19` | `qa\dia29\capturas\goatcounter-clics-salientes-semana-2026-12-24-a-31.png` |
| Feedback | 0 P0 · **1 P1 abierto** (FB-01) · 7 P2 (3 cerrados, 1 abierto operativo, 3 aceptados/sin acción) | `docs/feedback-dia27.md` |
| Prueba de humo (Día 24) | 10/12 ✅; bloqueantes 1, 2, 3 y 12 ✅ → **GO**; P8 resuelto el Día 28; P10 pendiente (Search Console) | `TAREAS.md`, Días 24 y 28 |
| Rollback | **112 s** (1 min 52 s) | `TAREAS.md`, Día 23 |
| Auditoría local | 15 páginas · 181 enlaces locales · **0 rotos** · `--seo` 5/5 OK | `node audit.js`, `node audit.js --seo` |
| Monitor | **VERDE 8/8** | `node monitor.js` |
| Anuncio (Día 26) | sin publicar; 0 feedback externo | `docs/lanzamiento-dia26.md` |
| Search Console | `sitemap.xml` en vivo: HTTP 200, `application/xml`, 5 URLs; panel: «Couldn't fetch» (reportado el 01–02/01/2027) y cobertura «Processing data»; sin capturas | `qa\dia29\evidencia-tecnica.json` + reporte del titular |

## Estado del plan

- **23 de 25 días con tarea marcados** en `PLAN-DICIEMBRE.md` (varios por el *mínimo*, indicado en sus Notas). El Día 0 (preparar el terreno) no tiene casilla en el calendario y su `Notas` en `TAREAS.md` quedó vacía.
- **Abiertos:** Día 3 (correo real en las legales, FB-01) y Día 26 (publicar el anuncio). Ambos dependen de una acción manual del titular.
- **Día 29:** marcado ☑ por el mínimo (métricas miradas y anotadas); el entregable completo no se cumple por FB-01, feedback externo y Search Console.
- **Día 30:** colchón usado para el cierre documental; sin tarea propia.
- **Definición de «publicado»:** 5 de 6 puntos cumplidos; queda «`sitemap.xml` aceptado en Search Console».

## Pendientes manuales al cierre

1. **Publicar el Día 26:** X y Discord + enviar a participantes, anotar hora y enlaces en `docs/lanzamiento-dia26.md` y marcar ☑. Después, releer GoatCounter con la hora de publicación.
2. **FB-01 (P1):** pasar el correo real que quiera publicarse y sustituir `[PON AQUÍ TU CORREO]` en `aviso-legal.html` y `privacidad.html` (1 visible en cada uno).
3. **Search Console:** en **Sitemaps**, borrar las filas que no sean `sitemap.xml` (las páginas HTML dan «Couldn't fetch»); enviar una sola vez `sitemap.xml` y esperar 24–48 h sin reenviarlo. Cuando cambie a «Correcto», guardar `gsc-sitemap.png`; en **Indexación → Páginas**, cuando termine el procesamiento, guardar `gsc-cobertura.png` en `C:\AI-GameStudio\qa\dia29\capturas\`. Si a las 48 h sigue igual, pedir indexación de las 5 URLs una a una en **Inspección de URL**.
4. **Feedback externo:** cuando llegue tras publicar, añadirlo como FB-09+ en `docs/feedback-dia27.md` con pasos reproducibles.
5. **FB-07 (P2 operativo):** si un directo offline se queda en `data/live.json`, lanzar a mano `workflow_dispatch` de `check_twitch.yml`; la mitigación de fondo está en `BACKLOG.md` (resiliencia de dependencias).

## Qué sigue

- [`BACKLOG.md`](../BACKLOG.md) — enero comprometido en orden (4 entradas) y el resto en febrero, cuando haya tráfico o algún día.
- [`TAREAS.md`](../TAREAS.md) — bitácora cerrada; Notas de los Días 29 y 31.
- [`README.md`](../README.md) — publicación, rollback y estado al cierre.
