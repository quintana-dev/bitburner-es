# Antes de empezar

Se recomienda encarecidamente que tengas cierta familiaridad básica con conceptos de programación como [bucles `for`/`while`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for), [condicionales como `if`/`else`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else), [`funciones`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions), [arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) y [`variables`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) antes de empezar a escribir scripts, aunque puedes comenzar con habilidades básicas y aprender con la práctica.

Si primero quieres aprender un poco sobre programación, consulta [esta página](../programming/learn.md).

# Scripts

Los scripts que escribes en Bitburner son JavaScript real y funcional, y se pueden usar para automatizar la lógica básica de hackeo y casi cualquier mecánica del juego.

Ejecutar cualquier script requiere [RAM](ram.md) en el juego, con un coste mínimo de 1.6 GB por script.
Los scripts más complejos y las funciones de la API generalmente requieren más [RAM](ram.md), que obtendrás de muchas maneras.
Los scripts se pueden ejecutar en cualquier [servidor](servers.md) al que tengas acceso root, pero no todos los servidores que encuentres tendrán RAM utilizable.

## Cómo funcionan los scripts sin conexión

Al ser JavaScript real, Bitburner también contiene algunas peculiaridades y limitaciones.
Por esta razón, no es posible que los scripts de Bitburner se ejecuten de la misma manera en todo momento.
Sin embargo, seguirás ganando dinero y experiencia cuando Bitburner no esté en ejecución, aunque a un ritmo más lento.
Consulta [Cómo funcionan los scripts sin conexión](../programming/offlineandbonustime.md) para más detalles.

## Identificar un script

Muchos comandos y funciones se dirigen a otros scripts que se ejecutan en el mismo servidor o en uno diferente.
Por lo tanto, debe haber una forma de especificar qué script quieres afectar.

Una forma de identificar un script es mediante su PID único (Identificador de Proceso).
Un número de PID se devuelve desde `ns.run()`, `ns.exec()`, etc., y también se muestra en la salida de `ns.ps()`.

Una segunda forma de identificar scripts es por nombre de archivo, nombre de host **y** argumentos.
Sin embargo, probablemente ejecutarás varias copias de un script con los mismos argumentos, así que este método no es necesariamente **único** para un script.
En caso de múltiples coincidencias, la mayoría de las funciones devolverán una arbitraria (normalmente la más antigua).

Si buscas por nombre de archivo, los argumentos deben coincidir **exactamente**; tanto el orden como el [tipo](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof) de los argumentos que proporciones importan.

## Hacer referencia a otros scripts

Para hacer referencia a un archivo, las `funciones` requieren la ruta de archivo absoluta **completa**.
Por ejemplo:

```js
ns.run("/scripts/hacking/helpers.myHelperScripts.js");
ns.rm("/logs/myHackingLogs.txt");
ns.rm("thisIsAFileInTheRootDirectory.txt");
```

Una ruta de archivo completa **debe** comenzar con una barra inclinada (/) si ese archivo no está en el directorio raíz.
Para obtener detalles sobre las referencias en los comandos de terminal, consulta [Terminal](terminal.md).

## Argumentos de scripts

Al ejecutar un script, puedes usar [flags](../../../../../markdown/bitburner.ns.flags.md) y [argumentos](../../../../../markdown/bitburner.ns.args.md), a los que la lógica del script puede acceder y sobre los que puede actuar, lo que brinda flexibilidad en el diseño de tus scripts. Por ejemplo, te permite obtener resultados diferentes o atacar objetivos distintos sin reescribir tu código:

```text
$ run hack.js "harakiri-sushi"
$ run hack.js "silver-helix"
```

## Scripts con múltiples hilos

Un script se puede ejecutar con varios hilos, lo que denominamos "multithreading".
La ejecución multihilo afecta a cada llamada a los métodos `ns.hack()`, `ns.grow()` y `ns.weaken()`, multiplicando sus efectos por el número de hilos utilizados.
Por ejemplo, si un script ejecutado con 1 hilo puede hackear \$10,000, entonces ejecutar el mismo script con 5 hilos hackearía \$50,000.

[Nota: los scripts no se volverán realmente multihilo en el sentido del mundo real: JavaScript es un lenguaje de programación "de un solo hilo".]

