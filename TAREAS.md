# TAREAS · Diciembre 2026

Detalle de los 31 días de `PLAN-DICIEMBRE.md`. Cada día tiene cuatro campos:

- **Entregable** — qué existe al terminar. Es lo único que se mide.
- **Verificación** — cómo se comprueba, sin interpretación. Si no pasa, no está hecho.
- **Mínimo si no llego** — la versión de 15 minutos que evita romper la racha.
- **Notas** — una línea al terminar, con la fecha. Es el registro del mes.

Los días de colchón (7, 14, 20, 21, 25, 30) no aparecen aquí: no tienen tarea.

---

## Día 0 · lun 30 nov — Preparar el terreno (20 min)

**Entregable:** git disponible, repo con un commit, copia de seguridad.
**Verificación:** `git --version` responde, `git status` no dice "not a repository", `npx http-server` sirve la web en el 8080.
**Mínimo si no llego:** instalar git y nada más.

1. `git` no está en el PATH de esta máquina. Instálalo (Git for Windows) o confirma con qué lo gestionas (GitHub Desktop, VS Code). Los días 15, 16, 17 y 23 dependen de esto.
2. Comprueba `node --version`: los scripts de `data/` y `audit.js` lo necesitan.
3. Commit inicial con todo lo actual y un zip del repo en una carpeta fuera del proyecto.
4. Abre la web con `npx http-server -p 8080`, nunca con `file://` (las rutas y los `fetch` se comportan distinto).

**Notas:**

---

## Semana 1 · Puede estar online sin hacer daño

## Día 1 · mar 1 — Script de auditoría

**Entregable:** `audit.js` en la raíz que, para cada `.html`, imprime una tabla con: enlaces locales rotos y `title` / `description` / número de `h1`.
**Verificación:** ejecutarlo dos veces da la misma salida, sin excepciones, con 11 filas.
**Mínimo si no llego:** solo el chequeo de enlaces.
**Depende de:** Día 0.

1. Pídeselo a `qwen-coder-8k` con la plantilla 2 de `docs/como-trabajo.md`: primero el diagnóstico, sin tocar nada.
2. Importante: en Windows `fs.existsSync` no distingue mayúsculas. El script tiene que listar el directorio y comparar la cadena exacta, o no detectará los fallos que sí verá Linux.
3. Debe ignorar URLs externas (`http`, `//`, `mailto`) y quedarse con rutas relativas, incluidas las de `Valorant/` y las que llevan espacios o `.JPG`.
4. Guárdalo en la raíz: se reutiliza el día 5 (en la URL real) y el día 22.

**Notas:**
- 2026-12-01 · `audit.js` operativo: 11 páginas, 80 enlaces locales, 0 rotos; doble ejecución idéntica y detección de mayúsculas probada con fixture. Sin desviación.

---

## Día 2 · mié 2 — Enlaces y `noindex`

**Entregable:** `audit.js` sale a 0 rotos y las 6 páginas no publicables llevan `<meta name="robots" content="noindex">`.
**Verificación:** ver el `<head>` en el navegador (no en el editor) y buscar `noindex`; el script, ejecutado dos veces, sigue a 0.
**Mínimo si no llego:** el `noindex` en las 6.
**Depende de:** Día 1.

1. Arregla lo que saque el script. Los sospechosos habituales: `Valorant/ValorantLineups/`, extensiones en mayúscula y espacios en el nombre.
2. Páginas a las que se les pone `noindex` en v1: `cs2.html`, `deadlock.html`, `deadlockHero.html`, `equiposLol.html`, `equiposValorant.html`, `valorantLineups.html`. Son 6 líneas a mano: no hace falta script.
3. En cada una, deja un comentario encima explicando la condición para quitarlo. Ejemplo: `<!-- noindex v1: quitar cuando existan páginas estáticas por héroe -->`.
4. `deadlockHero.html` es el caso especial: un solo HTML sirve ~47 héroes por `?hero=`. Quitarlo del índice es la decisión correcta para v1; generar 47 páginas estáticas está en `BACKLOG.md`.
5. Comprueba que el banner de demo de `cs2` y `deadlock` sigue saliendo (depende de `demo: true` en `data/`).

**Notas:**
- 2026-12-02 · `noindex, follow` + comentario de salida en las 6; las 5 publicables limpias; `audit.js` 0 rotos en dos ejecuciones idénticas; comprobado en el HTML servido (no en el editor) y banner demo de `cs2`/`deadlock` visible. Sin desviación.

---

## Día 3 · jue 3 — Aviso legal y privacidad

**Entregable:** `aviso-legal.html` y `privacidad.html` con el diseño del hub.
**Verificación:** puedes explicar en voz alta cada dato que declaras tratar. Si no, sobra.
**Mínimo si no llego:** solo `privacidad.html`.
**Depende de:** —

1. `aviso-legal.html`: titular (tu nombre o alias), email de contacto y una frase clara de que **no hay afiliación** con Riot Games, Valve ni Twitch.
2. `privacidad.html`: qué se trata de verdad hoy — logs del hosting (GitHub Pages, que registra IPs), embeds de Twitch y nada más. No declares analítica: todavía no existe.
3. Base legal de cada tratamiento y cómo ejercer los derechos (email). No inventes NIF, dirección ni empresa.
4. Si usas un generador o plantilla, léela entera y quita cualquier promesa que no puedas cumplir (plazos de respuesta, cookies que no usas, cesiones a terceros que no existen).
5. DeepSeek solo si te atascas con la redacción. **Nunca publiques texto legal generado por un 14B sin leerlo**: afirmará cosas falsas sobre tus datos.

**Notas:**
- 2026-12-03 · `aviso-legal.html` y `privacidad.html` creadas con el diseño del hub; `audit.js` 0 rotos en 13 páginas (86 enlaces). Declarados solo los tratamientos reales: logs de GitHub Pages, recursos CDN, embeds de Twitch/TikTok/YouTube y correo. Sin cookies propias ni analítica. **Pendiente antes del Día 4:** sustituir `[PON AQUÍ TU CORREO]` (2 sitios) y lectura completa en voz alta; el ☑ del plan queda sin marcar hasta entonces.
- 2027-01-02 · El titular decide **no poner todavía** el correo de contacto: se pospone el ☑ (y FB-01 sigue abierto, P1) hasta que la web esté lista para el público. No se publica ningún correo sin su confirmación.

---

## Día 4 · vie 4 — Cookies y enlaces legales

**Entregable:** `cookies.html` + los 3 enlaces legales en el footer de las 13 páginas (las 11 + las 2 legales).
**Verificación:** el script de inserción ejecutado dos veces no duplica nada; las 13 tienen los 3 enlaces.
**Mínimo si no llego:** enlazar solo desde las 5 publicables.
**Depende de:** Día 3.

1. `cookies.html` v1 habla solo de lo que hay: almacenamiento y cookies de terceros de los embeds de Twitch (y de la propia página de Twitch si se abre). Sin banner mientras no haya cookies propias: se explica, no se pide permiso.
2. El día 19 se reescribe el apartado de analítica cuando elijas proveedor. Deja el hueco marcado.
3. Pide al coder un script idempotente que meta los 3 `<a>` en el `<footer>` de cada HTML (13 archivos), con el mismo estilo que los enlaces existentes.
4. Revisa a ojo un footer móvil: 3 enlaces más no deben romper la línea.

**Notas:**
- 2026-12-05 · Día 4 completado. `cookies.html` v1 habla solo de terceros (Twitch, vídeos de TikTok/YouTube/Twitch en lineups y recursos CDN), sin banner y con el hueco de analítica marcado para el Día 19. `addLegalLinks.js` inserta la nav legal en el footer de las 13 páginas y crea footer en las 6 que no tenían; ejecutado dos veces: 13/13 con los 3 enlaces, sin duplicados. `audit.js`: 0 rotos en 14 páginas (133 enlaces). La nav usa `flex-wrap`, pero **falta la comprobación visual en móvil**. **Sigue pendiente del Día 3:** sustituir `[PON AQUÍ TU CORREO]` en `aviso-legal.html` y `privacidad.html` antes de publicar.

---

## Día 5 · sáb 5 — Activar GitHub Pages

**Entregable:** `https://serxa8.github.io/PaginaWebGame/` sirviendo las 11 páginas por HTTPS.
**Verificación:** incógnito, caché limpia, 11 URLs con 200 y consola limpia en las 5.
**Mínimo si no llego:** que la home cargue en la URL real.
**Depende de:** Días 2 y 4.

1. Settings → Pages → Deploy from branch `main` / `/ (root)`. Espera el deploy (1–2 min) y mira la pestaña Actions si algo falla.
2. Recorre las 11. Aquí es donde aparecen los fallos de mayúsculas: GitHub corre en Linux y es sensible a mayúsculas.
3. Vuelve a pasar `audit.js` contra la URL real, no contra el disco.
4. Comprueba que `data/*.js` y `data/live.json` cargan y que el estado "sin directos" se ve bien.
5. **A partir de aquí la web es pública.** No pasa nada: las 6 están con `noindex` y ya hay capa legal.

