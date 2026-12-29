# Cómo funcionan los scripts sin conexión

Los scripts que escribes y ejecutas en el BitVerse son JavaScript real y funcional.
Por esta razón, no es posible que los scripts de Bitburner se ejecuten cuando

- el juego está cerrado
- la pestaña del navegador está inactiva (si juegas a Bitburner en un navegador web)
- o tu sistema está suspendido

todo lo cual denominamos estar "sin conexión" a efectos del juego.

Es importante saber que la lógica como las declaraciones `if`/`else` y la mayoría de las funciones como `ns.purchaseHacknetNode()`, `ns.hack()` y `ns.nuke()` no funcionarán mientras el juego está sin conexión.

Sin embargo, los scripts SÍ seguirán generando dinero y experiencia de hackeo para ti mientras estás sin conexión.
Esta producción sin conexión se basa en la producción en línea promedio de todos tus scripts de hackeo desde tu último aumento, como se muestra en tu página Scripts Activos.

Los métodos `ns.grow()` y `ns.weaken()` también se aplican cuando el juego está sin conexión, aunque a un ritmo más lento.
Esto se hace haciendo que cada script registre la frecuencia con la que se llaman a los comandos `ns.grow()` y `ns.weaken()` mientras está en línea,
luego determinando cuántas llamadas se habrían hecho sin conexión y aplicando su efecto.

Además, ten en cuenta que, debido a cómo funciona el motor de JavaScript, cada vez que recargas o vuelves a abrir el juego, todos tus Scripts Activos comenzarán de nuevo desde el PRINCIPIO de su código. El juego no registra dónde se encuentra exactamente la ejecución de un script cuando guarda/carga.

# Tiempo de bonificación

Por los detalles anteriores, algunas actividades en Bitburner acumulan "Tiempo de bonificación" mientras el juego está cerrado o en una pestaña inactiva del navegador. Para las mecánicas que tienen un efecto de Tiempo de bonificación, la velocidad de la actividad o tarea asociada aumenta significativamente.

Por ejemplo, si tu oponente en [IPvGO](../programming/go_algorithms.md) tarda 1 segundo en jugar una jugada en condiciones normales, solo tardará 200ms si el efecto de Tiempo de bonificación es de 5x. Los detalles y efectos específicos del Tiempo de bonificación varían según la mecánica.