Al ejecutar un script con "múltiples hilos", el coste total de [RAM](ram.md) se puede calcular simplemente multiplicando el coste de [RAM](ram.md) de una sola instancia de tu script por el número de hilos que usarás. [Consulta [`ns.getScriptRam()`](../../../../../markdown/bitburner.ns.getscriptram.md) o el comando de terminal `mem` que se detalla a continuación]

## Scripts infinitos

A veces puede ser necesario que un script nunca termine y siga realizando una tarea concreta.
En ese caso, querrás escribir tu script en un bucle infinito, como `while (true)`.

Sin embargo, si no tienes cuidado, esto puede hacer que tu juego se bloquee.
Si el código dentro del bucle no usa `await` durante algún tiempo, nunca dará tiempo a que otros scripts y al propio juego se procesen.

Para ayudarte a encontrar este posible error, se marcará cualquier bucle `while (true)` que no contenga ninguna declaración `await`.
Aparecerá una marca roja en el lado izquierdo del editor de scripts, indicándote el problema.

Si estás realmente seguro de que no es un descuido, puedes suprimir la advertencia usando el comentario `// @ignore-infinite` directamente encima del bucle.

## Trabajar con scripts en la Terminal

Aquí tienes algunos comandos de [terminal](terminal.md) que te resultarán útiles al trabajar con scripts:

**check [script] [args...]**

Imprime los registros del script especificado por el nombre y los argumentos en la [Terminal](terminal.md).
Recuerda que los scripts se identifican de forma única por sus argumentos además de por su nombre, y
los argumentos deben estar separados por un espacio.
Por ejemplo, si ejecutaste un script `foo.js` con el argumento `foodnstuff`, entonces para 'check'arlo debes añadir también `foodnstuff` como argumento del comando `check`:

```text
$ check foo.js foodnstuff
```

**free**

Muestra el uso y la disponibilidad actuales de [RAM](ram.md) del servidor actual

**kill [pid]** o **kill [script] [args...]**

Detiene un script que se está ejecutando con el PID especificado, o con el nombre de script y los argumentos.
Recuerda que los scripts se identifican por sus argumentos además de por su nombre, y
los argumentos deben estar separados por un espacio.
Por ejemplo, si ejecutaste un script `foo.js` con los argumentos `1` y `2`, simplemente escribir `kill foo.js` no funcionará.
En su lugar, usa:

```text
$ kill foo.js 1 2
```

**mem [script] [-t] [n]**

Comprueba cuánta [RAM](ram.md) necesita un script para ejecutarse con "n" hilos

```text
$ mem [scriptname] -t n
$ mem hack.js -t 500
```

**nano [script]**

Crea o edita un script.
El nombre de un script debe terminar con una extensión de script (.js, .jsx, .ts, .tsx). También puedes crear un archivo de texto con una extensión de texto (.txt, .json, .css).

**ps**

Muestra todos los scripts que se están ejecutando activamente en el [servidor](servers.md) actual

**rm [script]**

Elimina permanentemente un script del [servidor](servers.md). Solo se puede deshacer importando una partida guardada.

**run [script] [-t] [n] [args...]**

Ejecuta un script con n hilos y los argumentos especificados.
Cada argumento debe estar separado por un espacio.
Tanto el número de hilos como los argumentos son opcionales.
Si no se especifica ninguno, el script se ejecutará con un solo hilo y sin argumentos.

Ejemplos:

Ejecutar `foo.js` con un solo hilo y sin argumentos::

```text
$ run foo.js
```

Ejecutar `foo.js` con 10 hilos y sin argumentos:

```text
$ run foo.js -t 10
```

Ejecutar `foo.js` con un solo hilo y tres argumentos: `[foodnstuff, sigma-cosmetics, 10]`:

```text
$ run foo.js foodnstuff sigma-cosmetics 10
```

Ejecutar `foo.js` con 50 hilos y un solo argumento: `foodnstuff`:

```text
$ run foo.js -t 50 foodnstuff
```

**tail [pid]** o **tail [script] [args...]**

Muestra los registros del script especificado por el PID o por el nombre de archivo y los argumentos.
Recuerda que los scripts se identifican por sus argumentos además de por su nombre de archivo.
Por ejemplo, si ejecutaste un script `foo.js` con el argumento `foodnstuff`, para hacerle `tail` también debes añadir el argumento `foodnstuff` al comando `tail` así:

```text
$ tail foo.js foodnstuff
```

**top**

Muestra todos los scripts que se ejecutan en el servidor y su uso de [RAM](ram.md).

```text
$ top
```