**Notas:**
- 2026-12-05 · Día 5 completado. Push con el git de SourceTree (`d6a8d5e..c387ef7`); Pages redesplegó en ~45 s. Las 11 páginas y las 3 legales responden 200 por HTTPS, con la nav legal en las 14 y `noindex` en las 6 no publicables. Todos los recursos locales referenciados cargan (`data/*.js`, `data/live.json`, JS/CSS) y el estado «sin directos» es correcto con `live.json` vacío. La comprobación HTTP cubre el paso 3 (`audit.js` solo mira el disco). **Pendiente manual:** recorrido en incógnito/móvil y consola limpia en las 5; y sustituir `[PON AQUÍ TU CORREO]` en `aviso-legal.html` y `privacidad.html`, que ya están publicadas con el marcador.

---

## Día 6 · dom 6 — Identidad y assets

**Entregable:** `assets/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` (180×180), `icon-512.png` y `assets/og-default.jpg` (1200×630, <300 KB), insertados en las 11.
**Verificación:** Ctrl+F5 en 2 navegadores y `opengraph.xyz` previsualiza la imagen con título.
**Mínimo si no llego:** favicon + imagen OG, sin insertar en todas.
**Depende de:** Día 5.

1. El favicon se cachea y engaña: prueba siempre en incógnito o con Ctrl+F5.
2. La imagen OG debe leerse a tamaño de tarjeta: logo, nombre del sitio y nada más. Sin texto pequeño.
3. Pide al coder el script que inserta los `<link>` de iconos y `theme-color` en las 11, idempotente.
4. Si el logo no existe todavía, usa un monograma de 2 letras. No bloquees el día por esto.

**Notas:**
- 2026-12-06 · `assets/` creado: `favicon.ico` (16/32/48), `favicon-32.png`, `apple-touch-icon.png` (180), `icon-512.png` y `og-default.jpg` 1200×630 (97 KB, <300 KB), con monograma SQ sobre `#0b0d12`. `addIcons.js` inserta iconos + `theme-color` en las 14 páginas (11 + 3 legales); doble ejecución: 14 insertados y luego 14 saltados, sin duplicados; respeta CRLF/LF. `audit.js`: 0 rotos (175 enlaces). Añadidos `og:title`, `og:description` y `og:image` absoluta solo a `index.html` para poder validar la tarjeta (el resto, Día 9). Verificado por HTTP local: los 5 assets responden 200 con su content-type. Publicado en `15d388b`; en vivo los 5 assets responden 200 y Microlink lee `og:title`, `og:description`, `og:image` y el favicon. **Pendiente:** Ctrl+F5 en 2 navegadores y comprobación móvil del footer legal; sigue pendiente sustituir `[PON AQUÍ TU CORREO]` en `aviso-legal.html` y `privacidad.html`.

---

## Semana 2 · Que Google lo entienda

## Día 8 · mar 8 — SEO on-page de las 5

**Entregable:** las 5 publicables con `title` ≤60, `description` 140–155, canonical absoluto y un solo `h1`.
**Verificación:** script que liste `title`/`description`/`h1` de las 5 y detecte duplicados y longitudes fuera de rango.
**Mínimo si no llego:** `title` y `description`.
**Depende de:** Día 5 (la URL real ya existe).

1. Canonical: `https://serxa8.github.io/PaginaWebGame/<pagina>.html`. Para la home, `https://serxa8.github.io/PaginaWebGame/` — sin `index.html`, o tendrás dos URLs para la misma página.
2. `index.html`, `deadlockMeta.html` y `deadlockHeroes.html` ya tienen `h1`. `lol.html` y `valorant.html` no: añádelo sin cambiar el diseño (la etiqueta, no el estilo visual).
3. `title` único por página, con la keyword al principio. `description` escrita para que alguien haga clic, no para rellenar.
4. `deadlockHeroes` y `deadlockMeta` ya tienen `description`: revísala, no la reescribas por reescribir.

**Notas:**
- 2026-12-08 · Día 8 hecho: las 5 publicables con `title` propio ≤60 (54–58), `description` de 140–155 (142–149) y canonical absoluto; `h2`→`h1` en `lol.html` y `valorant.html` con las mismas clases (sin cambio visual). `node audit.js --seo`: 5 OK; `node audit.js`: 14 páginas y 0 rotos. Sincronizados `og:title`/`og:description` de `index.html`. **Pendiente:** commit y comprobación en vivo (git no está en el PATH).

---

## Día 9 · mié 9 — Open Graph y Twitter Cards

**Entregable:** `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name` y `twitter:card=summary_large_image` en las 5.
**Verificación:** al menos 3 páginas probadas en `opengraph.xyz`, no solo en el editor.
**Mínimo si no llego:** `og:title`, `og:description` y `og:image` en las 5.
**Depende de:** Días 6 y 8.

1. Reutiliza el `title` y la `description` del día 8: no inventes textos nuevos.
2. `og:image` absoluta (`https://serxa8.github.io/...`), nunca relativa: las tarjetas sociales no resuelven rutas locales.
3. Aquí la prueba real es pegar el enlace en un DM propio. Si sale pelado, falta `og:image` o la ruta no es absoluta.

**Notas:**
- 2026-12-10 · Día 9 implementado en las 5 publicables: `og:title`, `og:description`, `og:image`, `og:url`, `og:type` (`website`), `og:site_name` (`SoloQ Challenge`) y `twitter:card` (`summary_large_image`) + `twitter:title`/`description`/`image`. Textos reutilizados del Día 8; `og:url` idéntico al canonical de cada página; imagen absoluta a `assets/og-default.jpg` (200, 97 KB). Comprobación local: 0 etiquetas faltantes y 0 duplicadas en las 5; `node audit.js` 0 rotos (175 enlaces). Publicado en `8df08d0` y desplegado; validación externa de 4 páginas vía Microlink con `og:title`, `og:description` y `og:image` correctos (home, `lol`, `valorant` y `deadlockMeta`). **Pendiente para marcar el ☑:** abrir 3 enlaces en `opengraph.xyz` desde el navegador (aquí devolvió 429) y el DM propio, que es la verificación literal del día.
- 2027-01-02 · Cierre del Día 9: la verificación externa se completó con la evidencia del Día 26 (`qa\dia26`, `opengraph-xyz.json`): OpenGraph.xyz **5/5** (0 errores, 2 avisos, 11 OK) y previews de X y Discord revisadas. El DM propio queda como paso manual dentro del Día 26 (publicación pendiente). Plan ☑.

---

## Día 10 · jue 10 — 404 y sitemap

**Entregable:** `404.html` con el diseño del hub y `sitemap.xml` con las 6 URLs publicables.
**Verificación:** una URL inventada devuelve el 404 personalizado **con status 404** (míralo en Network) y el XML valida.
**Mínimo si no llego:** el `sitemap.xml`.
**Depende de:** Días 8 y 9 (las URLs canónicas ya están decididas).

1. El sitemap lleva solo la home y las 5 publicables. Las `noindex` no se incluyen: mandar una URL `noindex` es contradecirte.
2. `404.html` en la raíz, con enlaces a inicio y a los 3 juegos reales. GitHub Pages lo sirve solo si está en la raíz del sitio.
3. **No pierdas tiempo con `robots.txt`:** en Pages de proyecto solo se lee en `https://serxa8.github.io/robots.txt`, no en `/PaginaWebGame/`. Usa `meta robots` + sitemap y ya está.
4. Valida el XML antes de subirlo. Un `<loc>` con espacio o sin `https` rompe el envío del día 11.

**Notas:**
- 2026-12-10 · Día 10 implementado: `404.html` con el diseño del hub (header con logo, «404» en degradado, 3 cards a LoL/Valorant/Deadlock Meta y footer legal), `noindex` y rutas absolutas para que funcione desde cualquier URL desconocida; `audit.js`: 0 rotos en 15 páginas. `sitemap.xml` parseado como XML válido con 5 URLs: home + `lol`, `valorant`, `deadlockMeta` y `deadlockHeroes`; las 5 responden 200 en vivo. **Desviación detectada:** el plan pide «6 URLs», pero V1 solo tiene 5 páginas publicables (la home es una de ellas); la sexta no existe y las 6 restantes son `noindex`, que el paso 2 prohíbe incluir. Publicado en `8df08d0` y verificado en vivo: URL inventada → status **404** con la página personalizada y `noindex`; `sitemap.xml` responde 200 con las 5 URLs. Sin desviación pendiente salvo la diferencia 6/5 URLs.

---

## Día 11 · vie 11 — Search Console

**Entregable:** propiedad de tipo **prefijo de URL** `https://serxa8.github.io/PaginaWebGame/` verificada y sitemap enviado.
**Verificación:** captura de "Sitemap: Correcto" y de la inspección de una URL.
**Mínimo si no llego:** propiedad verificada.
**Depende de:** Días 5 y 10.

1. Tipo **prefijo de URL**, no "dominio": no tienes DNS propio, la verificación por dominio fallaría.
2. Verifica por etiqueta meta (un `<meta name="google-site-verification">` en `index.html`) o por archivo HTML en la raíz. El archivo es más rápido de revertir.
3. Envía el `sitemap.xml` y espera a que diga "Correcto". Tarda de minutos a un día.
4. Pide indexación de las 6 URLs una a una. No hagas 6 peticiones seguidas si la consola empieza a rechazar: 2 o 3 y el resto mañana.
5. Bing Webmaster Tools solo si te sobra tiempo. No es bloqueante.

