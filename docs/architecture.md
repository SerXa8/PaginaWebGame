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
  
