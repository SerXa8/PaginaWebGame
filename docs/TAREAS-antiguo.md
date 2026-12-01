# TAREAS · Publicar SoloQ Challenge en diciembre

**Objetivo del mes:** que el 30 de diciembre la web esté pública, indexable, sin errores y con base legal, y que el 31 solo quede cerrar y planificar enero.

**Punto de partida (revisado el 30/11/2026):**
- 11 páginas HTML estáticas + `data/` generado por GitHub Actions.
- Repo: `https://github.com/SerXa8/PaginaWebGame` → se publicará en `https://serxa8.github.io/PaginaWebGame/`.
- Sin dominio propio en diciembre. Sin AdSense en diciembre (se prepara en enero).
- Gaps detectados: 8 de 11 páginas sin `meta description`, 0 con Open Graph, sin favicon, sin `404.html`, sin `sitemap.xml`, sin capa legal, y las 11 páginas cargan `cdn.tailwindcss.com` + `lucide@latest`.

## Banco de trabajo

| Modelo | Dónde | Límite | Para qué |
|---|---|---|---|
| **DeepSeek V4.1 Flash free** | Nube | Cupo de tokens desconocido → tratar como escaso | Diagnosticar, decidir, redactar legal y SEO crítico, priorizar |
| **Qwen2.5-coder:14b** | Ollama local, 12 GB VRAM | Contexto 8k (máx. 16k con caché q8) | HTML/CSS/JS, YAML de Actions, scripts de Node |
| **Qwen2.5:14b** | Ollama local, 12 GB VRAM | Igual | Prosa en español: descripciones, guías, README, anuncios |
| **Tú + herramientas** | Local | — | Ver con los ojos, Lighthouse, axe, consolas de terceros |

**Presupuesto de nube para el mes: 8 sesiones.** 4 obligatorias (días 2, 7, 10, 27), 3 recomendadas (1, 22, 31) y 2 de reserva (12 si falla el build, 29 si hay un bug raro). Todo lo demás se hace en local.

---

## Reglas del mes

1. **Una tarea al día.** 45–90 min. Si no llegas, no saltas: haz el "mínimo" y arrastra el resto al día siguiente.
2. **Nada va a `main` sin pasar el checklist del día 27.** Desde el día 17, los cambios viven en la rama `preview`.
3. **Todo se prueba en local y en un móvil real** antes de dar la tarea por hecha.
4. **Marca las casillas y escribe una línea en `Notas`.** Si no queda escrito, no existe.
5. **Días movibles (flex):** 5, 13, 20 y 26. Son colchón: si te atrasas, muévelos al fin de semana.
6. **No se añaden funciones nuevas en diciembre.** Solo se arregla, se mide y se publica. Las ideas van al backlog del día 31.
7. **Cada tarea se hace con el modelo asignado**, no con el que esté abierto. Cambiar de modelo es parte de la tarea.
8. **Ninguna tarea se marca sin su Verificación.** El modelo propone; `node --check`, la consola, Lighthouse y tus ojos deciden.

## Definición de "publicado"

- [ ] URL pública en HTTPS que carga las 11 páginas sin errores de consola.
- [ ] Indexable: `sitemap.xml` enviado y aceptado en Search Console.
- [ ] Legal al día: aviso legal, privacidad y cookies enlazadas desde todas las páginas.
- [ ] Analítica funcionando y sin cookies de seguimiento propias.
- [ ] Backup y rollback probados (revertir en menos de 15 min).
- [ ] Monitor de disponibilidad en verde durante 24 h.

## Vista por semanas

| Semana | Días | Foco | Resultado | Nube |
|---|---|---|---|---|
| 0 | Hoy | Banco de trabajo | Ollama configurado y medido | — |
| 1 | 1–7 | Cimientos | Sabes qué publicas, cómo se navega y cumples lo legal | 3 sesiones |
| 2 | 8–14 | SEO, rendimiento, accesibilidad | Se ve bien en Google, en móvil y en 3G | 1 sesión |
| 3 | 15–21 | Infraestructura | Está online, con staging, calidad y backups | 0 sesiones |
| 4 | 22–31 | Confianza y lanzamiento | Se anuncia, se mide y se cierra | 2–4 sesiones |

---

# Antes de empezar · Día 0 (hoy 30 nov) — Banco de trabajo

**Objetivo:** que los dos Qwen respondan con contexto suficiente y saber cuánto tardan antes de depender de ellos.
**Modelo:** ninguno (es configuración). Si te atascas, el coder te escribe el Modelfile.

- [ ] Comprobar que Ollama está instalado y arrancado: `ollama --version` y `ollama list`.
- [ ] Descargar ambos: `ollama pull qwen2.5:14b` y `ollama pull qwen2.5-coder:14b`.
- [ ] Crear `Modelfile-coder.txt`:

  ```text
  FROM qwen2.5-coder:14b
  PARAMETER num_ctx 8192
  PARAMETER temperature 0.2
  PARAMETER top_p 0.9
  ```

- [ ] `ollama create qwen-coder-8k -f Modelfile-coder.txt`
- [ ] Crear `Modelfile-chat.txt` igual pero `FROM qwen2.5:14b` y `temperature 0.6`, y `ollama create qwen-chat-8k -f Modelfile-chat.txt`.
- [ ] Verificar que el contexto se aplica: `ollama ps` debe mostrar **8192**, no 2048.
- [ ] Medir: pide 300 palabras de texto y cronometra. Anota tokens/s.
- [ ] Prueba de fuego: pide al coder que cambie una línea concreta de un HTML y devuelva **solo el diff**. Si reescribe el archivo entero, insiste con la plantilla de prompt.
- [ ] Regla de oro: **nunca cargues los dos modelos a la vez** en 12 GB. `OLLAMA_MAX_LOADED_MODELS=1`.