**Notas:**
- 2026-12-13 · Día 11 cerrado. Verificación por archivo HTML `google01c7c7a64315de38.html` (53 B, contenido `google-site-verification: google01c7c7a64315de38.html`) añadida a la raíz y publicada en `597a89f`; la URL live respondió 200 (~30 s tras el deploy) y el contenido se comprobó con GET. El usuario confirma la propiedad de prefijo `https://serxa8.github.io/PaginaWebGame/` verificada y el envío del sitemap; la indexación se pidió sobre las **5** URLs publicables (la sexta del plan no existe, ver Día 10). **Pendiente de adjuntar:** capturas de «Sitemap: Correcto» e «Inspección de URL».

---

## Día 12 · sáb 12 — Contenido y ortografía

**Entregable:** 0 `TODO`/`lorem`/`prueba`/`xxx`, nombres y cifras que cuadran con `data/`, fecha de última actualización visible donde toca.
**Verificación:** `grep` de esos términos a 0; cada cifra del texto tiene su línea en `data/`.
**Mínimo si no llego:** los títulos y los H1.
**Depende de:** Día 8.

1. Pasa `qwen-chat-8k` por los textos, pero **tú verificas nombres de jugadores, equipos y cifras**: el local se los inventa con total tranquilidad.
2. Fecha de actualización visible en `deadlockMeta` y `deadlockHeroes`, que comen de snapshots. Si el dato es de la semana pasada, que se sepa.
3. Revisa los enlaces externos (OP.GG, Tracker, Twitch, deadlock-api) uno a uno: los que devuelvan 404 se quitan o se corrigen.
4. En las 6 `noindex` no gastes tiempo: se revisan cuando vuelvan al índice.

**Notas:**
- 2026-12-13 · Día 12 (sáb 12) cerrado en las 5 publicables. Textos revisados: 0 `TODO`/`lorem`/`xxx` en las 5; cifras contrastadas con `data/` (44 héroes = `heroCount` y longitud del array, umbral 500 = `MIN_SAMPLE`, 7/30/90 = `periodDays`, «cuatro semanas» = `movement`); fechas visibles conectadas (`meta-updated` 17-nov, `hero-updated`/`footer-updated` 30-nov, guías 12-nov). Enlaces externos: OP.GG 200 (redirige a `op.gg/lol/...`), Twitch 200 y `deadlock-api.com` 200; **Tracker.gg devuelve 403 a peticiones automáticas**, comprobar 2 fichas a mano en el navegador. Ajustes de texto: separador «FPS · FACEIT» en `index`, guion largo en el footer de `lol`/`valorant` y comentario del Día 19 en `cookies` reformulado. `audit.js` ignora el archivo de verificación de Google: 15 páginas y 0 rotos (175 enlaces). **Hallazgo y arreglo:** el workflow `update-deadlock` falló el 7-dic (último éxito 30-nov). Reproducido en local: `GET /v1/analytics/hero-ban-stats` sin bucket a 90 días devuelve **504** y el script solo reintentaba 429; con `bucket` o en tramos ≤60 días responde 200. `updateDeadlock.js` ahora reintenta 5xx y errores de red con backoff y trocea la consulta de bans en ventanas de 30 días (`getPeriodBans`). Ejecución local completa en 3 min (44 héroes, 156 objetos, 44 fichas) y datos refrescados a 13-dic; el d30 coincide exacto con la API (156.467 bans) y el d90 queda a 0,07 % del semanal por bordes de bucket. **Pendiente heredado:** el correo real en `aviso-legal`/`privacidad` (Día 3), aplazado por decisión del usuario.

---

## Día 13 · dom 13 — QA responsive real

**Entregable:** capturas a 375, 768, 1024 y 1440 px de las 5, sin scroll horizontal de página.
**Verificación:** DevTools con el aviso de scroll horizontal activado: si la página se mueve, no está hecho.
**Mínimo si no llego:** `index` y `lol` a 375 px.
**Depende de:** Día 5.

1. Tablas: el scroll va dentro de la tabla, nunca de la página, y la primera columna queda sticky (`docs/architecture.md`, §7 punto 5).
2. Modales y reproductor de Twitch: que se cierren y no tapen contenido en móvil.
3. Botones por debajo de 44 px y textos cortados son los dos fallos más fáciles de ver a ojo.
4. Abre al menos una página en un móvil real. DevTools miente con el `hover` y con el ancho real de pantalla.

**Notas:**
- 2026-12-14 · Día 13 (dom 13) cerrado en el colchón. 20 capturas (5 × 375/768/1024/1440) en `C:\AI-GameStudio\qa\dia13` (fuera del repo, con `LECTURA.txt` y `report.json`); `scrollWidth === clientWidth` en 20/20 (antes: index 423 px y lol/valorant 603 px a 375). Arreglos: cabeceras de `index`/`lol`/`valorant` (marca compacta, badge sin partirse, patrón de `deadlockMeta`), barras de filtros sin `min-w-[700px]` en móvil y con grupos que envuelven, eliminado el `px-4` anidado de lol/valorant, primera columna sticky en las tablas de lol/valorant por debajo de 1024, objetivos táctiles de 44 px (filtros y cierre de modales) y `min-w-0` en los paneles de modal (se abrían a 571 px). Verificado: sticky con la tabla desplazada (celda `#` a 17 px con `scrollLeft` 475/519), modales de lol/valorant/deadlockHeroes a 343/343/351 px con cierre 44×44, 0 texto cortado, 0 botones < 44 px por debajo de 1024 y `audit.js` 0 rotos (15 páginas, 175 enlaces). **Pendiente manual:** móvil real (paso 4). **Hallazgo para el Día 22:** en `index` no cargan las imágenes de LoL (contentstack, 412) ni de Valorant (rgpub, 404); las tarjetas quedan en negro. No hay Twitch embebido en las 5: el paso 2 queda cubierto por los modales.

---

## Semana 3 · Rendimiento y accesibilidad

## Día 15 · mar 15 — Tailwind 1/3: compilar

**Entregable:** `tailwindcss@3` como devDependency, `input.css` con las 3 directivas y `assets/app.css` generado. Capturas "antes" de `index`, `lol` y `valorant`.
**Verificación:** `app.css` contiene clases que solo aparecen en JS (busca 2 o 3 a mano) y pesa menos de 50 KB.
**Mínimo si no llego:** que compile una vez.
**Depende de:** Día 5. **Rama `preview`.**

1. Comando: `npx tailwindcss@3 -i input.css -o assets/app.css --content "./*.html" --content "./data/*.js" --minify`
2. El segundo `--content` es obligatorio: `data/deadlockUI.js` genera 27 `class="` desde JavaScript. Sin eso, Tailwind las purga y las páginas se rompen.
3. Fija la versión 3 explícitamente. La 4 cambia el CLI y el comando de arriba deja de valer.
4. **Hoy no se toca ninguna página.** Solo se genera el CSS y se compara con las capturas.
5. Antes de empezar, guarda las capturas de Lighthouse móvil. Sin "antes" no hay "después" que valga.

**Notas:**
- 2026-12-26 · Día 15 (mar 15) hecho en la rama `preview`. `tailwindcss@3.4.19` fijado como devDependency (`package.json` + `package-lock.json`), `input.css` con las 3 directivas, `tailwind.config.js` (`content: ["./*.html", "./data/*.js"]`) y `npm run build:css` → `assets/app.css` de 37,5 KB (38.422 bytes), reproducible (mismo SHA-256 en dos builds). **Desviación:** en 3.4.19 el CLI con `--content` repetido solo escanea el último (`--content "./*.html" --content "./data/*.js"` ignoraba el HTML); los dos globs van en `tailwind.config.js`. Verificación: `app.css` contiene clases que solo existen en JS (`bg-amber-900/40` y `hover:border-amber-500/30` de `data/deadlock.js`, `w-3.5`/`h-3.5` de `data/deadlockUI.js`) y pesa <50 KB. Ninguna página tocada (siguen con el CDN). Capturas "antes" a 390 y 1440 px de `index`/`lol`/`valorant` y Lighthouse móvil antes en `C:\AI-GameStudio\qa\dia15` (fuera del repo): Perf 91/84/86, A11y 94/90/90, BP 100/77/77, SEO 100/100/100. `.gitignore` con `node_modules/`. Commit solo en `preview`; los cambios del Día 13 siguen sin commitear en el working tree.

---

## Día 16 · mié 16 — Tailwind 2/3: migrar dos

**Entregable:** `index.html` y `lol.html` con `<link rel="stylesheet" href="assets/app.css">` en lugar del CDN. Lighthouse antes/después anotado.
**Verificación:** consola sin el aviso de `cdn.tailwindcss.com` y comparación a ojo con la captura del día 15.
**Mínimo si no llego:** solo `index.html`.
**Depende de:** Día 15.

