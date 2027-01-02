# PLAN · Enero 2027

**Objetivo:** convertir `valorant` y `lol` en laboratorios de meta con datos verificados y citados —Meta, Mapas y Randomizer para Valorant; Meta y Randomizer para LoL— y publicarlos antes del 31 de enero.

| Hito | Fecha |
|---|---|
| Día 4: fuentes, términos, rango/región/parche y pool | lun 4 (adelantado el sáb 2) |
| **Hito 1 · Valorant Meta** | **sáb 9** |
| **Hito 2 · Valorant Mapas y composiciones** | **sáb 16** |
| **Hito 3 · Randomizer Valorant** | **mar 19** |
| **Hito 4 · LoL catálogo, Meta y composiciones** | **sáb 23** |
| **Hito 5 · Publicación** | **sáb 30 – dom 31** |

Detalle diario en `TAREAS-ENERO.md`. Decisiones de fuentes, términos y alcance en `docs/decisiones-enero-dia04.md`. Lo que se pospone, en `BACKLOG.md`.

**Páginas nuevas (5):** `valorantMeta.html`, `valorantMapas.html`, `valorantRandomizer.html`, `lolMeta.html`, `lolRandomizer.html`.
**Subnav:** Valorant → `Ranking · Meta · Mapas · Randomizer`; LoL → `Ranking · Meta · Randomizer`.

## Fuentes y regla de datos (Día 4)

| Juego | Estadísticas | Catálogo y assets | Alcance del snapshot |
|---|---|---|---|
| **Valorant** | Snapshot propio a partir de datos de partida de Riot vía API de HenrikDev (`v4/matches`, `v1/leaderboard`), clave `VALORANT_API_KEY_HENRY` | `valorant-api.com` (agentes, mapas, callouts, minimapas) + notas de parche oficiales | **EU** · competitivo · **top 1000 del leaderboard EU** (500 Radiant + 500 Immortal 3) · **parche 13.11** (Acto 6; pool Abyss, Bind, Corrode, Haven, Lotus, Sunset, Summit) |
| **LoL** | Leaguepedia (Cargo API), contenido **CC BY-SA 3.0** | Riot Data Dragon `16.24.1` | **Esports** (todas las ligas) · **por rol** (Top/Jungle/Mid/ADC/Support) · último parche con ≥ 100 partidas (al 2-ene: **26.23**, 303 partidas; 26.24 suma 29 y queda como parcial) |

Reglas del mes:

1. **Una fuente principal por juego.** Nunca se mezclan fuentes en una misma cifra. Etiquetar «muestra propia» (Valorant) o «esports» (LoL): no son winrates oficiales ni de soloQ.
2. **Cero scraping de webs de terceros y cero cifras copiadas** de OP.GG, U.GG, Tracker, VLR, Blitz y similares: sus términos prohíben copiar o redistribuir. Solo se enlaza fuera.
3. **Cada dato lleva fuente, parche, alcance** (región/rango o ligas/rol), **muestra (n) y fecha** del snapshot. Sin dato → `—` o «Sin datos verificados».
4. **Snapshot con más de 14 días** → aviso visible en la página.
5. **Dato y editorial separados** visualmente. Una recomendación editorial nunca se presenta como estadística.
6. **Sin logos oficiales de Riot.** Boilerplate de Riot («Legal Jibber Jabber» y política de desarrollador), aviso de no afiliación y atribución de Leaguepedia (**CC BY-SA 3.0**) en las páginas nuevas y en las legales.
7. **El pool competitivo de Valorant se recalcula** con las notas oficiales en cada cambio de acto (el siguiente, enero de 2027). Si cambia, el snapshot se rehace antes de publicar.
8. **Los cuatro compromisos de enero del `BACKLOG.md` pasan a febrero.** FB-01, el anuncio y Search Console siguen fuera de enero.

## Alcance

**Dentro**