**Hecho cuando:** `ollama ps` muestra 8192 de contexto, tienes la velocidad anotada y el coder respeta el formato diff.
**Tiempo:** 40 min · **Archivos:** `Modelfile-*.txt`

> Si ves que Ollama descarga parte del modelo a CPU, baja a `num_ctx 4096`. Mejor contexto corto y rápido que 8k arrastrándose.

---

# Cómo repartir los 3 modelos

## Quién hace qué

| Tarea | Modelo | Regla |
|---|---|---|
| Decidir alcance, `noindex`, prioridades | DeepSeek | 1 sesión, lista corta, sin código |
| Diagnosticar un error que no entiendes | DeepSeek | Pega el error y el fragmento, no el archivo |
| Legal, privacidad, cookies | DeepSeek + tu lectura | Nunca publiques legal generado por un 14B |
| SEO de plataforma (Pages, sitemap, canonical) | DeepSeek | Es donde más se inventan los locales |
| Editar HTML/CSS/JS en varios archivos | Qwen2.5-coder | Pide diff o script, nunca el archivo completo |
| Inyectar etiquetas en las 11 páginas | Qwen2.5-coder | **Un script**, no 11 ediciones |
| YAML de GitHub Actions | Qwen2.5-coder | Revisa indentación tú |
| Descripciones, guías, README, anuncios | Qwen2.5:14b | Tú corriges nombres y cifras |
| Contraste, móvil real, "se ve raro" | Tú | Ningún modelo ve la pantalla |
| Lighthouse, axe, Rich Results, `node --check` | Herramientas | El modelo interpreta el resultado |

## Reglas de contexto (12 GB)

- Un HTML de 46 KB son ~12.000 tokens. Con 8k de contexto **no entra**. Si el archivo pasa de 1.200 líneas, trabaja por bloques: pide `oldString`/`newString`, no la reescritura.
- Los archivos grandes del proyecto son `deadlockHeroes.html` (56 KB), `valorant.html` (47 KB), `deadlockHero.html` (44 KB), `lol.html` (46 KB). Todos se editan por trozos.
- Si necesitas 16k, activa `OLLAMA_FLASH_ATTENTION=1` y `OLLAMA_KV_CACHE_TYPE=q8_0`. Si empieza a ir lento, vuelve a 8k.
- Una conversación por tarea. No arrastres 20 mensajes: el contexto se llena y el modelo empieza a olvidar lo del principio.

## Plantillas de prompt

**1 · Cambio quirúrgico (coder):**

```text
Archivo: <ruta>
Contexto: <5-10 líneas alrededor>
Cambio: <qué exactamente>
Devuelve SOLO el bloque oldString/newString. No reescribas el archivo. No añadas comentarios.
```

**2 · Script para las 11 páginas (coder):**

```text
Escribe un script Node (sin dependencias) que, para cada .html de la raíz:
- compruebe <condición>
- imprima una tabla: archivo | estado | detalle
No modifiques nada todavía. Primero el diagnóstico; el arreglo va en un segundo paso.
```

**3 · Revisión (DeepSeek):**

```text
Contexto: web estática en GitHub Pages, 11 HTML, sin framework.
Problema: <una frase>
Datos: <lista de 10-20 líneas, no más>
Dame: 3 opciones ordenadas por riesgo, con el coste de cada una. No escribas código.
```

## Qué no hacer

- No pegues `RIOT_API_KEY`, tokens de Twitch ni `data/live.json` en la nube: el free tier no es confidencial y esos datos no hacen falta para nada.
- No pidas "optimiza este archivo" a secas. Sin criterio de hecho, el 14B inventa.
- No confíes en versiones de API, sintaxis de YAML ni comportamiento de GitHub Pages que salgan de un local. Verifica en la documentación.
- No uses DeepSeek para 11 tareas mecánicas: te quedas sin cupo el día 3.

## Bitácora de modelos

| Fecha | Día | Modelo | Objetivo | ¿Sirvió? | Retrabajo |
|---|---|---|---|---|---|
| | | | | | |

---

# Semana 1 · Cimientos (1–7)

## Día 1 · Mar 1 — Auditoría de arranque

**Objetivo:** tener una lista real de lo que está roto, no una impresión.
**Modelo:** tú y las herramientas recogen; **DeepSeek** (1 sesión corta) clasifica y prioriza. Un local no distingue un 404 de un fallo de red.
**Entrada a DeepSeek:** la tabla de hallazgos ya recogida, nada de código.

- [ ] Servir en local: `npx http-server -p 8080` (no abras con `file://`).
- [ ] Recorrer las 11 páginas con DevTools abierto: Console y Network.
- [ ] Anotar: 404, errores JS, recursos mixtos, imágenes que no cargan.
- [ ] Buscar secretos en el repo (`RIOT_API_KEY`, tokens de Twitch) en HTML, JS y workflows.
- [ ] Pegar solo la lista en DeepSeek y pedir priorización **P0 / P1 / P2**.

**Hecho cuando:** hay una tabla `Hallazgos` con al menos 10 puntos clasificados.
**Verificación:** cada P0 tiene su reproducción escrita (página + paso + error).
**Tiempo:** 60 min local + 15 min nube · **Archivos:** —


# Hallazgos (verificados sobre el código, no supuestos)

## P0 — bloquea publicar

| # | Página | Problema |
| - | ------ | -------- |
| 1 | las 11 | No existe capa legal (aviso, privacidad, cookies) ni enlace a ella |
| 2 | cs2.html, deadlock.html | Se titulan "(Demo)" y muestran banner, pero son indexables: Google puede posicionar datos falsos como reales |

