# 🏆 SoloQ Challenge Multijuego (LoL / Valorant / CS2 / Deadlock)

Dashboard web en tiempo real que recopila las clasificaciones, estadísticas detalladas y directos de Twitch automatizados para los participantes del **SoloQ Challenge** de League of Legends, Valorant, Counter-Strike 2 y Deadlock.

![SoloQ Challenge Banner](https://images.contentstack.io/v3/assets/blt731acb42bb07e10e/blt3f269a9b75204481/5e73ef13103e620f32f3e823/LOL_PROMO_ART.jpg)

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
* **🧙 Compendio de Deadlock:** 44 héroes con habilidades, estadísticas, objetos recomendados y builds; tierlist híbrida (editorial + winrate/pickrate reales), base de datos de 156 objetos y guías en español.
* **📈 Panel de meta de Deadlock:** winrate ajustado, pick rate, ban rate, presencia, evolución semanal, cuadrante presencia/winrate, subidas y bajadas y tabla ordenable con datos reales de deadlock-api.com.
* **🃏 Fichas de héroe:** página propia por héroe con histórico de hasta 13 semanas, counters y sinergias de mismo carril, órdenes de habilidades, items populares reales y lectura editorial separada de los datos.
* **🔄 Automatización Backend con GitHub Actions:** Tareas programadas para refrescar `data/live.json` (cada 15 min) y los snapshots de datos de LoL, Valorant y Deadlock.

---

## 📁 Estructura del Proyecto

```text
├── index.html              # Portada de selección de juego
├── lol.html                # Dashboard de League of Legends
├── valorant.html           # Dashboard de Valorant
├── cs2.html                # Dashboard de Counter-Strike 2 (demo/próximamente)
├── deadlock.html           # Ranking demo de Deadlock + directos + radar del meta
├── deadlockMeta.html       # Panel de meta con datos reales (7/30/90 días)
├── deadlockHero.html       # Ficha individual de héroe (?hero=slug)
├── deadlockHeroes.html     # Héroes, tierlist, objetos y guías de Deadlock
├── equiposLol.html         # Equipos / Clash y jugadores LFT de LoL
├── equiposValorant.html    # Equipos / Premier y jugadores LFT de Valorant
├── valorantLineups.html    # Guía de lineups de Valorant
├── updateLol.js            # Generador de datos de LoL
├── updateValorant.js       # Generador de datos de Valorant
├── updateDeadlock.js       # Genera snapshots de Deadlock desde deadlock-api.com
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
│   ├── deadlockGuidesData.js  # Tierlist, builds, consejos y guías (editorial)
│   ├── lolEquiposData.js   # Equipos y LFT de LoL
│   ├── valorantEquiposData.js # Equipos y LFT de Valorant
│   └── twitch.js           # Lógica global / aux de Twitch
├── Valorant/
│   └── ValorantLineups/    # JSON de lineups por mapa/agente
├── docs/
│   ├── architecture.md    # Normas de estructura y capa compartida
│   └── design-system.md   # Tokens, componentes y mapa de páginas
└── .github/
    └── workflows/          # GitHub Actions para actualización automatizada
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
  * `data/deadlockItemsData.js`: 156 objetos de tienda (tiers 1–4) con estadísticas y descripciones en español.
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
