# La red Darkweb

Riqueza fácil... aumentos secretos... El canto de sirena de la llamada "dark net" ha resonado en rumores durante años. Adentrarse en las partes inexploradas y secretas de internet trae consigo la promesa de libertad frente a la autoridad opresiva y la vigilancia.

Sin embargo, dejar atrás internet y recurrir a la dark web conlleva sus riesgos... y recompensas potenciales. Una persona con los conocimientos adecuados (y suficiente encanto para sobrevivir solo con su ingenio) puede encontrar su camino hacia computadoras poco seguras en esa red no regulada. Una persona como tú, quizás.

Para ver la documentación completa de NS de la API, puedes ir a la [página de documentación de la API](../../../../../markdown/bitburner.darknet.md).

### Estructura de la red

A diferencia de la red tradicional de BitBurner, la darknet cambia constantemente. Los servidores a veces pueden reiniciarse, cambiar sus conexiones con otros servidores o incluso desconectarse indefinidamente. La red tampoco es un árbol simple: contiene bucles de conexiones, retrocesos e islas desconectadas de servidores por explorar.

Debido a la inestabilidad de la darknet, la comunicación a larga distancia suele ser difícil o imposible. Los servidores de la darknet no son accesibles libremente desde cualquier lugar. Por lo general, solo se puede interactuar con ellos o modificarlos si tu script se ejecuta en un servidor cercano conectado directamente. Esto significa que necesitarás encontrar una forma de crear desplegadores o sondas que puedan recorrer la red y duplicarse.

En algunos casos, ¡la única forma de llegar a partes más profundas de la red es engancharse a un servidor cuando se mueve a otra ubicación!

**Para acceder a la darknet, necesitarás comprar `DarkscapeNavigator.exe`**. Esto se puede hacer con el comando `buy` en la terminal después de comprar un router Tor. También hay una ubicación en Chongqing donde puedes comprar el acceso.

### TL;DR: Resumen ejecutivo de la API de darknet

**Al final de este documento hay un script de inicio de ejemplo para ver algunos de estos métodos de la API en acción.**

- `dnet.getServerDetails(hostname)` te dice la pista y el formato de la contraseña de un servidor, y si el servidor está sin conexión o conectado al servidor actual.
- `ns.dnet.probe()` te permite encontrar servidores de darknet conectados directamente a tu servidor actual. Úsalo para encontrar objetivos que crackear y copiar tu script en ellos.
- `await ns.dnet.authenticate(hostname, password)` te permite probar contraseñas para servidores conectados directamente al servidor de tu script. Si aciertas, obtienes acceso de administrador y puedes usar `exec` y `scp` para mover scripts a ese servidor.
- Algunos servidores requieren comentarios interactivos para adivinar su contraseña. Usa `await ns.dnet.heartbleed(hostname)` para revisar los registros de ese servidor y obtener pistas después de intentar una contraseña.
- `ns.dnet.connectToSession(hostName, password)` te permite usar una contraseña que ya conoces para iniciar sesión en un servidor de darknet a distancia. Esto es necesario para hacer scp de archivos allí.
- Algunos servidores tendrán parte de su RAM máxima bloqueada. Usa `ns.dnet.memoryReallocation()` para liberarla.
- Algunos servidores tienen valiosos archivos .cache que puedes abrir con `ns.dnet.openCache(fileName)`.
- Los servidores de darknet te permiten ejecutar `ns.dnet.phishingAttack()` para obtener dinero o archivos .cache según tu carisma y tu estadística de éxito en crímenes.
- Usar `ns.dnet.setStasisLink()` bloqueará el servidor actual en estasis. Esto evita que se mueva o se desconecte, y también permite obtener una sesión en el servidor a distancia, como hace el backdoor.
- `ns.dnet.induceServerMigration()` se puede usar para apuntar a un servidor conectado y, cuando se usa lo suficiente, lo obligará a moverse a una nueva ubicación en la darknet.
- `ns.dnet.promoteStock()` aumenta la volatilidad de la acción objetivo mediante propaganda, lo que puede aumentar las ganancias potenciales de negociarla.

### Glosario de términos