## P1 — degrada de verdad

| # | Página | Problema |
| - | ------ | -------- |
| 1 | las 11 | cdn.tailwindcss.com (Tailwind de desarrollo: CSS en runtime + aviso en consola) |
| 2 | las 11 | unpkg.com/lucide@latest — versión flotante, se rompe sola algún día |
| 3 | 8 de 11 | Sin meta description (solo la tienen deadlockHero, deadlockHeroes, deadlockMeta) |
| 4 | las 11 | Sin rel="canonical" |
| 5 | las 11 | Sin Open Graph ni Twitter Card |
| 6 | las 11 | Cero <h1>: index, cs2, deadlock, lol, valorant, equiposLol, equiposValorant. deadlockHero tiene dos |
| 7 | las 11 | 0 imágenes en todo el repo → no hay favicon: cada visita pide /favicon.ico y recibe 404 |
| 8 | — | No existen sitemap.xml ni 404.html |
| 9 | deadlockHero.html | Un solo HTML sirve ~47 héroes por ?hero=slug: título estático, dos H1, sin canonical propio. Es el mayor agujero SEO del sitio |
| 10 | deadlockHero.html | 1.100 imágenes en caliente de assets-bucket.deadlock-api.com + 3 de Steam/Riot en index, sin width/height (CLS) |
| 11 | las 11 | 0 preconnect |
| 12 | cs2, deadlock | El banner demo está escrito a mano: no depende de demo: true, así que nunca se ocultará solo |

## P2 — pulido

| # | Página | Problema |
| - | ------ | -------- |
| 1 | raíz | ads.txt con un ID real de AdSense (pub-9332…) y AdSense sin activar. No es fuga (es público por diseño), pero hoy no sirve de nada |
| 2 | las 11 | Cabecera y footer duplicados a mano en 11 archivos: 11 sitios donde olvidar un enlace |
| 3 | — | Sin analítica |
| 4 | deadlockHero.html | Solo se llega por enlaces generados en JS: si el JS falla, es inalcanzable |
---

## Día 2 · Mié 2 — Inventario y alcance

**Objetivo:** decidir qué se publica y qué no, antes de tocar nada.
**Modelo:** **DeepSeek (obligatoria)**. Es una decisión de producto con consecuencias en SEO; aquí no escatimes.

- [ ] Tabla de las 11 páginas: URL, tipo (real / demo), `meta description` sí/no, prioridad.
- [ ] Decidir qué pasa con `cs2.html` y el ranking demo de `deadlock.html` (`demo: true`).
- [ ] Decidir si se publican `equiposLol`, `equiposValorant` y `valorantLineups` con el contenido actual.
- [ ] Escribir la decisión en la tabla (publicar / `noindex` / ocultar del hub).

**Hecho cuando:** las 11 filas están completas y cada una tiene decisión.
**Verificación:** la decisión cabe en una frase por página; si necesitas dos, no está decidida.
**Tiempo:** 30 min local + 15 min nube · **Archivos:** `index.html`

### Inventario

| Página | Tipo | Description | Decisión |
|---|---|---|---|
| index.html | Hub | | |
| lol.html | Real | | |
| valorant.html | Real | | |
| cs2.html | Demo | | |
| deadlock.html | Demo ranking | | |
| deadlockMeta.html | Real | | |
| deadlockHeroes.html | Real | | |
| deadlockHero.html | Real | | |
| equiposLol.html | | | |
| equiposValorant.html | | | |
| valorantLineups.html | | | |

---

## Día 3 · Jue 3 — Navegación y enlaces internos

**Objetivo:** que no haya callejones sin salida ni enlaces que funcionen en Windows y fallen en Linux.
**Modelo:** **Qwen2.5-coder**. Plantilla 2: primero el script que audita, después el arreglo.

- [ ] Pedir al coder un script que extraiga todos los `href`/`src` locales de los 11 HTML y compruebe si el archivo existe **con esa capitalización exacta**.
- [ ] Ejecutar y corregir lo que salga (ojo: `Valorant/`, `.JPG`, espacios).
- [ ] Revisar footer y cabecera: mismo esquema en las 11.
- [ ] Añadir "volver al hub" donde falte.
- [ ] Comprobar la subnav del Deadlock Lab: sin enlaces muertos (`docs/architecture.md` §4).

**Hecho cuando:** el script sale 0 rotos y la subnav marca la página activa.
**Verificación:** `node audit-links.js` sin errores, ejecutado dos veces.
**Tiempo:** 75 min · **Archivos:** los 11 HTML + `audit-links.js` (temporal)

---

## Día 4 · Vie 4 — Páginas demo

**Objetivo:** no competir en Google con datos de ejemplo ni prometer lo que no hay.
**Modelo:** **Qwen2.5-coder** para inyectar `<meta name="robots" content="noindex">`; la decisión ya la tomaste el día 2.

- [ ] Escribir la lista de páginas que llevan `noindex`.
- [ ] Pedir al coder un script que lo añada solo a esas y que sea idempotente (ejecutarlo dos veces no duplica).
- [ ] Verificar que el banner `demo: true` se muestra y se oculta solo cuando pasa a `false`.
- [ ] Documentar qué condición quita el `noindex` (ej. 50 partidas reales).

**Hecho cuando:** ninguna página demo se presenta como datos reales.
**Verificación:** ver el `<head>` de las afectadas en el navegador, no en el editor.
**Tiempo:** 45 min · **Archivos:** `cs2.html`, `deadlock.html`, `data/cs2Data.js`, `data/deadlockData.js`

