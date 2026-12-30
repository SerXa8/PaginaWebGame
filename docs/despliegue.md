# Despliegue, monitor y rollback

Guía operativa de la web. Resume cómo se publica, cómo se comprueba que está viva y cómo se vuelve atrás si un cambio rompe producción. Está escrita para que otra persona pueda publicar o revertir sin preguntar nada.

- **Web:** <https://serxa8.github.io/PaginaWebGame/>
- **Repositorio:** <https://github.com/SerXa8/PaginaWebGame>
- **Rama que se publica:** `main`, carpeta raíz `/ (root)`
- **Build:** ninguno. Son HTML, CSS, JS y JSON estáticos; GitHub Pages sirve el contenido de `main` tal cual.
- **Tag de la versión estable:** `v1.0`
- **Tiempo de redeploy observado:** ~40–60 s por push (lo gestiona el workflow interno `pages build and deployment`).

> En esta máquina el `git` de SourceTree no está en el PATH. Si `git --version` no responde, usa la ruta completa `C:\Users\usuario\AppData\Local\Atlassian\SourceTree\git_local\cmd\git.exe` o añádela al PATH. Los comandos de esta guía usan `git` normal.

---

## 1. Qué se publica

| Ruta | Papel |
|---|---|
| `index.html` | Portada con las 4 tarjetas de juego |
| `lol.html`, `valorant.html` | Rankings públicos con datos reales |
| `deadlockMeta.html`, `deadlockHeroes.html` | Panel de meta y compendio (públicos) |
| `cs2.html`, `deadlock.html`, `deadlockHero.html`, `equiposLol.html`, `equiposValorant.html`, `valorantLineups.html` | Páginas `noindex` que siguen online |
| `aviso-legal.html`, `privacidad.html`, `cookies.html`, `404.html` | Legales y error personalizado |
| `sitemap.xml`, `google01c7c7a64315de38.html`, `ads.txt` | SEO y verificación de Search Console |
| `data/`, `assets/`, `Valorant/`, `monitor.js`, etc. | Datos y recursos que consumen las páginas |

Hay 4 workflows de datos en `.github/workflows/` (`check_twitch.yml`, `update-data.yml`, `update-valorant.yml`, `update-deadlock.yml`) que hacen commits automáticos a `main` cuando cambian `data/live.json` o los rankings. Por eso, antes de tocar `main`, conviene traer siempre lo remoto y, si un push es rechazado, poner el commit local encima con `git pull --rebase origin main`.

---

## 2. Publicar un cambio (deploy normal)

### 2.1 Antes de publicar

Desde la raíz del repo:

```bash
node --check monitor.js          # si has tocado monitor.js (o el JS que corresponda)
node audit.js                    # 0 enlaces locales rotos
node audit.js --seo              # 5/5 páginas publicables sin problemas
node monitor.js                  # la web pública actual está VERDE
```

Opcionalmente, para ver la web en local:

```bash
npx --no-install http-server -p 8080 -a 127.0.0.1 -c-1
# abrir http://127.0.0.1:8080/ (parar con Ctrl+C)
```

### 2.2 Procedimiento directo sobre `main`

Es el más corto. Solo necesita permiso de escritura en el repositorio:

```bash
git checkout main
git pull --ff-only origin main

# editar lo que sea y volver a pasar las comprobaciones del punto 2.1
git add -A
git commit -m "descripción corta del cambio"
git push origin main
```

Si `git push origin main` es rechazado porque un bot acaba de hacer un commit de datos:

```bash
git pull --rebase origin main
git push origin main
```

### 2.3 Procedimiento con `preview` (convención del proyecto)

La rama `preview` es local (no se publica). Se trabaja y se prueba en ella; `main` solo recibe el merge cuando está verde:

```bash
git checkout preview
git fetch origin
git merge --no-edit origin/main     # integra los commits automáticos de datos
# probar en local: node audit.js && node audit.js --seo
git checkout main
git merge --ff-only preview
git push origin main
git checkout preview
git merge --ff-only main            # deja preview al día
```

Si el `push` a `main` es rechazado por un auto-commit de datos, resuélvelo sobre `main` y luego sincroniza `preview`:

```bash
git checkout main
git pull --rebase origin main
git push origin main
git checkout preview
git merge --ff-only main
```

### 2.4 Verificar el deploy

1. En GitHub → **Actions**, comprueba que la ejecución `pages build and deployment` de tu commit ha terminado en verde (suele tardar ~40–60 s).
2. Comprueba la URL pública:

   ```bash
   curl -sI https://serxa8.github.io/PaginaWebGame/ | head -n 1
   # HTTP/2 200
   node monitor.js
   # Resultado: VERDE (8/8 comprobaciones)
   ```

3. Abre en el navegador la página tocada (o pasa `audit.js` / el recorrido que corresponda). El monitor usa un parámetro `_monitor` para saltar caché; si abres la web normal y ves una versión antigua, fuerza recarga (Ctrl+F5).

### 2.5 Publicar en un fork o en otra cuenta

La configuración de Pages se activa una sola vez: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch `main` / `/ (root)` → Save**. El HTTPS se habilita solo.

Un fork cambia la URL a `https://<tu-usuario>.github.io/<repo>/`, así que hay que sustituir las URLs absolutas de `serxa8.github.io/PaginaWebGame` en `audit.js` (`PUBLICABLES`), en los `<link rel="canonical">` y `og:url` de las 5 páginas publicables, en `sitemap.xml` y en las imágenes absolutas. En este repositorio ya están puestas para `serxa8.github.io/PaginaWebGame/`.

---

## 3. Rollback

Objetivo: deshacer en producción un cambio que ha roto algo sin reescribir la historia de `main` (nada de `push --force`). Se usa `git revert`, que crea un commit nuevo que deshace otro. GitHub Pages lo despliega igual que cualquier push.

### 3.1 Localizar el commit malo

```bash
git checkout main
git pull --ff-only origin main
git log --oneline -n 10
```

Apunta el hash del commit que quieres deshacer (o del merge que lo introdujo). Si el fallo está en producción y no sabes qué commit fue, `git log --oneline -n 10` suele bastar; `git show --stat <commit>` confirma qué archivos tocó.

### 3.2 Revertir un commit (procedimiento principal)

Sustituye `<commit>` por el hash real, por ejemplo `git revert --no-edit 1a2b3c4`:

```bash
git checkout main
git pull --ff-only origin main
git revert --no-edit <commit>
git push origin main
```

- `--no-edit` acepta el mensaje automático de Git (`Revert "..."`). Si quieres escribir el tuyo, usa `git revert <commit>`.
- Si el push es rechazado porque un workflow acaba de escribir datos en `main`:

  ```bash
  git pull --rebase origin main
  git push origin main
  ```

- Si `git revert` se para por un conflicto, resuélvelo, `git add <archivos>` y `git revert --continue`; para cancelarlo antes de terminar, `git revert --abort`.

### 3.3 Varios commits seguidos

Para revertir un rango contiguo (de más antiguo a más nuevo), Git los aplica en orden inverso:

```bash
git revert --no-edit <antiguo>^..<nuevo>
git push origin main
```

Para un único merge commit (por ejemplo, el merge de `preview` en `main`):

```bash
git revert -m 1 --no-edit <merge_commit>
git push origin main
```

### 3.4 Volver al estado exacto de `v1.0`

Si hay que deshacer todo lo publicado desde la versión estable:

```bash
git checkout main
git pull --ff-only origin main
git revert --no-edit v1.0..HEAD
git push origin main
git diff --stat v1.0        # vacío = árbol idéntico al tag v1.0
```

Esto revierte **todos** los commits posteriores a `v1.0`, incluidos los automáticos de datos si los hubiera; es lo esperado en una vuelta atrás de emergencia. Si solo te interesa un cambio concreto, usa el punto 3.2 y no este.

### 3.5 Verificar que ha vuelto el verde

1. **Actions:** `pages build and deployment` del commit `Revert "..."` en verde (≈40–60 s).
2. **Web:** abre la URL o comprueba el contenido con un parámetro para saltar caché y ejecuta el monitor:

   ```bash
   curl -s "https://serxa8.github.io/PaginaWebGame/?t=$(date +%s)" | grep -o '<title>[^<]*</title>'
   node monitor.js
   # Resultado: VERDE (8/8 comprobaciones)
   ```