1. Se quita `<script src="https://cdn.tailwindcss.com"></script>` y se pone el `<link>`. Nada más.
2. Si algo se ve distinto, no sigas migrando: busca la clase que falta en `app.css`. Si no está, o el `--content` no la ve, o se construye por concatenación (`'bg-' + color`) y necesita `safelist`.
3. Anota el número de Lighthouse, no "va más rápido". Un dato o no es nada.

**Notas:**
- 2026-12-26 · Día 16 (mié 16) hecho en `preview`: `index.html` y `lol.html` cambian solo `<script src="https://cdn.tailwindcss.com"></script>` por `<link rel="stylesheet" href="assets/app.css">`. `app.css` sin cambios (rebuild reproducible). Verificación: 0 mensajes y 0 peticiones a `cdn.tailwindcss.com`, `app.css` cargado y 0 errores de consola a 390 y 1440 px. Comparación píxel a píxel con las capturas del Día 15 (pixelmatch, umbral 0,1): **0 píxeles distintos** en las 4 combinaciones (`index`/`lol` × 390/1440), mismas dimensiones (2082/900/1889/1332 px de alto) y sin scroll horizontal; a ojo coinciden (en `index`, las 2 imágenes externas de LoL/Valorant siguen en negro por 412/404, hallazgo heredado del Día 13, igual antes y después). Estados dinámicos de `lol` a 390: filtro de rol `mid` → 1 fila y botón en ámbar, modal abre en `flex` («Send0o»), pestaña Pro pinta `csd10` en `rgb(248,113,113)`; 0 errores. Lighthouse móvil antes→después: `index` Perf 91→97, A11y 94→94, BP 100→100, SEO 100→100, LCP 2,8→2,0 s, peso 673→586 KiB; `lol` Perf 84→92, A11y 90→90, BP 77→77, SEO 100→100, LCP 3,5→2,8 s, peso 338→251 KiB. Evidencia en `C:\AI-GameStudio\qa\dia16` (`LECTURA.txt`, `comparacion.json`, `lighthouse-despues`). Las 3 publicables restantes y las 6 `noindex` siguen con CDN. El commit de `index.html`/`lol.html` en `preview` arrastra los arreglos del Día 13 que ya estaban sin commitear en esos 2 archivos.

---

## Día 17 · jue 17 — Tailwind 3/3: las tres restantes

**Entregable:** `valorant`, `deadlockMeta` y `deadlockHeroes` migradas + `lucide` fijado a una versión exacta en las 11.
**Verificación:** las 5 sin CDN de Tailwind, todos los iconos siguen apareciendo y `app.css` no ha crecido de golpe.
**Mínimo si no llego:** `valorant` y `deadlockMeta`.
**Depende de:** Día 16.

1. `unpkg.com/lucide@latest` → versión exacta (`lucide@0.4xx`) o, mejor, el `<script>` de `lucide` con `createIcons` en un archivo local. `@latest` se rompe solo algún día.
2. **Regla de escape:** si a las 20:00 una página no queda idéntica, `git revert` del día, se queda el CDN y Tailwind pasa al backlog. No se parchea a ciegas.
3. Si sobra tiempo: `width`/`height` en las tarjetas con imagen de Riot y Steam. Es lo que provoca el salto de layout (CLS) al cargar.

**Notas:**
- 2026-12-26 · Día 17 (jue 17) hecho en `preview`. Tailwind 3/3: `valorant.html`, `deadlockMeta.html` y `deadlockHeroes.html` cambian solo `<script src="https://cdn.tailwindcss.com"></script>` por `<link rel="stylesheet" href="assets/app.css">`; `app.css` sin cambios (38.422 bytes, 37,5 KB, mismo SHA-256). Las 5 publicables quedan sin CDN de Tailwind (las 6 `noindex` y las 4 legales/404 siguen con CDN). Lucide: `@latest` (que hoy resolvía a 1.96.0) → `assets/lucide.min.js` local (UMD 1.96.0, 531.297 bytes, cabecera de licencia ISC, sin `sourceMappingURL`) en las 11 páginas con iconos (`index`, `lol`, `valorant`, `deadlockMeta`, `deadlockHeroes`, `cs2`, `deadlock`, `deadlockHero`, `equiposLol`, `equiposValorant`, `valorantLineups`): 0 peticiones a unpkg. Verificación: capturas antes (CDN + lucide@latest) vs después a 390/1440 en `C:\AI-GameStudio\qa\dia17`; **0 píxeles distintos** en las 6 combinaciones (`valorant` 0/907.140 y 0/2.085.120; `deadlockMeta` 0/2.555.670 y 0/7.525.440; `deadlockHeroes` 0/7.844.850 y 0/7.175.520; mismas alturas 2326/1448, 6553/5226, 20115/4983), 0 mensajes/peticiones a CDN y 0 errores de consola; iconos renderizados idénticos: `valorant` 18, `deadlockMeta` 22, `deadlockHeroes` 71 (pendientes 0). Estados dinámicos: `valorant` filtro duelista (6→2 filas, rojo), modal y pestaña Pro (`csd10` 1.19 en `rgb(74,222,128)`); `deadlockMeta` periodo d30→d7 cambia la tabla (44 filas, primero Graves 57,3 %), buscador filtra a 1 fila, gráfico y nav de Deadlock Lab presentes; `deadlockHeroes` 4 pestañas (solo el panel activo visible) y modal de héroe (`flex`, 73 iconos); 0 errores y 0 iconos pendientes. Iconos en las 11: todos renderizan (4/16/18/22/71/6/13/13/5/5/14), pendientes 0, unpkg 0; `valorantLineups` mantiene sus 208 404 de JSON (8 mapas × 26 agentes, preexistente, ajeno a lucide). **Lighthouse extra (no exigido hoy):** el `http-server` local sirve `lucide.min.js` (518,9 KB) sin comprimir: `valorant` Perf 86→72 (LCP 3,4→4,7 s, peso 337→650 KiB), `deadlockMeta` 45→61 (LCP 5,2→6,9 s, 1.161→1.478 KiB), `deadlockHeroes` 34→33 (LCP 8,3→9,6 s, 1.455→1.767 KiB); A11y/BP/SEO iguales. En Pages irá comprimido; anotado para el repaso del Día 22 (posible subconjunto de iconos o CDN fijado). Evidencia: `C:\AI-GameStudio\qa\dia17` (`LECTURA.txt`, `comparacion.json`, `estados.json`, `iconos-11.json`, `resumen-lighthouse.json`). Commit en `preview`; `valorant.html` y `deadlockHeroes.html` arrastran sus arreglos del Día 13 aún sin commitear. La regla de escape no hizo falta: todo quedó idéntico.

---

## Día 18 · vie 18 — Accesibilidad mínima

**Entregable:** contraste 4,5:1 en texto, `:focus-visible` visible, `alt` en imágenes y `th scope="col"` en las tablas de las 5.
**Verificación:** recorrer el ranking completo solo con Tab y Enter; axe DevTools en `index` sin críticos.
**Mínimo si no llego:** foco visible y `alt`.
**Depende de:** Día 17.

1. No persigas el AA completo: eso está en `BACKLOG.md`. Aquí solo lo que impide usar la web.
2. El foco por defecto desaparece con `focus:outline-none`; comprueba que ningún CSS lo esté matando.
3. Alternativa rápida al axe: navegar con el teclado de principio a fin. Si te pierdes, un usuario de teclado también.

**Notas:**
- 2026-12-26 · Día 18 (vie 18) hecho en `preview`. Foco: regla global `:focus-visible` (contorno amarillo `#fde047` de 2 px, `outline-offset: 2px`) en `input.css`, `assets/app.css` recompilado (38.671 bytes, build reproducible: mismo SHA-256) y eliminados los `focus:outline-none`/`outline-none` de las 5 páginas. Contraste: `text-slate-500/600` → `text-slate-400` en las 5 (`index` pie; `lol`, `valorant`, `deadlockMeta`, `deadlockHeroes`), fondos opacos en las insignias de tier (`data/deadlockUI.css`), etiquetas del gráfico y ejes SVG a `#94a3b8`, y botones activos rojos de `valorant` de `#ef4444` a `#dc2626` (texto blanco ≥ 4,5:1). Semántica: `th scope="col"` en las 42 cabeceras de tabla (`lol` 16, `valorant` 16, `deadlockMeta` 10); `alt` en las 11 `<img>` (4 en `deadlockMeta`, 7 en `deadlockHeroes`; las decorativas con `alt=""` y el modal de héroe lo rellena por JS); cabeceras ordenables de `deadlockMeta` convertidas en `<button class="dl-sort-btn">`; SVG del dispersor con `role="group"` para que los puntos-enlace sigan siendo enfocables; tarjetas del podio y nombres de fila de `lol`/`valorant` y «Vista rápida» de `deadlockHeroes` pasan de `div`/`span` con `onclick` a `<button>`; filtros con `aria-pressed` y `role="group"`; `iframe` de Twitch con `title`; modales de jugador/héroe/objeto/guía con `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, foco atrapado, Escape y devolución de foco al disparador. Verificación (reejecutada con `http-server` local): axe-core antes→después en los mismos 17 estados de las 5 páginas (default, modales básico/pro, periodo d7, búsqueda vacía, tierlist/items/guides, modales de héroe/objeto/guía): 17/17 estados con violaciones (1.012 nodos: 842 `color-contrast`, 132 `label-content-name-mismatch`, 20 `region`, 11 `select-name`, 4 `heading-order`, 3 `nested-interactive`) → **0 violaciones** (719 comprobaciones superadas), en `index` y las 4 restantes, 0 errores de consola. Los 227 nodos `color-contrast` «incompletos» de axe (texto sobre degradados, pseudoelementos, SVG o glifos no textuales) se revisaron con muestreo de píxeles (`qa/dia18/scripts/contraste-pixeles.js`): 0 de 1.470 tramos de texto por debajo de 4,5:1 (3:1 en texto grande) en las 5 páginas; ejes/cuadrantes SVG `#94a3b8` sobre tarjeta `#121620` = 7,0:1; único texto omitido el degradado `bg-clip-text` «Juego» (degradado amarillo→rojo→naranja; el peor color, rojo 500, da ≈5,1:1 sobre el fondo oscuro). Teclado (`teclado.js`, solo Tab/Shift+Tab/Enter/Escape/escritura): 0 fallos de foco en las 5 (7/28/37/132/108 enfocables recorridos), los 7 modales de jugador de `lol` y los 9 de `valorant` abren/cierran, atrapan el foco y lo devuelven; filtros, búsqueda, orden y periodo de `deadlockMeta`, pestañas y modales de `deadlockHeroes` (héroe, objeto con salto objeto→héroe y guía) OK; `thSinScope=0`, `imgSinAlt=0`, `outlineNone=0` y 0 errores de consola. `audit.js`: 15 páginas, 180 enlaces locales, 0 rotos. Evidencia en `C:\AI-GameStudio\qa\dia18` (`axe-antes.json`, `axe-despues.json`, `teclado-despues.json`, `contraste-pixeles.txt`, `capturas-antes/`, `capturas-despues/`, `scripts/`). El AA completo sigue en `BACKLOG.md`; no se persiguió.

