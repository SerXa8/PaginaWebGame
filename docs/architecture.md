# Arquitectura y Normas de Calidad del Código

Dado que el proyecto utiliza archivos independientes autocontenidos (`index.html`, `lol.html`, `valorant.html`) con el CSS y JS integrados, se debe cumplir lo siguiente en cada modificación o generación:

## 1. Estructura del Documento HTML
- Uso de HTML5 semántico (`<header>`, `<main>`, `<section>`, `<table>`, `<footer>`).
- Metadatos de responsive obligatorios en el `<head>` (`viewport`).
- Enlaces correctos de fuentes tipográficas en Google Fonts (como fuentes sans-serif modernas para Valorant y serifas/títulos elegantes para LoL).

## 2. Bloques CSS Internos
- Uso estricto de variables CSS `:root` para los colores principales de cada juego (evitando hardcodear valores repetidos).
- Estilos responsivos probados para resoluciones desde móvil (`375px`) hasta pantallas panorámicas (`1440px+`), asegurando que las tablas colapsen o hagan scroll horizontal limpio sin romper el diseño.

## 3. Bloques JavaScript Internos
- Todo el código interactivo (como el cambio de streams en Twitch al hacer clic en un jugador o los filtros de búsqueda) debe estar protegido mediante `DOMContentLoaded` y comprobaciones de existencia de elementos:
  ```javascript
  document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('#buscadorJugador');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        // Lógica de filtrado de la tabla
      });
    }
  });
  ```

---

## 4. Capa compartida del Deadlock Lab

La regla general del proyecto es que cada página sea autocontenida. La excepción deliberada es el **Deadlock Lab**, porque `deadlock.html`, `deadlockMeta.html`, `deadlockHero.html` y `deadlockHeroes.html` comparten gráficos, formato y navegación. Duplicar esa lógica en cuatro HTML haría que los números se leyeran distinto en cada vista.

Archivos compartidos:

| Archivo | Responsabilidad |
|---|---|
| `data/deadlockUI.css` | Componentes visuales: subnav, kicker, reglas, stickers, covers, deltas, mini-bars, gráficos SVG, tabs de periodo, tablas ordenables, tiers, estados vacíos y skeletons. |
| `data/deadlockUI.js` | Helpers sin dependencias: `DL.esc`, `DL.slugify`, formato (`fmtPct`, `fmtNum`, `fmtSigned`, `fmtDate`, `fmtWeek`, `formatK`), confianza, `DL.heroHref`, `DL.sparkline`, `DL.lineChart`, `DL.scatter`, `DL.renderSubnav`, `DL.bindPeriodTabs`, `DL.sortRows`, `DL.loadScriptOnce` y `DL.tierBadge`. |

Reglas de uso:

- Se cargan con `<link>` y `<script>` normales; no hay build, bundler ni módulos.
- No dependen de Tailwind ni de React. Los colores salen de las variables `:root` de cada página (`--accent`, `--accent-strong`, `--accent-soft`, `--accent-border`).
- Los helpers no escriben en el DOM salvo `DL.renderSubnav`; el resto devuelve strings o datos para que cada página controle su render.
- `DL.loadScriptOnce` permite cargar datos bajo demanda sin duplicar `<script>` si el usuario vuelve a pedir el mismo recurso.
- Un fallo al cargar un snapshot no debe romper la página: las vistas comprueban `typeof` y muestran un estado vacío.
- La subnav solo enlaza páginas existentes (`Ranking`, `Meta`, `Compendio`). No se añaden enlaces muertos a módulos futuros.

## 5. Datos generados y snapshots

- `updateDeadlock.js` es la única fuente de verdad de los snapshots de Deadlock.
- Los archivos generados **no se editan a mano**:
  - `data/deadlockHeroesData.js`
  - `data/deadlockItemsData.js`
  - `data/deadlockMetaData.js`
  - `data/deadlockHeroDetails/<slug>.js`
