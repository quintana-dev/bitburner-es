# Glosario y Reglas de Traducción — Bitburner en Español

Este archivo fija el estilo y el diccionario obligatorio extraídos de la traducción previa de referencia (`quintana-dev/bitburner-es`). Toda traducción nueva o actualizada debe respetarlo.

## 1. Estilo editorial

- **Tuteo siempre** (español neutro/latinoamericano): `tú`, `tus`, `puedes`, `tienes`, `haz clic`, `presiona`, `elige`, `intenta`. Nunca voseo (`vos`, `tenés`, `hacé`) ni `usted`.
- Tono **cyberpunk cercano y directo**, sin vulgarismos. Los textos narrativos/lore mantienen un registro algo más literario y atmosférico.
- Instrucciones en imperativo con tuteo: `Haz clic`, `Selecciona`, `Ingresa`, `Escribe`, `Presiona`.
- Evitar calcos raros; priorizar claridad y naturalidad en español.
- Los números, unidades, porcentajes, atajos y valores se conservan tal cual (`$`, `%`, `RAM`, `GB`, `TB`).
- No se traducen los comentarios internos de código salvo que sean visibles al jugador.

## 2. Reglas inquebrantables de código

NUNCA traducir:
- Namespaces/funciones de Netscript (`ns.hack`, `ns.grow`, `ns.weaken`, `ns.getServerMaxMoney`, etc.).
- Comandos de consola/terminal (`scan`, `connect`, `run`, `home`, `nuke`, `backdoor`, `analyze`, `buy`, `ls`, `cat`, `ps`, `kill`, `scp`, `wget`, etc.).
- Nombres de archivos, programas, extensiones y rutas (`.js`, `.ts`, `.ns`, `.script`, `.exe`, `.lit`, `.cct`, `BruteSSH.exe`, `NUKE.exe`, `home`, `n00dles`, etc.).
- Claves de objetos JSON/TS, claves de enum, nombres de propiedades, identificadores, rutas de importación, props de React, selectores/CSS, nombres de variables/funciones.
- Nombres propios del lore cuando funcionan como etiqueta: facciones (`CyberSec`, `NiteSec`, `The Black Hand`, `BitRunners`, `Daedalus`, `The Covenant`, `Illuminati`, `Tetrads`...), ciudades (`Sector-12`, `Aevum`, `Chongqing`, `Ishima`, `New Tokyo`, `Volhaven`), empresas, personas, servidores y aumentos cuando el juego los use como identificadores. Los nombres de aumentos pueden mostrarse tal cual o con nombre comercial en inglés; no romper referencias lógicas.
- Interpolaciones (`${...}`, `{variable}`, `%s`, `%d`), llaves, etiquetas HTML/JSX (`<br />`, `<b>`, `<Typography>`), escapes (`\n`, `\"`, `\'`), enlaces Markdown y estructura de listas/tablas.

## 3. Diccionario obligatorio

