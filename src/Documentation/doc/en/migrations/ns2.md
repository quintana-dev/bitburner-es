# Guía de migración de "Netscript 2"

En versiones anteriores, el juego admitía dos formatos de script:

- Los archivos `.script` (también llamados a veces "Netscript 1" o "NS1") se ejecutan mediante un intérprete basado en una versión de JavaScript de 2009 (ES5).

- Los archivos `.js` (también llamados a veces "Netscript 2" o "NS2") son JavaScript nativo que el navegador web ejecuta directamente. Las características modernas de JavaScript que admite tu navegador son compatibles con los archivos `.js`, porque se ejecutan como JavaScript nativo.

El soporte para ejecutar archivos `.script` se eliminó en la versión 3.0.

## ¿Por qué tengo que cambiar algo?

Como todo el código ES5 sigue siendo JavaScript válido, puede que te preguntes por qué el código antiguo no funciona simplemente al renombrarlo a `.js`. En esta sección se explican algunas diferencias clave.

- **Método de acceso a la API**: en los archivos `.script`, la API del juego está disponible en el ámbito de nivel superior del archivo, como si estuviera en el ámbito global. En los archivos `.js`, la API del juego se pasa como argumento a la función `main` del script y no está disponible en el ámbito de nivel superior.
- **Diferencias de ejecución**: ejecutar un archivo `.script` comienza la ejecución del código en la parte superior del archivo. Ejecutar un archivo `.js` lanza la función `main` (pasando la API del juego como primer argumento, normalmente llamado `ns`).
- **Diferencias de tiempos**: en los archivos `.script`, la ejecución del código contiene retrasos automáticos entre cada declaración. En los archivos `.js`, el código se ejecuta de forma nativa, por lo que no hay retrasos integrados; cualquier retraso necesario debe añadirse manualmente.

## Pasos básicos para migrar un script

1. Envuelve todo el script dentro de una función main exportada, así:

```js
/** @param {NS} ns */
export async function main(ns) {
  // your code here
}
```

2. Añade `ns.` como prefijo a todas las funciones u objetos del juego (como `ns.hack()` o `ns.args`).
3. Si una función devuelve una `Promise`, necesitas poner la palabra clave `await` antes de ella (con el comentario JSDoc puedes pasar el cursor sobre la función para ver el tipo de retorno). Ten en cuenta que solo las funciones declaradas como `async` pueden usar `await`, y normalmente también deberías usar await en las llamadas a tus propias funciones `async`.
4. Como no hay retrasos forzados, un bucle infinito hará que el juego se bloquee si no se añade un retraso manualmente. Dichos bucles deberían usar `await` en una función (normalmente `ns.sleep()`) al menos una vez para evitarlo.
5. La palabra clave `var` rara vez se usa en JavaScript moderno para declarar variables. Se prefieren las palabras clave `let` o `const` (si la variable nunca se reasigna). Este cambio no es obligatorio.

## Ejemplo de migración

Original (`early-hacking-template.script`):

```js
var target = "n00dles";
var moneyThresh = getServerMaxMoney(target) * 0.9;
var securityThresh = getServerMinSecurityLevel(target) + 5;

while (true) {
  if (getServerSecurityLevel(target) > securityThresh) {
    weaken(target);
  } else if (getServerMoneyAvailable(target) < moneyThresh) {
    grow(target);
  } else {
    hack(target);
  }
}
```

Migrado (`early-hacking-template.js`):

```js
/** @param {NS} ns */
export async function main(ns) {
  const target = "n00dles";
  const moneyThresh = ns.getServerMaxMoney(target) * 0.9;
  const securityThresh = ns.getServerMinSecurityLevel(target) + 5;

  while (true) {
    if (ns.getServerSecurityLevel(target) > securityThresh) {
      await ns.weaken(target);
    } else if (ns.getServerMoneyAvailable(target) < moneyThresh) {
      await ns.grow(target);
    } else {
      await ns.hack(target);
    }
  }
}
```

## Problemas adicionales o casos límite

Para obtener ayuda adicional con la migración, únete al [servidor oficial de Discord](https://discord.gg/TFc3hKD).