**Autenticado**: cuando un script llama a dnet.authenticate con la contraseña correcta, ocurren dos cosas. En primer lugar, se te dan derechos de administrador sobre el servidor (lo mismo que nukear). En segundo lugar, el script que llamó a authenticate obtiene una sesión con el servidor objetivo. Se requiere una sesión en el servidor objetivo para algunos métodos de la API de dnet.

**Sesión**: un script necesita una sesión en un servidor de darknet para poder hacer scp o exec apuntando a ese servidor. Un script obtiene una sesión después de llamar a `dnet.authenticate` con la contraseña correcta. Los scripts también pueden obtener una sesión llamando a `dnet.connectToSession` (una API síncrona con bajo coste de RAM) después de que cualquier script se haya autenticado con éxito en ese servidor al menos una vez. Ten en cuenta que las sesiones son por pid (instancia en ejecución de un script): cada script necesita obtener individualmente una sesión con un servidor de darknet específico para poder hacer exec o scp a ese servidor.

**Conectado**: cada servidor de la red tiene otros servidores específicos a los que está enlazado. Estos son los enlaces que se ven en la interfaz, los servidores que aparecen al usar "scan" en la terminal o los que se pueden ver llamando a dnet.probe. Este tipo de conexión directa es necesaria para la mayoría de los métodos de la API de dnet. ns.exec requiere una conexión directa, un backdoor o un enlace de estasis (que también instala un backdoor) para apuntar a un servidor de darknet.

**Sin conexión**: a veces los servidores de darknet se desconectan. En efecto, el servidor se elimina y todos los scripts en ejecución que estaban en él se detienen. Con el tiempo, un servidor con el mismo nombre puede volver a conectarse, pero tendrá una contraseña diferente y estará completamente limpio y sin scripts. Usar una llamada a la API que apunte a un servidor sin conexión producirá una respuesta predeterminada/fallida en lugar de la excepción que normalmente se obtiene con servidores inexistentes. Ten cuidado con esto, ya que la lista de servidores sin conexión se borra al prestigiar y al recargar el juego.

### Consideraciones de diseño de scripts para darknet

Mientras diseñas tus scripts de darknet, aquí tienes algunas ideas para tener en cuenta al decidir tu enfoque.

#### La darknet es inestable, y a veces los scripts se detienen o los servidores desaparecen.

- ¿Cómo se pueden conservar las contraseñas para que no se pierdan si el script que las contiene se detiene?
- ¿Cómo puedes vigilar los servidores vecinos que se han reiniciado?
- ¿Cómo puedes recuperarte si se detienen muchos o todos los scripts en ejecución?

#### La darknet es una red enredada que no puedes recorrer fácilmente de forma remota.

- ¿Cómo puedes encontrar una ruta a un servidor para conectarte allí mediante la terminal?
- ¿Cómo actualizas tus scripts cuando se crea una nueva versión de ellos?
- ¿Cómo llevas scripts a partes de la red que no están conectadas a las áreas donde estás?

#### Hay mucha RAM en la darknet, pero es más difícil de acceder que en la red estándar.

- ¿Cuál es el mejor uso de toda esa RAM?
- ¿Cómo coordinas los scripts que usan esa RAM cuando cambia la situación?

#### La darknet es un tesoro de datos, si sabes dónde mirar.

- Algunos archivos de datos en servidores de darknet tienen información de autenticación.
- A veces un servidor se autentica en otro servidor, y esas credenciales serán visibles en los registros del servidor o en los paquetes activos.
- Hay listas de contraseñas de uso común que se pueden encontrar en algunos archivos de datos.

### Navegar por la Dark Net con dnet.probe

Los servidores de darknet, en un intento de ocultarse del escrutinio oficial, no aparecen al usar ns.scan. (¡De ahí le viene el nombre a la "dark net"!) Para encontrarlos, primero necesitarás comprar la herramienta `DarkscapeNavigator.exe` usando el comando `buy` en la terminal, con un router TOR. Esto da acceso a la API `ns.dnet`. Luego, puedes usar `ns.dnet.probe()` para ver una lista de servidores de darknet conectados al servidor actual. Ten en cuenta que probe no funciona a distancia: no puede apuntar a servidores distantes como sí puede hacer scan(). Para explorar la dark, necesitarás colocar tus scripts en ella, un servidor a la vez.