| Inglés | Español adoptado |
| --- | --- |
| Augmentation(s) | Aumento(s) |
| Faction | Facción |
| Faction work / Field work / Security work / Hacking contracts | Trabajo de facción / Trabajo de campo / Trabajo de seguridad / Contratos de hackeo |
| Gang | Pandilla |
| Sleeve(s) | Manga(s) / Clon(es) (en UI: Manga; plural: Mangas) |
| Grafting / Graft | Injerto / Injertar |
| Thread(s) | Hilo(s) |
| RAM | RAM (nunca "memoria de acceso aleatorio" en UI) |
| Core(s) | Núcleo(s) |
| Hacknet Node / Hacknet Server | Nodo de Hacknet / Servidor de Hacknet |
| Hash / Hashes | Hash / Hashes |
| Home computer / `home` | computadora local / `home` (cuando refiere al servidor, conservar `home`) |
| Server | Servidor |
| Root access / ROOT | acceso root / ROOT |
| Backdoor | backdoor (término técnico; `backdoor` como comando no se toca) |
| BitNode | BitNode |
| BitVerse | BitVerse |
| Source-File | Source-File (o Archivo Fuente si el contexto lo pide, manteniendo el término entre paréntesis la primera vez) |
| Bladeburner | Bladeburner (división/nombre propio) |
| Dark Web / Dark Net | Dark Web / Dark Net |
| Stanek's Gift | Regalo de Stanek |
| IPvGO / Go | Subred IPvGO / Go |
| CotMG (Church of the Machine God) | Iglesia de la Máquina (CotMG como etiqueta interna) |
| Company | Empresa |
| Corporation | Corporación |
| Division | División |
| Industry | Industria |
| Product / Material | Producto / Material |
| Warehouse | Almacén |
| Office | Oficina |
| City | Ciudad |
| Location | Ubicación |
| University / Gym / Hospital / Slums | Universidad / Gimnasio / Hospital / Barrios marginales |
| Crime | Crimen / Crímenes (nombre de actividad: Crimen) |
| Work / Job / Position | Trabajo / Empleo / Puesto |
| Reputation | Reputación |
| Favor | Favor |
| Respect | Respeto |
| Wanted level | Nivel de búsqueda |
| Territory / Clash / Power | Territorio / Enfrentamiento / Poder |
| Ascension | Ascensión |
| Hacking level | Nivel de hackeo |
| Hacking / Strength / Defense / Dexterity / Agility / Charisma / Intelligence | Hackeo / Fuerza / Defensa / Destreza / Agilidad / Carisma / Inteligencia |
| Experience (EXP) | Experiencia (EXP) |
| Money / Cost | Dinero / Coste |
| Upgrade | Mejora / Mejorar |
| Achievement | Logro |
| Milestone | Hito |
| Coding Contract | Contrato de Programación |
| Infiltration | Infiltración |
| Stock Market / Stock / Shares | Bolsa de Valores / Acciones / Acciones |
| Short / Long | Corto / Largo |
| Options / Settings | Opciones / Ajustes |
| Theme | Tema |
| Script Editor | Editor de Scripts |
| Active Scripts | Scripts Activos |
| Save | Partida / Guardar partida |
| Hacking / Hack | Hackeo / Hackear |
| Security / Minimum security | Seguridad / Seguridad mínima |
| Chance / Success chance | Probabilidad / Probabilidad de éxito |
| Entropy | Entropía |
| Karma | Karma |
| Bladeburner Rank / Stamina / Chaos / Population | Rango de Bladeburner / Aguante / Caos / Población |
| Black Operation / Operation / Contract / General Action | Operación Negra / Operación / Contrato / Acción General |
| Skill / Skill point | Habilidad / Punto de habilidad |
| Terminal / Console | Terminal / Consola |
| Prompt / Dialog | Indicación / Diálogo |
| Tooltip | Información emergente (solo descripción; no traducir la prop `title=`) |
| Buy / Sell / Purchase | Comprar / Vender / Adquirir |
| Travel | Viajar |
| Donate | Donar |
| Install | Instalar |
| Reset / Soft Reset | Reiniciar / Reinicio suave |
| Export / Import | Exportar / Importar |
| Backup | Copia de seguridad |
| Delete | Eliminar |
| Confirm / Cancel | Confirmar / Cancelar |
| Close / Back / Continue | Cerrar / Volver / Continuar |
| Next / Previous | Siguiente / Anterior |
| Yes / No | Sí / No |
| Enabled / Disabled | Activado / Desactivado |

## 4. Nombres de páginas y secciones (ya fijados en `src/localization/es/sidebar.ts`)

- Terminal, Editor de Scripts, Scripts Activos, Scripts Finalizados, Errores Recientes, Crear Programa, Regalo de Stanek.
- Estadísticas, Facciones, Facción, Aumentos, Aumentos de Facción, Hacknet, Mangas / Clones, Injertos.
- Ciudad, Ubicación, Viajar, Empleo, Trabajo, Bolsa de Valores, Bladeburner, Corporación, Pandilla, Subred IPvGO, Dark Net.
- Hitos, Documentación, Logros, Opciones, Temas Visuales, Menú Dev, BitVerse, Importar Partida.
- Acordeones: Hacking, Personaje, Mundo, Ayuda.

## 5. Reciclaje desde la referencia

- Si una cadena ya existe traducida en `.ref-bitburner-es` y su fuente en inglés no cambió, se reutiliza **literalmente**.
- Solo se traduce lo nuevo o modificado, manteniendo el mismo criterio terminológico.
- Antes de cerrar un lote: verificar sintaxis/tipos (`npx tsc --noEmit`) y compilar cuando corresponda.