---

## Día 5 · Sáb 5 — Identidad y assets (flex)

**Objetivo:** que la pestaña y la tarjeta social tengan marca propia.
**Modelo:** tú para los iconos; **coder** para el script de inserción en las 11.

- [ ] `favicon.ico` + `favicon-32.png` + `apple-touch-icon.png` (180×180) + `icon-512.png`.
- [ ] Imagen Open Graph 1200×630 (`assets/og-default.jpg`) y una por juego si da tiempo.
- [ ] Script que inserte los `<link>` de iconos y `theme-color` en las 11 páginas.
- [ ] Añadir `alt` a imágenes decorativas y significativas.

**Hecho cuando:** la pestaña muestra el logo propio y `opengraph.xyz` previsualiza la imagen.
**Verificación:** recarga forzada (Ctrl+F5) en 2 navegadores; el favicon se cachea y engaña.
**Tiempo:** 60 min · **Archivos:** `/assets`, los 11 HTML

---

## Día 6 · Dom 6 — Contenido y ortografía

**Objetivo:** que el texto no delate que es un borrador.
**Modelo:** **Qwen2.5:14b** para pasada de estilo; tú verificas nombres, cifras y enlaces. El local se inventa jugadores si le dejas.

- [ ] Revisar títulos, H1 y párrafos de las 11 páginas.
- [ ] Comprobar nombres de jugadores, equipos y cifras contra `data/`.
- [ ] Revisar enlaces externos: OP.GG, Tracker, Twitch, deadlock-api.
- [ ] Mostrar fecha de última actualización en las páginas que comen de snapshots.
- [ ] Eliminar "TODO", "lorem", "prueba", "xxx".

**Hecho cuando:** 0 faltas en títulos/H1 y 0 enlaces externos caídos.
**Verificación:** cada cifra del texto tiene su línea en `data/`; si no, se borra.
**Tiempo:** 60 min · **Archivos:** los 11 HTML

---

## Día 7 · Lun 7 — Legal mínimo

**Objetivo:** cumplir antes de tener visitas, no después.
**Modelo:** **DeepSeek (obligatoria)**. Es el día con más riesgo real del mes: un texto legal copiado de un 14B puede afirmar cosas falsas sobre tus datos.
**Entrada:** qué tratas de verdad (analítica, embeds de Twitch, IPs en logs) y quién eres. Nada más.

- [ ] `aviso-legal.html`: titular, contacto y ausencia de afiliación con Riot, Valve o Twitch.
- [ ] `privacidad.html`: qué datos se tratan y base legal.
- [ ] `cookies.html`: cookies de terceros de los embeds de Twitch y de la analítica del día 21.
- [ ] Enlazar las tres desde el footer de las 11 (script del coder).
- [ ] Leerlas enteras y quitar cualquier promesa que no puedas cumplir.

**Hecho cuando:** las 3 páginas existen, están enlazadas y no queda texto de plantilla sin adaptar.
**Verificación:** puedes explicar en voz alta cada dato que declaras tratar. Si no, sobra.
**Tiempo:** 45 min nube + 45 min redacción/ajuste · **Archivos:** 3 HTML + footers

---

# Semana 2 · SEO, rendimiento y accesibilidad (8–14)

## Día 8 · Mar 8 — SEO on-page base

**Objetivo:** que cada página diga a Google qué es, sin repetirse.
**Modelo:** **Qwen2.5:14b** para los borradores de `title`/`description`; **coder** para canonical y H1. Sin nube: es volumen, no criterio.

- [ ] `title` único, ≤60 caracteres, keyword al principio.
- [ ] `meta description` de 140–155 en las 11 (hoy solo hay 3).
- [ ] `link rel="canonical"` a `https://serxa8.github.io/PaginaWebGame/<pagina>.html`.
- [ ] Un solo `<h1>` por página y jerarquía correcta de `h2`/`h3`.
- [ ] `lang="es"` en todas.

**Hecho cuando:** 11/11 con los 5 campos y 0 títulos duplicados.
**Verificación:** script que liste `title` de las 11 y detecte duplicados y longitudes.
**Tiempo:** 90 min · **Archivos:** los 11 HTML

---

## Día 9 · Mié 9 — Open Graph y Twitter Cards

**Objetivo:** que al pegar el enlace se vea bien, no un enlace pelado.
**Modelo:** **Qwen2.5-coder** (plantilla 2: script + verificación).

- [ ] `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name` en las 11.
- [ ] `twitter:card = summary_large_image` + `twitter:title` + `twitter:image`.
- [ ] Imágenes a 1200×630 y < 300 KB.
- [ ] Validar con el debugger de Facebook y `opengraph.xyz`.

**Hecho cuando:** las 11 previsualizan con imagen y título correcto.
**Verificación:** al menos 3 páginas probadas en el debugger real, no solo en el editor.
**Tiempo:** 60 min · **Archivos:** los 11 HTML

---

## Día 10 · Jue 10 — Sitemap, robots y 404

**Objetivo:** controlar qué indexa Google y qué ve un visitante perdido.
**Modelo:** **DeepSeek (obligatoria)**: el comportamiento de Pages con `robots.txt` en subruta es justo lo que un 14B te contará mal. Implementa luego el coder.

- [ ] `sitemap.xml` con las URLs absolutas publicables (las `noindex` fuera).
- [ ] **Ojo:** en Pages de proyecto el `robots.txt` solo se lee en `https://serxa8.github.io/robots.txt`, no en `/PaginaWebGame/`. No pierdas tiempo: usa `meta robots` y el sitemap.
- [ ] `404.html` con el diseño del hub y enlaces a inicio + juegos.
- [ ] Comprobar que una URL inventada devuelve la 404 y no un 200 vacío.

