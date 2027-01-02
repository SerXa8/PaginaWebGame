# TAREAS · Enero 2027

Detalle de los días del `PLAN-ENERO.md` (4–31 de enero de 2027). Cada día tiene cuatro campos:

- **Entregable** — qué existe al terminar. Es lo único que se mide.
- **Verificación** — cómo se comprueba, sin interpretación. Si no pasa, no está hecho.
- **Mínimo si no llego** — la versión corta que evita romper la racha.
- **Notas** — una línea al terminar, con la fecha. Es el registro del mes.

Los días de colchón (10, 17 y 24) no aparecen aquí: no tienen tarea. Las reglas de datos, los términos y el alcance fijados el Día 4 están en `docs/decisiones-enero-dia04.md`; si algo de ahí cambia, se actualiza primero ese documento.

**Regla común a todo el mes:** ninguna cifra se escribe a mano en el HTML; sale de `data/valorantMetaData.js` o `data/lolMetaData.js`. La web no llama a APIs en tiempo de visita. Sin dato → `—` o «Sin datos verificados». Dato y editorial van separados y etiquetados.

---

## Semana 1 · Cimientos y Valorant Meta (4–10 ene)

## Día 4 · lun 4 — Fuentes, términos, rango/región/parche, pool y backlog (50 min)

**Entregable:** `docs/decisiones-enero-dia04.md` con la fuente principal por juego, los términos revisados con URL y fecha, rango/región/parche, pool competitivo derivado de notas oficiales, atribución y fallback; `PLAN-ENERO.md` y `TAREAS-ENERO.md` creados; los cuatro compromisos de enero de `BACKLOG.md` movidos a febrero.
**Verificación:** cada decisión tiene URL y fecha de consulta; el pool sale de notas oficiales enlazadas; `node audit.js` sigue en verde; en `BACKLOG.md` no queda ningún compromiso de enero.
**Mínimo si no llego:** fuente principal de Valorant y de LoL elegida y anotada en `docs/decisiones-enero-dia04.md`.