- `data/deadlockGuidesData.js` sí es editorial y se mantiene a mano. La UI lo etiqueta como contenido curado.
- `deadlockMetaData.js` contiene el resumen del meta y los arrays semanales; `deadlockHeroDetails/` guarda una ficha por héroe para que `deadlockHero.html` descargue solo la que necesita.
- La web nunca llama a `api.deadlock-api.com` en tiempo de ejecución.
- El workflow `.github/workflows/update-deadlock.yml` ejecuta el generador cada lunes y hace commit de los cuatro conjuntos de datos.

## 6. Rutas y estados

- `deadlock.html`: ranking demo, directos, subnav y radar del meta.
- `deadlockMeta.html`: panel de meta con selector 7/30/90 días.
- `deadlockHero.html?hero=<slug>`: ficha individual. El slug se valida con `^[a-z0-9-]+$` antes de construir la ruta del script.
- `deadlockHeroes.html`: compendio, tierlist, objetos y guías; mantiene la vista rápida en modal y enlaza a la ficha completa.
- Estados obligatorios:
  - Snapshot ausente: bloque vacío con instrucciones, sin errores de consola.
  - Héroe inexistente: estado 404 con enlaces al compendio y al meta.
  - Muestra insuficiente: se muestra el dato con etiqueta `Indicio` o `Muestra media`; no se oculta ni se inventa.
  - Semana en curso: se marca como parcial y se pinta discontinua.

## 7. Reglas para futuras vistas

1. Si una vista nueva comparte gráficos o formato con el Deadlock Lab, reutiliza `deadlockUI.js`/`deadlockUI.css` en lugar de copiar funciones.
2. Si el módulo es editorial o todavía no tiene datos reales, debe llevar `demo: true` o un aviso explícito y no atribuir estadísticas a personas reales.
3. Cualquier cálculo nuevo debe documentarse en `docs/design-system.md` y, si cambia el generador, en `updateDeadlock.js`.
4. Las páginas deben seguir funcionando abiertas como archivo local, sin servidor: por eso los datos se cargan con `<script>` y no con `fetch` de módulos.
5. Las tablas deben mantener scroll horizontal y la primera columna sticky en móvil cuando haya muchas métricas.

## 8. Checklist antes de publicar

- [ ] `node --check` sobre los JS modificados.
- [ ] `node updateDeadlock.js` termina con el número esperado de héroes, objetos y fichas.
- [ ] Los snapshots nuevos están incluidos en el `git add` del workflow.
- [ ] Las páginas cargan sin errores si falta un snapshot.
- [ ] La subnav marca la página activa y no tiene enlaces muertos.
- [ ] Los datos reales y el contenido editorial se distinguen visualmente.
- [ ] No se han añadido MMR, equipos pro ni estadísticas inventadas.

---

## 9. Laboratorio de meta (enero 2027)

Contrato de datos y capa compartida de las cinco páginas nuevas del laboratorio: `valorantMeta.html`, `valorantMapas.html`, `valorantRandomizer.html`, `lolMeta.html` y `lolRandomizer.html`. Se fijó el Día 5; si algo cambia (umbrales, campos o estados), se actualiza primero esta sección y después el código y los generadores.

### 9.1. Archivos y orden de carga

| Archivo | Papel | Variable global |
|---|---|---|
| `data/valorantMetaData.js` | Snapshot semanal generado por `updateValorantMeta.js` (Día 6). No se edita a mano. | `window.VALORANT_META_DATA` |
| `data/lolMetaData.js` | Snapshot semanal generado por `updateLolMeta.js` (Día 20). No se edita a mano. | `window.LOL_META_DATA` |
| `data/valorantGuidesData.js` | Composiciones **editoriales** escritas a mano (Día 14). | `window.VALORANT_GUIDES_DATA` |
| `data/lolGuidesData.js` | Composiciones **editoriales** escritas a mano (Día 22). | `window.LOL_GUIDES_DATA` |
| `data/metaLabUI.css` | Estilos específicos del laboratorio; se apoya en `data/deadlockUI.css`. | — |
| `data/metaLabUI.js` | `window.ML`: subnav Valorant/LoL, estados de snapshot, confianza, estados vacíos y resumen. | `window.ML` |

Orden de carga en cada página del laboratorio:

1. CSS: `assets/app.css` → `data/deadlockUI.css` → `data/metaLabUI.css`.
2. JS: `assets/lucide.min.js` → `data/deadlockUI.js` → `data/metaLabUI.js` → el snapshot del juego (`data/valorantMetaData.js` o `data/lolMetaData.js`).
3. El render corre en `DOMContentLoaded`; si el script del snapshot no está definido (`typeof window.VALORANT_META_DATA === 'undefined'`), la página pinta el estado «sin snapshot» sin errores de consola.

Decisión de reutilización (Día 5): **no se duplica** el Deadlock Lab. Se reutilizan sus componentes `.dl-*` y los helpers `DL.esc`, `DL.fmtPct`, `DL.fmtNum`, `DL.fmtDate`, `DL.sortRows` y `DL.loadScriptOnce`; `ML` solo añade lo específico del laboratorio y depende de `DL` (por eso `deadlockUI.js` se carga antes). Cada página define en `:root` sus tokens de acento (`--accent`, `--accent-strong`, `--accent-soft`, `--accent-border`) y, si quiere afinar, `--ml-nav-bg` y `--ml-border`; las superficies base son las de los componentes `.dl-*` (`#0b0d12`, `#121620`, `#1e2638`).

### 9.2. Objeto común `meta`

Los dos snapshots tienen la forma `{ meta, roles, ..., items }`. `meta` es obligatorio y comparte estas claves en ambos juegos:

| Clave | Tipo | Oblig. | Descripción |
|---|---|---|---|
| `juego` | `'valorant' \| 'lol'` | sí | Juego del snapshot. |
| `generadoEn` | string ISO 8601 UTC | sí | Momento de generación (p. ej. `2027-01-06T18:00:00.000Z`). Es la base del aviso de más de 14 días. |
| `fuente` | `{ nombre: string, url: string }` | sí | Única fuente de las cifras del snapshot. |
| `parche` | string | sí | Parche de las cifras: `13.11` (Valorant) o `26.23` (LoL). |
| `alcance` | string | sí | Etiqueta corta visible: `EU · competitivo · top 1000 del leaderboard` / `Global · esports · por rol`. |
| `tipoDato` | `'muestra-propia' \| 'esports'` | sí | Rótulo visible `Muestra propia` o `Esports` (`ML.etiquetaDato`). Nunca «winrate oficial». |
| `muestra` | objeto | sí | Resumen de la muestra; claves por juego en 9.3 y 9.4. |
| `definicionMuestra` | string | sí | Frase exacta de qué entra en la muestra; se pinta en la metodología. |
| `licencia` | string | sí | `CC BY-SA 3.0` (LoL) o condición de uso fan no comercial con datos de Riot vía HenrikDev (Valorant). |
| `atribucion` | string | sí | Crédito obligatorio en texto plano; la página lo pinta tal cual (el texto legal completo vive en la página, Días 8 y 28). |

Claves adicionales de `meta` en **Valorant**:

| Clave | Valor / tipo | Descripción |
|---|---|---|
| `parcheCompleto` | `release-13.11-shipping-8-6022148` | `metadata.game_version` que se filtra en el generador. |
| `acto` | `Acto 6` | Acto competitivo de la muestra. |
| `seasonId` | `e11a6` | `season.short` que se filtra; no se pinta. |
| `region` | `EU` | Región del leaderboard y de las partidas. |
| `rango` | `Top 1000 del leaderboard EU (500 Radiant + 500 Immortal 3)` | Rango y corte de la muestra. |
| `modo` | `competitivo` | Cola de las partidas. |
| `muestra` | `{ jugadores: number, partidas: number, plazasEquipo?: number, rondas?: number }` | `jugadores` = plazas del leaderboard incluidas; `partidas` = partidas deduplicadas por `match_id`; `plazasEquipo` = partidas × 10; `rondas` = total de rondas (opcional hasta el Día 13). |

Claves adicionales de `meta` en **LoL**:

| Clave | Valor / tipo | Descripción |
|---|---|---|
| `parcheDataDragon` | `16.24.1` | Versión del catálogo de Data Dragon usada. |
| `region` | `Global (esports)` | Todas las ligas presentes en Leaguepedia. |
| `parcheEnCurso` | `{ parche: string, partidas: number, suficiente: boolean } \| null` | Parcial más reciente cuando no es el elegido (al 2-ene-2027: `{ parche: '26.24', partidas: 29, suficiente: false }`). `null` si el parche elegido es el último. |
| `licenciaUrl` | URL de CC BY-SA 3.0 | Enlace para la atribución. |
| `muestra` | `{ partidas: number, filasJugador?: number, porRol?: { [rol]: number } }` | `partidas` = partidas del parche elegido; `filasJugador` = filas de `ScoreboardPlayers` usadas; `porRol[rol]` = filas jugador-partida del rol (denominador de pickrate). |

### 9.3. Snapshot de Valorant (`data/valorantMetaData.js`)

```js
window.VALORANT_META_DATA = {
  meta: { /* 9.2 + claves de Valorant */ },
  roles: ['Duelista', 'Iniciador', 'Controlador', 'Centinela'],
  mapas: [ /* pool competitivo completo, en orden */ ],
  items: [ /* un elemento por agente del catálogo, con o sin muestra */ ]
};
```

`roles`: orden de las pestañas/filtros de rol; sale del catálogo de `valorant-api.com` en `es-ES`.

`mapas[]`: **es** el pool competitivo y la única lista de mapas (de aquí leen Meta, Mapas y Randomizer). Un elemento por mapa del pool (7 en el Acto 6).

| Campo | Tipo | Descripción |
|---|---|---|
| `slug` | string | Minúsculas: `abyss`, `bind`, `corrode`, `haven`, `lotus`, `sunset`, `summit`. |
| `nombre` | string | Nombre visible (`Abyss`). |
| `minimapa` | string \| null | Ruta local (`assets/valorant/maps/abyss.webp`) o `null` si aún no está descargado. Nunca URL remota en el snapshot final. |
| `callouts` | `{ nombre: string, x: number, y: number }[]` | Coordenadas normalizadas 0–1 ya transformadas con la fórmula de `valorant-api.com` (`px = x * xMultiplier + xScalarToAdd`); `[]` si el mapa no tiene. |
| `n` | number | Partidas de la muestra jugadas en el mapa. |
| `rondas.total` | number | Rondas de esas partidas. |
| `rondas.ataque` / `rondas.defensa` | `{ n: number, victorias: number, winrate: number }` | Rondas jugadas en ese lado (`n` = `rondas.total` en ambos), rondas ganadas por ese lado y % 0–100 con 1 decimal. |

`items[]`: un elemento por agente del catálogo (también los que no tienen muestra, para que el Randomizer y el catálogo no pierdan agentes).

| Campo | Tipo | Descripción |
|---|---|---|
| `slug` | string | Id local (`jett`). |
| `nombre` | string | Nombre visible. |
| `rol` | string | Uno de `roles`. |
| `icono` | string \| null | Ruta local (`assets/valorant/agents/jett.webp`) o `null`. |
| `n` | number | Partidas de la muestra en las que aparece el agente (`0` si no tiene muestra). |
| `victorias` | number \| null | Partidas ganadas; `null` si `n` = 0. |
| `winrate` | number \| null | % 0–100 con 1 decimal (`victorias / n × 100`); `null` si `n` = 0. |
| `pickrate` | number \| null | % de plazas de equipo (`n / (partidas × 10) × 100`); `null` si `n` = 0. |
| `porMapa` | `{ [slugMapa]: { n, victorias, winrate, pickrate } }` | Solo mapas con `n > 0` (si no, `{}`). `pickrate` = `n` del agente en el mapa / (`mapas[mapa].n` × 10) × 100. |
| `porLado` | `{ ataque: Lado, defensa: Lado }` (opcional, Día 13) | Si el snapshot aún no trae lado, la clave no existe. `Lado` = `{ n, victorias, winrate, porMapa: { [slugMapa]: { n, victorias, winrate } } }`; aquí `n` son **rondas jugadas por el agente en ese lado**, `victorias` son rondas ganadas por su equipo en ese lado y `porMapa` solo incluye mapas con `n > 0`. |

Uso por página: `valorantMeta` lee `meta`, `roles`, `mapas[].slug/nombre` (filtro por mapa) e `items[]` globales y `porMapa`; `valorantMapas` lee `mapas[]` (minimapa, callouts, `n`, `rondas`) e `items[].porLado`; `valorantRandomizer` lee `items[].slug/nombre/rol/icono`, `roles` y `mapas[].slug/nombre`.