**Hecho cuando:** sitemap válido, 404 personalizada y ninguna página publicable con `noindex`.
**Verificación:** abre `.../PaginaWebGame/no-existe.html` y comprueba el código HTTP en Network.
**Tiempo:** 30 min nube + 45 min local · **Archivos:** `sitemap.xml`, `404.html`

---

## Día 11 · Vie 11 — Datos estructurados

**Objetivo:** que Google entienda rankings, fichas y guías.
**Modelo:** **Qwen2.5-coder**. El validador es quien decide, no el modelo.

- [ ] JSON-LD `WebSite` + `Organization` en el hub.
- [ ] `ItemList` en las tablas de ranking.
- [ ] `VideoGame` o `Article` en fichas de héroe y guías (uno, no los dos).
- [ ] Validar en Rich Results Test y corregir errores (los avisos se pueden dejar).

**Hecho cuando:** 0 errores en el validador en las páginas con JSON-LD.
**Verificación:** copiar el JSON-LD generado y pasarlo por el validador, no fiarse del modelo.
**Tiempo:** 75 min · **Archivos:** index, lol, valorant, deadlockHero, deadlockHeroes

---

## Día 12 · Sáb 12 — Rendimiento (el día gordo)

**Objetivo:** quitar el mayor freno de la web: el CDN de desarrollo de Tailwind en las 11 páginas.
**Modelo:** **Qwen2.5-coder**. DeepSeek solo si el build falla (es una de las 2 reservas).
**Entrada al coder:** el `<head>` de una sola página y la lista de las 11 rutas.

- [ ] Medir **antes**: Lighthouse móvil de `index`, `lol`, `valorant`. Guarda captura.
- [ ] Compilar Tailwind a CSS estático: `npx tailwindcss -i input.css -o assets/app.css --content "./*.html" --minify`.
- [ ] Sustituir los 11 `<script src="https://cdn.tailwindcss.com">` por `<link rel="stylesheet" href="assets/app.css">`.
- [ ] Fijar lucide a una versión exacta (no `@latest`) y cargar solo los iconos usados.
- [ ] `preconnect` a imágenes y Twitch; `loading="lazy"` y `width`/`height`.
- [ ] Medir **después** y anotar la diferencia.

**Hecho cuando:** Lighthouse móvil ≥85 en rendimiento en las 3 páginas y desaparece el aviso de Tailwind en consola.
**Verificación:** captura antes/después + comparar que no se ha perdido ningún estilo a ojo en 3 páginas.
**Tiempo:** 90 min · **Archivos:** los 11 HTML + `assets/app.css`

> Si el CSS compilado no reproduce la página (clases generadas por JS, clases dinámicas), para y usa la reserva de DeepSeek. No sigas parcheando a ciegas.

---

## Día 13 · Dom 13 — Accesibilidad AA (flex)

**Objetivo:** que se pueda usar con teclado y con mala vista.
**Modelo:** **Qwen2.5-coder** para los cambios mecánicos (`aria-label`, `scope`); tú pasas axe y navegas.

- [ ] Contraste mínimo 4.5:1 en texto y 3:1 en elementos grandes.
- [ ] Foco visible en enlaces, botones y celdas clicables.
- [ ] `aria-label` en botones que solo tienen icono.
- [ ] `<th scope="col">` en todas las tablas.
- [ ] Recorrer el ranking completo solo con Tab y Enter.
- [ ] Pasar axe DevTools en `index`, `lol` y `valorant`.

**Hecho cuando:** 0 críticos en axe y el ranking se navega sin ratón.
**Verificación:** axe + prueba de teclado grabada mentalmente de principio a fin.
**Tiempo:** 75 min · **Archivos:** CSS compartido + los 11 HTML

---

## Día 14 · Lun 14 — QA responsive real

**Objetivo:** que no se rompa donde más se va a ver: el móvil.
**Modelo:** **Qwen2.5-coder** para los arreglos de CSS; tú decides qué está roto.

- [ ] Probar a 375, 768, 1024 y 1440 px: `index`, `lol`, `valorant`, `deadlock`, `deadlockHeroes`.
- [ ] Tablas: scroll horizontal dentro de la tabla, nunca de la página; primera columna sticky (`docs/architecture.md` §7.5).
- [ ] Modales y Twitch: que se puedan cerrar y no tapen contenido.
- [ ] Arreglar desbordes, textos cortados y botones de menos de 44 px.
- [ ] Guardar capturas de los 4 tamaños.

**Hecho cuando:** 5 páginas sin scroll horizontal de página y con capturas guardadas.
**Verificación:** DevTools con "Scroll horizontal" activado; si la página se mueve, no está hecho.
**Tiempo:** 90 min · **Archivos:** CSS de cada página

---

# Semana 3 · Infraestructura (15–21)

## Día 15 · Mar 15 — Activar GitHub Pages

**Objetivo:** que exista una URL pública real para probar.
**Modelo:** **Qwen2.5-coder** para el script de auditoría de rutas; tú configuras Pages. Cero nube.

- [ ] Settings → Pages → Deploy from branch `main` / `/ (root)`.
- [ ] Abrir `https://serxa8.github.io/PaginaWebGame/` y recorrer las 11.
- [ ] **Auditar mayúsculas**: GitHub corre en Linux. Lo que en Windows funciona y en Linux no, rompe aquí. Reutiliza `audit-links.js` del día 3.
- [ ] Revisar que `data/*.js` cargan y que `live.json` responde.

