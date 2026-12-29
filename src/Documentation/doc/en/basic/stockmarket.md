# Bolsa de Valores

La Bolsa de Valores se refiere a la Bolsa de Valores Mundial (WSE), a través de la cual puedes comprar y vender acciones para ganar dinero.

La WSE se encuentra en la pestaña `City` y es accesible en todas las ciudades.

## Fundamentos

La Bolsa de Valores no es tan simple como "comprar a precio X y vender a precio Y".
A continuación se presentan varios conceptos fundamentales que necesitas entender sobre la bolsa de valores.

Para quienes tengan experiencia en finanzas/trading/inversión, ten en cuenta que la bolsa de valores del juego no funciona exactamente como en el mundo real.
Así que estos conceptos a continuación deberían parecer similares, pero no serán exactamente iguales.

## Posiciones: Largo vs Corto

En primer lugar, ten en cuenta que _todas_ las transacciones tienen una comisión fija, por lo que
el trading de alta frecuencia no es una buena estrategia.

Al realizar una transacción en la bolsa de valores, hay dos tipos de posiciones: Largo y Corto.
Una posición Larga es el escenario típico en el que compras una acción y obtienes ganancias si el precio de esa acción aumenta.
Mientras tanto, una posición Corta es exactamente lo contrario.

En una posición Corta, pides prestadas acciones de una acción para venderlas y obtienes ganancias si el precio de esa acción disminuye.
Esto también se llama 'vender en corto' una acción. Las ganancias de la venta se retienen como
garantía, llamada 'margen'. También tienes que añadir margen adicional igual al
valor actual de la acción; este es el coste de 'comprar' el corto.

Cuando cierras una posición corta, recompras las acciones para pagar el préstamo de valores.
Luego recuperas el margen, menos lo que se haya usado para recomprar las acciones.
Por lo tanto, tu ganancia sigue siendo el cambio de precio multiplicado por el número de acciones.
Ten cuidado: a diferencia de las posiciones Largas, que tienen ganancias ilimitadas y pérdidas
limitadas, los cortos tienen ganancias limitadas y pérdidas ilimitadas, y vender un corto
suficientemente en pérdidas puede hacer que tu dinero se vuelva negativo.

Los cortos de acciones no están disponibles de inmediato y deben desbloquearse más adelante en el juego.

## Pronóstico y pronóstico de segundo orden

El pronóstico de una acción es su probabilidad de aumentar o disminuir de valor.
El pronóstico normalmente se representa por su probabilidad de aumentar, ya sea en forma decimal o en porcentaje.
Por ejemplo, un pronóstico de `70%` significa que la acción tiene un `70%` de probabilidad de aumentar y un `30%` de probabilidad de disminuir.

El pronóstico de segundo orden de una acción es el valor objetivo hacia el que tiende su pronóstico.
Por ejemplo, si una acción tiene un pronóstico de `60%` y un pronóstico de segundo orden de `70%`, entonces el pronóstico de la acción debería tender lentamente hacia `70%` con el tiempo.
Sin embargo, esto está determinado por RNG, así que existe la posibilidad de que nunca llegue a `70%`.

Tanto el pronóstico como el pronóstico de segundo orden cambian con el tiempo.

El pronóstico de una acción se puede ver después de comprar el acceso a Four Sigma (4S) Market Data.
Esto te permite ver la información del pronóstico en la interfaz de la Bolsa de Valores.
Si también compras el acceso a la API de TIX de 4S Market Data, puedes ver el pronóstico de una acción usando la función `stock.getForecast`.

El pronóstico de segundo orden de una acción siempre está oculto.

## Spread (Precio de compra y precio de venta)

El **precio de compra (bid price)** es el precio máximo al que alguien comprará una acción en la bolsa de valores.

El **precio de venta (ask price)** es el precio mínimo que un vendedor está dispuesto a recibir por una acción en la bolsa de valores.

El precio de venta siempre será mayor que el precio de compra (esto se debe a que, si un vendedor está dispuesto a recibir menos que el precio de compra, esa transacción está garantizada).
La diferencia entre el precio de compra y el de venta se conoce como **spread**.
El "precio" de una acción será el promedio del precio de compra y del precio de venta.

Los precios de compra y venta son importantes porque son los precios a los que realmente ocurre una transacción.
Si compras una acción en una posición larga, el coste de tu compra depende del precio de venta de esa acción.
Si luego intentas vender esa acción (todavía en la posición larga), el precio al que vendes es el precio de compra de la acción.
Ten en cuenta que esto se invierte para una posición corta.
Comprar una acción en una posición corta ocurrirá al precio de compra de la acción, y vender una acción en una posición corta ocurrirá al precio de venta de la acción.

## Transacciones que influyen en el pronóstico de las acciones

Comprar o vender una gran cantidad de acciones de una acción influirá en el pronóstico y el pronóstico de segundo orden de esa acción.
El pronóstico es la probabilidad de que la acción aumente o disminuya de precio.
La magnitud de este efecto depende del número de acciones que se negocian.
Más acciones tendrán un efecto mayor.

El efecto que tienen las transacciones sobre el pronóstico de segundo orden de una acción es significativamente menor que el efecto sobre su pronóstico.

## Tipos de órdenes

Hay tres tipos diferentes de órdenes que puedes hacer para comprar o vender acciones en la bolsa:
Orden de Mercado, Orden Límite y Orden Stop.

Las Órdenes Límite y las Órdenes Stop no están disponibles de inmediato y deben desbloquearse más adelante en el juego.