1. Revisa los términos de los candidatos de estadísticas (OP.GG, VLR.gg, Blitz.gg, U.GG, Lolalytics, Tracker, Mobalytics, LeagueOfGraphs, MetaSRC, Oracle's Elixir, Leaguepedia). Un `robots.txt` permisivo no es permiso para copiar cifras.
2. Elige **una** fuente principal por juego: Valorant = muestra propia con la API de HenrikDev; LoL = Leaguepedia (Cargo API, CC BY-SA 3.0) + Data Dragon. Descarta copiar cifras de terceros.
3. Fija rango/región/parche: Valorant EU, top 1000 del leaderboard (500 Radiant + 500 Immortal 3), competitivo, Acto 6, parche 13.11; LoL esports global, por rol, último parche con ≥ 100 partidas (26.23 al 2-ene: 303; 26.24 suma 29).
4. Deriva el pool de Valorant encadenando las rotaciones de las notas oficiales 11.00 → 13.08 y confirma que 13.11 no rota mapas. Anota que es una deducción y que se revisa al inicio del Acto 7.
5. Mueve los 4 compromisos de la sección de enero de `BACKLOG.md` a febrero, con su «Vuelve cuando» actualizado, y deja enero como laboratorio de meta.
6. No uses la `RIOT_API_KEY` local (da 401): la ruta de LoL no la necesita.
7. Escribe `PLAN-ENERO.md`, `TAREAS-ENERO.md` y `docs/decisiones-enero-dia04.md`.

**Notas:**
- 2027-01-02 · Día 4 adelantado al sábado 2. Fuente principal: Valorant = muestra propia con HenrikDev (`v1/leaderboard` EU: 1000 plazas, 500 Radiant + 500 Immortal 3; `v4/matches` con `platform=pc`; parche 13.11, Acto 6, temporada `e11a6`) + activos de `valorant-api.com`; LoL = Leaguepedia Cargo API (esports global, roles Top/Jungle/Mid/Bot/Support) + Data Dragon 16.24.1. Terceros con cifras descartados: OP.GG, VLR y Blitz prohíben copiar/republicar; U.GG y Lolalytics solo `Content-Signal use=reference`; Tracker, Mobalytics, LeagueOfGraphs y MetaSRC dan 403. Oracle's Elixir no está disponible (2026: cuota agotada; 2027: solo cabecera) y queda solo como contraste. Pool Acto 6 derivado de notas 11.00→13.08: Abyss, Bind, Corrode, Haven, Lotus, Sunset, Summit (revisar al inicio del Acto 7). LoL: 26.24 = 29 partidas (insuficiente); 26.23 = 303 → se usa el último con ≥ 100. `RIOT_API_KEY` local caducada (401), no se usa. Partida de prueba v4 verificada (Lotus, 22 rondas, `release-13.11-shipping-8-6022148`): `rounds[].winning_team_role` y `rounds[].stats[]` permiten calcular lado Ataque/Defensa y agentes por lado con la misma fuente. Compromisos de enero movidos a febrero en `BACKLOG.md`. Evidencia en `docs/decisiones-enero-dia04.md`. Desviaciones: ninguna; riesgos anotados (posible parche/rotación del Acto 7, muestra de Valorant por medir el Día 6, 26.24 corto).

---

## Día 5 · mar 5 — Contrato de datos y cimientos de estilos/subnav (50 min)

**Entregable:** contrato de datos del laboratorio escrito en `docs/architecture.md` (sección nueva «Laboratorio de meta»): esquema de `data/valorantMetaData.js` y `data/lolMetaData.js`, estados y reglas de presentación; hoja de estilos compartida y helper de subnav decididos e implementados (reutilizar `data/deadlockUI.css`/`deadlockUI.js` o crear `data/metaLabUI.css`/`metaLabUI.js`, sin duplicar).
**Verificación:** el contrato lista todos los campos que usarán las 5 páginas; una página de prueba con un snapshot falso mínimo (sin cifras reales) pinta snapshot normal, «sin snapshot», «muestra insuficiente» y «snapshot con más de 14 días»; `node --check` en el JS nuevo; `audit.js` en verde.
**Mínimo si no llego:** esquema de datos escrito y helper de subnav funcionando.

1. Define el objeto común `meta`: `juego`, `generadoEn` (ISO UTC), `fuente` (nombre + URL), `parche`, `alcance`, `muestra` (resumen), `licencia`, `atribucion`.
2. Define `items` para Valorant (agente, rol, partidas, victorias, winrate, pickrate, por mapa; y por lado cuando exista) y para LoL (campeón, rol, partidas, victorias, winrate, pickrate, tags/arquetipo). Los campos sin muestra suficiente no se inventan: se omiten o van con `n`.
3. Define la presentación: `—` para celda sin dato; «Sin datos verificados» para sección vacía; aviso visible si `generadoEn` tiene más de 14 días; umbrales de confianza (`< 20` / `20–99` / `≥ 100` en Valorant; `< 10` / `10–49` / `≥ 50` en LoL, provisionales).
4. Decide la subnav: Valorant → `Ranking · Meta · Mapas · Randomizer`; LoL → `Ranking · Meta · Randomizer` (Campeones/Composiciones viven dentro de Meta). La página activa lleva `aria-current="page"`.
5. Reutiliza los estilos y helpers del Deadlock Lab (`data/deadlockUI.css`, `data/deadlockUI.js`) o crea una hoja/helper de laboratorio si el acoplamiento estorba; documenta la elección.
6. No toques aún `valorant.html` ni `lol.html`: la subnav se integra en el Día 26; aquí solo se prepara el componente.

**Notas:**
- 2027-01-02 · Día 5 adelantado al sábado 2. Contrato de datos en `docs/architecture.md` §9: objeto común `meta`; snapshot `VALORANT_META_DATA` (`meta`, `roles`, `mapas[]`, `items[]` con `porMapa` y `porLado` opcional) y snapshot `LOL_META_DATA` (`meta`, `roles`, `items[]` con `tags` y `porRol`); guías editoriales aparte (`valorantGuidesData.js`, `lolGuidesData.js`); reglas de `—`, «Sin datos verificados» y aviso de snapshot > 14 días; umbrales provisionales Valorant 20/100 partidas, LoL 10/50 y 30 rondas por lado (Valorant). Decisión de estilos: se reutilizan `deadlockUI.css`/`deadlockUI.js` para componentes genéricos y formateadores, y se crea `data/metaLabUI.css` + `data/metaLabUI.js` (`window.ML`) solo para lo específico del laboratorio (subnav Valorant/LoL con `aria-current`, confianza, estados de snapshot, estados vacíos, badges y `listaMeta`), sin duplicar código. Prueba interna `tests/metaLab.html` + `tests/metaLabPrueba.js` (`noindex`, fixture ficticio): pinta subnav Valorant (4 enlaces, Meta activa) y LoL (3 enlaces, Randomizer activa), snapshot normal con `—` en celdas sin dato, sin snapshot, muestra insuficiente (n=4 → Indicio) y snapshot de 20 días con aviso; 14/14 comprobaciones OK en Chrome headless a 375/768/1440 sin scroll horizontal de página; `node --check data/metaLabUI.js tests/metaLabPrueba.js` OK; `node audit.js` 15 páginas / 181 enlaces / 0 rotos y `--seo` 5/5. No se tocaron `valorant.html` ni `lol.html`. Desviaciones: ninguna; umbrales provisionales a recalibrar en los Días 6, 13 y 20.

---

## Día 6 · mié 6 — `updateValorantMeta.js` + snapshot `data/valorantMetaData.js` (60 min)

**Entregable:** `updateValorantMeta.js` en la raíz y `data/valorantMetaData.js` generado con una muestra real: fecha, parche, acto, alcance, muestra, mapas del pool y estadísticas agregadas por agente (global y por mapa), sin nombres ni PUUIDs.
**Verificación:** `node --check updateValorantMeta.js`; dos ejecuciones con la misma muestra dan las mismas cifras (solo cambia la fecha de generación); cada registro tiene `n`; no aparece ninguna clave ni dato personal en el archivo; `node audit.js` en verde.
**Mínimo si no llego:** script que lea el leaderboard y unas pocas partidas y escriba un snapshot con totales globales por agente (sin desglose por mapa).

1. **Antes de generar:** revisa las notas de parche de Valorant. Si el Acto 7 ya empezó, actualiza parche, `season.id`, pool y `docs/decisiones-enero-dia04.md`; no uses el pool viejo.
2. Lee la clave de `process.env.VALORANT_API_KEY_HENRY` y falla con mensaje claro si no está. Cabecera `Authorization: <clave>` (sin `Bearer`). Nunca escribas la clave en el código ni en el snapshot.
3. Leaderboard: `GET https://api.henrikdev.xyz/valorant/v1/leaderboard/eu?start=0` (1000 plazas; ranks 1–1000). Fija en el script cuántos jugadores y cuántas partidas por jugador entran en la muestra (empieza por el top; el tamaño se decide hoy según el presupuesto de peticiones).
4. Partidas: `GET https://api.henrikdev.xyz/valorant/v4/matches/eu/pc/{gameName}/{tagLine}?mode=competitive&size=N` (el `platform` `pc` es obligatorio en v4). Filtra `metadata.queue.id === 'competitive'`, `metadata.season.id` del Acto 6 y `metadata.game_version` que empiece por `release-13.11`; descarta mapas fuera del pool.
5. **Límite de peticiones:** 30/min por clave (la misma de `updateValorant.js`, que corre cada 30 min). Espacia ≥ 2 s (mejor 3 s), respeta `429`/`Retry-After`/`X-RateLimit-Reset`, no ejecutes el generador a la vez que `update-valorant` y mira `X-Cache-Status`/`X-RateLimit-Remaining`. Si la API falla, conserva el snapshot anterior y anota la incidencia.
6. Deduplica partidas por `metadata.match_id` (una partida puede incluir a dos jugadores muestreados). Cada partida aporta sus 10 jugadores. Calcula por agente: partidas, victorias, winrate simple, pickrate (apariciones / plazas de equipo) y lo mismo por mapa; guarda también `n` por mapa.
7. Descarga de `valorant-api.com` la lista de agentes (nombre, rol, retrato) y mapas (nombre, minimapa) y mézclala en el snapshot o en un catálogo local; no la pidas en tiempo de visita.
8. Guarda en `meta`: `generadoEn`, `parche`, `acto`, `region: 'EU'`, `rango`, definición exacta de la muestra, totales de partidas y jugadores, fuente y URL. Escribe `data/valorantMetaData.js` con `window.VALORANT_META_DATA = {...}` (o el formato acordado el Día 5).

**Notas:**

---

## Día 7 · jue 7 — `valorantMeta.html`: estructura, subnav, resumen y tier list (55 min)

**Entregable:** `valorantMeta.html` con cabecera, subnav de Valorant (`Ranking · Meta · Mapas · Randomizer`, activa `Meta`), bloque de resumen del snapshot (fecha, parche, alcance, partidas, muestra) y tier list de agentes generada desde `data/valorantMetaData.js`; estado vacío si no hay snapshot.
**Verificación:** carga con `npx http-server` sin errores de consola; la subnav marca la página activa; a 375, 768 y 1440 px no hay scroll horizontal; los agentes y sus cifras coinciden con el snapshot; sin snapshot no hay errores y se lee «Sin datos verificados».
**Mínimo si no llego:** estructura de página con subnav y bloque de resumen; la tier list puede quedar para el Día 8.

1. Copia la estructura de `deadlockMeta.html` o `valorant.html` (head, cabecera, footer, analítica, legales) y adapta la temática a Valorant (`#0F1923`, rojo `#FF4655`/`#dc2626`).
2. Carga `<script src="data/valorantMetaData.js"></script>` y pinta todo desde JS con comprobaciones de existencia; no dupliques cifras en el HTML.
3. La tier list agrupa a los agentes con una regla explícita y escrita en la metodología (no a mano): p. ej. winrate y pickrate con la confianza por `n`. Si un agente tiene `< 20` partidas va a «Muestra insuficiente», no a un tier alto.
4. Etiqueta visible: «Muestra propia · top 1000 del leaderboard EU · competitivo · parche 13.11». No usar el rótulo «winrate oficial».
5. Crea los enlaces de la subnav apuntando a `valorant.html`, `valorantMeta.html`, `valorantMapas.html` y `valorantRandomizer.html` aunque las dos últimas aún no existan: se crearán en la Semana 2 y 3 (no dejar enlaces muertos en producción hasta el Día 26).

**Notas:**

---

## Día 8 · vie 8 — `valorantMeta.html`: filtros, tabla, metodología y atribución (55 min)

**Entregable:** filtros por rol y por mapa, tabla ordenable por agente con `n`, winrate y pickrate, sección de metodología (muestra, filtros, umbrales, fórmula) y atribución de fuentes + textos de Riot + aviso de no afiliación + enlaces externos de referencia (OP.GG, Tracker) sin cifras copiadas.
**Verificación:** los filtros combinan (rol + mapa) y el orden funciona con teclado (`aria-sort`); una celda sin muestra muestra `—`; el aviso de snapshot > 14 días aparece al forzar una fecha vieja en un snapshot de prueba; la metodología permite reproducir cada cifra; `node audit.js` en verde (el `--seo` solo revisa las 5 publicables actuales hasta que el Día 26 se añadan las nuevas a `PUBLICABLES`).
**Mínimo si no llego:** tabla ordenable + metodología + atribución; los filtros de mapa pueden quedar para el Día 9.

1. Filtros como botones/selects con estado visible y `aria-pressed` o `aria-selected`; el orden de la tabla con `<button>` dentro de `<th scope="col">` y `aria-sort`.
2. Usa los helpers de formato ya existentes (`data/deadlockUI.js` o el helper del Día 5) para porcentajes, `n` y números; no crees un formateador nuevo sin necesidad.
3. La tabla debe seguir siendo legible a 375 px (scroll horizontal dentro del contenedor de la tabla, nunca en la página).
4. Metodología: qué es la muestra, cómo se selecciona (top 1000 por orden de leaderboard, partidas competitivas del Acto 6 en el parche 13.11, deduplicadas), cuántas partidas y jugadores la forman, cómo se calculan winrate y pickrate, qué significa `n` y los umbrales de confianza.
5. Atribución: HenrikDev + Riot + `valorant-api.com`, texto de «Legal Jibber Jabber» y boilerplate de Riot de `docs/decisiones-enero-dia04.md` §7, aviso de no afiliación y enlace a la metodología/legales. Sin logos oficiales.
6. Enlaces externos: OP.GG y Tracker para el jugador (los que ya usa `valorant.html`) u otras referencias, siempre como salida; nunca como fuente de las cifras.

**Notas:**

---

## Día 9 · sáb 9 — Hito 1: Valorant Meta completa y QA (50 min)

**Entregable:** `valorantMeta.html` completa y revisada; checklist del Hito 1 marcada; P0 arreglados; incidencias P1/P2 anotadas en Notas.
**Verificación:** Lighthouse móvil con A11y ≥ 95 y Perf ≥ 90 (o desviación anotada); `node audit.js` y `node audit.js --seo` en verde; prueba en incógnito y a 375 px real; estados vacío, muestra insuficiente y snapshot viejo comprobados; recorrido completo con teclado.
**Mínimo si no llego:** QA escrito con lo que falla y los P0 arreglados; el Hito 1 se cierra el lunes 11 antes de empezar Mapas.

1. Pasa la checklist de «Definición de publicado» de `PLAN-ENERO.md` a todo lo que aplique a esta página.
2. Prueba con un snapshot modificado a mano (solo en local): sin `items`, con `generadoEn` de hace 20 días, con un agente de `n: 3`. Debe degradar sin romper.
3. Comprueba el contraste de los textos nuevos (el rojo de Valorant no vale como texto sobre fondo oscuro: usa el tono claro o `text-slate-*` accesible) y que el foco sea visible.
4. Anota en Notas la fecha, los resultados de Lighthouse y cualquier desviación.

**Notas:**

---

## Semana 2 · Mapas y composiciones Valorant (11–17 ene)

## Día 11 · lun 11 — `valorantMapas.html`: pool, selector de mapa y minimapa local (55 min)

**Entregable:** `valorantMapas.html` con subnav (activa `Mapas`), lista de los 7 mapas del pool leída del snapshot, selector de mapa y minimapa local del mapa elegido (descargado en `assets/valorant/maps/`), con estado vacío si no hay snapshot.
**Verificación:** los mapas de la página coinciden exactamente con el pool del snapshot (7); el minimapa sale de `assets/` (cero peticiones a `valorant-api.com` en la pestaña Red); a 375 px no hay scroll horizontal; sin errores de consola; `node audit.js` en verde.
**Mínimo si no llego:** selector con los 7 mapas y minimapa local de un solo mapa.

1. Reutiliza la carcasa de `valorantMeta.html` para cabecera, subnav, footer y analítica.
2. Descarga los minimapas de los 7 mapas del `valorant-api.com` con el generador o un script puntual, guárdalos en `assets/valorant/maps/<slug>.webp` y anota créditos en `assets/CREDITS.md`.
3. El selector puede ser una fila de botones o tarjetas con `aria-pressed`; el mapa elegido se refleja en el título y en la imagen (`alt` descriptivo). Sincroniza el mapa con el hash de la URL (`#mapa=lotus`) para poder enlazar.
4. Si el pool del snapshot no coincide con los mapas con asset, muestra «Sin datos verificados» para ese mapa en vez de romper.

**Notas:**

---

## Día 12 · mar 12 — Mapa interactivo: pines de callouts y lista accesible (60 min)

**Entregable:** pines de callouts sobre el minimapa, posicionados con las coordenadas y la transformación de `valorant-api.com` (`xMultiplier`, `yMultiplier`, `xScalarToAdd`, `yScalarToAdd`), más una lista de callouts siempre visible y navegable que no depende del hover.
**Verificación:** con 3 callouts por mapa, los pines caen en su sitio a 375, 768 y 1440 px (revisión visual); todos los callouts están en la lista; cada pin tiene nombre accesible; la información no depende del color ni del hover; `node audit.js` en verde.
**Mínimo si no llego:** pines de 1 mapa + lista de callouts del resto sin pines.

1. Descarga los callouts de cada mapa del pool desde `valorant-api.com` y guárdalos en un catálogo local generado (`data/valorantMapasData.js` o dentro del snapshot); no los pidas en tiempo de visita.
2. Fórmula de posición: `px = x * xMultiplier + xScalarToAdd` y `py = y * yMultiplier + yScalarToAdd` (coordenadas normalizadas de la API); pinta los pines en un contenedor con la misma proporción que el minimapa y usa porcentajes para que escalen con la imagen.
3. Cada pin es un `<button>` (o un elemento con `role="button"` y foco) con `aria-label` «Callout: <nombre>»; al pulsarlo o enfocarlo, resalta su fila en la lista. La lista es la fuente principal de información.
4. Si un mapa no tiene callouts o coordenadas válidas: muestra el mapa sin pines y un aviso; no inventes posiciones.
5. Comprueba con teclado: Tab por los pines, Enter/Espacio, y que el foco visible no quede tapado por el minimapa.

**Notas:**

---

## Día 13 · mié 13 — Selector Ataque/Defensa y mejores agentes por lado (55 min)

**Entregable:** selector Ataque/Defensa por mapa y tabla/tarjetas de mejores agentes por lado (ataque y defensa) calculadas desde la muestra propia, con `n` de rondas visible; estados vacíos cuando la muestra no llega; snapshot ampliado si hace falta (`porLado`).
**Verificación:** las cifras cuadran con una comprobación manual de 1 partida (rondas de ataque y defensa); al cambiar de lado no se recarga la página y `aria-pressed` cambia; el `n` de rondas aparece en cada celda; con muestra insuficiente se ve `—`/«Sin datos verificados»; `node audit.js` en verde.
**Mínimo si no llego:** selector Ataque/Defensa y winrate de ronda por lado por mapa, sin desglose por agente.

1. Amplía `updateValorantMeta.js`: por cada ronda, `winning_team_role` (`Attacker`/`Defender`) + `winning_team` dicen qué equipo atacaba; el otro defendía. Con `rounds[].stats[]` y `players[].agent` y `players[].team_id`, atribuye a cada agente las rondas jugadas/ganadas en ataque y en defensa.
2. Agrega por mapa y lado: rondas totales, rondas ganadas por el ataque, rondas ganadas por la defensa y, por agente, rondas jugadas/ganadas en cada lado. Guarda `n` (rondas) en cada celda.
3. Regla de muestra mínima para «mejores agentes por lado»: si un agente no llega al mínimo de rondas del lado, no entra en el ranking y se marca «muestra insuficiente» (fija el mínimo en el contrato del Día 5 y anótalo en la metodología).
4. En la página: un control segmentado Ataque/Defensa (`aria-pressed`) que filtra la tabla y las tarjetas; el mapa se hereda del selector del Día 11.
5. Escribe en la metodología que el lado se deriva de los datos de ronda de la muestra propia y que no es un dato oficial de Riot.

**Notas:**

---

## Día 14 · jue 14 — Composiciones por mapa y lado (editorial) (50 min)

**Entregable:** `data/valorantGuidesData.js` (editorial, separado del snapshot) con composiciones para los 7 mapas × 2 lados: agentes, roles, plan de rondas, y sección que las pinta en `valorantMapas.html` claramente etiquetada «Editorial».
**Verificación:** cada composición usa 5 agentes válidos del catálogo y respeta roles; el bloque lleva la etiqueta «Editorial» y no muestra cifras de winrate propias; si se cambia un agente del catálogo, las composiciones inválidas se detectan o se muestran como «agente no disponible»; `node audit.js` en verde.
**Mínimo si no llego:** 1 mapa × 2 lados escritos y pintados; el resto queda como pendiente en Notas.

1. Escribe las composiciones en un archivo editorial aparte (no en `valorantMetaData.js`): por mapa y lado, 5 agentes, roles, idea de la composición y cómo jugarla en ataque o defensa.
2. No copies texto de guías de terceros: redacción propia. Se pueden consultar conceptos generales, nunca cifras ni textos.
3. Marca visualmente el bloque como «Editorial · no es una estadística»; si enlazas a la tabla de agentes por lado, hazlo como «consulta los datos de muestra propia» sin mezclar.
4. Si un agente no está en el catálogo del snapshot, muestra «agente no disponible» en vez de romper la lista.

**Notas:**

---

## Día 15 · vie 15 — Assets locales de mapas e iconos + optimización (50 min)

**Entregable:** minimapas, retratos de agentes e iconos que usan las páginas nuevos descargados en `assets/valorant/` y `assets/lol/` (según corresponda), optimizados; `assets/CREDITS.md` con origen y licencia; ninguna página nueva depende de imágenes remotas de `valorant-api.com` o Data Dragon.
**Verificación:** en la pestaña Red de las páginas nuevas no hay peticiones de imagen a dominios externos; los assets pesan lo razonable (minimapa ≤ ~150 KB en WebP, retrato ≤ ~30 KB); `node audit.js` en verde; `alt` en todas las imágenes.
**Mínimo si no llego:** minimapas de los 7 mapas en local; retratos e iconos de LoL se aplazan al Día 20 y se anota.

1. Descarga y convierte a WebP (calidad ~80) minimapas y retratos; nombres en minúscula y slug (`abyss.webp`, `jett.webp`).
2. Para LoL, descarga iconos de campeón de Data Dragon `16.24.1` a `assets/lol/champions/` (ya se usarán el Día 21) o déjalo preparado en el generador.
3. Anota en `assets/CREDITS.md`: origen, URL, si es activo de Riot y que se usa sin ánimo comercial y sin logos oficiales.
4. Sustituye en las páginas las URLs remotas por rutas locales; usa `loading="lazy"`, `decoding="async"` y `width`/`height` en las imágenes que no estén en la primera pantalla.

**Notas:**

---

## Día 16 · sáb 16 — Hito 2: `valorantMapas.html` completa y QA (55 min)

**Entregable:** `valorantMapas.html` completa (pool, minimapa, callouts, Ataque/Defensa, mejores agentes por lado, composiciones editoriales) y revisada; checklist del Hito 2; P0 arreglados.
**Verificación:** Lighthouse móvil A11y ≥ 95 y Perf ≥ 90 (o desviación anotada); `node audit.js` y `node audit.js --seo` en verde; pines alineados en móvil real; selector de lado y filtros por teclado; sin peticiones a APIs en tiempo de visita; estados vacíos probados.
**Mínimo si no llego:** QA escrito con P0 arreglados; lo que falte pasa al colchón del Día 17.

1. Repite la checklist de «Definido como publicado» aplicada a Mapas.
2. Prueba con un snapshot sin `porLado`, con un mapa sin callouts y con un snapshot viejo.
3. Revisa en móvil real que los pines no se descolocan al rotar y que la lista de callouts es usable.
4. Anota en Notas fecha, Lighthouse y desviaciones.

**Notas:**

---

## Semana 3 · Randomizer Valorant y LoL Meta (18–24 ene)

## Día 18 · lun 18 — `valorantRandomizer.html` (55 min)

**Entregable:** `valorantRandomizer.html` con subnav (activa `Randomizer`), sorteo de agente + mapa + lado, filtros (rol, mapa, lado) y opción «sin repetir»; lee el pool y el catálogo del snapshot local; sin llamadas a APIs.
**Verificación:** 20 sorteos seguidos dan siempre agentes y mapas válidos del pool; con filtro de rol/mapa/lado se respeta; «sin repetir» no repite hasta agotar el pool y avisa/ reinicia al terminar; funciona con teclado; a 375 px sin scroll horizontal; sin errores de consola.
**Mínimo si no llego:** sorteo de agente + mapa + lado sin filtros ni «sin repetir».

1. Usa el mismo contrato de datos del Día 5: agentes y roles del snapshot, mapas del pool.
2. Decide si el lado es un sorteo independiente (Ataque/Defensa) o si se puede fijar; si se fija, el resultado debe indicar mapa + lado + agente.
3. Botón principal claro («Sortear») con foco visible y resultado en una región `aria-live="polite"`; evita animaciones que impidan leer el resultado con `prefers-reduced-motion`.
4. Guarda el estado de «sin repetir» en memoria (no en `localStorage` salvo que se decida y documente); no envíes datos a ningún servidor.
5. Enlaza el resultado al mapa correspondiente de `valorantMapas.html` (por hash) si existe.

**Notas:**

---

## Día 19 · mar 19 — Hito 3: Randomizer Valorant completo y QA (40 min)

**Entregable:** `valorantRandomizer.html` completa y revisada; checklist del Hito 3; P0 arreglados.
**Verificación:** Lighthouse móvil A11y ≥ 95 y Perf ≥ 90 (o desviación anotada); `node audit.js` y `node audit.js --seo` en verde; prueba en incógnito y móvil real; teclado de principio a fin; sin peticiones de red al sortear.
**Mínimo si no llego:** QA escrito y P0 arreglados.

1. Comprueba que el sorteo no se rompe si el snapshot no tiene algún agente o mapa.
2. Verifica que el botón no queda deshabilitado sin explicación y que el resultado se anuncia a lectores de pantalla.
3. Anota en Notas.

**Notas:**

---

## Día 20 · mié 20 — `updateLolMeta.js` + snapshot `data/lolMetaData.js` (60 min)

**Entregable:** `updateLolMeta.js` y `data/lolMetaData.js` con una muestra real de Leaguepedia: parche elegido por la regla de ≥ 100 partidas, estadísticas por campeón y rol (partidas, victorias, winrate, pickrate), catálogo de Data Dragon `16.24.1` con `tags` e iconos locales, y cabecera de licencia CC BY-SA 3.0 con atribución.
**Verificación:** `node --check updateLolMeta.js`; dos ejecuciones dan las mismas cifras (solo cambia la fecha); cada registro tiene `n`; el archivo declara fuente, parche, licencia y fecha; no hay cifras de otras webs; `node audit.js` en verde.
**Mínimo si no llego:** script que descargue un parche de Leaguepedia y escriba totales por campeón (sin rol) con su `n`.

1. **Antes de generar:** repite la consulta de parches de Leaguepedia (`ScoreboardGames.Patch`, `COUNT(*)`, `MAX(DateTime_UTC)`). Aplica la regla: último parche con ≥ 100 partidas. Al 2-ene-2027 era 26.23 (303); si 26.24 ya llega a 100, usa 26.24. Si el elegido no es el último, guarda el parcial aparte como «en curso, muestra insuficiente».
2. Consulta `ScoreboardGames=SG` + `ScoreboardPlayers=SP` unidos por `OverviewPage`, con `where=SG.Patch='<elegido>'`, paginando por `limit`/`offset`. Usa un `User-Agent` que identifique el proyecto y espacia peticiones; si la API falla, conserva el snapshot anterior.
3. Mapea `Role`: `Top`→Top, `Jungle`→Jungle, `Mid`→Mid, `Bot`→ADC, `Support`→Support. `PlayerWin = 'Yes'` cuenta como victoria.
4. Calcula por campeón y rol: `n` (partidas), victorias, winrate simple y pickrate dentro del rol (partidas del campeón en el rol / partidas del rol). Umbrales provisionales: `< 10` indicio, `10–49` media, `≥ 50` sólida; se recalibran hoy con la muestra real y se anotan en la metodología.
5. Data Dragon: `https://ddragon.leagueoflegends.com/api/versions.json` → última versión (16.24.1 al 2-ene-2027); descarga `champion.json` en `es_ES` y guarda id, nombre, `tags`, título e icono. Mapea los nombres de Leaguepedia a las claves de Data Dragon (p. ej. `Wukong`/`MonkeyKing`, `Renata Glasc`, etc.) y deja un aviso si algún campeón no casa; no lo inventes.
6. Cabecera del archivo: `generadoEn`, `parche` (26.23), `parcheDataDragon` (16.24.1), `region: 'Global (esports)'`, `fuente`, `licencia: 'CC BY-SA 3.0'`, `atribucion` a Leaguepedia y nota de obra derivada. Sin datos personales de jugadores.

**Notas:**

---

## Día 21 · jue 21 — `lolMeta.html`: tier list por rol, filtros y tabla (60 min)

**Entregable:** `lolMeta.html` con subnav de LoL (`Ranking · Meta · Randomizer`, activa `Meta`), selector de rol (Top/Jungle/Mid/ADC/Support), tier list por rol, tabla ordenable con `n`, winrate y pickrate, estado vacío y atribución visible (Leaguepedia CC BY-SA 3.0 + Data Dragon + Riot).
**Verificación:** cambiar de rol actualiza tier list y tabla; las cifras coinciden con `data/lolMetaData.js`; la etiqueta «Esports · parche 26.23 · global» es visible; a 375/768/1440 sin scroll horizontal de página; sin errores de consola; `node audit.js` en verde.
**Mínimo si no llego:** un rol con tier list y tabla; el selector de roles para el Día 22.

1. Reutiliza la carcasa y el helper de subnav del Día 5; temática LoL (dorado `#C89B3C`, fondos oscuros).
2. Carga `data/lolMetaData.js` y pinta desde JS; la tier list sigue una regla explícita escrita en la metodología (winrate + pickrate + confianza por `n`); los campeones con `n` por debajo del mínimo van a «Muestra insuficiente».
3. El selector de rol puede ser un grupo de pestañas con `role="tablist"` o botones `aria-pressed`; el estado activo es visible y navegable con teclado.
4. Deja claro en pantalla: «Datos de esports (todas las ligas). No es soloQ ni winrate oficial de Riot».
5. Añade la atribución completa de `docs/decisiones-enero-dia04.md` §7 y el aviso de no afiliación.

**Notas:**

---

## Día 22 · vie 22 — `lolMeta.html`: arquetipos, composiciones y fichas (55 min)

**Entregable:** filtro por arquetipo derivado de los `tags` oficiales de Data Dragon (con mapeo documentado), fichas de campeón (icono local, roles, `n`, winrate, pickrate, tags) y composiciones editoriales por rol/arquetipo en `data/lolGuidesData.js`, separadas de las estadísticas.
**Verificación:** el filtro de arquetipo solo usa el mapeo documentado y no oculta campeones sin tag; cada ficha muestra parche, alcance, `n` y fuente; las composiciones llevan «Editorial» y no mezclan cifras propias; iconos en local; `node audit.js` en verde.
**Mínimo si no llego:** fichas de campeón y filtro de arquetipo; las composiciones pasan al Día 23 o al colchón del Día 24.

1. Mapea los `tags` oficiales (`Fighter`, `Tank`, `Mage`, `Marksman`, `Assassin`, `Support`) a arquetipos legibles sin inventar tags nuevos; si un campeón tiene varios, puede aparecer en varios filtros; documéntalo en la metodología.
2. Ficha de campeón: puedes usar un panel lateral o una sección desplegable; como mínimo nombre, icono, tags, rol(es) con `n`, winrate y pickrate del parche, y nota de confianza.
3. Composiciones editoriales: 5 ideas (una por rol o por arquetipo) con campeones válidos, cómo se juega y qué busca; sin cifras de winrate inventadas. Etiqueta «Editorial».
4. Descarga los iconos que falten a `assets/lol/champions/` si el Día 15 no se hizo.

**Notas:**

---

## Día 23 · sáb 23 — Hito 4: LoL catálogo, Meta y composiciones + QA (55 min)

**Entregable:** `lolMeta.html` completa y revisada; checklist del Hito 4; P0 arreglados; snapshot de LoL congelado con su parche y fecha.
**Verificación:** Lighthouse móvil A11y ≥ 95 y Perf ≥ 90 (o desviación anotada); `node audit.js` y `node audit.js --seo` en verde; prueba en incógnito y móvil real; estados vacíos y muestra insuficiente probados; atribución CC BY-SA 3.0 visible y enlazada.
**Mínimo si no llego:** QA escrito con P0 arreglados; composiciones editoriales pueden quedar fuera y anotarse como recorte (es lo primero que se recorta según la línea de corte).

1. Repite la checklist de «Definido como publicado» para `lolMeta.html`.
2. Prueba con un snapshot sin `items`, con un campeón de `n: 3` y con fecha de hace 20 días.
3. Verifica que Leaguepedia y Data Dragon están acreditados y que la licencia derivada CC BY-SA 3.0 aparece en la página y en la cabecera del archivo de datos.
4. Anota en Notas fecha, Lighthouse y desviaciones.

**Notas:**

---

## Semana 4 · Randomizer LoL, integración y publicación (25–31 ene)

## Día 25 · lun 25 — `lolRandomizer.html` (55 min)

**Entregable:** `lolRandomizer.html` con subnav (activa `Randomizer`), sorteo de campeón + rol (o composición) con filtros por rol y arquetipo, opción «sin repetir»; lee `data/lolMetaData.js`; sin llamadas a APIs.
**Verificación:** 20 sorteos dan campeones y roles válidos; los filtros se respetan; «sin repetir» funciona hasta agotar el pool; teclado completo; 375 px sin scroll horizontal; sin errores de consola; `node audit.js` en verde.
**Mínimo si no llego:** sorteo de campeón + rol sin filtros.

1. Reutiliza la lógica del randomizer de Valorant (helper compartido si existe) cambiando el pool y los filtros.
2. Decide si el sorteo es «campeón + rol» o «composición + rol»; si hay composiciones, usa solo las editoriales válidas y etiqueta el resultado como «Editorial» cuando corresponda.
3. Resultado en región `aria-live="polite"`; foco visible; respeta `prefers-reduced-motion`.
4. Enlaza el campeón sorteado a su ficha en `lolMeta.html` (por hash o query) si la ficha es enlazable.

**Notas:**

---

## Día 26 · mar 26 — Subnav completa, `sitemap.xml`, SEO/OG de las 5 (55 min)

**Entregable:** subnav de laboratorio integrada en `valorant.html` y `lol.html` (con sus 5 páginas hijas), las 5 páginas nuevas en `sitemap.xml` y en `PUBLICABLES` de `audit.js`, y `title`, `description`, canonical, OG y Twitter correctos en las 5 (con `og-default.jpg` o la imagen que ya use el sitio).
**Verificación:** `node audit.js` y `node audit.js --seo` en verde y con 10 páginas publicables; ninguna página nueva queda con `noindex`; el sitemap tiene 10 URLs (5 existentes + 5 nuevas); la subnav marca la activa y no tiene enlaces muertos; todas las rutas canonical coinciden con la URL pública.
**Mínimo si no llego:** sitemap con las 5 URLs nuevas y subnav en `valorant.html`/`lol.html`; OG y descriptions al día siguiente antes de publicar.

1. En `valorant.html`, añade la subnav `Ranking · Meta · Mapas · Randomizer` en la zona de herramientas; en `lol.html`, `Ranking · Meta · Randomizer`. En las páginas hijas, la misma subnav con la activa marcada.
2. Revisa que los enlaces de `valorant.html` (p. ej. la guía de lineups) sigan funcionando y no se rompa el layout móvil.
3. Añade las 5 URLs al `sitemap.xml` con `lastmod` del día; no toques las 6 páginas `noindex` (siguen fuera).
4. Añade las 5 páginas nuevas al objeto `PUBLICABLES` de `audit.js` con su canonical; es lo que hace que `node audit.js --seo` las revise.
5. Copia el patrón de `deadlockMeta.html`/`valorant.html` para canonical, OG y Twitter; `og:image` puede ser la genérica actual (la imagen OG por juego está en backlog).
6. Comprueba con `node audit.js --seo` que no queda ninguna página con canonical o meta incorrectos.

**Notas:**

---

## Día 27 · mié 27 — QA funcional en incógnito y móvil; P0 arreglados (60 min)

**Entregable:** QA funcional de las 5 páginas nuevas (filtros, ordenación, mapa, pines, lado, randomizers, enlaces externos y estados vacíos) en incógnito y móvil real; P0 arreglados; lista de P1/P2 en Notas.
**Verificación:** recorrido completo sin errores de consola; sin scroll horizontal a 375/768/1440; el randomizer y los filtros funcionan con teclado; los enlaces externos salen y no copian cifras; `node audit.js` y `node audit.js --seo` en verde.
**Mínimo si no llego:** P0 identificados y arreglados; el resto anotado para el Día 29.

1. Prueba cada página en ventana de incógnito (sin caché) servida con `npx http-server -p 8080`; nunca con `file://`.
2. En móvil real: pines del mapa, tabla con scroll interno, selector de lado, sorteo, foco de botones.
3. Fuerza estados: sin snapshot, snapshot viejo, `n` bajo, mapa sin callouts, campeón sin rol.
4. Revisa que no se haya filtrado ninguna clave ni dato personal en `data/*.js` y que las páginas no llamen a APIs en tiempo de visita (pestaña Red).
5. Clasifica cada fallo como P0 (bloquea publicar), P1 (se arregla si hay tiempo) o P2 (backlog).

**Notas:**

---

## Día 28 · jue 28 — Textos, legal, boilerplate de Riot y atribuciones (45 min)

**Entregable:** `aviso-legal.html`, `privacidad.html` y `cookies.html` (si hace falta) actualizadas con no afiliación, boilerplate de Riot y mención a las nuevas fuentes (HenrikDev, valorant-api.com, Leaguepedia CC BY-SA 3.0, Data Dragon); textos, atribuciones y avisos de las 5 páginas revisados.
**Verificación:** lees en voz alta todo el texto legal y cada afirmación es cierta (sin cookies propias, sin backend, sin cuentas); los textos de Riot de `docs/decisiones-enero-dia04.md` §7 aparecen literalmente donde toca; la atribución de Leaguepedia enlaza a la wiki y a CC BY-SA 3.0; `node audit.js` en verde.
**Mínimo si no llego:** boilerplate y atribuciones en las 5 páginas nuevas; la actualización de las 3 legales pasa al Día 29.

1. No inventes datos societarios, NIF ni direcciones; mantén el titular y el correo de contacto tal como están (FB-01 sigue pendiente y fuera de enero).
2. Añade al aviso legal la condición de proyecto fan no comercial, la no afiliación con Riot Games y la licencia CC BY-SA 3.0 de los datos derivados de Leaguepedia.
3. En privacidad, revisa que siga siendo verdad lo que declaras: logs de GitHub Pages, embeds de Twitch y GoatCounter sin cookies; añade las fuentes de datos si procede (no hay datos personales en los snapshots).
4. Unifica el pie de las páginas nuevas con el boilerplate y los enlaces a aviso legal, privacidad y cookies.
5. No añadas logos oficiales de Riot, OP.GG, VLR ni similares.

**Notas:**

---

## Día 29 · vie 29 — Rendimiento y accesibilidad (Lighthouse, teclado, contraste) (55 min)

**Entregable:** informe de Lighthouse móvil de las 5 páginas nuevas (A11y, Perf, SEO, Best Practices) y correcciones aplicadas: contraste, foco, `alt`, `width`/`height` en imágenes, lazy loading, tamaño de assets y cualquier fallo de teclado.
**Verificación:** A11y ≥ 95 y Perf ≥ 90 en las 5 (o desviación anotada con causa); recorrido de teclado completo en Meta y Mapas; foco visible en todos los controles; sin imágenes sin `alt`; `node audit.js` en verde.
**Mínimo si no llego:** A11y ≥ 95 en `valorantMeta.html` y `valorantMapas.html`, con el resto de resultados anotados.

1. Ejecuta Lighthouse en Chrome (modo móvil, incógnito) sobre cada página servida en local; anota los números.
2. Arregla primero contraste de texto y foco (la regla global `:focus-visible` amarilla ya existe; comprueba que ningún CSS nuevo la tape).
3. Imágenes: `width`/`height`, `loading="lazy"` fuera de la primera pantalla, `decoding="async"`, y comprueba que no haya CLS por los minimapas.
4. Si una página no llega a 90 de rendimiento, revisa peso de JS/CSS y assets antes de tocar la estructura; si la desviación es inevitable, anótala con el número real.

**Notas:**

---

## Día 30 · sáb 30 — Publicación (1/2): snapshot final, deploy y verificación en vivo (55 min)

**Entregable:** snapshots finales de Valorant y LoL regenerados (con el parche y pool vigentes a la fecha), cambios integrados en `main`, publicados en GitHub Pages, y verificación en vivo; workflow semanal de snapshots si se añade.
**Verificación:** `node audit.js` y `node audit.js --seo` en verde antes de publicar; `node monitor.js` en verde después; las 5 URLs nuevas responden 200 por HTTPS; las cifras visibles coinciden con los snapshots; fecha y parche son actuales; sin avisos de snapshot viejo; sin errores de consola en producción.
**Mínimo si no llego:** todo listo en `preview` con `audit.js` en verde y la publicación pasa al Día 31.

1. **Revisa primero el pool y el parche de Valorant** (notas oficiales) y la regla de ≥ 100 partidas de LoL. Si algo cambió, actualiza `docs/decisiones-enero-dia04.md` y regenera.
2. Ejecuta `node updateValorantMeta.js` y `node updateLolMeta.js` (claves en entorno; nunca en el repo). Revisa el diff: que solo cambien snapshots y fechas, y que ninguna cifra rara pase desapercibida.
3. Integra siguiendo el flujo del `README.md` (preview → main, fast-forward), haz commit y push.
4. Espera ~40–60 s y ejecuta `curl -sI https://serxa8.github.io/PaginaWebGame/` y `node monitor.js`; abre las 5 páginas en incógnito y comprueba que cargan datos y no hay avisos de snapshot viejo.
5. Si el tiempo lo permite, programa la regeneración semanal de snapshots (workflow o cron documentado) y anótalo en `README.md`; si no, queda en `BACKLOG.md` para febrero.

**Notas:**

---

## Día 31 · dom 31 — Publicación (2/2) y cierre: README, BACKLOG y retrospectiva (50 min)

**Entregable:** `README.md` actualizado (páginas nuevas, generadores, cómo se regeneran los snapshots y con qué clave, fuentes y licencias); `BACKLOG.md` revisado (lo recortado de enero pasa a febrero o se descarta); `docs/retrospectiva-enero.md` con números, aprendido y pendientes; checklist de «Definido como publicado» de `PLAN-ENERO.md` marcada; notas de los días cerradas.
**Verificación:** siguiendo el README se puede regenerar un snapshot en local; `node audit.js` y `node audit.js --seo` en verde; `node monitor.js` en verde; las 5 páginas cargan en producción; no queda ningún rol pendiente sin anotar.
**Mínimo si no llego:** README con los generadores y la retrospectiva en 10 líneas; monitor y audit en verde.

1. Documenta en `README.md`: fuentes por juego, cómo ejecutar los dos generadores, qué variables de entorno necesitan, frecuencia de snapshot y licencias/atribuciones.
2. Revisa `BACKLOG.md`: lo que no se haya hecho (fichas/Composiciones LoL si se recortaron, workflow semanal, etc.) se añade con su «Vuelve cuando».
3. Escribe `docs/retrospectiva-enero.md`: cumplimiento de hitos, Lighthouse, muestra real de cada snapshot, incidencias y pendientes manuales.
4. Marca la checklist del `PLAN-ENERO.md` y verifica una última vez la URL pública en móvil.

**Notas:**
