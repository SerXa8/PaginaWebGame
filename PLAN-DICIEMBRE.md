# PLAN · Diciembre 2026

**Objetivo:** el 26 de diciembre la web está anunciada, indexable, legal y medida; del 27 al 31 solo se responde a lo que diga la gente.

| Hito | Fecha |
|---|---|
| URL pública (sin anunciar) | sáb 5 |
| Indexación solicitada en Google | vie 11 |
| Prueba de humo (go / no-go) | jue 24 |
| **Lanzamiento (anuncio)** | **sáb 26** |
| Cierre y backlog de enero | jue 31 |

**V1 publicable:** `index`, `lol`, `valorant`, `deadlockMeta`, `deadlockHeroes`.
El resto (`cs2`, `deadlock`, `deadlockHero`, `equiposLol`, `equiposValorant`, `valorantLineups`) sigue online pero con `noindex`.
Las dos páginas legales (`aviso-legal`, `privacidad`) son públicas y enlazan entre sí; no entran en el sitemap de juego.

Detalle de cada día en `TAREAS.md`. Lo recortado, en `BACKLOG.md`. Cómo usar los modelos, en `docs/como-trabajo.md`.

## Definición de "publicado"

- [x] Las 5 páginas cargan por HTTPS sin errores de consola. (Día 24)
- [x] Las 6 restantes llevan `noindex` y no están en el sitemap. (Días 2, 10 y 24)
- [x] Aviso legal, privacidad y cookies enlazados desde las 11. (Días 4 y 24)
- [ ] `sitemap.xml` aceptado en Search Console. (Pendiente: fila `/sitemap.xml` en «Couldn't fetch»; enviar una sola vez la URL completa `https://serxa8.github.io/PaginaWebGame/sitemap.xml` y esperar 24–48 h; el archivo servido es válido)
- [x] Analítica sin cookies registrando visitas. (Días 19, 24 y 29)
- [x] Rollback probado en menos de 15 minutos. (Día 23: 112 s)

## Estado al 2 de enero de 2027

- **Cerrado en lo técnico y documental:** 23 de 25 días con tarea marcados (varios por el *mínimo*, indicado en `TAREAS.md`). El colchón del día 30 se usó para cerrar el registro del 29 y adelantar el cierre del 31. El Día 29 queda ☑ por el mínimo.
- **En pausa por decisión del titular:** el Día 3 (correo real en las legales; FB-01, P1) y el Día 26 (anuncio en X/Discord + envío a participantes) siguen ☐ porque la web aún no está acabada para el público. No se publica correo ni anuncio hasta que lo esté.
- **A la espera:** feedback externo (sin anuncio no hay reportes; el registro tiene hallazgos internos y la plantilla lista) y capturas de Search Console. El `sitemap.xml` servido es válido; el envío en Search Console está pendiente de procesarse (URL completa y espera de 24–48 h).
- **Definición de «publicado»:** 5 de 6 puntos; falta `sitemap.xml` aceptado en Search Console.

## Reglas del mes

1. **Una sesión de 45–60 min al día.** Si no llegas, haces el *Mínimo* del día y anotas la desviación.
2. **Los días de colchón no tienen tarea** (7, 14, 20, 21, 25, 30). Se gastan en atrasos; si no hay atraso, descansas.
3. **Nada se marca sin su Verificación.** El modelo propone; Lighthouse, la consola y tus ojos deciden.
4. **Lo que no sea publicable va a `BACKLOG.md`.** No se abre una tarea nueva en diciembre.
5. **Una línea en `Notas` cada día.** Si no está escrito, no existe.
6. **Los días 15–17 (Tailwind) van en la rama `preview`.** Si el CSS no queda idéntico, `git revert` y al backlog.

## Calendario

**Día 0 · hoy, lun 30 nov (20 min):** `git` en el PATH, commit inicial, zip de seguridad y comprobar `npx http-server`.

### Semana 1 · puede estar online sin hacer daño

| Día | Fecha | Entregable | Min | ✓ |
|---|---|---|---|---|
| 1 | mar 1 | `audit.js`: enlaces locales rotos + tabla de `title`/`description`/`h1` | 50 | ☑ |
| 2 | mié 2 | 0 enlaces rotos + `noindex` en las 6 no publicables | 50 | ☑ |
| 3 | jue 3 | `aviso-legal.html` + `privacidad.html` | 55 | ☐ |
| 4 | vie 4 | `cookies.html` + enlaces legales en el footer de las 13 | 50 | ☑ |
| 5 | sáb 5 | **Pages activo** · recorrido en incógnito y en móvil | 40 | ☑ |
| 6 | dom 6 | favicon + iconos + imagen OG 1200×630 insertados | 60 | ☑ |
| 7 | lun 7 | *Colchón* | — | ☐ |

### Semana 2 · que Google lo entienda

| Día | Fecha | Entregable | Min | ✓ |
|---|---|---|---|---|
| 8 | mar 8 | `title`, `description`, canonical y un solo `h1` en las 5 | 60 | ☑ |
| 9 | mié 9 | Open Graph + Twitter Card en las 5, validadas | 45 | ☑ |
| 10 | jue 10 | `404.html` + `sitemap.xml` con las 5 URLs publicables | 50 | ☑ |
| 11 | vie 11 | Search Console: propiedad, sitemap y las 6 URLs | 45 | ☑ |
| 12 | sáb 12 | Textos: faltas, `TODO`, fechas de actualización | 55 | ☑ |
| 13 | dom 13 | Móvil real 375/768/1440 en las 5, sin scroll horizontal | 60 | ☑ |
| 14 | lun 14 | *Colchón* | — | ☐ |

### Semana 3 · rendimiento y accesibilidad

| Día | Fecha | Entregable | Min | ✓ |
|---|---|---|---|---|
| 15 | mar 15 | Tailwind 1/3: build compilado + capturas "antes" | 60 | ☑ |
| 16 | mié 16 | Tailwind 2/3: `index` y `lol` migradas + Lighthouse | 60 | ☑ |
| 17 | jue 17 | Tailwind 3/3: las 3 restantes + `lucide` fijado | 60 | ☑ |
| 18 | vie 18 | Accesibilidad mínima: contraste, foco, `alt`, `th scope` | 50 | ☑ |
| 19 | sáb 19 | Analítica sin cookies + `cookies.html` corregido | 55 | ☑ |
| 20 | dom 20 | *Colchón* | — | ☐ |
| 21 | lun 21 | *Colchón* | — | ☐ |

### Semana 4 · lanzar y responder

| Día | Fecha | Entregable | Min | ✓ |
|---|---|---|---|---|
| 22 | mar 22 | Recorrido en incógnito + 0 P0 abiertos | 55 | ☑ |
| 23 | mié 23 | Rollback probado + monitor + README con la URL | 50 | ☑ |
| 24 | jue 24 | **Prueba de humo: 12 puntos y decisión go/no-go** | 55 | ☑ |
| 25 | vie 25 | *Colchón* | — | ☐ |
| 26 | sáb 26 | **Anuncio** en X/Discord + enviar a participantes | 50 | ☐ |
| 27 | dom 27 | Feedback recogido y clasificado P0/P1/P2 | 45 | ☑ |
| 28 | lun 28 | P0 y P1 del feedback arreglados | 60 | ☑ |
| 29 | mar 29 | P1 restantes + revisión de analítica y Search Console | 50 | ☑ |
| 30 | mié 30 | *Colchón* | — | ☐ |
| 31 | jue 31 | Cierre: métricas, retrospectiva y `BACKLOG.md` priorizado | 45 | ☑ |
