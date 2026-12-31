# Feedback · Día 27 (domingo 27) — SoloQ Challenge

**Estado:** plantilla de reporte publicada y verificada. Registro **sembrado** con los hallazgos internos y heredados de los Días 22–26, ya clasificados en P0/P1/P2.

> **No hay feedback externo todavía.** El anuncio del Día 26 sigue pendiente de publicación (ver `docs/lanzamiento-dia26.md`), así que nadie ha recibido aún el enlace por los canales oficiales. Cuando lleguen reportes de personas, se añaden a este registro con la misma plantilla y se numeran a partir de `FB-09`.

## Cómo se reporta

- **Formulario público (GitHub Issues):** <https://github.com/SerXa8/PaginaWebGame/issues/new/choose>
  - Plantilla: `.github/ISSUE_TEMPLATE/feedback.yml` (formulario de issue de GitHub).
  - Campos: dispositivo, navegador y versión, página, pasos para reproducir, qué esperabas, qué pasa en realidad, frecuencia, captura o vídeo (opcional), impacto, contacto (opcional) y tres comprobaciones.
  - El repositorio es público: el issue se publica y se ve desde la cuenta de quien lo envía. El formulario avisa de no incluir datos personales sensibles.
- **Si llega por DM, Discord o boca a boca** (el canal habitual de los participantes), copia el bloque de abajo y pídelo completo. Si faltan pasos, **pídelos antes de clasificar**; no se inventan.
  - Si la persona no tiene GitHub, se puede pegar su reporte en `docs/feedback-dia27.md` o abrir el issue desde la cuenta del proyecto citando que viene de esa persona (sin publicar sus datos personales).

```text
Dispositivo:
Navegador y versión:
Página:
Pasos para reproducir (numerados):
¿Qué esperabas?:
¿Qué pasa en realidad?:
¿Pasa siempre?: (siempre / a veces / una vez / no lo sé)
Captura o vídeo: (opcional; adjúntala o descríbela)
```

## Clasificación

| Nivel | Qué significa | Cuándo se arregla |
|---|---|---|
| **P0** | No se puede usar la web: página caída, error que bloquea la tarea, pérdida de datos o dato grave incorrecto que impide usarla. | En la ventana de 24 h, sin esperar al Día 28. |
| **P1** | Molesta, pero se puede usar: error visible, enlace roto, texto que confunde, legal incompleta, móvil incómodo. | Día 28. |
| **P2** | Detalle: texto menor, estética, aviso técnico o rendimiento no bloqueante. | Si sobra tiempo; si no, al backlog. |

Si hay duda entre dos niveles, se clasifica como **P1**. La clasificación final la confirma quien revisa el reporte; el «impacto» que marca quien lo envía es solo una pista. Solo se arregla lo bloqueante durante la ventana de 24 h; todo lo demás espera al Día 28.

## Resumen del registro (31/12/2026)