### 9.4. Snapshot de LoL (`data/lolMetaData.js`)

```js
window.LOL_META_DATA = {
  meta: { /* 9.2 + claves de LoL */ },
  roles: ['Top', 'Jungle', 'Mid', 'ADC', 'Support'],
  items: [ /* un elemento por campeón del catálogo de Data Dragon */ ]
};
```

`roles`: orden de las pestañas; `Bot` de Leaguepedia se guarda y se muestra como `ADC`. `items[]`: un elemento por campeón de Data Dragon (173 en `16.24.1`), también los que no tienen muestra.

| Campo | Tipo | Descripción |
|---|---|---|
| `slug` | string | Id local estable (`aatrox`), para iconos, fichas y guías. |
| `clave` | string | `id` exacto de Data Dragon (`Aatrox`, `MonkeyKing`). |
| `nombre` | string | Nombre en `es_ES` de Data Dragon. |
| `titulo` | string | Título/sobrenombre de Data Dragon (para la ficha). |
| `icono` | string \| null | Ruta local (`assets/lol/champions/aatrox.webp`) o `null`. |
| `tags` | string[] | Tags oficiales de Data Dragon sin traducir: `Fighter`, `Tank`, `Mage`, `Marksman`, `Assassin`, `Support`. |
| `porRol` | `{ [rol]: { n, victorias, winrate, pickrate } }` | Claves de `roles`; solo roles con `n > 0` (si no, `{}`). `n` = partidas del campeón en el rol; `winrate` = `victorias / n × 100` (% 0–100, 1 decimal); `pickrate` = partidas del campeón en el rol / `meta.muestra.porRol[rol]` × 100. |

Filtro por arquetipo (Día 22): se deriva solo de `tags`, con el mapeo `ML.ARQUETIPOS` (`Fighter` → Luchador, `Tank` → Tanque, `Mage` → Mago, `Marksman` → Tirador, `Assassin` → Asesino, `Support` → Soporte). Un campeón con varios tags aparece en cada filtro; sin `tags` no se oculta, se muestra siempre y fuera de los filtros de arquetipo.

Uso por página: `lolMeta` lee `meta`, `roles` e `items[]` (tier list y tabla por rol, fichas, filtro de arquetipo); `lolRandomizer` lee `roles` e `items[].slug/nombre/icono/tags/porRol` (claves con muestra).

### 9.5. Guías editoriales (separadas de los snapshots)

Ningún archivo de guías lo escribe un generador ni contiene cifras de estadísticas. La UI las pinta en bloque propio con `ML.badgeEditorial()` («Editorial · no es una estadística»). Esquema inicial, que se cierra el Día 14 (Valorant) y el Día 22 (LoL):

- `data/valorantGuidesData.js`: `window.VALORANT_GUIDES_DATA = { tipo: 'editorial', actualizadoEn: 'YYYY-MM-DD', items: [{ mapa: '<slugMapa>', lado: 'ataque' | 'defensa', titulo, agentes: [5 slugs], roles: [5 roles], idea, plan }] }`. Los `agentes` deben existir en `VALORANT_META_DATA.items`; si no, la UI muestra «agente no disponible» (Día 14).
- `data/lolGuidesData.js`: `window.LOL_GUIDES_DATA = { tipo: 'editorial', actualizadoEn: 'YYYY-MM-DD', items: [{ id, titulo, enfoque: 'rol' | 'arquetipo', roles: [...], campeones: [slugs], idea, comoSeJuega }] }`. `id` estable para anclas; los `campeones` deben existir en `LOL_META_DATA.items`.

### 9.6. Reglas de presentación y estados

