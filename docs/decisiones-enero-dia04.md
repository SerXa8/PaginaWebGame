# Decisiones · Enero 2027 · Día 4

**Fuentes, términos de uso, rango/región/parche y pool competitivo**

- **Día del plan:** lunes 4 de enero de 2027 (adelantado al sábado 2 de enero de 2027).
- **Consultas y comprobaciones:** 2 de enero de 2027, salvo que se indique otra fecha.
- **Estado:** cerrado. Gobierna las cifras y textos de las cinco páginas del laboratorio (`valorantMeta`, `valorantMapas`, `valorantRandomizer`, `lolMeta`, `lolRandomizer`).
- **Plan del mes:** `PLAN-ENERO.md` · **bitácora:** `TAREAS-ENERO.md`.

---

## 1. Decisión resumida

| | Valorant | League of Legends |
|---|---|---|
| **Fuente principal de estadísticas** | **Muestra propia** a partir de datos de partida de Riot vía API de HenrikDev (`v1/leaderboard`, `v4/matches`) | **Leaguepedia** (Cargo API de `lol.fandom.com`), datos de esports |
| **Catálogo y assets** | `valorant-api.com` (agentes, roles, mapas, callouts, minimapas) + notas de parche oficiales | Riot Data Dragon `16.24.1` (campeones, `tags`, iconos) |
| **Qué mide** | Partidas competitivas de jugadores del **top 1000 del leaderboard EU** (Radiant e Immortal 3) | Partidas de **esports** de todas las ligas y regiones cubiertas por Leaguepedia, por rol |
| **Región** | EU | Global (esports) |
| **Rango** | Top 1000 del leaderboard EU (500 Radiant + 500 Immortal 3) | No aplica (esports; no es soloQ) |
| **Parche de referencia** | **13.11** (`13.11.00.6022148`; rama `release-13.11`) | **Último parche con ≥ 100 partidas**; al 2-ene-2027 sería **26.23** (303 partidas) |
| **Pool de mapas** | 7 mapas del Acto 6: **Abyss, Bind, Corrode, Haven, Lotus, Sunset, Summit** | No aplica (LoL no tiene mapas con ataque/defensa; se adapta por rol y arquetipo) |
| **Etiqueta visible** | «Muestra propia» · no es winrate oficial de Riot | «Esports» · no es soloQ |
| **Licencia / atribución** | Datos de partida de Riot; API de HenrikDev y activos de `valorant-api.com`; sin logos oficiales; texto «Legal Jibber Jabber» y aviso de no afiliación | Contenido de Leaguepedia bajo **CC BY-SA 3.0** con atribución; datos derivados bajo la misma licencia; activos de Riot vía Data Dragon sin logos oficiales |

**Regla de oro:** una fuente principal por juego, sin mezclar fuentes dentro de una misma cifra. Ningún dato se copia de webs de estadísticas de terceros (ver §2). Si no hay dato suficiente: `—` o «Sin datos verificados».

---

## 2. Términos de uso revisados

Se revisaron el 2 de enero de 2027 los términos o `robots.txt` de los candidatos. Un `robots.txt` permisivo no es una licencia para copiar cifras; por eso se distingue entre «se puede leer» y «se pueden republicar datos».