---

## Día 19 · sáb 19 — Analítica sin cookies

**Entregable:** analítica instalada en las 11 + `cookies.html` corregido con el proveedor real.
**Verificación:** abrir en incógnito desde otro dispositivo y ver la visita aparecer en el panel.
**Mínimo si no llego:** el snippet en las 5 y la nota en cookies.
**Depende de:** Día 4 (el hueco dejado en `cookies.html`).

1. GoatCounter es 1 línea, sin cookies y sin banner. Cloudflare Web Analytics también vale si ya usas Cloudflare. Elige uno y no lo cambies.
2. Instálalo con script en las 11, no a mano.
3. Reescribe el apartado de analítica de `cookies.html`: si no usa cookies, dilo; si usa almacenamiento, dilo también.
4. Define las 3 métricas del mes: visitas, páginas top y clics salientes. El día 31 se miran esas, no "sensaciones".

**Notas:**
- 2026-12-29 · Día 19 (sáb 19) hecho en `preview` con GoatCounter (`https://serxa8.goatcounter.com/count`), sin cookies ni banner. `addAnalytics.js` (idempotente, mismo patrón que `addIcons.js`/`addLegalLinks.js`) inserta el bloque `<!-- analytics: inicio/fin -->` antes de `</body>` en las 11 páginas de juego (1.ª pasada: 11 insertadas; 2.ª: 0 insertadas y 11 ya la tenían) y añade un listener delegado que envía eventos `ext-<dominio>` al pulsar enlaces salientes (los rankings se pintan por JS y no llevan `data-goatcounter-click`); no toca las 3 legales ni `404.html`. `cookies.html`: apartado 5 reescrito con el proveedor real (GoatCounter.com, Martin Tournoij, Hetzner Finlandia/Alemania; sin cookies ni localStorage; mide ruta, título, referente, ancho de pantalla, idioma y marca de bot, y el servidor deduce navegador/sistema/país sin guardar la IP; eventos `ext-<dominio>`; base legal art. 6.1.f RGPD; sin banner) y apartado 2 matizado; `privacidad.html` actualizada para no contradecirse (nueva card de analítica, apartados 3, 4, 5 y 8); fecha 29/12/2026 en ambas. Las 3 métricas del mes quedan definidas en `README.md` y aquí: (1) **visitas** = páginas vistas y visitantes únicos por día/semana; (2) **páginas top** = rutas más vistas; (3) **clics salientes** = eventos `ext-<dominio>` (OP.GG, Tracker, csstats, Statlocker, Twitch…); se miran el 31/12 en el panel, sin «sensaciones». Verificación local (`qa/dia19/scripts/verificar.js`, `verificacion.json`): 11/11 páginas con 1 solo bloque y `data-goatcounter` correcto, `count.js` HTTP 200 y `window.goatcounter` operativo, 0 cookies/localStorage/sessionStorage, listener probado con stub en 11/11 (`ext-op.gg`, `ext-twitch.tv`; ignora el enlace interno), 0 errores ni warnings de GoatCounter; 10/11 páginas con 0 errores de consola (los 208 404 de JSON en `valorantLineups.html` son preexistentes y ajenos al Día 19); `cookies.html` y `privacidad.html` sin cargar GoatCounter, con el texto nuevo y 0 errores. Simulación de producción con `serxa8.github.io` mapeado a localhost: POST real de página vista con `p=/PaginaWebGame/` y `b=0` → HTTP 200, y evento `ext-test-local-dia19` → HTTP 200; el contador público `.json` da 403 (panel privado). `audit.js`: 15 páginas, 180 enlaces, 0 rotos; `--seo`: 5/5 OK. Evidencia en `C:\AI-GameStudio\qa\dia19`. **Publicado y comprobado en vivo:** `main` actualizado a `485a8c5` (merge de `preview` con los datos automáticos de `main`; push `cfab907..485a8c5`); GitHub Pages redesplegó y las 11 páginas en vivo sirven el snippet (1 tag y 1 marcador cada una), mientras `cookies.html` y `privacidad.html` responden 200 con el texto nuevo y sin cargar GoatCounter. Chrome contra `https://serxa8.github.io/PaginaWebGame/` con `navigator.webdriver=false`: `count.js` 200 y POST real con `p=/PaginaWebGame/` y `b=0` → 200. **Verificación final (2026-12-29):** el usuario confirma desde su panel de GoatCounter que las visitas funcionan; Día 19 marcado ☑ en `PLAN-DICIEMBRE.md`.

---

## Semana 4 · Lanzar y responder

## Día 22 · mar 22 — Repaso general

**Entregable:** lista P0/P1/P2 del recorrido completo y todos los P0 arreglados.
**Verificación:** 0 P0 abiertos y cada uno con su reproducción escrita (página + paso + error).
**Mínimo si no llego:** el recorrido, aunque no arregles nada.
**Depende de:** Días 5–19.

1. Incógnito, DevTools abierto, consola y red. Las 5 páginas y una pasada rápida por las 6 `noindex` (que no estén rotas, aunque no estén en Google).
2. Busca secretos antes de anunciar: `RIOT_API_KEY`, tokens de Twitch, `client_secret` en HTML, JS y workflows. Un `grep` y ya.
3. Repite `audit.js` contra la URL pública.

