# AGENTS.md — Reglas del repositorio (Bitburner en Español)

## Objetivo
Mantener la localización al español de **Bitburner v3.0.1 (edición Steam)** sin romper la API, los comandos de terminal ni la lógica del juego. La referencia de estilo es la traducción previa del repositorio `quintana-dev/bitburner-es`.

## Reglas críticas (obligatorias para cualquier agente)
1. Leer `GLOSARIO_TRADUCCION.md` antes de editar. Aplicar tuteo neutro y el diccionario fijado.
2. **No traducir nunca**:
   - Funciones/namespaces de Netscript (`ns.hack`, `ns.grow`, `ns.getServerMoneyAvailable`, etc.).
   - Comandos de terminal (`scan`, `connect`, `run`, `home`, `nuke`, `backdoor`, `analyze`, `buy`, `ls`, `cat`, `ps`, `kill`, `scp`, `wget`, etc.).
   - Nombres de archivos/programas/extensiones/rutas (`.js`, `.ts`, `.ns`, `.script`, `.exe`, `.lit`, `.cct`, `NUKE.exe`, `BruteSSH.exe`, `home`, `n00dles`...).
   - Claves de objetos/JSON/enums, identificadores, variables, imports, props de React, argumentos de lógica y valores que se comparan en código.
   - Interpolaciones (`${...}`, `{var}`, `%s`, `%d`), etiquetas HTML/JSX, escapes (`\n`, `\"`, `\'`), enlaces Markdown ni estructura de tablas/listas.
3. Solo traducir texto visible para el jugador: textos JSX, `title`/`label`/`tooltip`/`placeholder`/`description`/`info`, mensajes de diálogo, descripciones de datos, lore y documentación del juego.
4. Si el texto ya está traducido en la referencia, conservarlo tal cual. Si el texto fuente en inglés no cambió, no reescribir la traducción existente.
5. Validar cada lote con `npx tsc --noEmit`. Al finalizar, ejecutar el build de producción y verificar que termine con código 0.
6. Hacer commits locales por lote (`i18n(es): ...`). No hacer `git push`.
7. No dejar credenciales, artefactos temporales ni la carpeta `.ref-bitburner-es` versionada (está en `.git/info/exclude`).

## Comandos útiles
- Tipos: `npx tsc --noEmit`
- Build de producción: `npm run build` (requiere bash) o `npx webpack --mode production`
- Tests: `npm test` (no traducir fixtures ni expectativas de tests)
- Inventario de progreso: `TRANSLATION_PROGRESS.md`
