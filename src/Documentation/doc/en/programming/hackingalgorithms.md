# Algoritmos de hackeo

La [Guía para principiantes](../help/getting_started.md) presenta cómo se pueden usar juntas las funciones [hack, grow y weaken](../basic/hacking.md).
Seguirla también te ayuda a crear `early-hack-template.js`, que es uno de los algoritmos descritos en esta sección. Hay muchas formas de mejorar este script. Esta guía repasará cada una de ellas y te aconsejará sobre cómo implementarlas.

### Fundamentos comunes

Algunos problemas deben resolverse antes de intentar cualquier algoritmo.

- Copiar scripts a diferentes servidores y ejecutarlos allí.
  - Puedes usar la función `scan` de forma recursiva para construir una lista de servidores. Usar las funciones `scp` y `exec` te permite ejecutar tus scripts de forma remota. La [Guía para principiantes](../help/getting_started.md) tiene un script de ejemplo sin usar `scan`.
- Encontrar y aplicar un método de puntuación a posibles objetivos para encontrar el mejor.
  - El enfoque general es comparar el dinero máximo que podría almacenarse en el servidor con la seguridad mínima del servidor. Esta proporción es una puntuación aproximada de dinero por tiempo para ese servidor.
    La puntuación también puede incorporar otros factores, como el número de hilos o la cantidad de RAM necesaria para obtener ese dinero, o lo cerca que está el servidor del dinero máximo y la seguridad mínima.
  - A menudo es eficaz en el tiempo apuntar a un servidor con un requisito de nivel de hackeo inferior a la mitad de tu nivel de hackeo actual.

## Plantilla de hackeo temprana (EHT)

**Dificultad**: Fácil

Ventajas:

- Fácil de implementar
- No requiere otros scripts para funcionar
- Funciona en cualquier etapa del juego

Desventajas:

- Limita la generación de ingresos
- Extremadamente ineficiente en [RAM](../basic/ram.md)
- Aprovecha mal el tiempo en línea del script
- Riesgo de sobrehackeo
- Tarda en empezar a producir dinero

Este es el algoritmo autocontenido implementado en `early-hack-template.js`. A cada script se le asigna la tarea de elegir qué función ejecutar según el estado del servidor objetivo.
Por ello, garantizan un flujo de dinero constante pero relativamente pequeño.

La lógica general es así:

    loop forever {
        if security is not minimum {
            await ns.weaken(target)
        } else if money is not maximum {
            await ns.grow(target)
        } else {
            await ns.hack(target)
        }
    }

Este algoritmo es perfectamente capaz de abrirse camino en las primeras etapas del juego, pero tiene algunos problemas importantes.

Para facilitar la visualización, esta es una representación simplificada de la secuencia de hackeo:

    |Hack=||=Weaken=============||=Grow===========||=Weaken=============|

- Tiende a hacer que todos tus scripts en cada servidor hagan lo mismo (por ejemplo, si el objetivo tiene 0.01 de seguridad por encima del mínimo, todos los scripts decidirán weaken, cuando solo deberían dedicarse unos pocos hilos a la tarea). Esto desperdicia tiempo que podría dedicarse a la siguiente función y retrasa el momento en que el script empieza a generar dinero.
- Con recuentos de hilos más altos, estos scripts tienen el potencial de hackear el servidor hasta \$0 o hasta la seguridad máxima, lo que requiere un largo tiempo de preparación mientras los scripts devuelven el servidor a sus mejores estadísticas.
- Requiere llamadas a funciones como `getServerSecurityLevel` y `getServerMoneyAvailable`, además de llamar a las tres funciones de hackeo, lo que aumenta el coste de RAM del script, que se multiplica por el número de hilos asignados.

## Controlador

Para resolver los problemas de EHT, podemos gestionar las funciones hack, grow y weaken desde un script controlador centralizado.

- Las funciones de análisis como `getServerSecurityLevel` y `getServerMoneyAvailable` pueden mantenerse en el controlador central, lo que hace que los scripts "trabajadores" sean mucho más ligeros en coste de RAM.

  - Los scripts trabajadores pueden ser tan simples como

        await ns.hack(target) // or grow, or weaken