**Hecho cuando:** hub + 11 páginas cargan por HTTPS sin 404.
**Verificación:** recorrido completo en ventana de incógnito, con la caché limpia.
**Tiempo:** 60 min · **Archivos:** —

---

## Día 16 · Mié 16 — HTTPS, base URL y consistencia

**Objetivo:** una sola URL canónica para todo.
**Modelo:** **Qwen2.5-coder** para localizar rutas absolutas y `file://`.

- [ ] Activar "Enforce HTTPS" y comprobar que `http://` redirige.
- [ ] Canonical, OG y sitemap usan exactamente la URL servida (con `/PaginaWebGame/`).
- [ ] Buscar rutas absolutas tipo `/data/x.js` o `/lol.html`: en Pages de proyecto apuntan a la raíz del dominio y fallan.
- [ ] Comprobar que no queda `file://` ni `localhost`.
- [ ] Verificar que no hay contenido mixto.

**Hecho cuando:** todas las URLs de una página coinciden con la que sirve el navegador.
**Verificación:** una búsqueda global de `http://` en los 11 HTML, revisada línea a línea.
**Tiempo:** 60 min · **Archivos:** los 11 HTML + `sitemap.xml`

---

## Día 17 · Jue 17 — Staging y congelar `main`

**Objetivo:** poder probar sin arriesgar la web pública.
**Modelo:** tú. Es proceso, no código.

- [ ] Crear rama `preview` y mover ahí el trabajo pendiente.
- [ ] Probar en local con `npx http-server` y abrir un túnel (Cloudflare Quick Tunnel) para verlo en un móvil real y en otra red.
- [ ] Escribir la regla: `main` solo recibe merges que pasen el checklist del día 27.
- [ ] Probar en Slow 3G (DevTools → Network).

**Hecho cuando:** la web se ve bien en un móvil real por túnel y `main` está limpia.
**Verificación:** abrir el túnel desde el móvil con datos móviles, no con el mismo WiFi.
**Tiempo:** 60 min · **Archivos:** —

---

## Día 18 · Vie 18 — Workflow de calidad

**Objetivo:** que un error no llegue a producción por despiste.
**Modelo:** **Qwen2.5-coder** escribe el YAML; tú pegas el YAML en GitHub y compruebas la indentación. Si falla de forma rara, gasta una reserva de nube.

- [ ] `.github/workflows/quality.yml` que corra en `pull_request` hacia `main`.
- [ ] `node --check` sobre `updateLol.js`, `updateValorant.js`, `updateDeadlock.js` y los `data/*.js`.
- [ ] Validación de JSON de `data/live.json` y `data/lolState.json`.
- [ ] Escaneo de secretos (patrones de API key/token) y de `file://`.
- [ ] Probar con un error a propósito: el check debe fallar y bloquear el merge.

**Hecho cuando:** el check falla con un error inyectado y pasa al revertirlo.
**Verificación:** pestaña Actions, dos ejecuciones seguidas: una roja y una verde.
**Tiempo:** 90 min · **Archivos:** `.github/workflows/quality.yml`

---

## Día 19 · Sáb 19 — Automatizaciones en producción

**Objetivo:** que los datos se actualicen solos sin romper el deploy.
**Modelo:** tú en la UI de Actions; el coder solo para leer y resumir logs largos.

- [ ] Revisar los 4 workflows: `check_twitch`, `update-data`, `update-valorant`, `update-deadlock`.
- [ ] Confirmar que los commits automáticos no pisan cambios ni provocan bucles.
- [ ] Revisar `concurrency` para que no colisionen.
- [ ] Comprobar el estado "sin directos": `data/live.json` viene vacío (`{"data":[],"pagination":{}}`) y la web debe mostrarlo con elegancia.
- [ ] Pestaña Actions: 24 h sin fallos.

**Hecho cuando:** 24 h de ejecuciones verdes y el estado vacío se ve correcto.
**Verificación:** forzar un `workflow_dispatch` y ver que termina en verde.
**Tiempo:** 60 min · **Archivos:** `.github/workflows/*`

---

## Día 20 · Dom 20 — Backups y rollback (flex)

**Objetivo:** poder deshacer un desastre en 15 minutos.
**Modelo:** **Qwen2.5:14b** para redactar el procedimiento con tus pasos; tú lo ejecutas.

- [ ] Copia del repo: zip + rama `backup-2026-12`.
- [ ] Exportar los snapshots de `data/`.
- [ ] Escribir el rollback (revert del commit, redeploy) en `docs/despliegue.md`.
- [ ] Probarlo de verdad: rompe algo a propósito y recupéralo.

**Hecho cuando:** el rollback está escrito y probado, con tiempos reales anotados.
**Verificación:** cronómetro en mano, de rotura a verde.
**Tiempo:** 60 min · **Archivos:** `docs/despliegue.md`

---

## Día 21 · Lun 21 — Analítica

**Objetivo:** saber si alguien viene, sin comprar un banner de cookies.
**Modelo:** **Qwen2.5-coder** para el snippet en las 11; tú verificas en el panel.

- [ ] Elegir analítica sin cookies: Cloudflare Web Analytics o GoatCounter.
- [ ] Instalar el snippet en las 11 páginas (script, no a mano).
- [ ] Marcar eventos: "Ver Ranking", cambio de stream, filtros.
- [ ] Verificar que registra tu propia visita.
- [ ] Definir 3 métricas del mes: visitas, páginas top, clics salientes.

**Hecho cuando:** ves tu visita en el panel y las 3 métricas están escritas.
**Verificación:** abrir en incógnito desde otro dispositivo y verlo aparecer.
**Tiempo:** 60 min · **Archivos:** los 11 HTML

---