- `valorantMeta.html`: tier list y tabla por agente, filtros, desglose por rol y mapa, metodología y aviso de muestra propia.
- `valorantMapas.html`: los 7 mapas del pool, minimapa interactivo con callouts, selector Ataque/Defensa, mejores agentes por lado y composiciones editoriales.
- `valorantRandomizer.html`: sorteo de agente + mapa + lado con filtros y «sin repetir».
- `lolMeta.html`: tier list por rol (Top/Jungle/Mid/ADC/Support), filtros por arquetipo, tabla, fichas de campeón y composiciones editoriales.
- `lolRandomizer.html`: sorteo por rol o composición con filtros.
- Dos snapshots semanales locales (`data/valorantMetaData.js`, `data/lolMetaData.js`) con sus generadores (`updateValorantMeta.js`, `updateLolMeta.js`). La web nunca llama a las APIs en tiempo de visita.
- Assets locales (minimapas, iconos), subnav, sitemap, OG y auditoría.

**Fuera (no entra en enero)**

- Los cuatro compromisos traspasados de enero a febrero en `BACKLOG.md`.
- Correo real en las legales (FB-01), anuncio del Día 26 y Search Console: siguen en `TAREAS.md` y `docs/retrospectiva-diciembre.md`.
- Segunda fuente de estadísticas (soloQ) sin permiso escrito o licencia compatible.
- Backend, framework o llamadas a APIs desde el navegador.

## Confianza y muestra

- **Valorant:** la confianza se etiqueta por partidas del agente: `< 20` indicio, `20–99` muestra media, `≥ 100` muestra sólida (provisional; se recalibra con el primer snapshot del Día 6). En celdas mapa/lado el `n` son rondas y se muestra siempre. El lado Ataque/Defensa y los agentes por lado salen de las rondas del `v4/matches` (`winning_team_role` + `rounds[].stats[]`), sin fuente externa.
- **LoL:** por partidas del campeón en el rol: `< 10` indicio, `10–49` muestra media, `≥ 50` muestra sólida (provisional; se recalibra el Día 20).
- El snapshot de LoL usa el **último parche con ≥ 100 partidas**; si el parche en curso no llega, se muestra el último con muestra y se etiqueta como tal.

## Definición de «publicado»

- [ ] Las 5 páginas nuevas cargan por HTTPS sin errores de consola y sin scroll horizontal a 375/768/1440.
- [ ] `valorant.html` y `lol.html` enlazan su laboratorio con la subnav correcta, sin enlaces muertos y marcando la página activa.
- [ ] Las 5 páginas están en `sitemap.xml`, son indexables y tienen `title`, `description`, canonical y OG/Twitter revisados.
- [ ] Cada cifra muestra fuente, parche, alcance, `n` y fecha; los estados vacíos y «sin snapshot» funcionan sin errores.
- [ ] No hay cifras copiadas de terceros ni logos oficiales; boilerplate de Riot, no afiliación y atribución de Leaguepedia (CC BY-SA 3.0) visibles.
- [ ] `node audit.js` y `node audit.js --seo` en verde; Lighthouse móvil de las 5 nuevas con A11y ≥ 95 y Perf ≥ 90 (o desviación anotada).
- [ ] Snapshot semanal documentado en `README.md` (cómo se regenera y con qué clave) y `node monitor.js` en verde tras publicar.

## Calendario

Los días de colchón (10, 17 y 24) no tienen tarea: se gastan en atrasos; si no hay atraso, se descansan.

### Semana 1 · Cimientos y Valorant Meta (4–10 ene)

| Día | Fecha | Entregable | Min | ✓ |
|---|---|---|---|---|
| 4 | lun 4 | Fuentes, términos, rango/región/parche, pool, plan y backlog | 50 | ☑ |
| 5 | mar 5 | Contrato de datos y cimientos de estilos/subnav | 50 | ☑ |
| 6 | mié 6 | `updateValorantMeta.js` + snapshot `data/valorantMetaData.js` | 60 | ☐ |
| 7 | jue 7 | `valorantMeta.html`: estructura, subnav, resumen y tier list | 55 | ☐ |
| 8 | vie 8 | `valorantMeta.html`: filtros, tabla, metodología y atribución | 55 | ☐ |
| 9 | sáb 9 | **Hito 1:** Valorant Meta completa y QA | 50 | ☐ |
| 10 | dom 10 | *Colchón* | — | ☐ |

### Semana 2 · Mapas y composiciones Valorant (11–17 ene)