- El controlador central puede monitorear el estado del servidor objetivo y calcular exactamente cuántos hilos de weaken, grow o hack se necesitan en cada momento para maximizar la efectividad de la RAM y reducir el riesgo de sobrehackeo.

Además, este script controlador no tiene que esperar a que termine cada hack, grow o weaken antes de lanzar el siguiente. Cada función se puede ejecutar independientemente de las demás y del controlador.

**Debes tener en cuenta lo siguiente:**

- Los efectos de hack y grow dependen del nivel de seguridad del servidor; un nivel de seguridad más alto da como resultado un efecto reducido.
  Normalmente quieres que estos efectos ocurran cuando el nivel de seguridad está minimizado.
- Hack y grow son más efectivos si el servidor tiene más dinero. No quieres reducir demasiado el dinero del servidor respecto a su valor máximo.
  Esto se debe a que hack toma una fracción del dinero actual del servidor y grow aumenta la cantidad actual de dinero por un múltiplo fijo.
- El tiempo que se tarda en ejecutar hack, grow o weaken se determina cuando se llama a la función y se basa en el nivel de seguridad del servidor objetivo y en tu nivel de hackeo.
  Normalmente quieres que estos efectos comiencen cuando el nivel de seguridad está minimizado.
- Los efectos de hack, grow y weaken se determinan cuando se completa el tiempo, no al principio.
  Hack debería terminar cuando la seguridad esté al mínimo y el dinero al máximo.
  Grow debería terminar cuando la seguridad esté al mínimo, poco después de que haya ocurrido un hack.
  Weaken debería ocurrir cuando la seguridad no esté al mínimo debido a que un hack o grow la hayan aumentado.

## Batcher (loteador)

### Concepto

Antes de hackear, necesitas aumentar el dinero y reducir la seguridad del servidor (este proceso de "preparación" se abrevia habitualmente como "prep"). Después de hackear, necesitas volver a preparar ese servidor. Este paso de "prep" lleva mucho tiempo.

La idea del "batching" es que, en lugar de esperar mucho tiempo para preparar el servidor una y otra vez después de hackear, haces que el servidor vuelva al estado preparado al instante o en unos pocos milisegundos sincronizando cuidadosamente las acciones (es decir, hackear/aumentar/reducir). Un grupo de acciones de hackear/aumentar/reducir se denomina "lote".

Un solo lote suele constar de cuatro acciones:

1.  Un script de hack extrae una cantidad de dinero predefinida y precalculada del servidor objetivo.
2.  Un script de weaken contrarresta el aumento de seguridad del script de hack.
3.  Un script de grow contrarresta la disminución de dinero causada por el script de hack.
4.  Un script de weaken contrarresta el aumento de seguridad causado por el script de grow.

                       |Hack=|
         |=Weaken=============|
              |=Grow===========|
           |=Weaken=============|

Este es el lote HWGW (Hack-Weaken-Grow-Weaken), que es simple de implementar y no necesita las API de fórmulas. Hay otros tipos de lotes que pueden ser mejores en algunos casos (por ejemplo, el lote HGW), pero normalmente necesitan las API de fórmulas.

También es importante que estos 4 scripts terminen en el orden especificado anteriormente, y que todos sus efectos estén precalculados para optimizar las proporciones entre ellos.
Esto significa que debemos implementar un retraso en los scripts.

En versiones anteriores del juego, esto requería usar las funciones `sleep` o `asleep`, que tienen un coste de RAM de cero.
Sin embargo, debido a las limitaciones de JavaScript, la duración del retraso no es precisa al milisegundo y puede hacer que las funciones terminen desordenadas.
En su lugar, las funciones hack, grow y weaken tienen una [opción](../../../../../markdown/bitburner.basichgwoptions.md) especial llamada `additionalMsec` que permite retrasos más precisos.

Además del tiempo de ejecución de cada función, también necesitamos información sobre el impacto de un hilo de hack, grow o weaken en la seguridad y/o el dinero del objetivo para optimizar las proporciones de hilos entre las funciones.
Esta información puede provenir de `formulas.exe` y del uso de las funciones `getPlayer` y `getServer`, pero aún se pueden usar funciones más baratas como `hackAnalyze`, `hackAnalyzeSecurity`, `getHackTime`, `growthAnalyze` y `growthAnalyzeSecurity`.

