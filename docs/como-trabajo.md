# Cómo trabajar · modelos y prompts

El plan de diciembre **no depende de ningún modelo**. Esto es una caja de herramientas para cuando te atascas, no un paso obligatorio de cada día.

Si una tarea del plan se puede hacer viendo el archivo, hazla viendo el archivo. Los modelos entran cuando hay que escribir 11 veces lo mismo, cuando no entiendes un error o cuando hay que redactar.

## Qué modelo para qué

| Tarea | Modelo | Regla |
|---|---|---|
| Editar HTML/CSS/JS en varios archivos | `qwen-coder-8k` | Pide diff o script, nunca el archivo entero |
| Inyectar una etiqueta en las 11 páginas | `qwen-coder-8k` | **Un script**, no 11 ediciones |
| Scripts de Node (`audit.js`) | `qwen-coder-8k` | Primero el diagnóstico, después el arreglo |
| YAML de GitHub Actions | `qwen-coder-8k` | Revisa la indentación tú |
| Descripciones, guías, anuncios, README | `qwen-chat-8k` | Tú corriges nombres y cifras |
| Legal, SEO de plataforma, decisiones de alcance | DeepSeek (nube) | 3 usos al mes como máximo; nunca código |
| Un error que no entiendes | DeepSeek (nube) | Pega el error y el fragmento, no el archivo |
| Contraste, móvil real, "se ve raro" | Tú | Ningún modelo ve la pantalla |

**DeepSeek solo para:** la redacción legal del día 3 (como apoyo, no como fuente), el diagnóstico de un error raro, y el cierre del día 31. Si te quedas sin cupo, el plan sigue igual: no hay ninguna tarea que dependa de la nube.

## Reglas de contexto (12 GB de VRAM)

- Un HTML de 46 KB son ~12.000 tokens. Con 8k de contexto **no entra**. Si el archivo pasa de 1.200 líneas, trabaja por bloques.
- Los grandes del proyecto: `deadlockHeroes.html` (56 KB), `valorant.html` (47 KB), `lol.html` (46 KB), `deadlockHero.html` (44 KB). Todos se editan por trozos.
- Una conversación por tarea. No arrastres 20 mensajes: el contexto se llena y el modelo empieza a olvidar el principio.
- **Nunca cargues los dos modelos a la vez.** `OLLAMA_MAX_LOADED_MODELS=1`.
- Si necesitas 16k, activa `OLLAMA_FLASH_ATTENTION=1` y `OLLAMA_KV_CACHE_TYPE=q8_0`. Si va lento, vuelve a 8k.

## Las tres plantillas

**1 · Cambio quirúrgico (coder):**

```text
Archivo: <ruta>
Contexto: <5-10 líneas alrededor>
Cambio: <qué exactamente>
Devuelve SOLO el bloque oldString/newString. No reescribas el archivo. No añadas comentarios.
```

**2 · Script para las 11 páginas (coder):**

```text
Escribe un script Node (sin dependencias) que, para cada .html de la raíz:
- compruebe <condición>
- imprima una tabla: archivo | estado | detalle
No modifiques nada todavía. Primero el diagnóstico; el arreglo va en un segundo paso.
```

**3 · Revisión (DeepSeek):**

```text
Contexto: web estática en GitHub Pages, 11 HTML, sin framework.
Problema: <una frase>
Datos: <lista de 10-20 líneas, no más>
Dame: 3 opciones ordenadas por riesgo, con el coste de cada una. No escribas código.
```

## Qué no hacer

- **No pegues `RIOT_API_KEY`, tokens de Twitch ni `data/live.json` en la nube.** El free tier no es confidencial y esos datos no hacen falta para nada.
- **No pidas "optimiza este archivo" a secas.** Sin criterio de hecho, el 14B inventa.
- **No confíes en versiones de API, sintaxis de YAML ni comportamiento de GitHub Pages** que salgan de un modelo local. Verifica en la documentación.
- **No uses la nube para 11 tareas mecánicas.** Te quedas sin cupo el día 3 y el día 20 no tienes a quién preguntar.
- **No publiques texto legal generado por un 14B sin leerlo entero.** Afirmará cosas falsas sobre los datos que tratas.

## Bitácora

Rellénala solo cuando un modelo te haya servido de verdad o te haya hecho perder el tiempo. Sirve para enero.

| Fecha | Modelo | Para qué | ¿Sirvió? |
|---|---|---|---|
| | | | |
