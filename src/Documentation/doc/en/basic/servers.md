# Servidores

En este juego, un servidor se refiere a una computadora a la que se puede conectar, acceder y manipular a través de la [Terminal](terminal.md).
Todos los servidores del juego están conectados entre sí para formar una gran red global.
Para aprender a navegar por esta red y conectarte a otros servidores, consulta la página de la [terminal](terminal.md).

## Estadísticas del servidor

Cada servidor tiene sus propias estadísticas, como la [RAM](ram.md), el nivel de hackeo requerido y el número de puertos necesarios para usar `NUKE` con éxito.

Quizás la propiedad más importante de un servidor a tener en cuenta es su [RAM](ram.md), que se refiere a cuánta memoria está disponible en esa máquina. La [RAM](ram.md) es importante porque se requiere para ejecutar [Scripts](scripts.md).
Más [RAM](ram.md) permite al usuario ejecutar [scripts](scripts.md) más potentes y complejos, así como ejecutar scripts con más hilos.

Los comandos de [Terminal](terminal.md) `free`, `scan-analyze` y `analyze` se pueden usar para comprobar cuánta [RAM](ram.md) tiene un servidor.

Algunos servidores tienen estadísticas aleatorizadas, como la [RAM](ram.md), el dinero máximo o el nivel de hackeo requerido.
Estas estadísticas se generan aleatoriamente a partir de un rango de valores.

## Identificar servidores

Un servidor se identifica por su nombre de host.
Un nombre de host es una etiqueta asignada a un servidor.
Un nombre de host normalmente te dará una idea general de qué es el servidor.
Por ejemplo, la empresa Nova Medical podría tener un servidor con el nombre de host `nova-med`.

Los nombres de host son únicos.
Esto significa que si un servidor tiene el nombre de host `some-server`, ningún otro servidor del juego puede tener ese nombre de host.

Hay muchas `funciones` y comandos de [terminal](terminal.md) en el juego que requerirán que apuntes a un servidor específico por su nombre de host.

## Servidores en la nube

El jugador comienza con un único servidor: su computadora local.
Este servidor tendrá el nombre de host `home`.
La computadora local del jugador es especial por varias razones:

- La [RAM](ram.md) de la computadora local se puede mejorar.
  Esto se puede hacer visitando ciertas ubicaciones en el [Mundo](world.md).
- La computadora local persiste a través de las instalaciones de [Aumentos](augmentations.md).
  Esto significa que no perderás ninguna mejora de [RAM](ram.md) ni [Scripts](scripts.md) en tu computadora local cuando instales [Aumentos](augmentations.md)
  (sin embargo, perderás programas y mensajes en tu computadora local).

El jugador también puede comprar acceso a servidores en la nube adicionales para su uso. Se trata de máquinas virtuales alojadas de forma remota a las que el jugador tiene acceso.
Esto se puede hacer visitando ciertas ubicaciones en el [Mundo](world.md), o se puede hacer automáticamente mediante un script usando la función `purchaseServer` en la [API de la nube](../../../../../markdown/bitburner.cloud.md).
La ventaja de los servidores en la nube es que, en términos de [RAM](ram.md), son más baratos que mejorar tu computadora local.
La desventaja es que se pierde el acceso a tus servidores en la nube cuando instalas [Aumentos](augmentations.md), y tendrás que comprar el acceso de nuevo.

## Servidores hackeables

La mayoría de los servidores que no son propiedad del jugador se pueden [hackear](hacking.md) para obtener dinero y experiencia.

Diferentes servidores tienen diferentes niveles de seguridad, pero también ofrecen diferentes recompensas al ser hackeados.

## Conexiones entre servidores

Los servidores están organizados en una estructura de árbol aleatoria.
La distancia desde la computadora local hasta cada servidor es fija, pero la ruta exacta hasta ellos se aleatoriza cuando instalas [aumentos](augmentations.md).
En general, cuanto más lejos esté un servidor de la computadora local, más altas son sus estadísticas.