| Sitio / fuente | URL consultada | Qué dice (resumen literal) | Decisión |
|---|---|---|---|
| **OP.GG** (LoL) | `https://op.gg/lol/policies/agreement` | Uso «personal, non-commercial use only». Prohíbe modificar, copiar, distribuir, reproducir, republicar o mostrar el Site Content sin permiso previo por escrito. Prohíbe expresamente «scraping or data mining» y acciones que afecten a la infraestructura. La página de Valorant (`/valorant/policies/agreement`) no se pudo leer. | **No usar.** Solo enlace externo. |
| **VLR.gg** | `https://www.vlr.gg/terms` | Contenido para uso «personal, non-commercial». No se puede copiar, reproducir, agregar ni republicar sin permiso previo por escrito. Prohíbe spiders, scrapers, scripts no autorizados y «data mining, robots, or similar data gathering and extraction tools». | **No usar.** Solo enlace externo. |
| **Blitz.gg** | `https://blitz.gg/terms-of-service` | Licencia para una copia de la app con uso «personal, non-commercial entertainment». Prohíbe copiar, mostrar públicamente (comercial o no), distribuir o replicar los materiales; prohíbe copiar, distribuir o mostrar los Servicios o su contenido. | **No usar.** Solo enlace externo. |
| **U.GG** | `https://u.gg/robots.txt` | `Content-Signal: search=yes,ai-train=no,use=reference`; `Allow: /`. Sus páginas de ToS devolvieron 403/404. | **No usar** para cifras. |
| **Lolalytics** | `https://lolalytics.com/robots.txt` | `Content-Signal: search=yes,ai-train=no,use=reference`; `Allow: /`. Sus páginas de ToS devolvieron 403/404. | **No usar** para cifras. |
| **Tracker.gg, Mobalytics, LeagueOfGraphs, MetaSRC** | webs principales y páginas de ToS | Devolvieron **403**; no se pudieron leer sus términos. | **No usar** (sin términos legibles no hay permiso verificable). |
| **Oracle's Elixir** | CSVs públicos en Google Drive (ver más abajo) | El sitio indica que las estadísticas son propiedad de Riot Games y que su uso debe seguir las políticas de Riot; parte del contenido es cortesía de Leaguepedia bajo CC-BY-SA 3.0. El CSV de 2026 no se pudo descargar («Google Drive - Quota exceeded»); el de 2027 solo tenía cabecera (1780 bytes). | **No es fuente principal.** Queda como contraste puntual si vuelve a estar descargable y con la licencia clara; nunca se mezcla con Leaguepedia en una misma cifra. |
| **Leaguepedia** | `https://lol.fandom.com/wiki/Leaguepedia:Copyrights` · API Cargo `https://lol.fandom.com/api.php` | El contenido con licencia legalizable se publica bajo **Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)**. La API Cargo responde y documenta las tablas `ScoreboardGames` y `ScoreboardPlayers`. | **Fuente principal de LoL.** Con atribución y compartiendo igual (§5). |
| **Riot Games · Developer General Policy** | `https://developer.riotgames.com/policies/general` (vigente al 2025-05-29) | Exige el boilerplate de no aval para productos que usan datos de Riot; los productos deben registrarse en el Developer Portal; usar Data Dragon/press kit; nada de alternativas a MMR/ELO. | **Cumplir:** boilerplate y aviso de no afiliación en páginas y legales; no se usa la API de Riot directamente en el producto. |
| **Riot Games · «Legal Jibber Jabber»** | `https://www.riotgames.com/en/legal` | Permite proyectos fan no comerciales con condiciones; sin logos oficiales. Texto de atribución en §5. | **Cumplir:** sin logos oficiales; texto de atribución en las páginas nuevas. |
| **HenrikDev API** | `https://docs.henrikdev.xyz/llms.txt` · `https://henrikdev.xyz/` | No se localizó una página pública de términos en la documentación ni en la portada. La API está documentada y exige clave propia; el límite observado es de 30 peticiones/minuto por clave. | **Se usa la API documentada**, con clave propia y sin scraping de la web. Riesgo anotado en §7. |
| **valorant-api.com** | `https://valorant-api.com/` · `/terms` (404) | Proyecto comunitario, sin página de términos localizable. Los activos (mapas, retratos, callouts) son propiedad de Riot Games. | **Se usa para catálogo y assets**, descargados en local, con crédito y sin logos oficiales, al amparo del uso fan no comercial. |

### Datos de Oracle's Elixir comprobados

- CSV 2026: ID de Drive `1hnpbrUpBMS1TZI7IovfpKeZfWJH1Aptm` → no descargable en la comprobación («Google Drive - Quota exceeded»).
- CSV 2027: ID de Drive `1k6QxU00qibN-u0st0vqiE8tDDsMnmQcJ` → 1780 bytes, solo cabecera.
- Conclusión: no hay muestra utilizable de Oracle's Elixir el 2-ene-2027; no bloquea el plan porque LoL usa Leaguepedia.

---

## 3. Valorant · alcance, fuente y muestra

### 3.1. Fuente principal

**Muestra propia** calculada a partir de partidas competitivas obtenidas con la API de HenrikDev (proyecto no oficial que sirve datos de Riot Games). La web **no llama a la API en tiempo de visita**: lee un snapshot local (`data/valorantMetaData.js`) generado por `updateValorantMeta.js`.