3. **Monitor:** si la alerta estaba abierta, la siguiente comprobación en verde cerrará el issue `[Monitor]` automáticamente. También se puede lanzar a mano desde Actions → **Monitor de disponibilidad** → *Run workflow*.
4. **Historial:** `git log --oneline -n 5` muestra el commit original y el `Revert "..."` encima; no se ha borrado nada.

### 3.6 Qué no hacer

- No hacer `git push --force` a `main`: borra historia y puede desplegar un estado peor.
- No editar archivos directamente en GitHub Pages ni en la interfaz web si se puede evitar: el siguiente push los pisaría. Todo cambio va por commit y push a `main`.
- No revertir a ciegas un rango que incluya commits de datos que quieres conservar; para eso está el revert de un solo commit (3.2).
- Tras el rollback, corrige la causa en `preview` y vuelve a publicar con el procedimiento del punto 2.

---

## 4. Monitor de disponibilidad

- **Workflow:** `.github/workflows/monitor.yml` (`Monitor de disponibilidad`).
- **Frecuencia:** `cron: '*/5 * * * *'` (cada 5 minutos) sobre la rama `main`, más `workflow_dispatch` manual.
- **Script:** `monitor.js` (sin dependencias, Node 18+). Por defecto comprueba <https://serxa8.github.io/PaginaWebGame/> añadiendo `?_monitor=<timestamp>` para evitar caché.
- **Qué comprueba (8/8 = VERDE):**
  1. HTTP 200.
  2. `Content-Type` HTML.
  3. Cuerpo de al menos 5.000 bytes.
  4. `<title>` exacto: `Rankings de LoL, Valorant y Deadlock | SoloQ Challenge`.
  5. `<h1>` exacto: `Selecciona un Juego`.
  6. Que la portada contiene `League of Legends`.
  7. Que contiene `Valorant`.
  8. Que contiene `Deadlock`.

  No basta con un 200: si la home devuelve la página de otro sitio, se queda a medias o pierde el título/encabezado, el monitor se pone en rojo.

- **Alerta (dos señales):**
  - La ejecución del workflow termina en **rojo** (`failure`). GitHub notifica los fallos de workflow según los ajustes de notificación de la cuenta (GitHub → Settings → Notifications → Actions / email).
  - Se abre un **issue** con etiqueta `monitor`, asignado a `@SerXa8` y con mención en el cuerpo, titulado `🔴 [Monitor] La home no responde como se espera`. Si ya hay uno abierto, no se duplica.
- **Recuperación automática:** cuando una ejecución vuelve a estar verde, el workflow comenta `✅ Recuperado` en el issue abierto y lo cierra. Si no hay alerta abierta, no hace nada.
- **Probarlo a mano:**

  ```bash
  node monitor.js
  # VERDE, exit 0

  node monitor.js --url=https://serxa8.github.io/PaginaWebGame/no-existe-dia23.html
  # ROJO, exit 1 (HTTP 404, título y H1 inesperados)
  ```

  Para probar la alerta completa sin romper producción: Actions → **Monitor de disponibilidad** → *Run workflow* → en `url` escribe una URL rota (o la de un archivo que no exista). El run falla, se abre el issue y llega la notificación; después lanza otra vez el workflow con `url` vacío y el issue se cierra solo.

- **Ver los runs:** <https://github.com/SerXa8/PaginaWebGame/actions/workflows/monitor.yml>. Cada uno incluye un resumen en la pestaña *Summary* con la tabla de comprobaciones.
- **Límite conocido (observado el 30/12/2026):** los `schedule` de GitHub Actions no son un cron exacto y en este repositorio se retrasan mucho: los workflows de datos programados cada 15/30 min corren cada varias horas, y el monitor no tuvo ninguna ejecución `schedule` en sus primeros 19 min desde el alta (hasta las 16:06 UTC; las pruebas se lanzaron con `workflow_dispatch`). El cron está configurado cada 5 min y el disparo manual es inmediato, pero si se necesita una garantía estricta de 5 min con alerta por email habría que añadir un monitor externo (UptimeRobot, Healthchecks.io) con una cuenta propia. No hay credenciales de esos servicios en el repositorio.