# Semana 4 · Confianza y lanzamiento (22–31)

## Día 22 · Mar 22 — Dependencias externas

**Objetivo:** que un CDN caído no deje la web en blanco.
**Modelo:** **DeepSeek (recomendada)** para el análisis de riesgo; el coder implementa. Es corto: 20 líneas de inventario.

- [ ] Inventariar: imágenes de Riot (contentstack), embeds de Twitch, lucide, Google Fonts, Deadlock API (solo en build).
- [ ] Bloquear cada dominio con DevTools y ver qué pasa.
- [ ] Añadir `referrerpolicy`, `loading="lazy"` y placeholder si fallan.
- [ ] Escribir el plan de contingencia.

**Hecho cuando:** la web sigue siendo usable con un CDN bloqueado y el plan está escrito.
**Verificación:** bloqueo real en DevTools → Request blocking, no imaginado.
**Tiempo:** 30 min nube + 45 min local · **Archivos:** los 11 HTML

---

## Día 23 · Mié 23 — Páginas de confianza

**Objetivo:** que un visitante nuevo sepa quién está detrás y de dónde salen los datos.
**Modelo:** **Qwen2.5:14b** redacta desde `docs/architecture.md` §5; tú corriges.

- [ ] `sobre.html`: qué es SoloQ Challenge y quién lo mantiene.
- [ ] Contacto real: email o `mailto`.
- [ ] Metodología en lenguaje de visitante (winrate ajustado, muestra, semana parcial).
- [ ] Fuentes y créditos: Riot, Valve, deadlock-api.com, Twitch. Sin afiliación.
- [ ] Enlazar desde footer y hub.

**Hecho cuando:** 4 páginas con contenido propio y enlazadas desde las 11.
**Verificación:** cada afirmación técnica coincide con `docs/architecture.md`; si no, se corrige.
**Tiempo:** 75 min · **Archivos:** 3 HTML nuevos + footers

---

## Día 24 · Jue 24 — Search Console y Bing

**Objetivo:** pedir oficialmente que te indexen.
**Modelo:** tú. Son consolas de terceros con verificación: la IA solo estorba aquí.

- [ ] Propiedad de tipo **prefijo de URL**: `https://serxa8.github.io/PaginaWebGame/` (no "dominio", no tienes DNS propio).
- [ ] Verificar por etiqueta meta o archivo HTML.
- [ ] Enviar `sitemap.xml` y comprobar "Correcto".
- [ ] Solicitar indexación de las 11 URLs publicables.
- [ ] Repetir en Bing Webmaster Tools.
- [ ] Revisar cobertura el día 31.

**Hecho cuando:** sitemap aceptado y las 11 URLs conocidas por Google.
**Verificación:** captura de "Sitemap: Correcto" y de "Inspección de URL".
**Tiempo:** 60 min · **Archivos:** —

---

## Día 25 · Vie 25 — Contenido de lanzamiento

**Objetivo:** tener algo que merezca ser enlazado.
**Modelo:** **Qwen2.5:14b** para el borrador; **coder** para maquetarlo con el estilo del sitio. DeepSeek solo si te atascas con el enfoque.

- [ ] Elegir una pieza: "Cómo leer el meta de Deadlock" o una guía de lineups de Valorant.
- [ ] Escribirla con datos reales de los snapshots y enlazar fichas, meta y compendio.
- [ ] Optimizar el título para long-tail.
- [ ] Enlazarla desde el hub y desde 3 páginas relacionadas.

**Hecho cuando:** la pieza está publicada y tiene al menos 4 enlaces internos entrantes.
**Verificación:** cada dato de la guía se puede rastrear hasta un archivo de `data/`.
**Tiempo:** 90 min · **Archivos:** HTML nuevo + hub

---

## Día 26 · Sáb 26 — Difusión (flex)

**Objetivo:** no lanzar en silencio.
**Modelo:** **Qwen2.5:14b** para los mensajes; tú eliges dónde publicarlos.

- [ ] Preparar 2 perfiles (X y Discord, o TikTok/YouTube).
- [ ] Bio con la URL y una frase de qué es.
- [ ] 3 mensajes: corto, medio y con dato.
- [ ] Comprobar previews OG en X y Discord.

**Hecho cuando:** 2 perfiles listos y previews correctas en ambas plataformas.
**Verificación:** pegar el enlace en un DM propio y ver cómo se renderiza.
**Tiempo:** 45 min · **Archivos:** —

---

## Día 27 · Dom 27 — Prueba de humo (20 puntos)

**Objetivo:** una sola pasada que decida si se publica o no.
**Modelo:** tú ejecutas; **DeepSeek (obligatoria)** prioriza los fallos y decide qué bloquea el lanzamiento. Es la última vez que puedes gastar nube con calma.

- [ ] 11 páginas responden 200 por HTTPS.
- [ ] Consola limpia en las 5 principales.
- [ ] Buscador, filtros de rol y de elo.
- [ ] Modal de jugador abre, cierra y muestra datos.
- [ ] Cambio de stream en el reproductor.
- [ ] Tablas legibles en móvil (scroll interno, sticky).
- [ ] Enlaces externos (OP.GG, Tracker, Twitch).
- [ ] 404 personalizada.
- [ ] `sitemap.xml` válido.
- [ ] Analítica registra.
- [ ] Legal enlazado en las 11.
- [ ] Estado "sin directos" correcto.
- [ ] Páginas demo con `noindex` y banner.
- [ ] PageSpeed móvil ≥85 en las 3 principales.
- [ ] Fuentes cargan.
- [ ] Imágenes con `alt` y sin roturas.
- [ ] `mailto`/contacto funciona.
- [ ] HTTPS sin contenido mixto.
- [ ] Backup y rollback probados.
- [ ] Sin secretos en el repo.