Endpoints comprobados el 2-ene-2027:

- `GET https://api.henrikdev.xyz/valorant/v1/leaderboard/eu?start=0` → 200; 1000 entradas (ranks 1–1000).
- `GET https://api.henrikdev.xyz/valorant/v4/matches/eu/pc/{gameName}/{tagLine}?mode=competitive&size=1` → 200 con el jugador del leaderboard (el nombre y el tag del leaderboard funcionan tal cual; no hace falta resolver la cuenta antes).
- Cabecera de autenticación: `Authorization: <VALORANT_API_KEY_HENRY>` (sin `Bearer`). La clave se lee de la variable de entorno y nunca se escribe en el repo.

### 3.2. Rango, región, cola y parche

| Campo | Valor fijado | Evidencia (2-ene-2027) |
|---|---|---|
| Región | **EU** | Leaderboard `eu`; `affinity: eu` en las partidas |
| Rango | **Top 1000 del leaderboard competitivo EU** = ranks 1–1000: 500 Radiant (tier 27) y 500 Immortal 3 (tier 26) | Distribución del leaderboard: `{26: 500, 27: 500}`; último rank 1000 |
| Cola | **Competitiva** (`queue.id = competitive`) | `mode=competitive` y `metadata.queue.id = competitive` |
| Acto / temporada | **Acto 6** (`season.short = e11a6`, `season.id = d816f426-48ea-f052-117f-9697a155b319`) | `metadata.season` de la partida de prueba |
| Parche | **13.11** · `13.11.00.6022148` (rama de juego `release-13.11`; build 2026-11-24; notas publicadas el 2026-12-01) | `metadata.game_version = release-13.11-shipping-8-6022148`; notas de parche 13.11 |
| Filtro de partidas | Solo partidas del Acto 6, competitivas y jugadas en el parche 13.11; solo mapas del pool del Acto 6 | Se aplica en el generador antes de contar |
| Unidad de muestra | Partidas del top 1000; cada partida aporta sus 10 jugadores. Deduplicar por `metadata.match_id` | Criterio para el contrato de datos (Día 5) y el generador (Día 6) |

**Aviso de cambio de acto:** el parche 13.11 es el último de 2026. Si antes del Día 6 (o de cualquier snapshot) sale el parche de inicio del **Acto 7**, se recalcula el pool con las notas oficiales, se cambia el filtro de temporada/parche y se actualiza este documento **antes** de generar. No se publica un snapshot con el pool viejo.

### 3.3. Qué se puede calcular (comprobado en una partida real)

Partida de prueba: `01692a50-e46b-484e-9225-f77bb561fc5f`, mapa **Lotus**, iniciada el 2027-01-01, 22 rondas, `release-13.11-shipping-8-6022148`, cola competitiva, temporada `e11a6`.

El payload `v4/matches` incluye:

- `players[]`: `agent.name`, `team_id` (Red/Blue), `stats` (kills, deaths, assists, headshots, bodyshots, legshots, score), `tier`, etc.
- `teams[]`: `team_id`, `won`, `rounds.won` / `rounds.lost`.
- `rounds[]`: `winning_team`, `winning_team_role` (`Attacker` o `Defender`), `plant`, `stats[]` por jugador (kills, daño, economía por ronda), etc.
- `kills[]`: `round`, `killer`, `victim`, `assistants`, `weapon`, etc.

Consecuencias:

- **Por agente:** partidas, victorias, pick rate y win rate simple; por mapa; por rol (rol desde `valorant-api.com`).
- **Por lado (Ataque/Defensa):** en cada ronda, `winning_team` + `winning_team_role` determina qué equipo atacaba y qué equipo defendía; `rounds[].stats[]` permite atribuir la ronda a los agentes de cada lado. Por tanto el win rate de ronda por lado y **los mejores agentes por lado** son calculables con la misma fuente, sin datos externos. Las definiciones exactas (rondas jugadas/ganadas por agente y lado, mínimo de muestra) se cierran en el contrato de datos del Día 5 y se implementan el Día 13.
- **Límite honesto:** no hay winrate oficial de Riot ni datos de soloQ de toda la población; es una **muestra propia** del top 1000 EU y así se etiqueta en todas las celdas y en la metodología.

### 3.4. Límite de peticiones y muestra