```js
const nearbyDarknetServers = ns.dnet.probe();
for (const hostname of nearbyDarknetServers) {
  /* do something with each server here */
}
```

### Obtener acceso al servidor

Los servidores de darknet no se pueden abrir simplemente con unos cuantos abrepuertos que puedas comprar en cualquier tienda. En su lugar, debes encontrar una forma de descifrar la contraseña de cada uno para ejecutar scripts en él y pasar a través de él. Afortunadamente, los registros de cada servidor dan algunas pistas y comentarios mientras intentas adivinar la contraseña, y descubrirás que modelos similares de computadora tienen vulnerabilidades similares. Si no estás seguro de cómo adivinar los códigos de autenticación de un servidor, busca notas en servidores de darknet que ya hayas desbloqueado; pueden tener pistas sobre cómo resolver algunos de los acertijos (y a veces otros archivos de datos útiles también.)

### Crackear servidores con dnet.authenticate y dnet.heartbleed

Los servidores de darknet requieren una contraseña para interactuar con ellos. Para empezar, usa `dnet.getServerDetails` para conocer información crítica de un servidor. Te dará una pista de la contraseña y te dirá si el servidor sigue en línea.

Puedes usar `await ns.dnet.authenticate` para comprobar si una contraseña adivinada es correcta. (¡Recuerda usar await! Las solicitudes de red llevan tiempo). Cuanto más alto sea tu carisma, más rápido podrás convencer con palabras a la seguridad de estos servidores vulnerables. Usar más hilos también acelera este proceso. Puede ser más rápido dividir el trabajo entre varios scripts, si puedes coordinarlos. (Ten en cuenta que **`dnet.authenticate` solo puede apuntar a servidores cercanos conectados**. Puedes verificar si un servidor está conectado al actual usando `dnet.probe` o `dnet.getServerDetails`.)

```js
const details = ns.dnet.getServerDetails(hostname);
if (!details.isConnectedToCurrentServer || !details.isOnline) {
  /* If the server isn't connected or is offline, we can't authenticate */
  return false;
}

if (details.modelId === "ZeroLogon") {
  /* Try to guess the password, based on the model ID and static password hint */
  ns.print(details.passwordHint);
}
```

Cuando intentas encontrar la contraseña, puedes extraer los registros del servidor usando el exploit `await ns.dnet.heartbleed`. Esto extraerá los registros más recientes del servidor objetivo, lo que en algunos casos te permite ver pistas adicionales o señales de por qué el último intento de contraseña no fue correcto. Además de tus intentos de autenticación, el propio tráfico del servidor también registrará algunos registros. Suelen ser inútiles, pero a veces tienen pistas interesantes o incluso ¡las contraseñas de otros servidores! (estos son los mismos registros que puedes ver en la interfaz de Darknet cuando haces clic en un servidor.)

Una vez que ejecutas con éxito `dnet.authenticate` con la contraseña correcta, obtienes derechos de administrador sobre el servidor (similar a lo que hace NUKE.EXE). También da a tus scripts una sesión con ese servidor, para que puedas editar ese servidor con `scp` y `exec`.

Una vez que averigües la contraseña correcta, la querrás más adelante (para que otros scripts puedan conectarse, o en caso de que el servidor se reinicie y necesites iniciar tus scripts de nuevo). Asegúrate de guardar la contraseña en algún lugar duradero, para que no se pierda si tu script se detiene más adelante.

```js
const result = await ns.dnet.authenticate(hostname, passwordToAttempt);
if (result.success === false) {
  const recentLogResult = await ns.dnet.heartbleed(server, { peek: true });
  ns.print(recentLogResult.logs);
}
```

### Modificar servidores con ns.exec y ns.scp

Los servidores de darknet están protegidos por contraseña. Esto significa que necesitarás obtener una sesión para obtener derechos de administrador, o para hacer `scp` de archivos en ellos o `exec` de scripts en ellos. Encontrar con éxito una contraseña con `dnet.authenticate` concederá automáticamente una sesión al script que ejecutó el comando.