**Notas:**
- 2026-12-30 · Día 22 (mar 22) hecho en `preview` y verificado en vivo sobre `main` = `7d75d70` (commits `cb3010d`, `a7defe5`, `7d75d70`; GitHub Pages redesplegó en ~40–55 s por paso). Recorrido en incógnito con DevTools (consola + red, 1440×900 y 390×844) por las 5 públicas y pasada rápida por las 6 `noindex`, 3 legales y 404: 15/15 HTTP 200 (URL inexistente → 404 personalizado), 0 errores de consola, 0 peticiones fallidas, 0 respuestas ≥400, 0 imágenes rotas y 0 desbordes a 390 px tras los arreglos; prueba funcional 40/40 (ranking, buscadores, filtros, orden, pestañas, modales, YouTube de lineups, 44 fichas de Deadlock, estados de error y 404). **P0 (1, arreglado, 0 abiertos):** `valorantLineups.html` (destino de «GUÍA DE LINEUPS» en `valorant.html`) daba 208 respuestas 404 por carga (207 de 208 JSON inexistentes, solo existe `Ascent/ascentSova.json`, + `Ascent/Sova/A_Main_Alineacion.png`), 1 icono de Sova con UUID caducado (`ERR_BLOCKED_BY_ORB`), tarjeta sin imagen y 623 px de ancho en móvil; arreglado con `Valorant/ValorantLineups/index.json` + `updateLineupsIndex.js` (la página pide solo los JSON listados), los 26 UUID vigentes de valorant-api.com, fuera el campo `image` inexistente de `ascentSova.json` y cabecera compacta → 0 404, 0 errores, 1 tarjeta con icono oficial y fallback SVG, modal OK, 390/390. **P1 arreglados:** (1) fondos rotos de las tarjetas de `index.html` (contentstack 412 y rgpub 404, bloqueados por ORB) → `assets/card-lol.jpg` (Ahri, 800×472, 52,5 KB) y `assets/card-valorant.jpg` (Ascent, 800×450, 54 KB) + preload de la primera → 4/4 imágenes, 0 fallos, index 99/100/100/100 (LCP 2,0 s); (2) desborde horizontal móvil de `cs2` (612), `equiposLol` (522), `equiposValorant` (522) y `valorantLineups` (623) → cabecera compacta común, todos 390/390; (3) CLS móvil de `deadlockMeta` 0,892 (Perf 70) y salto del pie en `deadlockHeroes` → `#dl-lab-nav { min-height: 45.4px }` y `#meta-content`/pie ocultos hasta el primer render → `deadlockMeta` CLS 0 (3/3, Perf 93–94) y `deadlockHeroes` CLS 0–0,001 (Perf 87–94); (4) enlaces de icono del nav sin nombre accesible (`link-name`, A11y 96 en lol/valorant/deadlockMeta/deadlockHeroes) → `aria-label` en nav y botones → A11y 100 en las 5. **P1 abierto:** `[PON AQUÍ TU CORREO]` en `aviso-legal.html` (82-83) y `privacidad.html` (95-96), pendiente del correo real del usuario desde el Día 3 (no se inventa). **P2 abiertos:** enlace OP.GG de `mamielizabeth#fdm` en `lol.html` da 404 en Chrome real (probadas todas las regiones; los otros 3 OP.GG dan 200); `robots.txt` 404 (archivo inexistente, inofensivo; `sitemap.xml` 200 con 5 URLs); Tailwind CDN en las 6 `noindex`, legales y 404 (asumido en v1); texto «1 jugadores»; Best Practices 77 en `lol`/`valorant` por cookies de terceros del embed de Twitch. **Secretos:** 0 literales en 97 archivos HTML/JS/JSON/CSS/YML (solo referencias a `process.env.RIOT_API_KEY` y `${{ secrets.* }}` en `updateLol.js` y workflows). `audit.js`: 15 páginas, 180 enlaces locales, 0 rotos; `--seo` 5/5 OK; auditoría HTTP en vivo: 19 enlaces locales 0 rotos, 59 ficheros de datos/fichas OK, 15 externos del HTML 200. Lighthouse móvil final: index 99/100/100/100 · lol 96/100/77/100 · valorant 95/100/77/100 · deadlockMeta 93–94/100/100/100 · deadlockHeroes 87–94/100/100/100. Evidencia en `C:\AI-GameStudio\qa\dia22` (`LECTURA.txt`, `escaneo-live4.json`, `funcional-live4.json`, `audit-http-live4.txt`, `secretos-dia22.txt`, `lighthouse-live4\`, `capturas-live4\`, `scripts\`).

---

## Día 23 · mié 23 — Rollback, monitor y README

**Entregable:** tag `v1.0`, procedimiento de rollback escrito en `docs/despliegue.md` y probado, monitor cada 5 min y README con URL, deploy y rollback.
**Verificación:** rompes algo a propósito y vuelves a verde en menos de 15 minutos, cronómetro en mano.
**Mínimo si no llego:** el tag y el README con la URL.
**Depende de:** Día 0 (git).

1. Rollback en Pages: `git revert <commit>` y push; el redeploy tarda ~1 minuto. Escríbelo con el comando exacto, no con "revertir el cambio".
2. UptimeRobot o Healthchecks.io sobre la home, alerta por email. Prueba la alerta: un monitor que nunca ha avisado no es un monitor.
3. El README debe permitir a otra persona publicar sin preguntarte nada. Si no, no está acabado.

**Notas:**
- 2026-12-30 · Día 23 (mié 23) hecho en `preview` y verificado en vivo sobre `main`. **Tag:** `v1.0` anotado en `804a2a2`, empujado a `origin` (primera versión estable). **Monitor:** `monitor.js` + `.github/workflows/monitor.yml` (cron `*/5 * * * *` + `workflow_dispatch`), 8 comprobaciones (HTTP 200, HTML, ≥5.000 bytes, título, H1 y los juegos LoL/Valorant/Deadlock); alerta = run en rojo (notificación de GitHub) + issue con etiqueta `monitor` asignado a @SerXa8, y cierre automático con comentario `✅ Recuperado` al volver a verde. **Prueba de alerta con URL rota:** `workflow_dispatch` → run `52784502398` failure e issue `#2` abierto/asignado; run verde `52784614571` lo cerró; en la bandeja de GitHub aparecen «Monitor de disponibilidad workflow run failed» (`ci_activity`) y «🔴 [Monitor] La home no responde como se espera» (`mention`). **Prueba de rollback (cronómetro):** H1 de `index.html` sustituido a propósito en `1b0cd18` → home roja en vivo a los 46,1 s; monitor run `52785780956` failure + issue `#4` a los 69,0 s; `git revert --no-edit 1b0cd18` → `8b3588b` → push; home verde + `node monitor.js` 8/8 a los **112,0 s** (1 min 52 s, < 15 min; rollback desde alerta 43,0 s; redeploy del revert ~40 s); `git diff --stat v1.0` vacío; run verde `52785973817` cerró el issue `#4` a los 131,6 s. Hubo un ensayo previo (`3a7fc4a` → `6b599b3`, mismo resultado) no usado como evidencia por un error tipográfico solo en la impresión final del script, ya corregido. **Límite del monitor:** el cron está configurado cada 5 min, pero los `schedule` de GitHub Actions no son puntuales: en sus primeros 19 min desde el alta (hasta las 16:06 UTC) no se ejecutó ninguno (los workflows de datos de 15/30 min de este repo también corren cada varias horas); las pruebas se dispararon con `workflow_dispatch`. Si se exige garantía real de 5 min y email, hace falta un monitor externo con cuenta propia (UptimeRobot/Healthchecks.io), sin credenciales en el repo. **README y docs:** `README.md` con URL, deploy y rollback; runbook completo (revert de uno/varios/merge, vuelta a `v1.0`, monitor, límites y prueba) en `docs/despliegue.md`. **Comprobaciones:** `node --check monitor.js` OK; YAML de `monitor.yml` válido; `node monitor.js` VERDE 8/8 y con URL inexistente ROJO 5/8 (exit 1); `audit.js` 15 páginas, 181 enlaces locales, 0 rotos; `audit.js --seo` 5/5 OK. Evidencia en `C:\AI-GameStudio\qa\dia23`. **Pendiente (Día 22):** `[PON AQUÍ TU CORREO]` en `aviso-legal.html` y `privacidad.html`, a la espera del correo real del usuario.

---

## Día 24 · jue 24 — Prueba de humo

**Entregable:** tabla de los 12 puntos con ✅/❌ y decisión **go / no-go** escrita.
**Verificación:** sin "creo que sí". Cada punto lo has visto tú.
**Mínimo si no llego:** los 6 primeros puntos.
**Depende de:** Días 22 y 23.

1. Las 5 responden 200 por HTTPS.
2. Consola limpia en las 5.
3. Las 6 restantes llevan `noindex` (compruébalo en el `<head>` servido).
4. Buscador y filtros de rol funcionan.
5. El modal de jugador abre, cierra y muestra datos.
6. El cambio de stream en el reproductor funciona.
7. Tablas legibles en móvil: scroll interno y primera columna sticky.
8. Enlaces externos (OP.GG, Tracker, Twitch) vivos.
9. La 404 personalizada responde con status 404.
10. `sitemap.xml` válido y aceptado en Search Console.
11. La analítica registra tu visita.
12. Legal enlazado desde las 11.

Si falla un punto 1–3 o el 12, es **no-go**: se arregla el 25 y se replantea el anuncio. El resto puede salir con P2 documentados.

**Notas:**

- 2026-12-31 · Día 24 (jue 24) ejecutado en vivo sobre `main` = `c523531` (Pages run `52878731838` success, 01:28:23 UTC). Prueba de humo de los 12 puntos con Chrome 143 headless en incógnito nuevo por página (UA normal, `navigator.webdriver=false`, 1440×900 y 390×844, anti-caché), 01:28:39–01:30:32 UTC: **10/12 ✅ y 2/12 ❌**, con los 4 bloqueantes (1, 2, 3 y 12) ✅ → **decisión: GO** (con los P2 documentados). **P1–P7 ✅:** 5/5 públicas 200 por HTTPS (index, lol, valorant, deadlockMeta, deadlockHeroes); 0 errores de consola, 0 pageerror, 0 fallos y 0 respuestas ≥400 en las 5; 6/6 `noindex` en el `<head>` servido (cs2, deadlock, deadlockHero, equiposLol, equiposValorant, valorantLineups) y las 5 públicas sin `noindex`; buscador y roles de lol (1/1 y 5/5), valorant (1/1 y 4/4) y extra deadlockMeta («Graves» 1/44); modal de jugador en lol («Send0o #MILK», 3 maestrías, 10 partidas, pestaña Pro, cierre con X) y valorant («SerXa08 #1197», 5 partidas, Pro); cambio de stream en el reproductor probado con el HTML/JS reales e interceptando solo `data/live.json` con 2 directos sintéticos (lol send0o→s3rxa8; valorant s3rxa8→fakeedanii), porque el `live.json` real estaba vacío; tablas a 390×844 con scroll interno real y primera columna sticky (lol 816/356, scroll 260/460; valorant 860/356, 260/504; deadlockMeta 900/356, 260/544; 0 desborde horizontal de página; capturas revisadas). **P8 ❌:** 11 enlaces externos únicos en Chrome real; OP.GG 3/4 (el de `mamielizabeth#fdm` en lol.html sigue en 404: P2-1 del Día 22), Tracker.gg 6/6 y Twitch 1/1 (categorías presentes). **P9 ✅:** URL inexistente → HTTP 404 con la 404 propia (title «Página no encontrada (404) | SoloQ Challenge», h1 «404», `noindex`). **P10 ❌ (no verificable):** `sitemap.xml` 200, XML válido, 5 URLs únicas y 5/5 200, y `google01c7c7a64315de38.html` 200; pero «aceptado en Search Console» no se pudo comprobar sin sesión/credenciales (el Día 11 el usuario confirmó propiedad y envío; falta la captura de «Sitemap: Correcto», Día 29). **P11 ✅:** GoatCounter `count.js` cargado, `window.goatcounter` operativo y POST real de la visita a `https://serxa8.goatcounter.com/count` con `p=/PaginaWebGame/` → HTTP 200, sin cookies; panel no abierto (sin sesión). **P12 ✅:** 11/11 páginas enlazan aviso-legal, privacidad y cookies; las 3 legales 200. **Incidencia real en la primera pasada (01:23 UTC, `smoke-dia24-inicial.*`):** lol.html dio 1 error de consola + 2 peticiones fallidas + 1 respuesta 404, todas del reproductor de Twitch (HLS de `send0o` en `usher.ttvnw.net` → 404), porque `data/live.json` (auto-commit `d917aad`, 21:34 UTC) aún listaba a send0o en directo estando offline (decapi: «send0o is offline») y el cron `*/15` de `check_twitch.yml` lleva retrasos de horas (5 runs `schedule` en ~30 h). Se lanzó a mano `workflow_dispatch` de `check_twitch.yml` (run `52878708669`, success, 01:27:27–01:27:39 UTC) → commit `c523531` → `live.json` vacío servido a las 01:28:20 UTC y segunda pasada con las 5 consolas limpias. Queda como **P2 operativo**: si el cron se retrasa y un streamer offline sigue en `live.json`, el iframe de Twitch deja un error de terceros en consola y no reproduce; se refresca con `workflow_dispatch` (no garantiza puntualidad del cron de GitHub). La primera pasada también marcó P7 ❌ por un fallo del selector del script (`.dl-scroll-x` de un gráfico SVG en vez del padre de la tabla), corregido antes de la pasada final. **Pendientes que no bloquean el GO:** P1 `[PON AQUÍ TU CORREO]` en `aviso-legal.html` y `privacidad.html` (correo real del usuario, Día 22/3); P2-1 OP.GG de `mamielizabeth#fdm` 404; P10 captura de Search Console (Día 29); P2 de Días 22/23 (Tailwind CDN en noindex/legales/404, «1 jugadores», BP 77 por cookies de terceros de Twitch, `robots.txt` 404 inofensivo, retraso del cron de GitHub). Evidencia en `C:\AI-GameStudio\qa\dia24` (`LECTURA.txt`, `smoke-dia24.json/.txt/.log`, `smoke-dia24-inicial.*`, `refresco-twitch.json`, `estado-final.json`, `capturas/`, `scripts/`).

---

## Día 26 · sáb 26 — Lanzamiento

**Entregable:** anuncio publicado en 2 sitios con reglas de autopromoción + enlace enviado a los participantes.
**Verificación:** pegar el enlace en un DM propio y ver la tarjeta correcta antes de publicar.
**Mínimo si no llego:** 1 mensaje en 1 sitio.
**Depende de:** Día 24 (go).

1. Tres mensajes: corto (una frase + enlace), medio (qué es y para quién) y con dato (el hallazgo del meta o el ranking de la semana).
2. X y Discord son los dos sitios naturales. En comunidades, lee las reglas de autopromoción antes: un baneo el día 26 no se arregla.
3. Comprueba la preview OG en las dos plataformas, no en el editor.
4. Anota la hora del anuncio: el día 31 la necesitas para leer las métricas.

**Notas:**

- 2026-12-31 · Día 26 (sáb 26) **preparado, pendiente de publicar** (☐ sin marcar). `docs/lanzamiento-dia26.md` con 3 mensajes en versión X y Discord (corto/medio/con dato) + mensaje para participantes, reglas de autopromoción (X: perfil propio y publicación manual, porque sus reglas de automatización prohíben scripting de la web; Discord: leer `#reglas` y usar solo el canal de autopromoción, sin self-bots) y tabla para anotar enlaces y hora. Verificado en vivo (`C:\AI-GameStudio\qa\dia26`, `verificar-dia26.js`, 2026-12-31T12:37Z): OG/Twitter 5/5 OK e imagen 1200×630 (97.805 B); Microlink 5/5; OpenGraph.xyz 5/5 (0 errores, 2 avisos, 11 OK) con capturas de X y Discord; 13/13 cifras contra datos vivos (Shiv 62,8 % / +15,5 pts / 4 semanas; Graves 56,8 % / 2.861.630 partidas; Lady Geist −7,7; 44 héroes; 225 objetos; 6 guías; 4+6 participantes); largos X 146/274/227/250 ≤280 y Discord ≤2000; URLs de los mensajes 200; `monitor.js` VERDE 8/8; `audit.js` 0 rotos (181); `--seo` 5/5. **Falta (manual):** DM propio de prueba, publicar en X y Discord, enviar a participantes, anotar hora/enlaces y marcar ☑. Sigue pendiente el correo real en `aviso-legal.html` y `privacidad.html` (2+2 `[PON AQUÍ TU CORREO]` en vivo), P1 heredado del Día 22.
- 2027-01-02 · **En pausa por decisión del titular:** la web aún no está acabada para el público, así que no se publica el anuncio ni se envía a participantes todavía; el ☐ se mantiene. Sin anuncio no puede llegar feedback externo (el registro sigue sembrado con hallazgos internos y la plantilla lista). Se retoma cuando la web esté lista para el público.

---

## Día 27 · dom 27 — Feedback

**Entregable:** plantilla de reporte + feedback clasificado P0/P1/P2.
**Verificación:** cada reporte tiene pasos reproducibles; si no, se los pides a la persona.
**Mínimo si no llego:** la plantilla publicada.
**Depende de:** Día 26.

1. Plantilla: dispositivo, navegador, página, pasos, captura.
2. Solo se arregla lo bloqueante durante la ventana de 24 h. Todo lo demás espera al 28.
3. Clasifica en P0 (no se puede usar), P1 (molesta), P2 (detalle). Si dudas, es P1.

**Notas:**

- 2026-12-31 · Día 27 (dom 27) hecho por el **mínimo** (plantilla publicada) + registro sembrado con feedback interno/heredado; **sin feedback externo todavía** porque el Día 26 sigue pendiente de publicar (☐). Plantilla de issue publicada en `.github/ISSUE_TEMPLATE/feedback.yml` (+ `config.yml`): dispositivo, navegador, página, pasos, esperado, obtenido, frecuencia, captura (opcional), impacto y comprobaciones (13 bloques; 9 obligatorios); YAML validado con PyYAML (`qa/dia27/scripts/validar-plantilla.py`) y archivo comprobado en `main` por raw y API de GitHub. Registro en `docs/feedback-dia27.md`: **0 P0 · 1 P1 abierto** (FB-01 `[PON AQUÍ TU CORREO]` en `aviso-legal.html` y `privacidad.html`, bloqueado por el correo real del titular) · **7 P2** (FB-02 OP.GG de `mamielizabeth#fdm` 404; FB-03 «1 jugadores» al filtrar 1 jugador en `lol`, mismo código en `valorant`/`deadlock`/`cs2`; FB-04 README y design-system dicen 156 objetos y hay 225; FB-05 Tailwind CDN en 10 páginas noindex/legales/404; FB-06 `robots.txt` 404; FB-07 Twitch con directo offline en `live.json`; FB-08 avisos de OpenGraph.xyz). Reproducción en vivo con Chrome 143 headless (`C:\\AI-GameStudio\\qa\\dia27`, `verificar-dia27.js`): FB-01–FB-06 reproducidos con pasos, capturas `fb01`–`fb03` y evidencia JSON; FB-07 y FB-08 con evidencia de los Días 24 y 26. **Al llegar feedback externo (tras publicar el Día 26):** añadir como FB-09+, pedir pasos si faltan y dejarlo sin clasificar hasta tenerlos. Plan ☑ por el mínimo; el P1 sigue abierto para el Día 28.

---

## Día 28 · lun 28 — Arreglar P0 y P1

**Entregable:** 0 P0 y 0 P1 abiertos del feedback.
**Verificación:** cada arreglo probado en el dispositivo donde se reportó, no solo en tu portátil.
**Mínimo si no llego:** los P0.
**Depende de:** Día 27.

1. Un bug que no cede en 30 minutos se aparca y se anota. No hay nada peor que romper lo que funcionaba el día 28.
2. Si un arreglo toca el CSS compilado, vuelve a compilar (`npx tailwindcss@3 ...`) y mira la consola.

**Notas:**

- 2026-12-31 · Día 28 (lun 28) hecho por el **mínimo** (0 P0) y publicado en `main`; el entregable completo no se cumple porque **FB-01 (P1) sigue abierto**: al preguntar por el correo de contacto, el titular eligió **dejarlo pendiente**, así que `aviso-legal.html` y `privacidad.html` mantienen `[PON AQUÍ TU CORREO]` (1 texto visible en cada una) y no se publica el correo de git ni otro sin confirmación. Sí se cerraron los 3 P2 abiertos que esperaban a hoy: **FB-02** (`lol.html`: `OPGG_SIN_FICHA` con `mamielizabeth#fdm`; su fila muestra «Sin OP.GG» sin enlace y los otros 3 botones OP.GG dan 200); **FB-03** (contador singular/plural en `lol.html`, `valorant.html`, `deadlock.html` y `cs2.html`: «1 jugador» al filtrar 1 fila; probado 4→1, 6→1, 6→1 y 3→1); **FB-04** (`README.md` y `docs/design-system.md`: 156 → 225 objetos, 0 restos de 156). Verificación en Chrome 143 headless en escritorio (1440×900) y móvil (390×844, UA Android) con contexto incógnito: 8/8 pruebas funcionales, 0 errores de consola/peticiones fallidas; `audit.js` 15 páginas/181 enlaces/0 rotos; `--seo` 5/5; `monitor.js` VERDE 8/8. Evidencia en `C:\\AI-GameStudio\\qa\\dia28` (`verificar-dia28.js`, `evidencia-dia28.json`, `capturas/`); resumen en `docs/feedback-dia28.md` y registro actualizado en `docs/feedback-dia27.md`. Plan ☑ por el mínimo; quedan para el Día 29 el correo de FB-01, el feedback externo (Día 26 aún sin publicar) y la analítica/Search Console.

---

## Día 29 · mar 29 — Cierre técnico

**Entregable:** P1 restantes cerrados + revisión de analítica y Search Console.
**Verificación:** 0 P1 abiertos; captura de las 3 métricas y de la cobertura en Search Console.
**Mínimo si no llego:** mirar las métricas y anotarlas.
**Depende de:** Día 28.

1. Search Console: cuántas URLs están indexadas de las 6. Si son 2, es normal; se pide indexación otra vez y se apunta.
2. Analítica: visitas, páginas top y clics salientes. Apunta los números tal cual, sin interpretarlos todavía.

**Notas:**

- 2027-01-02 · Día 29 (mar 29) hecho por el **mínimo** (métricas miradas y anotadas) con evidencia del 31/12/2026; el entregable completo no se cumple. **FB-01 (P1) sigue abierto:** el titular decidió dejarlo pendiente; `aviso-legal.html` y `privacidad.html` mantienen 1 `[PON AQUÍ TU CORREO]` visible cada una. **Sin feedback externo:** el Día 26 sigue sin publicar. **GoatCounter (semana 24–31 dic; capturas en `qa\dia29\capturas\`):** **51 visitas** (incluyen visitas propias de verificación con `?dia28=...`); páginas top: `valorant.html` 5, `lol.html` 4, home 4, `deadlockMeta.html` 3, `deadlockHeroes.html` 3, `deadlock.html` 3, `cs2.html` 2 (la lista visible suma 27 de 51); **clics salientes: 0 reales** (1 evento de prueba, `ext-test-local-dia19`). **Verificación técnica en vivo (`qa\dia29\evidencia-tecnica.json`, `verificacion-tecnica.log`, `scripts\verificar-tecnico.js`):** archivo de verificación de Google 200 con contenido exacto; `sitemap.xml` 200, XML con 5 URLs; 5/5 publicables 200 con canonical correcto y sin `noindex`; 6/6 `noindex` fuera del sitemap; GoatCounter con 1 bloque y 1 tag en 11/11 páginas de juego y ausente en 3 legales + 404; `count.js` 200; issues de GitHub: 0 abiertos. **Search Console (manual, pendiente):** el titular reporta que el sitemap sigue en «Couldn't fetch» (01–02/01/2027) y la cobertura muestra «Processing data»; no hay capturas `gsc-cobertura.png` ni `gsc-sitemap.png`. El sitemap servido en vivo es correcto (HTTP 200, `application/xml`, 5 URLs). Plan ☑ por el mínimo.
- 2027-01-02 · **Search Console en espera:** la fila `/sitemap.xml` enviada el 1-ene seguía en «Couldn't fetch» (tipo Unknown, 0 páginas descubiertas); la ruta de la raíz `https://serxa8.github.io/sitemap.xml` da 404, mientras que `https://serxa8.github.io/PaginaWebGame/sitemap.xml` da 200, `application/xml`, 5 URLs. Si aún está esa fila, eliminarla y enviar una sola vez la URL completa del proyecto; después esperar 24–48 h sin reenviar. Capturas `gsc-sitemap.png` y `gsc-cobertura.png` pendientes. El Día 29 sigue ☑ por el mínimo.

---

## Día 31 · jue 31 — Cierre y enero

**Entregable:** retrospectiva escrita, `BACKLOG.md` priorizado y README actualizado.
**Verificación:** el README permite a otra persona publicar sin preguntarte nada.
**Mínimo si no llego:** priorizar el backlog.
**Depende de:** todo el mes.

1. Retrospectiva en tres líneas: qué costó más, qué sobró, qué faltó. Sin adjetivos.
2. `BACKLOG.md`: mueve a "enero" lo que vayas a hacer de verdad y deja el resto donde está. Un backlog donde todo es urgente no es un backlog.
3. Actualiza el README con la URL, el deploy y el rollback.
4. Cierra este archivo. Si en enero sigue abierto, es que el plan era del documento y no de la web.

**Notas:**

- 2027-01-02 · Día 31 (jue 31) hecho. El **Día 30 (colchón)** se usó para cerrar el registro del Día 29 y adelantar este cierre. **Retrospectiva:** `docs/retrospectiva-diciembre.md` (tres líneas: qué costó más, qué sobró, qué faltó; números del mes y pendientes manuales). **`BACKLOG.md` priorizado:** 4 compromisos para enero en orden (páginas estáticas por héroe, `sobre.html` + metodología, workflow de calidad, resiliencia de dependencias); 3 pasan a «Febrero · si enero se cierra» (JSON-LD, accesibilidad AA completa, OG por juego); «Cuando haya tráfico» y «Algún día» se mantienen y las decisiones cerradas no cambian. **`README.md`:** requisitos, servidor local, compilación de CSS (`npm ci` + `npm run build:css`), estado al cierre, árbol actualizado e índice de documentación. **Verificación:** `node audit.js` 15 páginas / 181 enlaces / 0 rotos; `node audit.js --seo` 5/5 OK; `node monitor.js` VERDE 8/8; prueba del README con un clon limpio (`git clone`, `npm ci`, `npm run build:css` sin cambios en `assets/app.css`, `node audit.js`, `node audit.js --seo`) en `qa\dia31`. **Pendientes manuales que quedan abiertos** (no bloquean el cierre): Día 26 (publicar el anuncio), FB-01 (correo real en las legales) y Search Console (sitemap en «Couldn't fetch» y captura de cobertura). Evidencia: `qa\dia31\verificacion.log`.

---

## Riesgos del mes

| Riesgo | Probabilidad | Mitigación |
|---|---|---|
| Rutas con mayúsculas que fallan en Linux | Alta | Días 1, 5 y 22 con `audit.js` |
| Tailwind purga clases generadas por JS | Alta | Día 15, `--content "./data/*.js"`; escape el día 17 |
| Texto legal que declara datos que no tratas | Media | Día 3, lectura entera; DeepSeek solo como apoyo |
| Pegar secretos en la nube | Baja | Regla fija: nunca `.env`, tokens ni `live.json` en un chat |
| Perder un día y abandonar | **Alta** | Los 6 colchones y el *Mínimo* de cada día |
| Anunciar con un P0 abierto | Media | Día 24 es un go/no-go, no un trámite |

---

## Cierre del plan · 2027-01-02

- **Días con tarea:** 23 de 25 marcados en `PLAN-DICIEMBRE.md` (varios por el *mínimo*, indicado en sus Notas). Quedan abiertos el **Día 3** (correo real en las legales, FB-01) y el **Día 26** (publicar el anuncio), ambos manuales, fuera del repositorio y **en pausa por decisión del titular (02/01/2027)**: la web aún no está acabada para el público, así que no se publican correo ni anuncio todavía.
- **En espera:** el feedback externo no puede llegar sin anuncio (el registro sigue sembrado con hallazgos internos) y las capturas de Search Console (sitemap y cobertura) esperan el procesamiento del envío; el `sitemap.xml` servido es válido (HTTP 200, `application/xml`, 5 URLs).
- **Colchones:** el 30 se usó para cerrar el registro del 29 y adelantar el cierre del 31; los demás no tienen tarea propia.
- **Lo que sigue:** `docs/retrospectiva-diciembre.md` (estado y números), `BACKLOG.md` (enero en orden) y `docs/feedback-dia27.md` (FB-01 y feedback externo).
- **Regla para enero:** lo que no esté en «Enero · comprometido» de `BACKLOG.md` no se empieza sin quitar antes otra cosa.