¡No olvides explorar la [API de NS](github.com/bitburner-official/bitburner-src/blob/stable/markdown/bitburner.ns.md) para otras funciones que puedan ser útiles en estos cálculos!

### Proto-batcher

Hay muchas formas de lanzar lotes. La más simple es lanzarlos secuencialmente así:

    |=Batch=||=Batch=||=Batch=||=Batch=||=Batch=||=Batch=|

Esto se llama "proto-batcher", en el que el siguiente lote solo se lanza cuando se completa el anterior. Las siguientes secciones te mostrarán otros tipos de batching.

### Shotgun Batcher

**Dificultad**: Media

Ventajas:

- Fácil de implementar con un script controlador que funcione
- Mucho mejor ingreso que EHT

Desventajas:

- Requiere un script controlador dedicado
- Puede consumir muchos recursos del hardware real

Un shotgun batcher usa un script controlador para lanzar tantos lotes en paralelo como sea posible.
Cada función tiene un retraso para que todas tengan el mismo tiempo de ejecución, lo que significa que si se lanzan en el orden correcto, terminarán en el orden correcto. Cada lote se ve así:

    |=Hack+additionalMsec=|
    |=Weaken==============|
    |=Grow+additionalMsec=|
    |=Weaken==============|

Se necesita muy poco tiempo, potencialmente 0, entre lotes si se lanzan correctamente. En otras palabras, en lugar de lanzar lotes secuencialmente (como el proto-batcher), un shotgun batcher usa la RAM disponible en paralelo para golpear el objetivo varias veces casi al instante; de ahí el nombre.

    |=Batch=|
    |=Batch=|
    |=Batch=|
    |=Batch=|
    |=Batch=|
    |=Batch=|

Lanzar potencialmente miles de lotes al mismo tiempo consume muchos recursos del hardware real. Se recomienda limitar el número de lotes paralelos a alrededor de 100 000 para reducir el riesgo de que el juego se bloquee. (También llamado "pantalla negra" por cómo se ve cuando ocurre.)

### Just-In-Time ("JIT") Batcher

**Dificultad**: Difícil

Ventajas:

- Maximiza la eficiencia de la RAM
- Maximiza los ingresos, especialmente con poca RAM

Desventajas:

- Mucho más complejo de implementar

Los shotgun batchers no son muy eficientes en RAM porque los scripts ocupan RAM durante su temporizador de retraso. Por ejemplo, si una función hack es 4 veces más rápida que un weaken, la misma RAM podría usarse para ejecutar la función hack de cuatro lotes diferentes. Esto se muestra visualmente a continuación:

                       |Hack=||Hack=||Hack=||Hack=|
         |=Weaken=============| |=Weaken=============|
              |=Grow===========|   |=Grow===========|
           |=Weaken=============|
                |=Weaken=============|
                     |=Grow===========|
                  |=Weaken=============|
                       |=Weaken=============|
                            |=Grow===========|
                         |=Weaken=============|
                              |=Weaken=============|

O:

                  |Hack=|
    |=Weaken=============|
         |=Grow===========|
      |=Weaken=============|
                      |Hack=|
        |=Weaken=============|
             |=Grow===========|
          |=Weaken=============|
                          |Hack=|
            |=Weaken=============|
                 |=Grow===========|
              |=Weaken=============|

\*Solo con fines ilustrativos.

Entrelazando lotes entre sí, los JIT batchers maximizan la efectividad de la RAM a costa de restricciones de sincronización muy precisas.
Se necesita una buena comunicación entre los scripts trabajadores y el controlador para programar el siguiente lote en el momento adecuado.
El controlador debe tener un método eficaz para predecir qué scripts hay que lanzar.

Al crear un JIT batcher, es importante dejar un espacio entre cada paso del lote para permitir cálculos o el lanzamiento de lotes futuros, normalmente entre 5 y 50ms.
Con esta precisión de sincronización, resulta importante considerar cuánto ha cambiado la situación entre el lanzamiento del script y el inicio de la ejecución de la función hack, grow o weaken. Los scripts "trabajadores" pueden necesitar cambiar adaptativamente su valor de retraso para compensar otros factores y completarse a tiempo.
