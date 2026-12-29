# Mangas

Cuando VitaLife presentó su tecnología Persona Core que permitía a las personas digitalizar y transferir su conciencia a otros recipientes, los cuerpos humanos se convirtieron en nada más que "mangas" para la conciencia humana.
Esta tecnología pasó a conocerse como "tecnología de Mangas".

La tecnología de Mangas desbloquea dos características de juego diferentes:

- Mangas Duplicadas
- [Injerto](grafting.md)

La tecnología de Mangas se desbloquea en el [BitNode-10](bitnodes.md).

## Mangas Duplicadas

Las Mangas Duplicadas son Synthoids MK-V (androides sintéticos) en los que se ha copiado tu conciencia.
En otras palabras, estos Synthoids contienen un duplicado perfecto de tu mente.

Las Mangas Duplicadas son esencialmente clones que puedes usar para realizar acciones de tipo trabajo, como trabajar para una [Empresa](../basic/companies.md) / [Facción](../basic/factions.md) o cometer un [Crimen](../basic/crimes.md).
Cuando las mangas realizan estas tareas, ganarán dinero, experiencia y [Reputación](../basic/reputation.md).

Las mangas son individuos propios, lo que significa que cada una tiene su propia experiencia y estadísticas.

Cuando una manga gana experiencia, la gana para sí misma, para la conciencia original del jugador y para todas las demás mangas del jugador.

Las Mangas Duplicadas **no** se reinician al instalar [Aumentos](../basic/augmentations.md), pero sí se reinician al cambiar de [BitNodes](bitnodes.md).

## Obtener Mangas Duplicadas

Hay dos métodos para obtener Mangas Duplicadas:

- Destruye el [BitNode-10](bitnodes.md).
  Cada finalización te da una Manga Duplicada adicional.
- Compra Mangas Duplicadas a The Covenant.
  Esto solo está disponible en el [BitNode-10](bitnodes.md).
  Las mangas compradas de esta manera son **permanentes** (persisten a través de los [BitNodes](bitnodes.md)).
  Puedes comprar hasta 5 Mangas Duplicadas a The Covenant.

## Sincronización

La Sincronización es una medida de cómo está alineada tu conciencia con la de tus Mangas Duplicadas.
Es un valor numérico entre `1` y `100`, y afecta a cuánta experiencia se gana cuando la manga realiza una tarea.

La Sincronización se puede aumentar asignando mangas a la tarea `Synchronize`.

## Shock de la manga

El shock de la manga es una medida de cuánto trauma tiene la manga debido a haber sido colocada en un cuerpo nuevo.
Es un valor numérico entre `0` y `100`, donde `100` indica shock completo y `0` indica ningún shock.
El shock afecta a la cantidad de experiencia ganada por la manga.

El shock de la manga disminuye lentamente con el tiempo.
Puedes aumentar aún más la velocidad a la que disminuye asignando mangas a la tarea `Shock Recovery`.

Sea `X` la proporción de recuperación de la manga (calculada como `(100 - shock) / 100`) y `Y` la proporción de sincronización de la manga (calculada como `synchronize / 100`).
Cuando realizar una tarea te daría `A` de experiencia normalmente, la manga gana `A * X` de experiencia en su lugar.

La conciencia anfitriona original del jugador gana una fracción de la experiencia que ganó la manga, concretamente `A * X * Y`.

Las otras mangas también ganan la experiencia. Sin embargo, su propio shock afecta a esta ganancia.
Sea `Z` la proporción de recuperación de la manga receptora. Gana `A * X * Y * Z` de experiencia.

## Aumentos

Puedes comprar [Aumentos](../basic/augmentations.md) para tus Mangas Duplicadas.
Para hacerlo, el shock de la manga debe estar en `0`.
Cualquier [Aumento](../basic/augmentations.md) que esté disponible actualmente para ti a través de una facción también está disponible para tus Mangas Duplicadas.
Hay algunos [Aumentos](../basic/augmentations.md), como NeuroFlux Governor y los específicos de [Bladeburner](bladeburners.md), que no se pueden comprar para una Manga Duplicada.

Cuando compras un [Aumento](../basic/augmentations.md) para una Manga Duplicada, se instala al instante.
Cuando esto ocurre, las estadísticas de la manga se reinician al instante a 0, de forma similar a cuando instalas [Aumentos](../basic/augmentations.md) normalmente.

El coste de comprar un [Aumento](../basic/augmentations.md) para una Manga Duplicada **no** se ve afectado por cuántos [Aumentos](../basic/augmentations.md) hayas comprado para ti mismo, y viceversa.

## Memoria

La memoria de la manga determina cuál será la sincronización de una manga cuando se reinicie al cambiar de [BitNodes](bitnodes.md).
Por ejemplo, si una manga tiene una memoria de `10`, entonces cuando cambies de [BitNodes](bitnodes.md) su sincronización se establecerá inicialmente en `10`, en lugar de 1.

La memoria solo se puede aumentar comprando mejoras a The Covenant.
Al igual que la capacidad de comprar mangas adicionales, esto solo está disponible en el [BitNode-10](bitnodes.md).

La memoria es una estadística persistente, lo que significa que nunca se reinicia a `1`.
El valor máximo posible para la memoria de una manga es `100`.

Comprar memoria no tiene ningún efecto instantáneo sobre la sincronización: la memoria solo afecta a la sincronización inicial al entrar en un [BitNode](bitnodes.md).