| Situación | Regla y helper |
|---|---|
| Celda sin dato (`null`, `undefined` o clave ausente) | Se pinta `—` (guion largo). Nunca `0`, «N/A» ni celda vacía. `DL.fmtPct(null)` y `DL.fmtNum(null)` ya devuelven `—`. |
| `n` | Se muestra siempre en columna o celda propia junto a las cifras; las celdas de mapa/lado llevan el `n` de rondas. |
| Sección vacía (sin snapshot, sin `items`, sin `porLado`, sin callouts…) | `ML.estadoVacio(titulo, detalle)` → bloque `.dl-empty.ml-empty` con «Sin datos verificados» por defecto. Sin errores de consola. |
| Snapshot ausente (`data` falsy o sin `meta`) | `ML.estadoSnapshot(data)` → `estado: 'sin-snapshot'`. La página oculta los bloques de datos y pinta el estado vacío con cómo regenerar (`node updateValorantMeta.js` / `node updateLolMeta.js`). |
| Snapshot con más de 14 días | `dias = floor((ahora − generadoEn) / 86400000)`. Si `dias > 14` → `estado: 'viejo'` y `ML.avisoSnapshot(data)` pinta un `.ml-aviso` visible encima del contenido; los datos se siguen mostrando. Con 14 días exactos no hay aviso. Fecha ausente o inválida → `estado: 'invalido'` con su propio aviso. |
| Confianza por muestra | `ML.confianza(juego, n)` → `{ nivel, etiqueta, clase }`; `ML.badgeConfianza(juego, n)` devuelve el badge (o `''` si no hay muestra). La etiqueta no depende solo del color. |
| Muestra insuficiente | `ML.esMuestraInsuficiente(juego, n)` es `true` con `0 < n < mínimo`. El dato se muestra con etiqueta `Indicio`, pero va al bloque **«Muestra insuficiente»** de la tier list y no entra en el ranking. `n = 0` o ausente es «sin datos» (`—`), no muestra insuficiente. |
| Dato y editorial | El editorial lleva `ML.badgeEditorial()` y bloque propio; nunca se mezcla en la tabla de estadísticas ni se presenta como cifra. |
| Textos | Valorant: «Muestra propia · top 1000 del leaderboard EU · competitivo · parche 13.11». LoL: «Esports · global · parche 26.23» y «Datos de esports (todas las ligas). No es soloQ ni winrate oficial de Riot». Prohibido «winrate oficial». |
| Imágenes y red | Assets locales (`assets/valorant/...`, `assets/lol/...`) o `null`; nunca se pide una imagen o dato a una API en tiempo de visita. |
| Datos personales | Los snapshots solo contienen agregados: sin nombres de jugadores, tags ni PUUIDs. |

Umbrales de confianza (provisionales; cualquier cambio se anota aquí y en `ML.UMBRALES`):

| Juego / celda | Indicio | Muestra media | Muestra sólida | «Muestra insuficiente» |
|---|---|---|---|---|
| Valorant · partidas del agente (global y por mapa) | 1–19 | 20–99 | ≥ 100 | 1–19: dato visible con `Indicio`, fuera del ranking de tiers |
| Valorant · rondas del agente por lado (Día 13) | 1–29 | — | — | < 30 rondas jugadas por el agente en ese lado y mapa: no entra en «mejores agentes por lado» |
| LoL · partidas del campeón en el rol | 1–9 | 10–49 | ≥ 50 | 1–9: dato visible con `Indicio`, fuera del ranking de tiers |

- Los umbrales de Valorant se recalibran con el primer snapshot (Día 6); los de LoL, el Día 20; el mínimo de rondas por lado, el Día 13.
- La regla de tiers (winrate + pickrate + confianza) es explícita y se escribe en la metodología de cada página (Días 7–8 en Valorant; 21–22 en LoL). Nunca se asigna un tier a mano.
- El estado «muestra insuficiente» del snapshot de LoL (`meta.parcheEnCurso`) se muestra como nota de parche parcial, sin mezclar sus partidas con las del parche elegido.

### 9.7. Subnav del laboratorio

Host: `<div id="ml-lab-nav"></div>` justo después del `<header>`. Se monta con `ML.renderSubnav(juego, activa)` (la página activa recibe `aria-current="page"`; el `<nav>` lleva `aria-label` «Valorant Lab» o «LoL Lab»; iconos lucide `trophy`, `activity`, `map`, `shuffle`). Reutiliza las clases `.dl-lab-nav` / `.dl-lab-link` de `data/deadlockUI.css`.

