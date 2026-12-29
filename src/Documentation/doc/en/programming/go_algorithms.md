## Automatizar IPvGO

IPvGO es un minijuego estratégico de control de territorio accesible desde DefComm en New Tokyo o la CIA en Sector-12. Forma redes de routers en una cuadrícula para controlar el espacio abierto y ganar multiplicadores de estadísticas y favor, pero ¡asegúrate de que la facción contraria no rodee y destruya tu red!

Para las instrucciones básicas, ve a DefComm o a la CIA para acceder a la subred actual y revisa la sección "How to Play". Este documento se centra específicamente en crear scripts para automatizar la conquista de subredes, lo cual te resultará más aplicable después de haber jugado en algunas subredes.

Para ver la lista completa de todos los métodos de IPvGO, sus descripciones y documentación, puedes usar la [página de documentación de la API de IPvGO](../../../../../markdown/bitburner.go.md) del juego.

&nbsp;

#### Descripción general

Las reglas del Go, en esencia, son muy simples. Por eso se pueden usar para crear un script muy sencillo que recolecte automáticamente el poder de nodo de las subredes de IPvGO.

Este script se puede mejorar de forma iterativa, dándole gradualmente más herramientas y tipos de jugada que buscar, y volviéndose más consistente a la hora de reclamar territorio en la subred actual.

