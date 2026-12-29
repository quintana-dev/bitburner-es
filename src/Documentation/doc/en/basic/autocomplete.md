# Autocompletado

La terminal de BitBurner ofrece autocompletado con tabulador, donde pulsar tab después de escribir un comando ofrece sugerencias para los argumentos a pasar. Puedes personalizar este comportamiento para tus scripts.

Esto depende de una función exportada llamada "autocomplete" que se coloca _fuera_ de main, en el ámbito base del script.

Esta función debe devolver un array, cuyo contenido forma las opciones de autocompletado.

Un ejemplo básico como script completo:

```javascript
/**
 * @param {AutocompleteData} data - context about the game, useful when autocompleting
 * @param {string[]} args - current arguments, not including "run script.js"
 * @returns {string[]} - the array of possible autocomplete options
 */
export function autocomplete(data, args) {
  return ["argument0", "argument1", "argument2"];
}

/** @param {NS} ns */
export function main(ns) {
  const args = ns.args;
  ns.tprint(args[0], args[1], args[2]);
}
```

Ejecutar este script desde la terminal como `run script.js` o `./script.js` y pulsar tab ofrecería "argument0", "argument1" y "argument2" como opciones de autocompletado.

## AutocompleteData

Para hacer esta función más útil, se proporciona a la función autocomplete un objeto [AutocompleteData](../../../../../markdown/bitburner.autocompletedata.md) que contiene información que normalmente se pasa como argumentos a los scripts, como nombres de servidores y nombres de archivos.

AutocompleteData es un objeto con las siguientes propiedades:

```javascript
  {
    command:    // The command being run, as seen on the terminal.
    enums:      // The ns.enums object with various in-game strings.
    filename:   // The name of the script file containing the autocomplete function.
    hostname:   // The name of the host server the script would be running on.
    processes:  // List of all processes running on the current server.
    servers:    // List of all servers in the game. Some servers are hidden until you satisfy their requirements. This array does not contain those servers if you do not satisfy their requirements.
    txts:       // List of all text files on the current server.
    scripts:    // List of all scripts on the current server.
    flags:      // A function similar to ns.flags(). Calling this function adds all the flags as autocomplete arguments.
  }
```

Aquí tienes un ejemplo más completo, que utiliza y devuelve información del objeto AutocompleteData.

```javascript
/**
 * @param {AutocompleteData} data - context about the game, useful when autocompleting
 * @param {string[]} args - current arguments, not including "run script.js"
 * @returns {string[]} - the array of possible autocomplete options
 */
export function autocomplete(data, args) {
  const scripts = data.scripts;
  const servers = data.servers;

  const gymTypesObject = data.enums.GymType; // The data.enums holds the enum information as objects.
  const gymTypes = Object.values(gymTypesObject); // We are only interested in the string values from the enums object.

  return [...scripts, ...servers, ...gymTypes]; // Offer a list of all servers, all scripts on the current server, and gym jobs ("str", "agi" etc) as autocomplete options.
}
```

## args

El array args también se pasa a la función autocomplete como segundo parámetro. Al igual que ns.args se pasa a `main` en los scripts normales, este array contiene los argumentos introducidos actualmente en la terminal.

Esto se puede usar para eliminar de las sugerencias de autocompletado los argumentos ya pasados.

Por ejemplo:

```javascript
/**
 * @param {AutocompleteData} data - context about the game, useful when autocompleting
 * @param {string[]} args - current arguments, not including "run script.js"
 * @returns {string[]} - the array of possible autocomplete options
 */
export function autocomplete(data, args) {
  const servers = data.servers;
  const serversWithArgsRemoved = servers.filter((server) => !args.includes(server));

  return serversWithArgsRemoved;
}
```

En ese ejemplo, escribir `run script.js` y pulsar tab sugeriría inicialmente todos los servidores para el autocompletado. Luego, si se añade "n00dles" a los argumentos y se vuelve a pulsar tab, "n00dles" ya no se sugeriría en llamadas posteriores al autocompletado.

## data.flags

Esta es una función que funciona de manera casi idéntica a `ns.flags()`. La única diferencia es que permite opciones desconocidas. Por ejemplo:

```js
export function autocomplete(data, args) {
  const parsedFlags = data.flags([["foo", true]]);
  return [];
}

/** @param {NS} ns */
export async function main(ns) {
  const parsedFlags = ns.flags([["foo", true]]);
}
```

Si escribes `run a.js --f` en la terminal y pulsas tab, `parsedFlags` en `autocomplete` es `{_: ["--f"], foo: true}`.

- `f` no está definido en el esquema, por lo que se añade a `_`.
- El comando no especifica `foo`, por lo que `foo` se establece en el valor predeterminado.

Si escribes `run a.js --f` en la terminal y pulsas enter, se lanzará un error:

```
ArgError: unknown or unexpected option: --f
```

Esto se debe a que `f` no está definido en el esquema y `ns.flags` no permite opciones desconocidas.

# Notas

- La función autocomplete del archivo se llama cada vez que se pulsa la tecla tab después de `run file.js` o `./file.js` en la terminal.
- La función autocomplete está separada de `main` y no recibe un contexto `ns` como parámetro. Esto significa que ningún comando de juego `ns` funcionará en las funciones de autocompletado.
- Si se devuelve un array de varios elementos, se muestran varias opciones. Si se devuelve un array de un solo elemento, ese elemento se rellena automáticamente en la terminal. Esto es útil para el argumento de ejecución "--tail", por ejemplo.