- Límite observado: **30 peticiones por minuto por clave** (`RateLimit-Policy: "per1min";q=30;w=60`). La documentación de HenrikDev indica que, desde v4, cada llamada cuesta 1 (API) + las peticiones en segundo plano a Riot si la partida no está en caché; con caché cuesta 1. En la prueba, `X-Cache-Status: HIT` y el contador bajó 1.
- La clave es la misma que usa `updateValorant.js` (workflow `update-valorant.yml`, cada 30 min). El generador del laboratorio **no debe ejecutarse a la vez** que ese workflow; espaciado mínimo de 2 s entre peticiones (≈ 3 s como en `updateValorant.js`) y respetar `429`/`Retry-After`/`X-RateLimit-Reset`.
- El tamaño de la muestra (número de jugadores del top y partidas por jugador) se fija en el Día 6 según el presupuesto de peticiones. El snapshot guarda siempre: fecha de generación, parche, acto, definición de la muestra (p. ej. «primeros N jugadores del top 1000, M partidas recientes por jugador»), partidas totales, partidas por mapa y `n` por celda. Los umbrales de confianza (`< 20` indicio, `20–99` media, `≥ 100` sólida) son provisionales y se recalibran con el primer snapshot.
- En el snapshot publicado solo hay **agregados**: no se guardan nombres, tags ni PUUIDs de jugadores.

---

## 4. Valorant · pool competitivo del Acto 6

Pool vigente con el parche **13.11** (Acto 6): **Abyss, Bind, Corrode, Haven, Lotus, Sunset, Summit** (7 mapas).

### Cadena de rotaciones (notas de parche oficiales de Riot)

| Parche | Fecha | Entran | Salen | Nota |
|---|---|---|---|---|
| [11.00](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-11-00/) | 2025-06-24 | Bind, Corrode | Pearl, Split | «new map Corrode, map rotation» |
| [11.04](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-11-04/) | 2025-08-19 | Abyss | Icebox | «new map rotation» |
| [11.08](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-11-08/) | 2025-10-14 | Pearl, Split | Lotus, Ascent | cambios de mapas |
| [12.00](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-12-00/) | 2026-01-06 | Breeze | Sunset | inicio de temporada 2026 |
| [12.05](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-12-05/) | 2026-03-17 | Lotus, Fracture | Abyss, Corrode | rotación |
| [12.08](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-12-08/) | 2026-04-28 | Ascent | Bind | «new map rotation» |
| [13.00](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-13-00/) | 2026-06-23 | Summit, Sunset | Fracture, Pearl | inicio del Acto 4 |
| [13.04](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-13-04/) | 2026-08-18 | Abyss | Breeze | rotación |
| [13.08](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-13-08/) | 2026-10-13 | Bind, Corrode | Ascent, Split | inicio del Acto 6 |
| [13.11](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-13-11/) | 2026-12-01 | — | — | último parche del año; sin rotación |

**Cómo se deriva:** partiendo de un pool de 7 mapas, se aplican las entradas y salidas de la tabla. Haven es el único mapa que no aparece en ninguna salida, así que se mantiene fijo; tras 13.08 quedan los siete de arriba. **13.11 no rota mapas.**

**Nivel de evidencia:** es una **deducción** de notas oficiales encadenadas, no una lista publicada directamente por Riot. El artículo de soporte de rotación (`https://support-valorant.riotgames.com/hc/en-us/articles/360043217274-Competitive-Map-Rotation`) se renderiza por JavaScript y no expone los mapas en HTML/API, así que no sirvió como confirmación directa. **Revisión obligatoria** al inicio del Acto 7 y antes de cada snapshot.

`valorant-api.com/v1/maps` devuelve los mapas competitivos con descripción táctica y sitios A/B/C (incluidos Summit y Corrode); se usa para nombres, minimapas y callouts.

---

## 5. League of Legends · alcance, fuente y muestra

### 5.1. Fuente principal

**Leaguepedia (Cargo API)** para estadísticas de esports. **Riot Data Dragon** para catálogo (campeones, `tags` oficiales, iconos).

- No se usa soloQ: no hay una fuente de soloQ con permiso de republicación. Las cifras del laboratorio LoL son **esports** (ligas profesionales y amateur registradas en Leaguepedia) y se etiquetan como tales.
- No se usa OP.GG, U.GG, Lolalytics, Blitz, Tracker, Mobalytics, LeagueOfGraphs ni MetaSRC para cifras.
- La API de Riot directa **no** se usa para las cifras de LoL. La `RIOT_API_KEY` local da 401 (caducada) y no es necesaria para esta ruta.

