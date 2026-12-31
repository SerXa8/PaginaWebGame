# Día 28 · dom 28 — Arreglar P0 y P1 · SoloQ Challenge

**Estado (31/12/2026):** **0 P0 abiertos.** Sigue **1 P1 abierto** (FB-01, el correo de contacto legal) porque el titular decidió dejarlo pendiente. Se cerraron además 3 P2 abiertos (FB-02, FB-03 y FB-04). El mínimo del día (los P0) está cumplido; el entregable completo «0 P0 y 0 P1 abiertos» no, porque FB-01 depende de un correo real que no se inventa.

- **Registro completo:** [`docs/feedback-dia27.md`](feedback-dia27.md) (actualizado con los estados tras el Día 28).
- **Evidencia:** `C:\AI-GameStudio\qa\dia28\` (`evidencia-dia28.json`, `verificacion.log`, `capturas\`).
- **Script:** `qa\dia28\scripts\verificar-dia28.js`.
- **Plan:** Día 28 marcado ☑ **por el mínimo** (0 P0); FB-01 sigue anotado como abierto para el Día 29.

## Decisión del titular sobre FB-01 (P1)

El 31/12/2026 se preguntó si se podía publicar como contacto el correo que aparece en la configuración de git (`a23sersansan@inspedralbes.cat`), o si se dejaba pendiente. **Respuesta: «Dejarlo pendiente».**

- No se publica ese correo ni ningún otro.
- `aviso-legal.html` y `privacidad.html` siguen con `[PON AQUÍ TU CORREO]` en el apartado de contacto (1 texto visible en cada una; los comentarios `TODO` no se ven).
- FB-01 sigue **abierto**. Se cerrará cuando el titular pase el correo real que quiera publicar.

## Arreglos hechos (P2 abiertos que esperaban al Día 28)

| ID | Qué se ha hecho | Archivos | Verificación |
|---|---|---|---|
| **FB-02** | El botón OP.GG de `mamielizabeth#fdm` daba 404. Ahora su fila muestra «Sin OP.GG» (sin enlace); los otros 3 botones siguen siendo enlaces vivos. La lista `OPGG_SIN_FICHA` permite quitarlo cuando OP.GG publique la ficha. | `lol.html` | 3/3 enlaces OP.GG restantes → HTTP 200; `mamielizabeth` sin `href` y con texto «Sin OP.GG». Escritorio y móvil. |
| **FB-03** | El contador dice «1 jugador» cuando queda 1 fila y «N jugadores» con varias. Mismo arreglo en los 4 rankings. | `lol.html`, `valorant.html`, `deadlock.html`, `cs2.html` | `lol`: «4 jugadores» → «1 jugador» buscando `mamielizabeth`; `valorant`: 6 → 1 (`SerXa08`); `deadlock`: 6 → 1 (`Nyx`); `cs2`: 3 → 1 (`Nitro`). Escritorio y móvil. |
| **FB-04** | Documentación actualizada de 156 a 225 objetos (los datos vivos y el array tienen 225 desde el snapshot del 28/12/2026). | `README.md` (2 líneas), `docs/design-system.md` (2 líneas) | 2 menciones de 225 y 0 de 156 en cada archivo; comprobado en local y en `main` (raw de GitHub). |

No se tocó el CSS compilado (`assets/app.css`), así que no hizo falta reconstruir Tailwind. `node audit.js` sigue en 15 páginas, 181 enlaces locales y 0 rotos; `node audit.js --seo` sigue en 5/5 OK.

## Verificación

- **Dispositivos:** escritorio (Windows 11, Chrome 143 headless, 1440×900) y móvil (390×844, UA Android/Chrome, `isMobile` y táctil). Cada prueba abre un contexto incógnito nuevo con `navigator.webdriver=false`.
- **Pruebas funcionales:** 8/8 (4 páginas × 2 viewports) con 0 errores de consola, 0 `pageerror`, 0 peticiones fallidas y 0 respuestas ≥400.
- **FB-01:** comprobado que las legales siguen sirviendo el placeholder (HTTP 200); sigue abierto por la decisión del titular.
- **En vivo:** ejecutado contra `https://serxa8.github.io/PaginaWebGame/` tras el push; `node monitor.js` → VERDE 8/8.

## Estado del registro tras el Día 28

- **P0:** 0 abiertos.
- **P1:** 1 abierto (FB-01, correo legal; decisión del titular: dejarlo pendiente).
- **P2:** 7 en total → **3 cerrados** (FB-02, FB-03, FB-04), **1 abierto operativo** (FB-07, Twitch con `live.json` obsoleto; mitigación manual), **3 aceptados o sin acción en diciembre** (FB-05 Tailwind CDN en 10 páginas no publicables, FB-06 `robots.txt` 404, FB-08 avisos de OpenGraph.xyz).
- **Feedback externo:** sigue vacío; el Día 26 (anuncio) continúa pendiente de publicación. Al llegar, se añade como FB-09+ con la plantilla de `docs/feedback-dia27.md`.

## Pendiente para el Día 29

1. **FB-01:** sigue siendo el único P1 abierto; se cierra en cuanto el titular pase el correo real.
2. **Feedback externo:** recogerlo y clasificarlo si el Día 26 ya se ha publicado; si faltan pasos, pedirlos antes de clasificar.
3. **Analítica y Search Console:** visitas, páginas top, clics salientes y captura de cobertura (las 3 métricas definidas en el Día 19).