Cuando colocas una Orden de Mercado para comprar o vender una acción, la orden se ejecuta de inmediato al precio actual de la acción.
Por ejemplo, si eliges hacer un corto de una acción con 5000 acciones usando una Orden de Mercado, compras de inmediato esas 5000 acciones en una posición Corta al precio de mercado actual de esa acción.

Una Orden Límite es una orden que solo se ejecuta bajo ciertas condiciones.
Una Orden Límite se usa para comprar o vender una acción a un precio especificado o mejor.
Por ejemplo, supongamos que compraste una posición Larga de 100 acciones de una acción a un precio de \$10 por acción.
Puedes colocar una Orden Límite para vender esas 100 acciones a \$50 o mejor.
La Orden Límite se ejecutará cuando el precio de la acción alcance un valor de \$50 o superior.

Una Orden Stop es lo contrario de una Orden Límite.
Se usa para comprar o vender una acción a un precio especificado (antes de que el precio se vuelva 'peor').
Por ejemplo, supongamos que compraste una posición Corta de 100 acciones de una acción a un precio de \$100 por acción.
El precio actual de la acción es \$80 (una ganancia de \$20 por acción).
Puedes colocar una Orden Stop para vender la posición Corta si el precio de la acción alcanza \$90 o más.
Esto se puede usar para asegurar tus ganancias y limitar cualquier pérdida.

Aquí tienes un resumen de cómo funciona cada orden y cuándo se ejecutan:

**En una Posición LARGA:**

Una Orden Límite de compra se ejecutará si el precio de la acción <= precio de la orden

Una Orden Límite de venta se ejecutará si el precio de la acción >= precio de la orden

Una Orden Stop de compra se ejecutará si el precio de la acción >= precio de la orden

Una Orden Stop de venta se ejecutará si el precio de la acción <= precio de la orden

**En una Posición CORTA:**

Una Orden Límite de compra se ejecutará si el precio de la acción >= precio de la orden

Una Orden Límite de venta se ejecutará si el precio de la acción <= precio de la orden

Una Orden Stop de compra se ejecutará si el precio de la acción <= precio de la orden

Una Orden Stop de venta se ejecutará si el precio de la acción >= precio de la orden.

## Acciones del jugador que influyen en las acciones

Es posible que tus acciones en otras partes del juego influyan en la bolsa de valores.

### Hackeo

Si un servidor tiene una acción correspondiente (por ejemplo, servidor _foodnstuff_ -> acción FoodNStuff), hackear ese servidor puede disminuir el pronóstico de segundo orden de la acción.
Esto hace que el pronóstico de la acción correspondiente tienda a la baja con el tiempo.

Este efecto solo ocurre si estableces la opción stock en true al llamar a la función `hack`.
La probabilidad de que hackear un servidor cause este efecto se basa en qué porcentaje del dinero total del servidor robas.

Un solo hackeo tendrá un efecto menor, pero hackear continuamente un servidor para obtener mucho dinero con el tiempo tendrá un efecto notable en hacer que el pronóstico de la acción tienda a la baja.

### Cultivo

Si un servidor tiene una acción correspondiente (por ejemplo, servidor `foodnstuff` -> acción FoodNStuff), entonces cultivar el dinero de ese servidor puede aumentar el pronóstico de segundo orden de la acción.
Esto hace que el pronóstico de la acción correspondiente tienda al alza con el tiempo.

Este efecto solo ocurre si estableces la opción `stock` en true al llamar a la función `grow`.
La probabilidad de que cultivar un servidor cause este efecto se basa en qué porcentaje del dinero total del servidor añades.

Una sola operación de grow tendrá un efecto menor, pero cultivar continuamente un servidor para obtener mucho dinero con el tiempo tendrá un efecto notable en hacer que el pronóstico de la acción tienda al alza.

### Trabajar para una Empresa

Si una [Empresa](companies.md) tiene una acción correspondiente, entonces trabajar para esa [Empresa](companies.md) aumentará el pronóstico de segundo orden de la acción correspondiente.
Esto hará que el pronóstico de la acción tienda (lentamente) al alza con el tiempo.

La potencia de este efecto se basa en lo eficaz que seas cuando trabajas (es decir, se basa en tus estadísticas y multiplicadores).

## Automatizar la Bolsa de Valores

Puedes escribir scripts para realizar trading automático y algorítmico en la Bolsa de Valores.
Consulta la [API de acciones](../../../../../markdown/bitburner.stock.md) para más detalles.

## Entre bastidores

Los precios de las acciones se actualizan cada ~6 segundos.

Que el precio de una acción suba o baje es aleatorio.
Sin embargo, las acciones tienen propiedades que pueden influir en cómo se mueve su precio.
Estas propiedades están ocultas, aunque algunas pueden hacerse visibles comprando la mejora Four Sigma (4S) Market Data.
Algunos ejemplos de estas propiedades son:

- Volatilidad
- Probabilidad de aumentar o disminuir (es decir, el pronóstico de la acción)
- Probabilidad de que el pronóstico aumente o disminuya (es decir, el pronóstico de segundo orden de la acción)
- Con qué facilidad el precio/pronóstico de una acción se ve influido por las transacciones
- Porcentaje de spread
- Precio máximo (no es un máximo real, más bien un "límite suave")

Cada acción tiene sus propios valores únicos para estas propiedades.

## Progreso sin conexión

La Bolsa de Valores no cambia ni procesa nada mientras el juego está cerrado.
Sin embargo, acumula tiempo mientras está sin conexión.
Este tiempo acumulado permite que la bolsa de valores funcione un `50%` más rápido cuando se vuelve a abrir el juego.
Esto significa que los precios de las acciones se actualizarán cada ~4 segundos en lugar de 6.