### 5.2. Región, parche y datos

| Campo | Valor fijado | Evidencia (2-ene-2027) |
|---|---|---|
| Región / alcance | **Global · esports** (todas las ligas presentes en Leaguepedia) | Consulta Cargo sobre `ScoreboardGames` + `ScoreboardPlayers` |
| Roles | **Top, Jungle, Mid, ADC, Support** | `ScoreboardPlayers.Role` devuelve `Top`, `Jungle`, `Mid`, `Bot`, `Support` (1186 filas cada uno desde 2026-11-01). En la web, `Bot` se muestra como **ADC** |
| Catálogo | **Data Dragon `16.24.1`** (última versión al 2-ene-2027), 173 campeones, `tags` oficiales (p. ej. Aatrox `Fighter`) | `https://ddragon.leagueoflegends.com/api/versions.json` y `champion.json` |
| Parche | **Último parche con ≥ 100 partidas** en Leaguepedia. Al 2-ene-2027: **26.23** (303 partidas, del 19-nov al 19-dic); **26.24** suma 29 partidas (12–27 dic) y queda como parcial hasta llegar a 100 | Consulta Cargo: `26.24` = 29; `26.23` = 303; `26.22` = 162; `26.20` = 89; `26.21` = 10 |
| Equivalencia de numeración | Leaguepedia usa el año (`26.24`); Data Dragon usa la temporada (`16.24.1`). **26.N = 16.N.1** es el mismo parche | Notas oficiales del [parche 26.24](https://www.leagueoflegends.com/en-us/news/game-updates/league-of-legends-patch-26-24-notes/) (8-dic-2026, «último parche de 2026»); Data Dragon publica `16.24.1` como última versión |

**Regla si el parche en curso no llega a 100 partidas:** se usa el último que sí llega y se muestra el parcial como «en curso, muestra insuficiente» sin mezclarlo. En el Día 20 se repite la consulta; si 26.24 ya tiene ≥ 100 partidas, el snapshot usa 26.24. Si ningún parche reciente llega a 100, la página sale con estado vacío y se anota la desviación.

Ejemplo de consulta Cargo (sin clave; con `User-Agent` que identifica el proyecto):

```text
GET https://lol.fandom.com/api.php?action=cargoquery&format=json
  &tables=ScoreboardGames=SG,ScoreboardPlayers=SP
  &join_on=SG.OverviewPage=SP.OverviewPage
  &fields=SG.OverviewPage,SG.Patch,SG.DateTime_UTC,SP.Champion,SP.Role,SP.Team,SP.TeamVs,SP.PlayerWin
  &where=SG.Patch='26.23'
  &limit=500
```

Campos verificados: `ScoreboardGames` tiene `Patch`, `DateTime_UTC`, `OverviewPage`, `GameId`, `MatchId`, etc.; `ScoreboardPlayers` tiene `Champion`, `Role`, `PlayerWin` (`Yes`/`No`), `Team`, `TeamVs`, etc. El generador debe paginar (`limit`/`offset`) y espaciar las peticiones; una consulta de prueba con `limit=8` respondió correctamente.

### 5.3. Licencia y atribución (CC BY-SA 3.0)

- Los datos de Leaguepedia están bajo **CC BY-SA 3.0**. La atribución visible debe incluir enlace a Leaguepedia (`https://lol.fandom.com/`) y a la licencia (`https://creativecommons.org/licenses/by-sa/3.0/`), y declarar que el snapshot es una obra derivada publicada bajo la **misma licencia**.
- Los activos de Riot (iconos de campeón vía Data Dragon) **no** son CC BY-SA: son propiedad de Riot y se usan como activos del proyecto fan no comercial, sin logos oficiales.
- Las composiciones, arquetipos y textos de las fichas son **editorial** y se guardan aparte de los datos de Leaguepedia (`data/lolGuidesData.js` o similar), con etiqueta visible.

### 5.4. Estadísticas previstas

- Por campeón y rol: partidas (`n`), victorias, win rate simple, pick rate dentro del rol.
- Filtros por rol y por arquetipo (derivado de los `tags` oficiales de Data Dragon; el mapeo se documenta en la metodología).
- Fichas de campeón con su `n`, win rate, pick rate, rol(es) y parche.
- **No** se presentan como winrates oficiales de Riot ni de soloQ; la etiqueta es «Esports · parche 26.23 · global».
- Umbrales provisionales: `< 10` partidas indicio, `10–49` muestra media, `≥ 50` muestra sólida; se recalibran el Día 20 con el snapshot real.

---

## 6. Reglas de datos y fallback

1. **Una fuente principal por juego.** Prohibido sumar o mezclar Leaguepedia con Oracle's Elixir, o muestra propia con cifras de OP.GG/VLR/Blitz.
2. **Cero scraping** de webs de terceros y **cero cifras copiadas**. Los enlaces a OP.GG, Tracker, VLR, etc. son salidas externas, no fuentes de datos.
3. **Cada cifra lleva:** fuente, parche, alcance (región/rango o esports/rol), `n` y fecha del snapshot. Sin dato → `—` o «Sin datos verificados».
4. **Snapshot > 14 días** → aviso visible en la página.
5. **Dato y editorial separados** visualmente; una recomendación editorial nunca se presenta como estadística.
6. **La web no llama a ninguna API en tiempo de visita.** Solo lee `data/valorantMetaData.js`, `data/lolMetaData.js` y los catálogos/guías locales.
7. **Snapshots semanales:** `updateValorantMeta.js` → `data/valorantMetaData.js`; `updateLolMeta.js` → `data/lolMetaData.js`. Cada uno escribe metadatos de generación, fuente, parche, alcance y licencia.
8. **Sin datos personales:** los snapshots publicados solo contienen agregados; no nombres de jugadores, tags ni PUUIDs.

### Fallback acordado

| Situación | Qué se hace |
|---|---|
| Falla HenrikDev, se agota la clave o la muestra es insuficiente | Se conserva el último snapshot con su fecha; si tiene > 14 días se muestra el aviso de antigüedad. Las celdas sin `n` mínimo muestran `—`. **No** se rellena con webs de terceros. |
| Sale un parche/acto nuevo en Valorant | Se recalcula parche y pool con notas oficiales antes de generar. Si el pool no se puede verificar, la sección de mapas sale como «Sin datos verificados» y se anota la desviación. |
| 26.24 (LoL) no llega a 100 partidas | Se usa el último parche con ≥ 100 (26.23) y se etiqueta el parcial como insuficiente. Si ninguno llega, estado vacío. |
| Leaguepedia no responde o devuelve error | Se reintenta con espera; si persiste, se conserva el snapshot anterior con su fecha. No se cambia de fuente. |
| Faltan callouts, minimapa o icono | Se muestra el mapa o la ficha sin ese elemento y se anota; no se inventan coordenadas ni imágenes. |
| Se consigue permiso escrito o licencia compatible de otra fuente | Se puede añadir como fuente adicional documentada, pero **nunca** dentro de la misma cifra ni sin actualizar la metodología. |

---

## 7. Textos legales y atribuciones (para el Día 8 y el Día 28)

- **Atribución de Riot (proyectos fan, «Legal Jibber Jabber»):**
  > `[Título]` was created under Riot Games' "Legal Jibber Jabber" policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project.
- **Boilerplate de la Política de Desarrollador de Riot (para aviso legal y pie de las páginas nuevas):**
  > `[SoloQ Challenge]` isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
- **Atribución de Leaguepedia:**
  > Datos de esports: Leaguepedia | League of Legends Esports Wiki (`https://lol.fandom.com/`), disponible bajo CC BY-SA 3.0. Los datos derivados de este snapshot se publican bajo la misma licencia.
- **Crédito de fuentes de Valorant:**
  > Estadísticas: muestra propia elaborada a partir de la API de HenrikDev (proyecto no oficial) sobre datos de partidas de Riot Games. Catálogo, retratos y minimapas: valorant-api.com (proyecto comunitario). Sin afiliación con Riot Games.
- **Reglas:** sin logos oficiales de Riot, OP.GG, VLR, Blitz ni de terceros; sin sugerir aval o patrocinio; aviso de no afiliación visible en las páginas nuevas y en las legales; retirar cualquier activo si Riot lo solicita.

---

## 8. Riesgos abiertos y comprobaciones pendientes

1. **Rotación del Acto 7 (alto).** 13.11 es el último parche de 2026; el nuevo acto puede llegar a principios de enero de 2027 y rotar mapas. Revisar notas oficiales antes del Día 6 y antes de cada snapshot; actualizar este documento si cambia.
2. **Muestra de Valorant sin medir (medio).** El tamaño de muestra y los umbrales de confianza se fijan con el primer snapshot (Día 6); el límite de 30 peticiones/min y el coste variable por caché condicionan el tamaño.
3. **Muestra de LoL en 26.24 corta (medio).** 29 partidas al 2-ene-2027; el Día 20 se repite la consulta y decide la regla de ≥ 100 partidas.
4. **Términos de HenrikDev no localizables (bajo-medio).** Se usa la API documentada con clave propia; si publican términos o cambian las condiciones, se revisa la fuente.
5. **Registro en el Developer Portal de Riot (bajo).** El proyecto no usa la API de Riot directamente; el boilerplate y el aviso de no afiliación se incluyen igualmente. Si Riot lo requiere para el uso de datos derivados, se registra el producto.
6. **`RIOT_API_KEY` local caducada (informativo).** Da 401 en todos los endpoints probados; no se usa en la ruta elegida. No es un bloqueo.
7. **Pool derivado de notas (medio).** No hay confirmación directa del artículo de soporte; se mitiga con la revisión al inicio del Acto 7 y la cadena de notas enlazada.
8. **CC BY-SA 3.0 (bajo).** Obliga a atribuir y compartir igual los datos derivados de Leaguepedia; el snapshot de LoL llevará la licencia en su cabecera y en la página.

---

## 9. Evidencia consultada (2-ene-2027)

- **Valorant · notas de parche:** `https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-11-00/`, `…-11-04/`, `…-11-08/`, `…-12-00/`, `…-12-05/`, `…-12-08/`, `…-13-00/`, `…-13-04/`, `…-13-08/`, `…-13-11/`.
- **Valorant · soporte de rotación:** `https://support-valorant.riotgames.com/hc/en-us/articles/360043217274-Competitive-Map-Rotation` (no legible por JS; sin datos de mapas).
- **Valorant · API de HenrikDev:** `GET /valorant/v1/leaderboard/eu?start=0` (1000 entradas; tiers 26 y 27); `GET /valorant/v4/matches/eu/pc/VASQUEZ/0000?mode=competitive&size=1` (Lotus, 22 rondas, 2027-01-01, `release-13.11-shipping-8-6022148`, temporada `e11a6`).
- **Valorant · documentación:** `https://docs.henrikdev.xyz/llms.txt`, `…/general/rate-limiting.md`, `…/api-reference/valorant/get-matches-by-name-v4.md`.
- **Valorant · catálogo:** `https://valorant-api.com/v1/maps` (mapas competitivos con descripción táctica; incluye Summit y Corrode).
- **LoL · Leaguepedia:** `https://lol.fandom.com/api.php` (Cargo: `ScoreboardGames`, `ScoreboardPlayers`); `https://lol.fandom.com/wiki/Leaguepedia:Copyrights` (CC BY-SA 3.0).
- **LoL · Data Dragon:** `https://ddragon.leagueoflegends.com/api/versions.json` (16.24.1 la última), `…/cdn/16.24.1/data/es_ES/champion.json` (173 campeones).
- **LoL · notas oficiales:** `https://www.leagueoflegends.com/en-us/news/game-updates/league-of-legends-patch-26-24-notes/` (8-dic-2026, «último parche de 2026»).
- **Términos:** OP.GG (`/lol/policies/agreement`), VLR.gg (`/terms`), Blitz.gg (`/terms-of-service`), `robots.txt` de U.GG y Lolalytics; 403 en Tracker.gg, Mobalytics, LeagueOfGraphs y MetaSRC.
- **Riot:** `https://developer.riotgames.com/policies/general`, `https://www.riotgames.com/en/legal`.
- **Oracle's Elixir:** CSV 2026 (`1hnpbrUpBMS1TZI7IovfpKeZfWJH1Aptm`, cuota agotada) y 2027 (`1k6QxU00qibN-u0st0vqiE8tDDsMnmQcJ`, solo cabecera).