Una vez que te has autenticado, otros scripts pueden conectarse a ese mismo servidor usando `dnet.connectToSession` y la contraseña del servidor. Esto es síncrono y se puede hacer a cualquier distancia, lo que significa que no tienes que esperar a una llamada de authenticate.

Las transferencias de archivos `scp` se pueden realizar a cualquier distancia una vez que hayas establecido una sesión. Sin embargo, `exec` también requiere que el script se ejecute desde un servidor adyacente y conectado al servidor objetivo, o que haya un backdoor o un enlace de estasis en el servidor objetivo. Puedes identificar las conexiones directas usando `probe` o `getServerDetails`.

```js
// the darknet server in "hostname" must be either backdoored, stasis linked, or directly connected to the server this script is running on
// to allow exec calls from the current server
if (ns.dnet.getServerDetails(hostname).isConnectedToCurrentServer) {
  ns.dnet.connectToSession(hostname, previouslyDiscoveredPassword);
  ns.scp("my_script.js", hostname);
  ns.exec("my_script.js", hostname, {
    preventDuplicates: true, // This prevents running multiple copies of this script, if there is already one on that server
  });
}
```

### Saquear servidores con dnet.openCache y dnet.phishingAttack

A veces encontrarás datos valiosos en archivos .cache en servidores que desbloqueas. Pueden contener dinero o experiencia, programas o incluso claves de acceso a la bolsa de valores. Se pueden abrir con `run` desde la terminal, o con `dnet.openCache` desde un script en ese servidor. Puedes usar `ns.ls(ns.getHostname(), '.cache')` para identificar si existe algún archivo .cache en el servidor actual.

Una vez que tienes acceso a un servidor de darknet, puedes empezar a usarlo para tus propios fines. Una opción es ejecutar `dnet.phishingAttack()` para aumentar tus niveles de carisma e intentar estafar dinero a los gerentes intermedios menos expertos en tecnología que haya por ahí. ¡De vez en cuando incluso conseguirás extraer archivos de datos .cache del intento!

### Liberar más RAM con dnet.memoryReallocation

Los servidores de darknet pertenecen a alguien, y a menudo ya están haciendo cosas en ellos. Cuando te autenticas por primera vez en algunos de estos servidores, una parte de la RAM estará "en uso" para los fines (claramente derrochadores) del propietario, y necesita ser... liberada. Puedes liberar completamente esa RAM para ti usando llamadas repetidas a `dnet.memoryReallocation`. Normalmente encontrarás valiosos archivos .cache abandonados después de que se limpie toda la RAM.

### Estabilizar un servidor con dnet.setStasisLink

Los servidores de la darknet son notoriamente poco fiables. Pueden reiniciarse o desconectarse, deteniendo todos los scripts en ejecución que contienen. También pueden alejarse del área en la que estás trabajando. Para combatir este problema, tienes un número limitado de "enlaces de estasis" disponibles, que se pueden aplicar (o quitar) al servidor actual usando `dnet.setStasisLink`. Colocar un enlace de estasis en un servidor te permite usar `dnet.connectToSession` y `exec`, y hacer `connect` a él desde la terminal, desde cualquier distancia.

Puedes ver los servidores actualmente enlazados en estasis con `dnet.getStasisLinkedServers` y ver el límite actual usando `dnet.getStasisLinkLimit`.

### Mover servidores con dnet.induceServerMigration

Algunas partes de la darknet están desconectadas de otras, dejando "brechas de aire". Estas solo se pueden cruzar montándose en un servidor mientras se mueve. Esperar a un movimiento conveniente puede ser inconsistente, pero puedes acelerarlo.

Llamar repetidamente a `dnet.induceServerMigration` acumula carga en el servidor objetivo, eventualmente obligándolo a moverse. (A menudo se moverá más profundamente en la red, pero la dirección del movimiento no está garantizada.) `dnet.induceServerMigration` solo puede apuntar a servidores conectados directamente al servidor actual del script, pero el efecto se acumula si varios servidores apuntan todos al mismo.