| ID | Severidad | Estado | Página | Resumen | Destino |
|---|---|---|---|---|---|
| [FB-01](#fb-01--p1--placeholder-del-correo-en-las-legales) | **P1** | Abierto | `aviso-legal.html`, `privacidad.html` | `[PON AQUÍ TU CORREO]` en el contacto legal | Día 28, en cuanto el titular pase el correo real |
| [FB-02](#fb-02--p2--enlace-opgg-de-mamielizabethfdm-da-404) | P2 | Abierto | `lol.html` | El botón OP.GG de `mamielizabeth#fdm` da 404 | Día 28 si sobra; si no, después |
| [FB-03](#fb-03--p2--1-jugadores-en-el-contador) | P2 | Abierto | `lol.html` (mismo código en `valorant`, `deadlock`, `cs2`) | El contador dice «1 jugadores» al filtrar un solo jugador | Día 28 si sobra; si no, después |
| [FB-04](#fb-04--p2--156-objetos-en-la-documentación-frente-a-225-reales) | P2 | Abierto | `README.md`, `docs/design-system.md` | La documentación dice 156 objetos; los datos tienen 225 | Día 31 (README); `design-system.md` después |
| [FB-05](#fb-05--p2--tailwind-cdn-en-10-páginas-noindexlegales404) | P2 | Aceptado en v1 | 6 `noindex`, 3 legales y `404.html` | Tailwind CDN en 10 páginas fuera de las 5 publicables | Sin acción en diciembre (asunción v1) |
| [FB-06](#fb-06--p2--robots-404) | P2 | Aceptado / no es bug | `robots.txt` | `robots.txt` da 404 | Sin acción: decisión documentada en `BACKLOG.md` |
| [FB-07](#fb-07--p2--twitch-con-un-directo-offline-en-livejson) | P2 | Abierto (operativo) | `lol.html`, `valorant.html` | Si `live.json` deja un directo offline, el iframe de Twitch da error de consola | Mitigación manual (`workflow_dispatch`); resiliencia en enero |
| [FB-08](#fb-08--p2--avisos-de-opengraphxyz-en-la-preview) | P2 | Aceptado en v1 | 5 páginas publicables | Descripción > 125 caracteres e imagen OG sin texto CTA en la preview | Sin acción en diciembre; OG por juego en enero |

**Recuento:** 0 P0 · **1 P1 abierto** (FB-01, bloqueado por el correo real) · **7 P2** (4 abiertos, 3 aceptados o sin acción en diciembre).

- **Ventana de 24 h (P0):** nada abierto.
- **Día 28 (P0 y P1):** FB-01 es el único P1; se cierra en cuanto exista el correo real del titular (no se inventa). Los P2 abiertos (FB-02, FB-03) solo se tocan si sobra tiempo después de los P0/P1.
- **Día 29:** si el feedback externo aporta P1 nuevos, se revisan aquí. La captura de Search Console sigue pendiente de proceso (no es un reporte de feedback).
- **Día 31:** FB-04 (README) y priorización del resto en `BACKLOG.md`.

## Reportes

Cada reporte tiene dispositivo/navegador de la reproducción, página, pasos reproducibles, resultado esperado y obtenido, captura o evidencia. La evidencia de la reproducción del 31/12/2026 está en `C:\AI-GameStudio\qa\dia27\` (`evidencia-dia27.json`, `verificacion.log`, `capturas\`) y se genera con `qa\dia27\scripts\verificar-dia27.js`.

### FB-01 · P1 · Placeholder del correo en las legales

- **Origen:** revisión interna del Día 22; sigue abierto en el Día 24 y en la preparación del Día 26.
- **Dispositivo / navegador:** escritorio Windows 11, Chrome 143 (headless, 1440×900). Aplica a cualquier dispositivo.
- **Página:** <https://serxa8.github.io/PaginaWebGame/aviso-legal.html> y <https://serxa8.github.io/PaginaWebGame/privacidad.html>.
- **Pasos reproducibles:**
  1. Abrir `aviso-legal.html` y bajar al apartado «1 · Titular y contacto».
  2. Leer la línea «Contacto: …»: pone `[PON AQUÍ TU CORREO]`.
  3. Repetir en `privacidad.html`, apartado «1 · Responsable del tratamiento».
- **Esperado:** un correo real de contacto del titular.
- **Obtenido:** `[PON AQUÍ TU CORREO]` en las dos páginas (un texto visible en cada una; el `<!-- TODO ... -->` del HTML no se ve). En vivo: 2 apariciones visibles en total.
- **Captura / evidencia:** `qa\dia27\capturas\fb01-aviso-legal.png`, `fb01-privacidad.png`; `evidencia-dia27.json`.
- **Clasificación:** P1 (legal incompleta y de confianza; no impide usar la web). El Día 22 ya la marcó P1.
- **Estado / destino:** abierto. Bloqueado por el correo real del titular (no se inventa). Se sustituye en las dos páginas en cuanto lo pase.

### FB-02 · P2 · Enlace OP.GG de `mamielizabeth#fdm` da 404

- **Origen:** revisión interna del Día 22 (P2-1); confirmado en los Días 24 y 26.
- **Dispositivo / navegador:** escritorio Windows 11, Chrome 143 (headless, 1440×900).
- **Página:** <https://serxa8.github.io/PaginaWebGame/lol.html>.
- **Pasos reproducibles:**
  1. Abrir `lol.html` y esperar a que cargue la tabla (4 jugadores).
  2. Buscar a `mamielizabeth` y pulsar su botón «OP.GG» (abre en pestaña nueva).
  3. Ver la respuesta de OP.GG.
- **Esperado:** la ficha del jugador en OP.GG (los otros 3 botones del ranking dan 200).
- **Obtenido:** HTTP 404 en `https://www.op.gg/summoners/euw/mamielizabeth-fdm` (redirige a `https://op.gg/lol/summoners/euw/mamielizabeth-fdm`, también 404). Los otros 3 enlaces OP.GG de la tabla dan 200.
- **Captura / evidencia:** `qa\dia27\capturas\fb02-opgg-mamielizabeth.png`; `evidencia-dia27.json` (estados de los 4 enlaces).
- **Clasificación:** P2 (un enlace externo roto de 4; la tabla y el resto de la ficha funcionan). Ya estaba clasificado P2 en el Día 22.
- **Estado / destino:** abierto, sin tocar en el Día 27 (no es bloqueante). Si sobra tiempo el Día 28, se corrige la URL o se desactiva el botón para ese jugador; si no, al backlog.

### FB-03 · P2 · «1 jugadores» en el contador

- **Origen:** revisión interna del Día 22 (texto «1 jugadores»); localizado y reproducido en el Día 27.
- **Dispositivo / navegador:** escritorio Windows 11, Chrome 143 (headless, 1440×900).
- **Página:** `lol.html`; el mismo `textContent = \`${filtered.length} jugadores\`` está en `valorant.html`, `deadlock.html` y `cs2.html`.
- **Pasos reproducibles:**
  1. Abrir <https://serxa8.github.io/PaginaWebGame/lol.html> y esperar a que cargue la tabla.
  2. Escribir `mamielizabeth` en el buscador («Buscar jugador o tag…»).
  3. Mirar el contador de la lista: queda 1 fila y el texto dice «1 jugadores».
- **Esperado:** «1 jugador» (singular) cuando queda una sola fila.
- **Obtenido:** «1 jugadores» (se ve en el contador; el resto de la tabla y el filtro funcionan).
- **Captura / evidencia:** `qa\dia27\capturas\fb03-contador-1-jugadores.png`; `evidencia-dia27.json`.
- **Clasificación:** P2 (detalle de texto; no impide buscar ni usar la tabla).
- **Estado / destino:** abierto, sin tocar en el Día 27. Si sobra tiempo el Día 28, se corrige el plural en las 4 páginas; si no, al backlog.

### FB-04 · P2 · «156 objetos» en la documentación frente a 225 reales

- **Origen:** revisión interna del Día 27 (detectado al preparar las cifras del Día 26).
- **Dispositivo / navegador:** no aplica a la web; comprobación de archivos y datos en vivo.
- **Página:** `README.md` (líneas 91 y 157) y `docs/design-system.md` (líneas 317 y 366). No aparece «156» en las páginas HTML.
- **Pasos reproducibles:**
  1. Abrir `data/deadlockItemsData.js` y contar `itemCount` y la longitud de `items`: 225 y 225 (también en vivo, 31/12/2026).
  2. Buscar `156` en `README.md`: «base de datos de 156 objetos» y «156 objetos de tienda».
  3. Buscar `156` en `docs/design-system.md`: «Grid de 156 objetos» y «objetos … (156)».
- **Esperado:** que la documentación diga 225 objetos, lo que tienen los datos.
- **Obtenido:** 156 en 2 líneas del README y 2 del design-system. El dato de 156 era el del snapshot de diciembre del Día 12; los datos crecieron a 225.
- **Captura / evidencia:** `qa\dia27\evidencia-dia27.json` (bloque `FB-04`).
- **Clasificación:** P2 (documentación interna; no afecta a la web publicada). No se usa «156» en ningún mensaje del Día 26.
- **Estado / destino:** abierto. El README se actualiza el Día 31 (cierre); `docs/design-system.md` se corrige después, sin prisa.

### FB-05 · P2 · Tailwind CDN en 10 páginas (noindex/legales/404)

- **Origen:** revisión interna del Día 22 (asunción v1).
- **Dispositivo / navegador:** no aplica; comprobación del HTML servido en vivo.
- **Página:** `cs2`, `deadlock`, `deadlockHero`, `equiposLol`, `equiposValorant`, `valorantLineups` (las 6 `noindex`), `aviso-legal`, `privacidad`, `cookies` y `404.html`.
- **Pasos reproducibles:**
  1. Abrir cualquiera de esas 10 URLs (por ejemplo `aviso-legal.html`).
  2. Ver el código fuente y buscar `cdn.tailwindcss.com` (en `cookies.html` aparece 2 veces: script y aviso de build).
- **Esperado (v1):** las 5 páginas publicables ya usan el CSS compilado `assets/app.css`; las demás no.
- **Obtenido:** las 5 publicables no cargan Tailwind CDN; las 10 restantes sí. 0 páginas publicables afectadas; 10/10 de las demás con CDN.
- **Captura / evidencia:** `qa\dia27\evidencia-dia27.json` (bloque `FB-05`).
- **Clasificación:** P2 (decisión asumida en v1; no bloquea lanzamiento).
- **Estado / destino:** aceptado en v1; sin acción en diciembre. Si se retoma, entra por `BACKLOG.md` (resiliencia de dependencias / migración de las restantes).

### FB-06 · P2 · `robots.txt` 404

- **Origen:** revisión interna del Día 22.
- **Dispositivo / navegador:** no aplica; petición HTTP a la URL pública.
- **Página:** <https://serxa8.github.io/PaginaWebGame/robots.txt>.
- **Pasos reproducibles:**
  1. Abrir la URL anterior.
  2. Ver el código 404 de GitHub Pages.
- **Esperado:** en un proyecto de GitHub Pages no se sirve `robots.txt` en la raíz del dominio; el proyecto ya decidió no usarlo.
- **Obtenido:** HTTP 404. `sitemap.xml` sí responde 200 con las 5 URLs publicables.
- **Captura / evidencia:** `qa\dia27\evidencia-dia27.json` (bloque `FB-06`); `BACKLOG.md`, decisión cerrada «`robots.txt` no se usa en Pages de proyecto».
- **Clasificación:** P2 / no es un bug de la web.
- **Estado / destino:** aceptado; sin acción.

### FB-07 · P2 · Twitch con un directo offline en `live.json`

- **Origen:** incidencia real de la primera pasada del Día 24 (31/12/2026 01:23 UTC); reproducida con `data/live.json` listando a `send0o` como en directo estando offline.
- **Dispositivo / navegador:** escritorio Windows 11, Chrome 143 (headless, 1440×900).
- **Página:** `lol.html` (y `valorant.html` si el directo es de Valorant).
- **Pasos reproducibles:**
  1. Tener `data/live.json` con un streamer marcado en directo que ya está offline (pasó con `send0o` el 31/12 a las 01:23 UTC; `decapi` ya decía «send0o is offline»).
  2. Abrir `lol.html`: el reproductor carga el iframe de Twitch (HLS en `usher.ttvnw.net`).
  3. Ver la consola: error del reproductor de Twitch y respuestas 404; el stream no arranca.
- **Esperado:** que `live.json` no incluya directos offline (lo actualiza `check_twitch.yml`), o que el reproductor falle de forma silenciosa.
- **Obtenido:** error de terceros en consola y reproductor sin reproducir hasta refrescar `live.json` (se lanzó a mano `workflow_dispatch` de `check_twitch.yml`, run `52878708669`, y `live.json` quedó vacío).
- **Captura / evidencia:** `C:\AI-GameStudio\qa\dia24\smoke-dia24-inicial.json`, `smoke-dia24-inicial.txt`, `refresco-twitch.json`; pasada final limpia en `smoke-dia24.*`.
- **Clasificación:** P2 operativo (depende de que el cron de GitHub se retrase; no hay error si `live.json` está al día).
- **Estado / destino:** abierto como limitación conocida; mitigación manual `workflow_dispatch`; la solución de fondo (resiliencia de dependencias) está en `BACKLOG.md` para enero.

### FB-08 · P2 · Avisos de OpenGraph.xyz en la preview

- **Origen:** verificación de previews del Día 26 (OpenGraph.xyz, 31/12/2026).
- **Dispositivo / navegador:** escritorio Windows 11, Chrome 143 headless (OpenGraph.xyz, consentimiento denegado).
- **Página:** las 5 páginas publicables (`index`, `lol`, `valorant`, `deadlockMeta`, `deadlockHeroes`).
- **Pasos reproducibles:**
  1. Abrir OpenGraph.xyz con cualquiera de las 5 URLs (por ejemplo <https://www.opengraph.xyz/url/https%3A%2F%2Fserxa8.github.io%2FPaginaWebGame%2F>).
  2. Denegar el consentimiento y esperar a la tarjeta.
  3. Ver el inspector: 0 errores, 2 avisos, 11 comprobaciones buenas.
- **Esperado:** una tarjeta con imagen 1200×630, título y descripción (se ve bien en X y Discord).
- **Obtenido:** los 2 avisos son «Image is missing conversion text» (la imagen OG no lleva texto CTA) y «Description is too long» (149/144/143/145/142 caracteres frente a ~125 que estima la herramienta; en las capturas la descripción se lee entera). No rompen la tarjeta.
- **Captura / evidencia:** `C:\AI-GameStudio\qa\dia26\opengraph-xyz.json`, `qa\dia26\capturas\opengraph-*-x.png` y `*-discord.png`.
- **Clasificación:** P2 (aviso de herramienta; no bloquea la preview ni el lanzamiento).
- **Estado / destino:** aceptado en v1; sin acción en diciembre. La imagen OG por juego está en `BACKLOG.md` («Cuando haya contenido de lanzamiento que compartir»).

## Feedback externo recibido

**Vacío a 31/12/2026.** El Día 26 está pendiente de publicación; no se ha anunciado en X ni Discord ni enviado a participantes, así que no hay reportes de personas que clasificar. No se simula feedback humano.

Cuando llegue un reporte:

1. Asignar el siguiente ID libre (`FB-09` en adelante) y anotar fecha, origen y canal.
2. Comprobar que trae dispositivo, navegador, página, pasos y resultado; si **faltan pasos**, pedirlos a la persona y dejarlo como **«Sin clasificar · esperando pasos»** hasta que lleguen (no se clasifica a ciegas).
3. Reproducirlo en el dispositivo/navegador indicado si es posible; si no se reproduce, anotarlo y pedir más detalle antes de cerrar.
4. Clasificar P0/P1/P2 (si hay duda, P1) y decidir destino.
5. Si es P0, arreglarlo en la ventana de 24 h; el resto espera al Día 28.
