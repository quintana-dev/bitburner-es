# ¿Juego congelado o bloqueado?

## Bucle infinito en los scripts

Si tu juego está congelado o bloqueado de alguna manera, lo más probable es que la causa sea un bucle infinito en tu script.
Para salir del bloqueo, ejecuta el juego con `?noScripts` en la URL:

[Enlace sin bloqueo](https://bitburner-official.github.io?noScripts)

Luego, para corregir tu script, asegúrate de tener un `sleep()` o cualquier otra función temporizada como `hack()` o `grow()` en cualquier bucle infinito:

    while(true) {
        // This is an infinite loop that does something
        ...
        await ns.sleep(1000); // Add a 1s sleep to prevent freezing
    }

También asegúrate de que cada bucle while llegue a la función `await` o a `break`; por ejemplo, el siguiente fragmento tiene una función `sleep()`, pero ni ella ni ninguna posible ruptura condicional se alcanzan nunca y, por tanto, bloquearán el juego:

    while(true) {
        let currentMoney = ns.getServerMoneyAvailable("n00dles");
        let maxMoney = ns.getServerMaxMoney("n00dles");
        if (currentMoney < maxMoney/2){
            await ns.grow("n00dles");
        }
        if (currentMoney === maxMoney){
            break;
        }
    }

Si el dinero actual de `n00dles` es, por ejemplo, el 75% del dinero máximo, el script no alcanzará ni `grow()` ni `break` y el juego se bloqueará.
Añadir un sleep como en el primer ejemplo, o cambiar el código para que siempre se alcance la función con `await` o el `break`, evitaría el bloqueo.

Un bucle infinito común al traducir el script de compra de servidores de la guía de inicio a scripts es tener un bucle while en el que el cambio de la condición es condicional:

    const ram = 8;
    let i = ns.cloud.getServerNames().length;

    while (i < ns.cloud.getServerLimit()) {
        if (ns.getServerMoneyAvailable("home") > ns.cloud.getServerCost(ram)) {
            const hostname = ns.cloud.purchaseServer("cloud-server-" + i, ram);
            ns.scp("early-hack-template.js", hostname);
            ns.exec("early-hack-template.js", hostname, 3);
            ++i;
        }
    }

Si el jugador no tiene suficiente dinero en ese momento para comprar un servidor, la condición del `if` será falsa y no se alcanzará `++i`.
Como el script no tiene `sleep()` y el valor `i` no cambiará sin que el `if` sea verdadero, esto bloqueará el juego.
Añadir un `sleep()` que siempre se alcance evitaría el bloqueo.

## Pantalla negra

Si la ventana del juego se vuelve negra sin que el juego en sí se bloquee, esto se debe a que el juego está ejecutando demasiados scripts concurrentes (el juego se ejecuta en un navegador y cada pestaña solo puede usar cierta cantidad de RAM antes de bloquearse).
Dependiendo de qué scripts se estén ejecutando y de tu hardware, este número puede variar entre 50000 y 100000 instancias (en la versión 2.0.2. En versiones anteriores este número era aproximadamente 1/5 de eso).
Para evitar que esto ocurra, asegúrate de usar múltiples hilos en los scripts tanto como sea posible.

## Error

De lo contrario, probablemente el juego esté congelado/bloqueado debido a un error.
Para informar de un error, sigue las pautas [aquí](../../../../../CONTRIBUTING.md#reporting-bugs).
