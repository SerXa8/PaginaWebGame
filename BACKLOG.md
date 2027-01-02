# BACKLOG

Todo lo que se quedó fuera de la v1 de diciembre. **En diciembre no se toca**: se prioriza el día 31 y no antes.

Cada entrada tiene su **condición de vuelta**. Si no se cumple, no se hace, por mucho que apetezca.

Priorizado el **2027-01-02 (Día 31)** y re-priorizado el **2027-01-02 (Día 4 adelantado)**: enero de 2027 se dedica al laboratorio de meta de Valorant y LoL (`PLAN-ENERO.md`), así que los cuatro compromisos que estaban en enero pasan a febrero. Los pendientes manuales de diciembre que no son backlog (correo legal FB-01, publicar el Día 26, Search Console) siguen en `TAREAS.md`, `docs/feedback-dia27.md` y `docs/lanzamiento-dia26.md`, y resumidos en `docs/retrospectiva-diciembre.md`.

---

## Enero 2027 · laboratorio de meta

Enero no toca esta lista: se dedica a las cinco páginas nuevas del laboratorio (`valorantMeta`, `valorantMapas`, `valorantRandomizer`, `lolMeta`, `lolRandomizer`). Plan y calendario en `PLAN-ENERO.md` y `TAREAS-ENERO.md`; fuentes, términos y alcance en `docs/decisiones-enero-dia04.md`.

## Febrero · comprometido (en este orden)

| Orden | Qué | Por qué se recortó | Vuelve cuando |
|---|---|---|---|
| 1 | **Páginas estáticas por héroe** (`deadlockHero`: 44 HTML generados desde `data/deadlockHeroDetails/`) | Un solo HTML sirviendo todo por `?hero=` es el mayor agujero SEO del sitio, pero es un cambio de arquitectura, no una tarde | Febrero de 2027, primera semana. Es lo que permite quitar el `noindex` a `deadlockHero.html` |
| 2 | **`sobre.html` + metodología** en lenguaje de visitante (winrate ajustado, muestra, semana parcial) | Se recortó por tiempo, no por valor: es de las páginas que más confianza dan | Febrero de 2027, con `docs/architecture.md` §5 delante |
| 3 | **Workflow de calidad** (`.github/workflows/quality.yml`): `node --check`, JSON válido, escaneo de secretos | 90 min por sí solo y ya hay `audit.js` manual | Febrero de 2027, reutilizando `audit.js` en vez de escribirlo otra vez |
| 4 | **Resiliencia de dependencias**: bloquear CDNs en DevTools, `referrerpolicy`, placeholders si fallan | Requiere una hora tranquila y no hay visitas que perder todavía | Febrero de 2027, antes de la primera campaña de difusión (incluye la mitigación de FB-07: `live.json` obsoleto) |

## Si febrero se cierra

| Qué | Por qué se recortó | Vuelve cuando |
|---|---|---|
| **JSON-LD**: `WebSite` + `Organization` en el hub, `ItemList` en rankings, `VideoGame` en fichas | No bloquea indexar y el validador se lleva tiempo | Cuando las 5 publicables no cambien de estructura |
| **Accesibilidad AA completa** con axe y recorrido de teclado de todas las tablas | El día 18 solo cubre lo que impide usar la web | Febrero, midiendo antes para no arreglar lo que ya está bien |
| **OG por juego** (5 imágenes en vez de una genérica) | La genérica funciona y no se nota | Con contenido nuevo que compartir (si no llega antes, con el compromiso de febrero cerrado) |

## Cuando haya tráfico

| Qué | Por qué se recortó | Vuelve cuando |
|---|---|---|
| **Dominio propio** + migrar canonical, sitemap y Search Console | Cuesta dinero y obliga a rehacer URLs; diciembre ya tiene bastante | Con 100 visitas/semana sostenidas |
| **AdSense** (`ads.txt` ya existe con un ID real) | Sin tráfico recurrente no hay ingresos y sí obligaciones de cookies y consentimiento | 3 meses de tráfico estable y política de privacidad revisada |
| **Activar `cs2` y `deadlock`** (`demo: false`) | No hay datos reales todavía y publicar un ranking inventado es peor que no tenerlo | Cuando exista un snapshot real con muestra suficiente |
| **Analítica con eventos**: "Ver Ranking", cambio de stream, filtros | Con visitas y páginas top basta para diciembre | Cuando las 3 métricas del mes se queden cortas |
| **Perfiles sociales con calendario** (X, Discord, TikTok/YouTube) | El día 26 solo se necesitan 2 mensajes, no una estrategia | Cuando haya algo nuevo que contar cada semana |

## Algún día

| Qué | Por qué se recortó | Vuelve cuando |
|---|---|---|
| **Cabecera y footer compartidos** (hoy duplicados a mano en 11 archivos) | Tocar 11 archivos para ahorrar 11 ediciones futuras no compensa en diciembre | La próxima vez que haya que añadir un enlace al footer |
| **`width`/`height` en las imágenes de Riot y Steam** | Se mitiga en parte el día 17 si sobra tiempo | Cuando se mida el CLS y salga alto |
| **Preconnect** a `assets-bucket.deadlock-api.com`, `contentstack.io` y Twitch | Gana poco frente a Tailwind compilado | Después del día 17, midiendo |
| **Página de estado / monitor propio** | UptimeRobot hace lo mismo gratis en 5 minutos | Si el monitor externo se queda corto |
| **404 con búsqueda** y enlaces a las páginas más visitadas | La 404 del día 10 ya orienta | Cuando la analítica diga qué se busca |
| **Consentimiento para embeds de Twitch** (carga diferida hasta aceptar) | Hoy no hay cookies propias y el embed no se carga hasta pulsar | Si se añade AdSense o cualquier cookie propia |

---

## Decisiones cerradas · no volver a discutirlas

- **Sin framework y sin backend.** HTML estático, `data/*.js` y GitHub Actions. Funciona y es gratis.
- **Sin dominio propio en diciembre.** Se acepta la URL larga de Pages.
- **Sin AdSense en diciembre.** Se prepara en enero, cuando haya tráfico.
- **Sin banner de cookies mientras no haya cookies propias.** Se explica en `cookies.html` y se calla.
- **`robots.txt` no se usa** en Pages de proyecto: solo se lee en la raíz del dominio. `meta robots` + sitemap.
- **Las 6 páginas `noindex` siguen online.** No se ocultan ni se borran: se les quita el `noindex` cuando cumplan su condición.