| Día | Fecha | Entregable | Min | ✓ |
|---|---|---|---|---|
| 11 | lun 11 | `valorantMapas.html`: pool, selector de mapa y minimapa local | 55 | ☐ |
| 12 | mar 12 | Mapa interactivo: pines de callouts y lista accesible | 60 | ☐ |
| 13 | mié 13 | Selector Ataque/Defensa y mejores agentes por lado | 55 | ☐ |
| 14 | jue 14 | Composiciones por mapa y lado (editorial) | 50 | ☐ |
| 15 | vie 15 | Assets locales de mapas e iconos + optimización | 50 | ☐ |
| 16 | sáb 16 | **Hito 2:** `valorantMapas.html` completa y QA | 55 | ☐ |
| 17 | dom 17 | *Colchón* | — | ☐ |

### Semana 3 · Randomizer Valorant y LoL Meta (18–24 ene)

| Día | Fecha | Entregable | Min | ✓ |
|---|---|---|---|---|
| 18 | lun 18 | `valorantRandomizer.html` | 55 | ☐ |
| 19 | mar 19 | **Hito 3:** Randomizer Valorant completo y QA | 40 | ☐ |
| 20 | mié 20 | `updateLolMeta.js` + snapshot `data/lolMetaData.js` | 60 | ☐ |
| 21 | jue 21 | `lolMeta.html`: tier list por rol, filtros y tabla | 60 | ☐ |
| 22 | vie 22 | `lolMeta.html`: arquetipos, composiciones y fichas | 55 | ☐ |
| 23 | sáb 23 | **Hito 4:** LoL catálogo, Meta y composiciones + QA | 55 | ☐ |
| 24 | dom 24 | *Colchón* | — | ☐ |

### Semana 4 · Randomizer LoL, integración y publicación (25–31 ene)

| Día | Fecha | Entregable | Min | ✓ |
|---|---|---|---|---|
| 25 | lun 25 | `lolRandomizer.html` | 55 | ☐ |
| 26 | mar 26 | Subnav completa, `sitemap.xml`, SEO/OG de las 5 | 55 | ☐ |
| 27 | mié 27 | QA funcional en incógnito y móvil; P0 arreglados | 60 | ☐ |
| 28 | jue 28 | Textos, legal, boilerplate de Riot y atribuciones | 45 | ☐ |
| 29 | vie 29 | Rendimiento y accesibilidad (Lighthouse, teclado, contraste) | 55 | ☐ |
| 30 | sáb 30 | **Publicación (1/2):** snapshot final, deploy y verificación en vivo | 55 | ☐ |
| 31 | dom 31 | **Publicación (2/2) y cierre:** README, BACKLOG y retrospectiva | 50 | ☐ |

## Línea de corte

1. **Prioridad Valorant completo:** Meta → Mapas → Randomizer. Si el mes se aprieta, LoL se recorta antes que Valorant.
2. **Después, Meta y Randomizer de LoL.** Composiciones y fichas de LoL son lo primero que se recorta si falla la semana 3.
3. **Nunca** se publican cifras sin fuente o sin etiquetar lo editorial. Si el pool, el parche o la muestra no se pueden verificar, la página sale con estado vacío y se anota la desviación.

## Estado al 2 de enero de 2027

- **Día 4 completado** el sábado 2 de enero (adelantado): fuentes y términos revisados, rango/región/parche fijados, pool de Valorant derivado de notas oficiales y cuatro compromisos de enero traspasados a febrero. Evidencia en `docs/decisiones-enero-dia04.md` y en la Nota del Día 4 de `TAREAS-ENERO.md`.
- **Día 5 completado** el sábado 2 de enero (adelantado): contrato de datos del laboratorio en `docs/architecture.md` §9 (snapshots, estados, umbrales y subnav); capa compartida `data/metaLabUI.js` + `data/metaLabUI.css` sobre `deadlockUI.*`; página de prueba interna `tests/metaLab.html` (14/14 comprobaciones). Evidencia en la Nota del Día 5 de `TAREAS-ENERO.md`.
- **Riesgos abiertos:** rotación de mapas al inicio del Acto 7 (revisar antes de cada snapshot); muestra semanal de Valorant aún por medir (Día 6); muestra de LoL en parche 26.24 todavía corta (29 partidas al 2-ene); `RIOT_API_KEY` local caducada (401), no se usa para las cifras de LoL.