### Aumentar la volatilidad de las acciones con dnet.promoteStock

La volatilidad de una acción es lo que determina cuánto puede aumentar o disminuir el precio en cada actualización de la bolsa de valores. Llamar repetidamente a `dnet.promoteStock` te permite apuntar a una acción y aumentar enormemente esta volatilidad. Esto no cambia su pronóstico como lo hace usar las opciones de acciones en hack() o grow(): la acción seguirá en la misma trayectoria general alcista o bajista. Sin embargo, el uso cuidadoso de `dnet.promoteStock` en acciones clave que posees (o quieres comprar, o sobre las que tienes opciones) puede aumentar tus ganancias de la bolsa de valores.

## Script de ejemplo

### **Advertencia: DETENTE AQUÍ SI QUIERES EMPEZAR TU CÓDIGO COMPLETAMENTE DESDE CERO.**

(o no te detengas aquí, depende de ti :)

(esto es para ayudarte a empezar rápidamente; puedes decidir si quieres usarlo o no)

(al mirar esto con tus propios ojos, consientes aprender conocimiento totalmente no prohibido)

Este es un script simple autorreplicante que demuestra cómo se puede usar la API de darknet.

Necesita muchas mejoras y actualmente solo funciona en un tipo de modelo. Consulta los `// TODO` en el código para ver sugerencias e ideas.

```js
/** @param {NS} ns */
export async function main(ns) {
  while (true) {
    // Get a list of all darknet hostnames directly connected to the current server
    const nearbyServers = ns.dnet.probe();

    // Attempt to authenticate with each of the nearby servers, and spread this script to them
    for (const hostname of nearbyServers) {
      const authenticationSuccessful = await serverSolver(ns, hostname);
      if (!authenticationSuccessful) {
        continue; // If we failed to auth, just move on to the next server
      }

      // If we have successfully authenticated, we can now copy and run this script on the target server
      ns.scp(ns.getScriptName(), hostname);
      ns.exec(ns.getScriptName(), hostname, {
        preventDuplicates: true, // This prevents running multiple copies of this script
      });
    }

    // TODO: free up blocked ram on this server using ns.dnet.memoryReallocation

    // TODO: look for .cache files on this server and open them with ns.dnet.openCache

    // TODO: take advantage of the extra ram on darknet servers to run ns.dnet.phishingAttack calls for money

    await ns.sleep(5000);
  }
}

/** Attempts to authenticate with the specified server using the Darknet API.
 * @param {NS} ns
 * @param {string} hostname - the name of the server to attempt to authorize on
 */
export const serverSolver = async (ns, hostname) => {
  // Get key info about the server, so we know what kind it is and how to authenticate with it
  const details = ns.dnet.getServerDetails(hostname);
  if (!details.isConnectedToCurrentServer || !details.isOnline) {
    // If the server isn't connected or is offline, we can't authenticate
    return false;
  }
  // If you are already authenticated to that server with this script, you don't need to do it again
  if (details.hasSession) {
    return true;
  }

  switch (details.modelId) {
    case "ZeroLogon":
      return authenticateWithNoPassword(ns, hostname);

    // TODO: handle other models of darknet servers here

    // TODO: get recent server logs with `await ns.dnet.heartbleed(hostname)` for more detailed logging on failed auth attempts

    default:
      ns.tprint(`Unrecognized modelId: ${details.modelId}`);
      return false;
  }
};

/** Authenticates on 'ZeroLogon' type servers, which always have an empty password.
 *  @param {NS} ns
 *  @param {string} hostname - the name of the server to attempt to authorize on
 */
const authenticateWithNoPassword = async (ns, hostname) => {
  const result = await ns.dnet.authenticate(hostname, "");
  // TODO: store discovered passwords somewhere safe, in case we need them later
  return result.success;
};

/** This lets you tab-complete putting "--tail" on the run command so you can see the script logs as it runs, if you want
 *  If you add support to the script to take other arguments, you can add them here as well for convenience
 *  @param {AutocompleteData} data */
export function autocomplete(data) {
  return ["--tail"];
}
```