**Hecho cuando:** 20/20 o solo P2 pendientes, documentados en `Notas`.
**Verificación:** la tabla de los 20 con ✅/❌, sin "creo que sí".
**Tiempo:** 75 min + 15 min nube · **Archivos:** —

---

## Día 28 · Lun 28 — Soft launch

**Objetivo:** que los primeros 10 visitantes encuentren los bugs por ti.
**Modelo:** tú. El feedback humano no se simula.

- [ ] Avisar a 5–10 personas de confianza con el enlace.
- [ ] Plantilla de reporte: dispositivo, navegador, página, pasos, captura.
- [ ] Ventana de 24 h: solo se arregla lo bloqueante.
- [ ] Clasificar el feedback en P0/P1/P2.

**Hecho cuando:** hay feedback recogido y clasificado.
**Verificación:** cada reporte tiene pasos reproducibles; si no, se pide.
**Tiempo:** 45 min · **Archivos:** —

---

## Día 29 · Mar 29 — Bugs y monitor

**Objetivo:** entrar al lanzamiento sin nada roto.
**Modelo:** **Qwen2.5-coder** para los arreglos. Si un bug no cede en 30 min, gasta la última reserva de DeepSeek.

- [ ] Arreglar todos los P0 y P1 del soft launch.
- [ ] Configurar UptimeRobot o Healthchecks.io cada 5 min sobre la home, con alerta por email.
- [ ] Revisar Actions: sin fallos nuevos.
- [ ] Repetir PageSpeed móvil.

**Hecho cuando:** 0 P0/P1 abiertos y el monitor en verde.
**Verificación:** provocar la alerta (pausar el monitor o apuntar a una URL rota) y recibir el email.
**Tiempo:** 90 min · **Archivos:** según bugs

---

## Día 30 · Mié 30 — Lanzamiento oficial

**Objetivo:** publicarlo de verdad y decirlo.
**Modelo:** **Qwen2.5:14b** para el anuncio; tú publicas y respondes.

- [ ] Merge de `preview` a `main` (si quedaba algo).
- [ ] Reenviar `sitemap.xml` y pedir indexación de la página nueva.
- [ ] Publicar el anuncio: X, Discord y comunidades con reglas de autopromoción.
- [ ] Enviar el enlace a los participantes del challenge.
- [ ] Anotar hora y primeras visitas.

**Hecho cuando:** el anuncio está publicado y hay visitas registradas.
**Verificación:** abrir el enlace desde el móvil de otra persona y ver que carga.
**Tiempo:** 60 min · **Archivos:** —

---

## Día 31 · Jue 31 — Cierre y enero

**Objetivo:** cerrar el mes con datos y no con sensaciones.
**Modelo:** **DeepSeek (recomendada)** para la retrospectiva y el backlog; es donde mejor rinde una sesión con todo el contexto del mes.

- [ ] Revisar las 3 métricas del día 21.
- [ ] Revisar cobertura e impresiones en Search Console.
- [ ] Retrospectiva: qué costó más, qué sobró, qué faltó.
- [ ] Backlog de enero: AdSense cuando haya tráfico recurrente, dominio propio, segunda guía, nuevo juego.
- [ ] Actualizar `README.md` con URL, deploy y rollback.
- [ ] Cerrar este archivo.

**Hecho cuando:** el backlog de enero está priorizado y el README refleja la realidad.
**Verificación:** el README permite a otra persona publicar sin preguntarte nada.
**Tiempo:** 30 min nube + 30 min local · **Archivos:** `README.md`, este archivo

---

# Checklist final de publicación

- [ ] 11 páginas en HTTPS, sin errores de consola.
- [ ] Sin `cdn.tailwindcss.com` ni `@latest` en producción.
- [ ] `title`, `description`, canonical y OG en las 11.
- [ ] `sitemap.xml` enviado y aceptado.
- [ ] `404.html` funcionando.
- [ ] Páginas demo con `noindex` o datos reales.
- [ ] Legal: aviso, privacidad y cookies enlazados.
- [ ] Analítica sin cookies registrando.
- [ ] Monitor de uptime activo.
- [ ] Backup y rollback probados.
- [ ] Workflow de calidad bloqueando merges rotos.
- [ ] README con URL, deploy y rollback.
- [ ] Backlog de enero escrito (incluye AdSense y dominio propio).

# Riesgos conocidos

| Riesgo | Probabilidad | Mitigación |
|---|---|---|
| Rutas con mayúsculas que fallan en Linux | Alta | Días 3 y 15, script de auditoría |
| Tailwind CDN penaliza rendimiento | Alta | Día 12, CSS compilado |
| Imágenes de Riot enlazadas en caliente | Media | Día 22, plan de contingencia |
| `robots.txt` inútil en Pages de proyecto | Segura | Día 10, usar `meta robots` + sitemap |
| Cron cada 30 min rompe el deploy | Media | Días 18–19, quality + revisión |
| Datos demo confundidos con reales | Media | Día 4, `noindex` + banner |
| Sin dominio propio, URLs largas | Segura | Aceptado; dominio en enero |
| **Un 14B inventa una API o un comportamiento** | Alta | Verificación obligatoria en cada día |
| **Contexto 8k truncado sin avisar** | Media | Archivos grandes por bloques; `ollama ps` |
| **Quedarse sin cupo de DeepSeek** | Desconocida | 4 sesiones mínimas; el resto local con revisión humana |
| **Pegar secretos en la nube** | Baja | Regla: nunca `.env`, tokens ni `live.json` |