Este documento comienza con bastante detalle y código de ejemplo para que empieces, pero irá pasando a un diseño de algoritmo de más alto nivel y a pseudocódigo a medida que avance. Si te atascas al implementar alguna de estas ideas, no dudes en comentarlo en el [servidor oficial de Discord](https://discord.gg/TFc3hKD).

&nbsp;

### Esquema del script: Empezar con lo básico

&nbsp;

#### Comprobar la validez

La API `ns.go` proporciona una serie de herramientas útiles para entender el estado actual de la subred.

`ns.go.analysis.getValidMoves()` devuelve un array 2D de true/false, que indica si puedes colocar un router en la casilla actual.

Puedes comprobar si una jugada `x,y` dada es válida con una prueba como esta:

```js
const validMoves = ns.go.analysis.getValidMoves();

if (validMoves[x][y] === true) {
  // Do something
}
```

&nbsp;

#### Elegir una jugada aleatoria

El tipo de jugada más simple, y la opción por defecto si no se encuentra ninguna otra, es elegir una jugada válida aleatoria.

La cuadrícula `validMoves` se puede obtener usando `getValidMoves()` como se mencionó antes. `board` proviene de `ns.go.getBoardState()`, hablaremos de eso más adelante.

Sin embargo, sería un problema llenar cada uno de los nodos del tablero. Si las redes pierden contacto con algún nodo vacío, ¡serán destruidas! Así que deja algo de "espacio aéreo" excluyendo ciertas jugadas de las aleatorias que seleccionamos.

Una forma de hacerlo es excluir los nodos que tengan tanto la coordenada X par como la coordenada y par:

```js
/**
 * Choose one of the empty points on the board at random to play
 */
const getRandomMove = (board, validMoves) => {
  const moveOptions = [];
  const size = board[0].length;

  // Look through all the points on the board
  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      // Make sure the point is a valid move
      const isValidMove = validMoves[x][y] === true;
      // Leave some spaces to make it harder to capture our pieces.
      // We don't want to run out of empty node connections!
      const isNotReservedSpace = x % 2 === 1 || y % 2 === 1;

      if (isValidMove && isNotReservedSpace) {
        moveOptions.push([x, y]);
      }
    }
  }

  // Choose one of the found moves at random
  const randomIndex = Math.floor(Math.random() * moveOptions.length);
  return moveOptions[randomIndex] ?? [];
};
```

Esta idea también se puede mejorar para centrarse primero en un área o esquina específica, en lugar de repartirse por todo el tablero de inmediato.

&nbsp;

#### Jugar jugadas

Ahora que hay disponible un tipo de jugada simple, ¡se puede usar para jugar en la subred actual!

`await ns.go.makeMove(x, y)` se puede usar para jugar una jugada elegida `x,y`. Ten en cuenta que devuelve una `Promise`, lo que significa que debe usarse con `await`.

`await ns.go.passTurn()` se puede usar si no se encuentra ninguna jugada. Esto terminará la partida si la IA también pasa (o acaba de pasar).

Tanto `makeMove()` como `passTurn()`, al usar await, devuelven un objeto que te indica cuál es la respuesta de la IA y si la partida ha terminado.

```js
{
  // If the opponent moved or passed, or if the game is now over.
  type: "move" | "pass" | "gameOver";
  x: number | null; // Opponent move's x coord (if applicable)
  y: number | null; // Opponent move's y coord (if applicable)
}
```

&nbsp;

Cuando se usa junto con `getRandomMove()` implementado arriba, el marco del script está listo. A continuación hay un ejemplo de `main()` que implementa esto. Busca una nueva subred usando la interfaz, luego lanza el script en el que has estado trabajando y ¡míralo jugar!

```js
/** @param {NS} ns */
export async function main(ns) {
  let result, x, y;

  do {
    const board = ns.go.getBoardState();
    const validMoves = ns.go.analysis.getValidMoves();

    const [randX, randY] = getRandomMove(board, validMoves);
    // TODO: more move options

    // Choose a move from our options (currently just "random move")
    x = randX;
    y = randY;

    if (x === undefined) {
      // Pass turn if no moves are found
      result = await ns.go.passTurn();
    } else {
      // Play the selected move
      result = await ns.go.makeMove(x, y);
    }

    // Log opponent's next move, once it happens
    await ns.go.opponentNextTurn();

    await ns.sleep(200);

    // Keep looping as long as the opponent is playing moves
  } while (result?.type !== "gameOver");

  // TODO: add a loop to keep playing
  // TODO: reset board, e.g. `ns.go.resetBoardState("Netburners", 7)`
}
```

&nbsp;

### Añadir jugadas de expansión de red

Jugar solo jugadas aleatorias no es muy efectivo. El siguiente paso es usar el estado del tablero para intentar conquistar territorio.

`ns.go.getBoardState()` devuelve una cuadrícula simple que representa cómo se ve el tablero actual. Los routers del jugador se marcan con `X` y los del oponente con `O`.

Ejemplo de estado de tablero de 5x5, con varias redes para cada jugador:

```angularjs
[  "XX.O.",
   "X..OO",
   ".XO..",
   "XXO..",
   ".XOO.", ]
```

El estado del tablero se puede usar para examinar todos los nodos que tocan un punto dado, mirando un par de coordenadas adyacente.

Por ejemplo, el punto al 'norte' del punto actual `x, y` se puede obtener con `board[x + 1]?.[y]`. Si es un router aliado, tendrá el valor `"X"`. (Será undefined si `x,y` está en el borde norte de la subred)

Esa información se puede usar para tomar decisiones sobre dónde colocar routers.

Para expandir el área controlada por las redes del jugador, conectarse a routers aliados (cuando sea posible) es una jugada fuerte. Esto se puede hacer con una implementación muy similar a `getRandomMove()`, con la comprobación adicional de buscar un router aliado vecino. Para cada punto del tablero:

```text
Detect expansion moves:
   For each point on the board:
      * If the empty point is a valid move, and
      * If the point is not an open space reserved to protect the network [see getRandomMove()], and
      * If a point to the north, south, east, or west is a friendly router

      Then, the move will expand an existing network
```

Cuando sea posible, se debe usar una jugada de expansión como esta antes que una jugada aleatoria. Cuando no se pueda encontrar ninguna de las dos, pasa el turno.

Esta idea se puede mejorar: se pueden omitir los espacios reservados si los nodos están en redes distintas. Consulta `ns.go.analysis.getChains()`

Después de implementar esto, el script obtendrá consistentemente puntos en la subred contra la mayoría de los oponentes (al menos en los tableros más grandes), y a veces incluso tendrá suerte y ganará contra las facciones más fáciles.

&nbsp;

#### Próximos pasos

Todavía hay mucho que podemos hacer para mejorar el script. Por un lado, actualmente solo juega una partida y ¡debe reiniciarse cada vez! Además, aún no restablece la subred al completar la partida.

Además, el script solo conoce unos pocos tipos de jugadas y aún no sabe cómo capturar o defender redes.

&nbsp;

#### Eliminar scripts duplicados

Como solo hay una subred activa a la vez, no quieres tener varias copias de tus scripts ejecutándose y compitiendo entre sí. Puede ser útil eliminar cualquier otro script con el mismo nombre que tu script de IPvGO al iniciarse. Esto se puede hacer usando `ns.getRunningScript()` para obtener los detalles del script y `ns.kill()` para eliminar copias antiguas del script.

&nbsp;

### Opción de jugada: Capturar las redes del oponente

Si la red de la facción contraria está reducida a su último puerto abierto, colocar un router en ese nodo vacío capturará y destruirá toda la red.

Para averiguar qué redes corren peligro de ser capturadas, `ns.go.analysis.getLiberties()` muestra cuántos nodos vacíos / puertos abiertos tiene cada red. Al igual que con `getBoardState()` y `getValidMoves()`, el número de libertades (puertos abiertos) de la red de un punto dado se puede obtener mediante sus coordenadas `[x][y]` en la cuadrícula devuelta por `getLiberties()`

```text
Detect moves to capture the opponent's routers:
   For each point on the board:
      * If the empty point is a valid move, and
      * If a point to the north, south, east, or west is a router with exactly 1 liberty [via its coordinates in getLiberties()], and
      * That point is controlled by the opponent [it is a "O" via getBoardState()]

      Then, playing that move will capture the opponent's network.
```

&nbsp;

### Opción de jugada: Defender tus redes de la captura

`getLiberties()` también se puede usar para detectar tus propias redes que corren peligro de ser capturadas y buscar jugadas para intentar salvarla.

```text
Detect moves to defend a threatened network:
   For each point on the board:
      * If the empty point is a valid move, and
      * If a point to the north, south, east, or west is a router with exactly 1 liberty [via its coordinates in getLiberties()], and
      * That point is controlled by the player [it is a "X" via getBoardState()]

      Then, that network is in danger of being captured.


   To detect if that network can be saved:

   * Ensure the new move will not immediately allow the opponent to capture:
      * That empty point ALSO has two or more empty points adjacent to it [a "." via getBoardState()], OR
      * That empty point has a friendly network adjacent to it, and that network has 3 or more liberties [via getLiberties()]

      Then, playing that move will prevent your network from being captured (at least for a turn or two)
```

&nbsp;

### Opción de jugada: Asfixiar las redes del oponente

En algunos casos, la red de un oponente no se puede capturar TODAVÍA, pero colocando routers a su alrededor, la red se puede capturar en una jugada futura. (O al menos fuerzas al oponente a gastar jugadas defendiendo su red.)

Hay muchas formas de enfocar esto, pero la más simple es buscar cualquier red contraria con las menores libertades restantes (idealmente 2) y encontrar un punto seguro para colocar un router que la toque.

Para asegurarte de que la jugada no sea recapturada de inmediato, comprueba que el punto donde juegas tenga dos nodos vacíos adyacentes o que toque una red aliada con tres o más libertades. (Esto es lo mismo que la comprobación de la jugada para defender una cadena aliada.)

&nbsp;

### Opción de jugada: Expandir las conexiones de tus redes a nodos vacíos

Cuantos más nodos vacíos toca una red, más fuerte es y más territorio influye. Por tanto, colocar routers que toquen una red aliada y también el mayor número posible de nodos abiertos suele ser una jugada fuerte.

Esto es similar a la lógica para defender tus redes de una captura inmediata. Busca una red aliada con los menores puertos abiertos y encuentra un nodo vacío adyacente a ella que toque varios otros nodos vacíos.

&nbsp;

### Opción de jugada: Rodear espacio para controlar nodos vacíos

Una parte clave de la estrategia del Go es rodear completamente grupos de nodos vacíos. Los ejemplos al principio de este documento simplemente omiten ciertos nodos y esperan que sigan vacíos, pero esto se puede hacer de formas mucho mejores.

Como enfoque simple, busca jugadas posibles que sean:

- adyacentes a dos nodos vacíos separados (áreas abiertas que dividirá)
- adyacentes a una pieza aliada y al borde del tablero (o a una segunda pieza aliada de una cadena distinta a la primera)

Esto encontrará jugadas que conectan tus cadenas entre sí, o que conectan con el borde del tablero, y que dividen el espacio vacío en el proceso. Esto te permite controlar espacio, lo que hace más difícil capturar tus cadenas.

&nbsp;

### Elegir una buena opción de jugada

Tener varias jugadas plausibles entre las que elegir es útil, pero elegir la opción correcta es importante para hacer un script de Go fuerte. En algunos casos, si hay disponible un tipo de jugada, casi siempre merece la pena jugarla (como defender tu red de una captura inmediata o capturar una red enemiga vulnerable).

Cada una de las facciones de IPvGO tiene algunas jugadas que casi siempre elegirá (The Black Hand siempre capturará si puede, por ejemplo). Crear una lista simple priorizada es un buen comienzo para competir con estos scripts. ¡Experimenta para ver qué funciona mejor!

Sin embargo, esta idea se puede mejorar incluyendo información como el tamaño de la red que está amenazada o que es vulnerable a ser capturada. Probablemente merezca la pena sacrificar un router a cambio de capturar una gran red enemiga, por ejemplo. Añadir dos nuevos puertos abiertos a una red grande es útil, pero limitar la red de un oponente a un puerto abierto podría ser mejor.

&nbsp;

### Otros tipos de opciones de jugada

**Prepararse para invadir al oponente**

Las áreas vacías completamente rodeadas y controladas por un solo jugador se pueden ver mediante `ns.go.analysis.getControlledEmptyNodes()`. Sin embargo, el hecho de que el área esté actualmente controlada por el oponente no significa que no se pueda atacar. Empieza rodeando la red de un oponente desde fuera; luego se puede capturar atacando el espacio que rodea y controla. (Ten en cuenta que esto solo funciona en redes que tienen un único espacio interior vacío: si tienen varios puntos interiores vacíos, la regla del suicidio te impide llenar cualquiera de ellos)

**Envolver espacio vacío**

El script inicial usa una lógica muy simple para dejar nodos vacíos abiertos dentro de sus redes (simplemente excluyendo los puntos con `x % 2 === 0 && y % 2 === 0`). Sin embargo, es muy fuerte buscar formas de rodear activamente el espacio vacío.

Busca jugadas que conecten una red con el borde del tablero y toquen un nodo vacío, o busca jugadas que conecten dos redes y toquen un nodo vacío. O busca una jugada que toque una red aliada y separe una cadena de nodos vacíos.

**Saltos y movimientos de caballo**

Las facciones actualmente solo miran, en la mayoría de los casos, jugadas directamente conectadas a redes aliadas o enemigas. Sin embargo, especialmente en el tablero más grande, jugar un router a unas casillas de distancia de una línea/red existente permite al jugador influir en más territorio, en comparación con jugadas más lentas que conectan un nodo adyacente a la vez. Considera saltarte un nodo o dos, o jugar en diagonal, o combinarlos para hacer saltos en forma de L (como el movimiento de un caballo en ajedrez).

**Coincidencia de patrones**

Hay muchas formas fuertes en Go que vale la pena intentar recrear. Las facciones buscan formas de colarse en diagonal entre las redes de los jugadores y separarlas. También buscan formas de envolver routers contrarios aislados. Considera hacer una pequeña biblioteca de formas fuertes y luego buscar coincidencias en el tablero (o sus rotaciones o reflejos). Las formas exactas requerirán algo de investigación sobre Go, pero hay mucha buena documentación en línea sobre esta idea.

**Crear "ojos"**

Si una sola red encierra por completo dos nodos vacíos distintos y desconectados entre sí, nunca se puede tomar. (Si solo tuviera un espacio interior, el oponente podría eventualmente rodearlo y luego llenarlo para capturar la red. Sin embargo, si hay dos, la regla del suicidio le impide llenar cualquiera de los dos espacios interiores vacíos). Detectar jugadas que formen figuras en forma de 8, o que dividan una cadena de nodos vacíos rodeada en dos más pequeñas, es muy fuerte.

Además, si el oponente solo tiene una jugada de ese tipo, jugar allí primero para bloquearla suele ser extremadamente disruptivo y puede incluso llevar a que capturen su red.

&nbsp;

Una inmersión más profunda en esta idea implicará crear tu propio código para identificar cadenas de piezas (y nodos vacíos continuos).

- Encuentra todas las jugadas que dividan el espacio vacío y conecten dos cadenas o una cadena y el borde, como en la idea de 'rodear espacio vacío' anterior
- Aplica la jugada en un tablero de muestra en memoria, una a la vez
- Identifica todas las cadenas y grupos continuos de nodos vacíos en el tablero resultante, y qué color de piezas rodea los nuevos grupos de nodos vacíos
- Prioriza la jugada que deje más grupos de nodos vacíos completamente rodeados por tu color de jugador.
- Como alternativa, cuenta cuántos grupos de nodos vacíos toca cada cadena aliada y prioriza las jugadas que creen un segundo de estos "ojos" para las cadenas aliadas