| Juego | Enlaces (id → destino) |
|---|---|
| Valorant | `ranking` → `valorant.html` · `meta` → `valorantMeta.html` · `mapas` → `valorantMapas.html` · `randomizer` → `valorantRandomizer.html` |
| LoL | `ranking` → `lol.html` · `meta` → `lolMeta.html` · `randomizer` → `lolRandomizer.html` |

- En LoL, Campeones y Composiciones viven dentro de `lolMeta.html`: no hay enlace propio.
- La subnav **no se integra** en `valorant.html` ni `lol.html` hasta el Día 26; aquí solo existe el componente. Las páginas del laboratorio pueden llevarla desde el Día 7 aunque algún destino aún no exista; no se publica hasta que las 5 estén creadas (Día 30).
- `ML.subnavHtml(juego, activa, prefijo)` acepta un prefijo solo para la página de prueba (`tests/`), que necesita `'../'`; en producción se omite.

### 9.8. API de `ML` (data/metaLabUI.js)

| Miembro | Qué hace |
|---|---|
| `ML.UMBRALES` | `{ valorant: { minimo: 20, media: 100, ladoMinRondas: 30 }, lol: { minimo: 10, media: 50 } }`. |
| `ML.MAX_DIAS_SNAPSHOT` | `14`. |
| `ML.confianza(juego, n)` | `{ nivel: 'sin-datos' \| 'indicio' \| 'media' \| 'solida', etiqueta, clase }`. |
| `ML.badgeConfianza(juego, n)` | HTML `<span class="ml-badge …">` o `''` si no hay muestra. |
| `ML.esMuestraInsuficiente(juego, n)` | Booleano (`0 < n < minimo`). |
| `ML.diasDesde(iso, now?)` | Días completos desde una fecha ISO; `null` si es inválida. `now` es opcional (pruebas). |
| `ML.estadoSnapshot(data, now?)` | `{ estado: 'ok' \| 'viejo' \| 'sin-snapshot' \| 'invalido', dias, viejo, aviso }`. |
| `ML.avisoSnapshot(data, now?)` | HTML del aviso `.ml-aviso` o `''`. |
| `ML.estadoVacio(titulo?, detalle?)` | HTML `.dl-empty.ml-empty` («Sin datos verificados» por defecto). |
| `ML.badgeEditorial(texto?)` | HTML del badge editorial. |
| `ML.listaMeta(pares)` | `<dl class="ml-meta-list">` para el resumen; `pares = [{ etiqueta, valor, url? }]`; valor ausente → `—`. |
| `ML.etiquetaDato(tipo)` | `'muestra-propia'` → «Muestra propia»; `'esports'` → «Esports». |
| `ML.arquetipo(tag)` / `ML.ARQUETIPOS` | Traducción legible de los tags de Data Dragon. |
| `ML.SUBNAV` / `ML.subnavHtml()` / `ML.renderSubnav()` | Configuración y montaje de la subnav (9.7). |

Clases nuevas en `data/metaLabUI.css`: `#ml-lab-nav`, `.ml-lab-nav`, `.ml-lab-link`, `.ml-badge` (+ `--indicio`, `--media`, `--solida`, `--sin-datos`, `--editorial`), `.ml-aviso`, `.ml-empty-title`, `.ml-empty-text`, `.ml-meta-list`. Colores de badge con contraste sobre fondo oscuro; el estado nunca depende solo del color (siempre lleva texto).

### 9.9. Página de prueba interna

`tests/metaLab.html` (+ `tests/metaLabPrueba.js`) es una página `noindex, nofollow`, fuera de la subnav y del sitemap, con un fixture ficticio (sin cifras reales). Pinta la subnav de ambos juegos y los cuatro estados: snapshot normal (con `—` en celdas sin dato), sin snapshot, muestra insuficiente (`n = 4` → `Indicio`) y snapshot con más de 14 días (20 días → aviso). Al cargar ejecuta 14 comprobaciones automáticas y escribe el resultado en `data-pruebas="ok|fallo"` y en la lista `#demo-pruebas`. Verificación del Día 5: `node --check data/metaLabUI.js tests/metaLabPrueba.js`, abrir la página (14/14 OK, sin scroll horizontal a 375 px) y `node audit.js` en verde.
  
