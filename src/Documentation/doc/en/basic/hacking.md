# Hackeo

En el año 2077, la moneda se ha vuelto digital y descentralizada.
Las personas y las corporaciones almacenan su dinero en [servidores](servers.md).
Al hackear estos [servidores](servers.md), puedes robar su dinero y ganar experiencia.

## Obtener acceso root

El primer paso para hackear un [servidor](servers.md) es obtener acceso root a ese [servidor](servers.md).
Esto se puede hacer usando el virus `NUKE.exe`.
Empiezas el juego con una copia del virus `NUKE.exe` en tu computadora local.
El virus `NUKE.exe` ataca los puertos abiertos del [servidor](servers.md) objetivo usando exploits de desbordamiento de búfer.
Cuando lo consigue, se te concede acceso administrativo root a la máquina.

Para que el virus `NUKE.exe` tenga éxito, el [servidor](servers.md) objetivo necesita tener suficientes puertos abiertos.
Algunos [servidores](servers.md) no tienen seguridad y no necesitan que se abra ningún puerto.
Otros tendrán una seguridad muy alta y necesitarán que se abran muchos puertos.
Para abrir puertos en otro [servidor](servers.md), necesitarás ejecutar programas que ataquen al [servidor](servers.md) para abrir puertos específicos.
Estos programas se pueden programar una vez que tu habilidad de hackeo sea lo suficientemente alta, o se pueden comprar si encuentras un vendedor.

**Hay dos formas de ejecutar los programas de apertura de puertos y el virus NUKE:**

- Conéctate al [servidor](servers.md) objetivo a través de la [Terminal](terminal.md) y usa el comando `run`: `$ run [programName]`
- Usa una función:
  - `nuke`
  - `brutessh`
  - `ftpcrack`
  - `relaysmtp`
  - `httpworm`
  - `sqlinject`

**Hay dos formas de determinar cuántos puertos se deben abrir
en un [servidor](servers.md) para usar NUKE con éxito:**

- Conéctate a ese [servidor](servers.md) a través de la [Terminal](terminal.md) y usa el comando `analyze`.
- Usa la función `getServerNumPortsRequired`.

Una vez que hayas abierto suficientes puertos en un [servidor](servers.md) y hayas ejecutado el virus NUKE para obtener acceso root, podrás hackearlo.

### Para obtener detalles específicos de cómo funciona el Hackeo "sin conexión"

Consulta [Sin conexión y tiempo de bonificación](../programming/offlineandbonustime.md).

## Mecánicas generales de hackeo

Cuando ejecutas el comando `hack`, ya sea manualmente a través de la [Terminal](terminal.md) o automáticamente mediante un script, intentas hackear el [servidor](servers.md).
Esta acción lleva tiempo.
Cuanto más avanzada sea la seguridad de un [servidor](servers.md), más tiempo llevará.
Tu nivel de habilidad de hackeo también afecta al tiempo de hackeo, de modo que una habilidad de hackeo más alta conduce a tiempos de hackeo más cortos.
Además, ejecutar el comando hack manualmente a través de la [Terminal](terminal.md)
es más rápido que hackear desde un script.

Tu intento de hackear un [servidor](servers.md) no siempre tendrá éxito.
La probabilidad que tienes de hackear con éxito un [servidor](servers.md) también está determinada por la seguridad del [servidor](servers.md) y tu nivel de habilidad de hackeo.
Incluso si tu intento de hackeo no tiene éxito, seguirás ganando puntos de experiencia.

Cuando hackeas con éxito un [servidor](servers.md),
robas un cierto porcentaje del dinero total de ese [servidor](servers.md).
Este porcentaje está, de nuevo, determinado por la seguridad del [servidor](servers.md) y tu nivel de habilidad de hackeo.
La cantidad de dinero en un [servidor](servers.md) no es ilimitada.
Por lo tanto, si hackeas constantemente un [servidor](servers.md) y agotas su dinero, encontrarás rendimientos decrecientes en tu hackeo (ya que solo estás hackeando un cierto porcentaje).
Puedes aumentar la cantidad de dinero en un [servidor](servers.md) usando un script y la función `grow`.

## Seguridad del servidor

Cada [servidor](servers.md) tiene un nivel de seguridad, normalmente entre `1` y `100`.
Un número más alto significa que el [servidor](servers.md) tiene una seguridad más fuerte.

Como se mencionó anteriormente, el nivel de seguridad de un [servidor](servers.md) es un factor importante a considerar al hackear.
Puedes comprobar el nivel de seguridad de un [servidor](servers.md) usando el comando de [Terminal](terminal.md) `analyze`.
También puedes comprobar la seguridad de un [servidor](servers.md) en un script usando la función `getServerSecurityLevel`.

Cada vez que se hackea un [servidor](servers.md), ya sea manualmente o mediante un script, su nivel de seguridad aumenta en una pequeña cantidad.
Llamar a la función `grow` en un script también aumentará el nivel de seguridad del [servidor](servers.md) objetivo.
Estas acciones harán que te resulte más difícil hackear el [servidor](servers.md) y reducirán la cantidad de dinero que puedes robar.
Puedes reducir el nivel de seguridad de un [servidor](servers.md) en un script usando la función `weaken`.

Cada servidor tiene un nivel de seguridad mínimo. El nivel de seguridad del [servidor](servers.md) no bajará de este valor si intentas usar `weaken` sobre él. Puedes obtener este valor con la función `getServerMinSecurityLevel`.

## Backdoors

Los [Servidores](servers.md) que se pueden hackear también pueden tener backdoors instalados.
Estos backdoors te proporcionarán un beneficio: los servicios pueden ser más baratos, las penalizaciones pueden reducirse o puede haber otros resultados.
Existen honeypots y harán saber a las facciones cuándo has logrado instalar un backdoor en su sistema.
Una vez que tengas un backdoor instalado, puedes conectarte a ese [servidor](servers.md) directamente.

Cuando visitas una ubicación en la ciudad y ves que el nombre está parcialmente desordenado, esto indica que has instalado un backdoor en el [servidor](servers.md) relacionado con la ubicación.
