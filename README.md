# 🏆 SoloQ Challenge Multijuego (LoL / Valorant / CS2 / Deadlock)

Dashboard web en tiempo real que recopila las clasificaciones, estadísticas detalladas y directos de Twitch automatizados para los participantes del **SoloQ Challenge** de League of Legends, Valorant, Counter-Strike 2 y Deadlock.

![SoloQ Challenge Banner](https://images.contentstack.io/v3/assets/blt731acb42bb07e10e/blt3f269a9b75204481/5e73ef13103e620f32f3e823/LOL_PROMO_ART.jpg)

---

## 🚀 URL pública, despliegue y rollback

- **Web:** <https://serxa8.github.io/PaginaWebGame/>
- **Repositorio:** <https://github.com/SerXa8/PaginaWebGame>
- **Versión estable:** tag [`v1.0`](https://github.com/SerXa8/PaginaWebGame/releases/tag/v1.0)
- **Monitor:** `.github/workflows/monitor.yml` está programado cada 5 min (`cron '*/5 * * * *'`; GitHub puede retrasar las ejecuciones `schedule`, ver límite en la guía) y también se lanza a mano (`workflow_dispatch`). Si falla, el workflow termina en rojo (GitHub notifica el fallo por email según los ajustes de notificaciones) y se abre un issue con etiqueta `monitor`.
- **Guía completa:** [`docs/despliegue.md`](docs/despliegue.md) (deploy, rollback, monitor, qué hacer si el push es rechazado).
- **Requisitos:** Node.js 18 o superior (probado con v26), `git` y, solo si vas a editar CSS, `npm ci` (Tailwind 3.4.19 fijado en `package-lock.json`).
- **Ver en local:** `npx http-server -p 8080` y abrir <http://localhost:8080/>. No lo abras con `file://`: las rutas y los `fetch` de `data/` se comportan distinto.

### Estado al cierre de diciembre de 2026

- **Publicables (en `sitemap.xml`, indexables):** `index`, `lol`, `valorant`, `deadlockMeta`, `deadlockHeroes`.
- **Online con `noindex, follow` (fuera del sitemap):** `cs2`, `deadlock`, `deadlockHero`, `equiposLol`, `equiposValorant`, `valorantLineups`.
- **Legales y 404:** `aviso-legal`, `privacidad`, `cookies` y `404` (las 3 legales están enlazadas desde las 11 páginas de juego).
- **Analítica:** GoatCounter sin cookies en las 11 páginas de juego.
- **Pendientes manuales al cerrar (detalle en [`docs/retrospectiva-diciembre.md`](docs/retrospectiva-diciembre.md)):** publicar el anuncio del Día 26, correo real en las legales (FB-01) y Search Console (sitemap y cobertura).

### Enero 2027 · laboratorio de meta (en curso)

- **Plan:** [`PLAN-ENERO.md`](PLAN-ENERO.md) · **bitácora:** [`TAREAS-ENERO.md`](TAREAS-ENERO.md) · **fuentes, términos y alcance (Día 4):** [`docs/decisiones-enero-dia04.md`](docs/decisiones-enero-dia04.md) · **contrato de datos del laboratorio (Día 5):** [`docs/architecture.md`](docs/architecture.md) §9.
- **5 páginas nuevas previstas (aún no publicadas):** `valorantMeta`, `valorantMapas`, `valorantRandomizer`, `lolMeta`, `lolRandomizer`.
- **Capa compartida (Día 5):** `data/metaLabUI.js` + `data/metaLabUI.css` (subnav Valorant/LoL, aviso de snapshot > 14 días, confianza por muestra, estados vacíos y badges) sobre `deadlockUI.*`; prueba interna `noindex` en `tests/metaLab.html` (fixture ficticio, 14 comprobaciones).
- **Fuentes:** Valorant = muestra propia con la API de HenrikDev (EU, top 1000 del leaderboard, competitivo, parche 13.11) + activos locales de `valorant-api.com`; LoL = Leaguepedia (esports, CC BY-SA 3.0) + Data Dragon. Sin cifras copiadas de webs de terceros.
- **Backlog:** los cuatro compromisos que estaban en enero pasan a febrero en [`BACKLOG.md`](BACKLOG.md).

### Publicar (deploy)

GitHub Pages sirve la raíz de la rama `main` tal cual, sin build ni framework. Para publicar hace falta tener `git` y permiso de escritura en el repo (para publicar en tu propia cuenta, haz fork y ver `docs/despliegue.md` §2.5):

```bash
git checkout main
git pull --ff-only origin main

# 0. Solo si cambias clases de Tailwind en HTML o data/*.js:
npm ci
npm run build:css     # regenera assets/app.css (Tailwind 3.4.19 fijado)

# 1. Comprueba en local:
node audit.js
node audit.js --seo
node monitor.js       # solo tras desplegar: comprueba la URL pública

# 2. Publica:
git add -A
git commit -m "descripción del cambio"
git push origin main
```

A los ~40–60 s GitHub Actions reconstruye y publica (`pages build and deployment`). Verifica así:

```bash
curl -sI https://serxa8.github.io/PaginaWebGame/ | head -n 1   # HTTP/2 200
node monitor.js                                                # Resultado: VERDE
```

- **Configuración de Pages (una vez, o al crear un fork):** Settings → Pages → Build and deployment → Source: *Deploy from a branch* → Branch `main` / carpeta `/ (root)` → Save. El HTTPS se activa solo.
- **Si trabajas en `preview` (convención del proyecto):** confirma en `preview`, integra `main` y publica con merge fast-forward:
  ```bash
  git checkout preview
  git fetch origin
  git merge --no-edit origin/main
  # probar: node audit.js && node audit.js --seo
  git checkout main
  git merge --ff-only preview
  git push origin main
  git checkout preview
  git merge --ff-only main
  ```
- **Si `git push origin main` se rechaza** porque un workflow automático acaba de escribir datos en `main`, pon tu commit encima y vuelve a empujar:
  ```bash
  git pull --rebase origin main
  git push origin main
  ```
- **En un fork** la URL cambia a `https://<tu-usuario>.github.io/<repo>/` y hay que actualizar las URLs absolutas (`audit.js`, canonical de las 5 publicables, `sitemap.xml`, `og:url`/`og:image`). En este repo ya están puestas para `serxa8.github.io/PaginaWebGame/`.

### Rollback

Para deshacer un commit malo en producción (sustituye `<commit>` por el hash que da `git log --oneline`; por ejemplo `git revert --no-edit 1a2b3c4`):

```bash
git checkout main
git pull --ff-only origin main
git revert --no-edit <commit>
git push origin main
```

Si el push se rechaza por un auto-commit de datos: `git pull --rebase origin main && git push origin main`. El redeploy tarda ~1 minuto; comprueba con `node monitor.js` y abre la URL. En `docs/despliegue.md` están también el revert de varios commits, el de un merge, la vuelta al estado exacto de `v1.0` (`git revert --no-edit v1.0..HEAD`) y la verificación posterior.

**Probado en producción el 30/12/2026:** se rompió el H1 de la home a propósito (commit `1b0cd18`), el monitor lo detectó y abrió el issue `#4`, y `git revert --no-edit 1b0cd18` + push (`8b3588b`) devolvió la home a verde en **112 s** (1 min 52 s), con el árbol idéntico al tag `v1.0`; la siguiente comprobación en verde cerró el issue sola.

---

## 🌟 Características Principales

* **🎮 Multijuego Dinámico:** Páginas dedicadas e independientes para **League of Legends**, **Valorant**, **Counter-Strike 2** y **Deadlock** (CS2 y Deadlock en modo demo/próximamente, con datos de ejemplo en el ranking).
* **🔴 Integración Estricta con Twitch:**
  * Detección automatizada de estados en directo (`EN DIRECTO` / `DESCONECTADO`).
  * **Filtro estricto de categoría por juego:** Los streamers solo se muestran como "En Directo" y se embeben en el reproductor si están transmitiendo bajo la categoría exacta del juego activo (evita cruce de directos entre juegos).
  * Contador global de espectadores en tiempo real y selector de canal mediante clic.
* **📊 Tabla de Clasificación & Podio:**
  * Algoritmo de ordenación absoluta por rango (Elo / RR / LP / MMR).
  * Indicadores de estado visuales, rachas, Winrate, K/D y sparklines de tendencia.
* **🔍 Filtros & Buscador:** Búsqueda en tiempo real por nombre/tag y filtrado por roles (Top, Jg, Mid, Adc, Supp / Duelista, Iniciador, etc.).
* **👤 Modal con Telemetría Avanzada:** Análisis de rendimiento por jugador con métricas avanzadas (CSD@10, ACS, Headshot %, Visión, fortalezas/debilidades y partidas recientes).
* **🧙 Compendio de Deadlock:** 44 héroes con habilidades, estadísticas, objetos recomendados y builds; tierlist híbrida (editorial + winrate/pickrate reales), base de datos de 225 objetos y guías en español.
* **📈 Panel de meta de Deadlock:** winrate ajustado, pick rate, ban rate, presencia, evolución semanal, cuadrante presencia/winrate, subidas y bajadas y tabla ordenable con datos reales de deadlock-api.com.
* **🃏 Fichas de héroe:** página propia por héroe con histórico de hasta 13 semanas, counters y sinergias de mismo carril, órdenes de habilidades, items populares reales y lectura editorial separada de los datos.
* **🔄 Automatización Backend con GitHub Actions:** Tareas programadas para refrescar `data/live.json` (cada 15 min) y los snapshots de datos de LoL, Valorant y Deadlock.

---

## 📁 Estructura del Proyecto

```text
├── index.html              # Portada de selección de juego
├── lol.html                # Dashboard de League of Legends
├── valorant.html           # Dashboard de Valorant
├── cs2.html                # Dashboard de Counter-Strike 2 (demo/próximamente, noindex)
├── deadlock.html           # Ranking demo de Deadlock + directos + radar del meta (noindex)
├── deadlockMeta.html       # Panel de meta con datos reales (7/30/90 días)
├── deadlockHero.html       # Ficha individual de héroe (?hero=slug, noindex)
├── deadlockHeroes.html     # Héroes, tierlist, objetos y guías de Deadlock
├── equiposLol.html         # Equipos / Clash y jugadores LFT de LoL (noindex)
├── equiposValorant.html    # Equipos / Premier y jugadores LFT de Valorant (noindex)
├── valorantLineups.html    # Guía de lineups de Valorant (noindex)
├── aviso-legal.html · privacidad.html · cookies.html · 404.html
├── audit.js                # Auditoría local: enlaces, title/description/h1 y --seo
├── monitor.js              # Monitor de disponibilidad de la home (lo usa monitor.yml)
├── addAnalytics.js · addIcons.js · addLegalLinks.js   # Scripts idempotentes de inyección
├── updateLol.js            # Generador de datos de LoL
├── updateValorant.js       # Generador de datos de Valorant
├── updateDeadlock.js       # Genera snapshots de Deadlock desde deadlock-api.com
├── updateLineupsIndex.js   # Índice de JSON de lineups (Valorant/ValorantLineups/index.json)
├── sitemap.xml             # 5 URLs publicables
├── PLAN-ENERO.md           # Plan de enero 2027: laboratorio de meta Valorant/LoL
├── TAREAS-ENERO.md         # Bitácora diaria de enero 2027
├── assets/                 # app.css compilado, lucide.min.js, iconos, og-default.jpg y tarjetas
├── data/
│   ├── live.json           # JSON generado automáticamente con los directos activos de Twitch
│   ├── lolData.js          # Datos estáticos y jugadores de LoL
│   ├── valorantData.js     # Datos estáticos y jugadores de Valorant
│   ├── cs2Data.js          # Datos de ejemplo de jugadores de CS2 (demo: true)
│   ├── cs2.js              # Carga de directos y estado live de CS2
│   ├── deadlockData.js     # Datos de ejemplo del ranking de Deadlock (demo: true)
│   ├── deadlock.js         # Carga de directos y estado live de Deadlock
│   ├── deadlockHeroesData.js  # Snapshot de héroes, habilidades y stats (generado)
│   ├── deadlockItemsData.js   # Snapshot de objetos de tienda (generado)
│   ├── deadlockMetaData.js    # Snapshot del meta: periodos, bans, counters y tendencias (generado)
│   ├── deadlockHeroDetails/   # 44 fichas de héroe cargadas bajo demanda (generado)
│   ├── deadlockUI.js          # Helpers compartidos: formato, gráficos SVG, subnav
│   ├── deadlockUI.css         # Componentes compartidos del Deadlock Lab
│   ├── metaLabUI.js           # Laboratorio de meta: subnav Valorant/LoL, estados, confianza (Día 5)
│   ├── metaLabUI.css          # Estilos específicos del laboratorio de meta (Día 5)
│   ├── deadlockGuidesData.js  # Tierlist, builds, consejos y guías (editorial)
│   ├── lolEquiposData.js   # Equipos y LFT de LoL
│   ├── valorantEquiposData.js # Equipos y LFT de Valorant
│   └── twitch.js           # Lógica global / aux de Twitch
├── Valorant/
│   └── ValorantLineups/    # JSON de lineups por mapa/agente + index.json
├── docs/
│   ├── architecture.md     # Normas de estructura y capa compartida
│   ├── design-system.md    # Tokens, componentes y mapa de páginas
│   ├── despliegue.md       # Deploy, monitor y rollback paso a paso
│   ├── lanzamiento-dia26.md    # Kit de anuncio (pendiente de publicar)
│   ├── feedback-dia27.md · feedback-dia28.md  # Registro de feedback P0/P1/P2
│   ├── decisiones-enero-dia04.md  # Fuentes, términos, rango/región/parche y pool (enero 2027)
│   └── retrospectiva-diciembre.md  # Cierre del mes y pendientes manuales
├── tests/
│   └── metaLab.html · metaLabPrueba.js  # Prueba interna noindex del laboratorio de meta (Día 5)
└── .github/
    ├── ISSUE_TEMPLATE/     # Formulario de feedback
    └── workflows/          # GitHub Actions: datos automáticos + monitor cada 5 min
```

---

## 🧙 Deadlock: datos y mantenimiento

* **Fuente:** [deadlock-api.com](https://deadlock-api.com) (proyecto no oficial). La web **no llama a la API en tiempo de visita**: lee los snapshots locales.
* **Generar/actualizar datos:**

  ```bash
  node updateDeadlock.js
  ```

  El script descarga héroes, objetos y estadísticas en inglés y en español, y escribe:
  * `data/deadlockHeroesData.js`: 44 héroes jugables con habilidades, stats base, ítems populares, winrate y pickrate.
  * `data/deadlockItemsData.js`: 225 objetos de tienda (tiers 1–4) con estadísticas y descripciones en español.
  * `data/deadlockMetaData.js`: panel de meta con periodos de 7/30/90 días, hasta 13 semanas de histórico, bans, counters, sinergias, confianza y highlights.
  * `data/deadlockHeroDetails/<slug>.js`: una ficha por héroe con todo lo anterior, orden de habilidades y datos de itemización. La página de héroe la carga solo cuando se abre.
* **Páginas nuevas:** `deadlockMeta.html` es el panel de meta; `deadlockHero.html?hero=<slug>` es la ficha individual. Ambas comparten `data/deadlockUI.css` y `data/deadlockUI.js` (formato, gráficos SVG, subnavegación y ordenación).
* **Metodología:** partidas totales = suma de apariciones de héroes / 12. Winrate ajustado con prior del 50 % y 50 partidas. Confianza: menos de 50 partidas es indicio, 50–200 muestra media y más de 200 muestra sólida. La semana en curso se marca como parcial y no cuenta para subidas/bajadas.
* **Contenido editorial:** `data/deadlockGuidesData.js` contiene la tierlist, las 44 fichas de héroe (resumen, build por fases, orden de habilidades, consejos, counters y sinergias) y 6 guías generales. Se edita a mano y se distingue visualmente de los datos de la API.
* **Automatización:** `.github/workflows/update-deadlock.yml` ejecuta el script cada lunes y hace commit de los snapshots.
* **Ranking:** `data/deadlockData.js` usa 6 jugadores de ejemplo (`demo: true`) para no atribuir estadísticas falsas a personas reales. El banner de demo se oculta automáticamente cuando `demo` pasa a `false`.
* **Directos:** `data/deadlock.js` filtra `data/live.json` por `game_id` de Twitch `2132205352` o por `game_name === 'deadlock'`.

---

## 📊 Analítica sin cookies

* **Proveedor:** GoatCounter (`https://serxa8.goatcounter.com`), sin cookies ni banner. El snippet se instala en las 11 páginas de juego con `node addAnalytics.js` (idempotente; no toca las 3 legales ni la 404).
* **Clics salientes:** `addAnalytics.js` añade un listener delegado que envía eventos `ext-<dominio>` a GoatCounter al pulsar un enlace externo (los rankings se pintan por JS y no llevan `data-goatcounter-click`).
* **Las 3 métricas del mes** (revisión del 31 de diciembre, en el panel de GoatCounter):
  1. **Visitas:** páginas vistas y visitantes únicos por día/semana.
  2. **Páginas top:** rutas más vistas, para decidir qué contenido reforzar.
  3. **Clics salientes:** eventos `ext-<dominio>` (OP.GG, Tracker, csstats, Statlocker, Twitch, etc.).
* Sin «sensaciones»: el día 31 se decide con esos tres números del panel.

---

## 📚 Documentación

- [`docs/despliegue.md`](docs/despliegue.md) — runbook de deploy, rollback, monitor y límites de GitHub Actions.
- [`docs/retrospectiva-diciembre.md`](docs/retrospectiva-diciembre.md) — cierre de diciembre: retrospectiva, números y pendientes manuales.
- [`docs/lanzamiento-dia26.md`](docs/lanzamiento-dia26.md) — mensajes y reglas para publicar el anuncio (pendiente).
- [`docs/feedback-dia27.md`](docs/feedback-dia27.md) y [`docs/feedback-dia28.md`](docs/feedback-dia28.md) — registro de feedback P0/P1/P2 y arreglos.
- [`docs/architecture.md`](docs/architecture.md) — normas de estructura, capa compartida y contrato de datos del laboratorio de meta (§9); [`docs/design-system.md`](docs/design-system.md) — sistema de diseño.
- [`TAREAS.md`](TAREAS.md) — bitácora diaria de diciembre; [`BACKLOG.md`](BACKLOG.md) — lo que queda para febrero y después.
- [`PLAN-ENERO.md`](PLAN-ENERO.md) y [`TAREAS-ENERO.md`](TAREAS-ENERO.md) — plan y bitácora de enero de 2027 (laboratorio de meta Valorant/LoL); [`docs/decisiones-enero-dia04.md`](docs/decisiones-enero-dia04.md) — fuentes, términos, alcance y pool del Día 4.