---

## 5. Tag `v1.0`

`v1.0` es un tag anotado que marca la versión estable publicada. Para consultarlo:

```bash
git fetch --tags
git show v1.0 --stat
git tag -n
```

Para crear un tag nuevo en el futuro (por ejemplo `v1.1`) sobre el commit que ya está verde en `main`:

```bash
git checkout main
git pull --ff-only origin main
git tag -a v1.1 -m "v1.1 · descripción del hito"
git push origin v1.1
```

---

## 6. Prueba de rollback del Día 23 (30/12/2026)

Prueba real sobre producción, con cronómetro, ejecutada por `C:\AI-GameStudio\qa\dia23\scripts\prueba-rollback.js` y registrada en `C:\AI-GameStudio\qa\dia23\rollback-test.json`.

**Punto de partida:** tag anotado `v1.0` en `804a2a2` (Pages en verde, `node monitor.js` 8/8 VERDE).

**Qué se rompió:** el H1 de `index.html` se sustituyó por `ROTO A PROPÓSITO · rollback Día 23` (commit `1b0cd18`, empujado a `main`). La página seguía respondiendo HTTP 200 y con el título correcto; solo el H1 estaba roto. El monitor lo detectó porque valida el H1, no solo el código HTTP.

**Secuencia real (horas UTC):**

| Hito | Hora UTC | Tiempo desde el inicio |
|---|---|---|
| Inicio del cronómetro: commit roto creado en local | 15:54:38.583 | 0,0 s |
| Commit roto empujado a `origin/main` | 15:54:41.944 | 3,4 s |
| Home roja visible en vivo (HTTP 200, H1 «ROTO A PROPÓSITO…») | 15:55:24.665 | 46,1 s |
| Monitor lanzado con `workflow_dispatch`: run `52785780956` en ROJO | 15:55:45 | — |
| Issue de alerta `#4` confirmado (etiqueta `monitor`, asignado a `@SerXa8`) | 15:55:47.571 | 69,0 s |
| Commit de revert creado: `git revert --no-edit 1b0cd18` → `8b3588b` | 15:55:47.708 | 69,1 s |
| Revert empujado a `origin/main` | 15:55:50.363 | 71,8 s |
| Home verde de nuevo en vivo (H1 «Selecciona un Juego») y `node monitor.js` 8/8 | 15:56:30.580 | **112,0 s (1 min 52 s)** |
| Run verde `52785973817` tras el rollback e issue `#4` cerrado solo (confirmado) | 15:56:50.181 | 131,6 s |

- **Tiempo total rotura → verde (cronómetro): 112,0 s** (muy por debajo de los 15 minutos).
- **Rollback desde la alerta confirmada hasta verde + monitor OK: 43,0 s** (el redeploy de Pages del revert tardó ~40 s).
- `git diff --stat v1.0` tras el revert: **vacío** (el árbol queda idéntico al tag `v1.0`).
- Antes de esta prueba se ensayó la alerta con una URL rota lanzada a mano (run `52784502398` en rojo → issue `#2`; run `52784614571` en verde → issue cerrado). Hay una ejecución previa de ensayo del rollback (commits `3a7fc4a` → `6b599b3`) con el mismo resultado; los tiempos oficiales son los de la ejecución final.
- **Nota sobre el disparo del monitor:** durante la prueba el monitor se lanzó con `workflow_dispatch` para no hacer depender el cronómetro de los retrasos de los `schedule` de GitHub (ver el límite conocido en el punto 4). La alerta por sí misma (run fallido + issue asignado + notificación de GitHub) es la misma que genera el cron.

Evidencia completa: `C:\AI-GameStudio\qa\dia23\rollback-test.json`, `monitor-local-verde.txt`, `monitor-local-rojo.txt`, `monitor-local-tras-rollback.txt`, `runs-monitor.json`, `issue-alerta.json`, `notificaciones-alerta.json`, `notificaciones-despues-recuperacion.json` y los scripts en `C:\AI-GameStudio\qa\dia23\scripts\`.
