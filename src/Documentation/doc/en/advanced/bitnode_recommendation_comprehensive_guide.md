# Introducción

Después de que un jugador destruye su primer [BitNode](./bitnodes.md), suele sentirse abrumado y no sabe qué BitNode debería hacer después. Algunos BitNodes incluso tienen peculiaridades que tienden a pillar desprevenidos a los novatos y arruinar su partida.

Al principio, necesitamos aclarar esto: no hay un orden "perfecto" de BitNodes. Cada persona tiene su propio estilo de juego preferido, así que un buen orden para un jugador puede ser un mal orden para otros. Por eso esta guía no muestra un único orden específico.

Hacer los BitNodes en orden cronológico (BN1->BN2->BN3->BN4->BN5->etc.) es un error clásico. No lo hagas.

# Características de los BitNodes

Con cada BitNode, debes considerar:

- ¿Desbloquea una mecánica nueva?
- ¿La nueva mecánica es de "jugabilidad" o de "utilidad" (una mecánica que ayuda a otras mecánicas)?
- ¿Cómo interactúa esta nueva mecánica con otras mecánicas?
- ¿Hay peculiaridades que deba conocer de antemano?
- ¿Cuán duras son los multiplicadores del BitNode?

Algunos BitNodes desbloquean mecánicas nuevas, mientras que otros mejoran o cambian mecánicas originales del BitNode 1. Esta es una introducción muy general:

- Nueva jugabilidad:
  - Pandilla (BitNode 2): Simple y útil.
  - Corporación (BitNode 3): Extremadamente complicada, extremadamente poderosa y extremadamente rápida.
  - Bladeburner (BitNode 6, BitNode 7): Relativamente simple, lento y no se ve nerfeado demasiado en la mayoría de los BitNodes.
- Mecánicas de utilidad:
  - Singularity (BitNode 4): API de automatización.
  - Inteligencia (BitNode 5): Estadística permanente que mejora muchas cosas y acceso permanente a `Formulas.exe`.
  - Servidor de HackNet (BitNode 9): Reemplaza el Nodo de HackNet por el Servidor de HackNet. Mejora muchas mecánicas.
  - Mangas + Injerto (BitNode 10): Ayudan a otras mecánicas.
  - Regalo de Stanek (BitNode 13): Mejora muchas mecánicas.
- Otros:
  - BitNode 8: Mejora la bolsa de valores.
  - BitNode 11: Da algunas recompensas, pero no son muy interesantes.
  - BitNode 12: Otorga NeuroFlux Governor (NFG) gratis según el nivel del Source-File.
  - BitNode 14: Mejora IPvGO.
  - BitNode 15: Darknet mejorada.

Algunas mecánicas se combinan bien con otras. Por ejemplo, para crear una pandilla fuera del BitNode 2, necesitas "cultivar karma" (hablaremos más de esto después), y las Mangas pueden ayudarte a hacerlo más rápido.

Algunas mecánicas tienen peculiaridades que debes conocer de antemano. Por ejemplo, activar los enfrentamientos de territorio demasiado pronto hará que el jugador pierda todo el territorio y arruine su pandilla.

Todos los BitNodes tienen un conjunto único de multiplicadores que afectan a la dificultad de ese BitNode. Puedes ver esos multiplicadores al elegir un BitNode en el BitVerse. El [Source-File](./sourcefiles.md) 5 te da acceso a esos multiplicadores cuando ya estás en un BitNode. Algunos BitNodes son mucho más difíciles que otros. Se recomienda desbloquear otros Source-Files antes de intentar superar estos BitNodes difíciles.

# Análisis de BitNodes

## BitNode 1

Este es el BitNode más fácil, y su Source-File otorga una bonificación muy fuerte a la mayoría de los multiplicadores. Deberías repetir este BitNode para obtener su poderosa bonificación.

## BitNode 2

Este BitNode desbloquea [Pandilla](./gang.md). La Pandilla es una mecánica simple y útil.

- Sus beneficios no se reinician cuando instalas aumentos ni al hacer un reinicio suave.
- Buenos ingresos.
- Te da acceso a la mayoría de los aumentos. Si estás en el BitNode 2, tu Pandilla ofrecerá The Red Pill. Este es posiblemente el mayor beneficio de la Pandilla. Cultivar reputación con facciones para acceder a sus aumentos es lo que más tiempo consume en una partida. Con la Pandilla, tienes acceso a la mayoría de los aumentos, así que solo necesitas unirte a 1 facción más para obtener NFG.

Para crear una pandilla, necesitas "cultivar karma". Cometer crímenes reduce tu karma, y la Pandilla se desbloquea cuando tu karma es menor o igual a 54000 (esto es una constante en todos los BitNodes). Cultivar karma es muy lento, y las Mangas (BitNode 10) lo aceleran enormemente. Las Mangas son copias de ti mismo, y puedes dejarlas hacer muchas tareas. Cuando las pones en "Commit Crime", su acción también reduce tu karma como si lo hicieras tú mismo.

Al entrar en este BitNode, hay dos cosas que debes tener en cuenta:

- No hay requisito de karma en el BitNode 2, pero crear una pandilla demasiado pronto es un error. Tener unos ingresos adecuados impulsa significativamente la etapa inicial de la Pandilla. Fuera del BitNode 2, esto no es un problema. Cuando terminas de cultivar karma, normalmente tienes unos ingresos decentes.
- El territorio es importante. Activar los enfrentamientos de territorio cuando tu pandilla aún es demasiado débil es un error grave. Puedes perder todo el territorio. Por otro lado, activar los enfrentamientos demasiado tarde también es malo. Necesitas encontrar un equilibrio aquí. En resumen, hazlo pronto, pero no demasiado pronto.

## BitNode 3

Este BitNode desbloquea [Corporación](./corporations.md). La Corporación es una de las mecánicas más controvertidas de Bitburner. Como dije antes, es extremadamente complicada, extremadamente poderosa y extremadamente rápida. Si tienes un buen script de corporación, puedes ignorar todas las demás mecánicas y hacer speedrun de la mayoría de los BitNodes. Sin embargo, "tener un buen script de corporación" es un desafío serio. Escribir ese "buen script" puede llevar días o semanas, suponiendo que leas la documentación con atención y tengas buenos consejos de otros jugadores experimentados (únete a nuestro servidor de [Discord](https://discord.gg/TFc3hKD) y coméntalo allí). Si intentas hacerlo a ciegas, la Corporación es la peor mecánica.

Si quieres probar esta mecánica, debes recordar este consejo: cuando tengas dudas, consulta la documentación del juego. La Corporación tiene la documentación más extensa de Bitburner. Ten en cuenta que no tienes que leerla toda de una vez. Recomiendo leer las 4 primeras secciones. Son las más importantes para los novatos. Después, puedes leer las secciones siguientes con calma.

## BitNode 4

Este BitNode desbloquea las API de Singularity en el espacio de nombres `singularity` (`ns.singularity`). ¿Odias hacer las cosas manualmente (por ejemplo, comprar TOR, comprar programas, conectar servidores, instalar backdoors)? Estas API te permiten hacer todo eso mediante programación.

Si usas estas API fuera del BitNode 4 y no tienes el Source-File 4.2 o el Source-File 4.3, el coste de RAM se multiplica por 4 o 16, respectivamente. Esto significa que si quieres usar este Source-File en otros BitNodes, tienes que completar este BitNode tres veces seguidas. De lo contrario, tendrás que pagar el enorme coste de RAM.

Los multiplicadores de este BitNode son un poco duros, especialmente si solo tienes el Source-File 1. Tenlo en cuenta si lo eliges como segundo BitNode después de completar el BitNode 1.

## BitNode 5

Este BitNode desbloquea:

- [Inteligencia](./intelligence.md): es una estadística permanente que mejora muchas cosas.
- Los datos de multiplicadores del BitNode en la interfaz y en las API de NS.
- Acceso permanente a `Formulas.exe`. Las API de Formulas son útiles para muchas mecánicas, no solo para hackear. Tener acceso gratuito a ellas es un beneficio muy bueno.

El Source-File 5 también mejora los multiplicadores relacionados con el hackeo. El hackeo es una mecánica central, así que siempre es bueno tener multiplicadores relacionados con el hackeo más altos.

## BitNode 6 y BitNode 7

Estos BitNodes desbloquean [Bladeburner](./bladeburners.md). Bladeburner te da una forma alternativa de destruir WD. En Bladeburner, puedes realizar muchas acciones (Generales, Contratos, Operaciones, Operaciones Negras) para obtener dinero, experiencia, rango de Bladeburner, etc. Puedes destruir WD después de completar la última Operación Negra.

Bladeburner es una mecánica lenta, pero rara vez se nerfea en otros BitNodes. Incluso cuando se nerfea, el nerfeo no es demasiado severo. Por eso Bladeburner es una buena opción en BitNodes extremadamente difíciles (por ejemplo, BitNode 9, BitNode 13).

Ambos BitNodes otorgan acceso a Bladeburner fuera de estos BitNodes. Las diferencias son:

- El BitNode 6 no tiene modificadores de penalización de Bladeburner. Su Source-File mejora los multiplicadores de las estadísticas de combate.
- El BitNode 7 tiene modificadores de penalización de Bladeburner. Su Source-File mejora los multiplicadores de Bladeburner. El Source-File 7.3 te da acceso gratuito al aumento "The Blade's Simulacrum". Recibirás inmediatamente este aumento después de unirte a la división Bladeburner.

Cuando realizas una acción de Bladeburner, no puedes hacer otras acciones (trabajar, cometer crímenes, etc.). Es una desventaja de Bladeburner. El aumento "The Blade's Simulacrum" elimina esta restricción al permitirte realizar acciones de Bladeburner y otras acciones al mismo tiempo.

Esta mecánica está limitada por el tiempo debido a la lenta velocidad de generación de contratos/operaciones. Las Mangas lo aceleran mucho.

Debes tener cuidado con el caos y la población de Synthoids. La interfaz te muestra muchas pistas sobre el efecto de las acciones peligrosas en el caos y la población de Synthoids. Deberías estar atento a esas pistas. En general, debes mantener el nivel de caos bajo y no matar demasiada población de Synthoids.

## BitNode 8

Este BitNode desbloquea 2 características nuevas para la bolsa de valores: corto de acciones y órdenes límite/stop.

Este es un BitNode muy desafiante. Desactiva la mayoría de las formas normales de ganar dinero, de modo que tienes que usar la bolsa de valores como fuente de ingresos. Antes de tener acceso a 4S Market Data, encontrar buenas acciones en las que invertir es bastante difícil. Necesitas tener un buen script de bolsa de valores anterior a 4S; de lo contrario, será una partida lenta. Deberías echar un vistazo a la manipulación de acciones. Hackear no te da dinero, pero hackear y cultivar un servidor que tiene una acción correspondiente sigue influyendo en el precio de esa acción.

El injerto es muy útil en este BitNode. Perder capital después de cada reinicio te hace retroceder mucho. El injerto te permite instalar aumentos continuamente sin reiniciar.

## BitNode 9

Este BitNode reemplaza el Nodo de HackNet por el [Servidor de HackNet](./hacknetservers.md).

Los Servidores de HackNet generan `hash`. Puedes vender `hash` por dinero o por una variedad de mejoras que potencian otras mecánicas. También puedes ejecutar scripts en estos servidores, pero hacerlo reduce la cantidad de `hash` producido.

Entre los beneficios de su Source-File, los 2 más importantes son:

- Source-File 9.2: Empezar con 128GB de RAM en tu computadora local al entrar en un nuevo BitNode.
- Source-File 9.3: Otorgar un Servidor de Hacknet muy mejorado al entrar en un nuevo BitNode. Este efecto solo se aplica al entrar en un nuevo BitNode, no al instalar aumentos.

Los multiplicadores de este BitNode son extremadamente duros. Deberías prepararte con cuidado antes de entrar en él.

Este BitNode desactiva los servidores privados y aumenta significativamente el coste de RAM de tu computadora local. También nerfea mucho los multiplicadores relacionados con el hackeo. Debes encontrar la forma de utilizar adecuadamente los servidores de HackNet y su variedad de mejoras. Dentro de este BitNode, obtienes el efecto del Source-File 9.3 incluso antes de obtener ese Source-File. El Servidor de Hacknet gratuito muy mejorado es un activo extremadamente importante al comienzo de la partida.

## BitNode 10

Este BitNode desbloquea [Mangas](./sleeves.md) e [Injerto](./grafting.md).

Las Mangas son tus "copias", así que pueden hacer la mayoría de las cosas que tú puedes hacer (estudiar, trabajar, cometer crímenes, etc.). Esta mecánica se combina bien con mecánicas que implican tareas lentas que se pueden acelerar haciendo cosas simultáneamente (por ejemplo, cultivar karma para la Pandilla, generar contratos/operaciones para Bladeburner). Puedes comprar hasta 5 Mangas a la facción "The Covenant". Cada nivel de Source-File te otorga una Manga.

El injerto es una forma especial de instalar aumentos.

- El injerto evita la necesidad de reiniciar el cuerpo principal y cultivar reputación de facción.
  - El aumento se instala inmediatamente después de que termina el proceso de injerto.
  - El requisito de reputación de facción se ignora al injertar.
- El injerto te da una penalización que reduce muchos multiplicadores. Esta penalización se puede eliminar instalando un aumento especial.

Debes tener en cuenta estas cosas:

- No puedes comprar Mangas ni sus mejoras de memoria fuera de este BitNode.
- Las Mangas son caras. La última Manga cuesta 100e15 (100q). Necesitarás un [batcher](../programming/hackingalgorithms.md) o una corporación.
- Debido a la penalización, el injerto a veces se subestima y se infrautiliza. Al injertar, necesitas elegir los aumentos con cuidado. Si eliges los adecuados, el injerto es una mecánica muy fuerte.

Los multiplicadores de este BitNode son bastante duros. De todos modos necesitarás una fuente de altos ingresos para la última Manga, así que los multiplicadores duros no deberían ser un gran problema. Utilizar adecuadamente la mecánica de injerto alivia los multiplicadores duros.

## BitNode 11

Este BitNode no desbloquea ni mejora ninguna mecánica.

Las recompensas de su Source-File:

- El favor de empresa aumenta el salario y la ganancia de reputación del jugador.
- Aumenta los multiplicadores de salario de empresa y ganancia de reputación del jugador.
- Reduce el aumento de precio por cada aumento comprado.

Los multiplicadores de este BitNode son duros, pero sus recompensas son mediocres, especialmente en comparación con las recompensas de otros BitNodes.

## BitNode 12

Este es un BitNode especial. En otros BitNodes, los multiplicadores del BitNode son siempre los mismos, sin importar cuántas veces entres en él, y las recompensas solo escalan hasta el nivel 3 de Source-File. En el BitNode 12, los multiplicadores del BitNode y las recompensas escalan con el nivel de Source-File, y el nivel de Source-File no tiene un límite superior teórico. Por ejemplo, si completas el BitNode 12 cien veces, tendrás el Source-File 12.100, y tanto los multiplicadores del BitNode como las recompensas escalarán hasta ese nivel.

El Source-File 12 otorga niveles de NFG gratis según el nivel del Source-File.

En este BitNode, necesitas cambiar tu estrategia constantemente, según los multiplicadores actuales del BitNode. Estos multiplicadores se vuelven cada vez más duros a medida que subes. Se recomienda desbloquear todas las mecánicas antes de intentar niveles altos.

Ten en cuenta que, aunque en teoría no hay límite, todavía existe un límite práctico de hasta dónde puedes llegar. No obstante, no necesitarás preocuparte por ese límite durante mucho tiempo.

## BitNode 13

Este BitNode desbloquea el [Regalo de Stanek](./stanek.md). El Regalo de Stanek es una cuadrícula en la que puedes colocar fragmentos libremente. Hay muchos tipos de fragmentos, y cada tipo potencia una mecánica diferente.

Esta mecánica es versátil. Puede potenciar muchas mecánicas diferentes. Puedes decidir libremente cómo potenciarlas eligiendo los fragmentos adecuados y organizándolos en la cuadrícula como quieras.

El Regalo de Stanek reduce muchos multiplicadores en un 10%. La facción "Church of the Machine God" ofrece 2 aumentos para eliminar gradualmente esta penalización.

Debes aceptar el Regalo de Stanek antes de comprar cualquier aumento. NFG es la única excepción. Debido al efecto del Source-File 7.3, debes aceptar el Regalo de Stanek antes de unirte a la división Bladeburner si tienes ese Source-File.

Los multiplicadores de este BitNode son extremadamente duros. Deberías prepararte con cuidado antes de entrar en él. Utilizar las bonificaciones del Regalo es crucial para aliviar los multiplicadores duros.

## BitNode 14

El Source-File de este BitNode mejora los beneficios de IPvGO y desbloquea la capacidad de usar las API de trampa. Las API de trampa pueden ayudarte enormemente si las usas estratégicamente, especialmente al jugar contra oponentes difíciles. Las recompensas del Source-File:

- Multiplicadores de estadísticas más altos por Node Power.
- Desbloquea las API `ns.go.cheat`.
- Mayor favor máximo que puedes ganar para cada facción por IPvGO.

La última recompensa es bastante interesante. Si puedes ganar varias partidas seguidas de forma consistente y obtener una bonificación de favor más alta, reducirás el tiempo para alcanzar 150 puntos de favor con las facciones de IPvGO y tendrás acceso a sus aumentos mucho antes.

Los multiplicadores de este BitNode son bastante duros, pero los multiplicadores de IPvGO se mejoran significativamente. Si usas IPvGO, incluso una versión ligeramente mejorada del script del tutorial te ayudará a completar este BitNode sin muchos problemas.

## BitNode 15

Este BitNode aumenta el tamaño y la profundidad de la dark net. Esto aumenta el potencial de recompensas de la darknet en general. Como hay más servidores, hay más oportunidades de cachés de recompensas y más RAM para ejecutar `phishingAttack` por dinero y `promoteStock` para impulsar una acción con un buen pronóstico. Las recompensas del Source-File:

- Desbloquea permanentemente el router TOR y `DarkscapeNavigator.exe`, y desbloquea toda la dark web en todos los BitNodes.
- Tu nivel de carisma aumenta el salario del empleo y la ganancia de reputación; mayor velocidad de autenticación.
- Tu nivel de carisma aumenta la ganancia de reputación del trabajo de facción; mayor experiencia y dinero obtenidos de los archivos .cache.

El primer nivel del Source-File también permite usar la dark net para obtener The Red Pill del laboratorio final en todos los BitNodes (excepto BN8), lo que en algunos casos puede ser más rápido que desbloquearlo a través de Daedalus.

Sin embargo, la complejidad de lidiar con la dark net profunda y la cantidad de acertijos diferentes por resolver hacen que BN15 no sea un BitNode simple de abordar. Antes de abordar BN15, querrás experimentar con la versión básica en otros nodos para familiarizarte con él.

# Consejos de orden

## La primera elección

Repetir el BitNode 1 es la mejor elección.

- No hay modificador de penalización en el BitNode 1. Es el mejor lugar para mejorar tus scripts y prepararte para BitNodes más difíciles.
- La bonificación es enorme. Cuando mejoras el Source-File 1.1 al Source-File 1.2, obtienes una bonificación equivalente a 8 niveles de NFG.

Deberías repetirlo al menos una vez para obtener el Source-File 1.2. La mayoría de la gente completa este BitNode de una sola vez y obtiene el Source-File 1.3.

## BitNodes iniciales

Si quieres probar una jugabilidad diferente, el BitNode 2 es una buena elección. La Pandilla es simple y útil en la mayoría de los BitNodes.

El BitNode 5 es otra buena elección. La Inteligencia mejora muchas cosas y es permanente. El acceso gratuito a las API de Formulas es muy agradable. Una bonificación a los multiplicadores relacionados con el hackeo es útil en todos los BitNodes.

## BitNodes situacionales y BitNodes difíciles

Si odias hacer las cosas manualmente y quieres automatizar todo, tendrás que usar las API de Singularity del BitNode 4. Ten en cuenta que este BitNode no es fácil. Sus multiplicadores son duros, especialmente si te saltas los BitNodes iniciales y solo tienes el Source-File 1. También necesitas completarlo por completo y obtener el Source-File 4.3. De lo contrario, tendrás que pagar el enorme coste de RAM. Si no te importa hacer las cosas manualmente, el Source-File 4 no es realmente importante.

Tanto el BitNode 6 como el BitNode 7 desbloquean Bladeburner. Es lento, pero es una buena elección para superar BitNodes extremadamente difíciles (BitNode 9, BitNode 13). Idealmente, deberías completar ambos. Sin embargo, si decides usar Bladeburner solo cuando sea necesario y no quieres gastar demasiado tiempo haciendo ambos BitNodes, puedes optar por completar solo uno. El BitNode 6 es más fácil que el BitNode 7, pero el Source-File 7 mejora los multiplicadores de Bladeburner y te da acceso gratuito al aumento "The Blade's Simulacrum".

El BitNode 10 desbloquea 2 mecánicas fuertes al mismo tiempo. Las Mangas se combinan bien con muchas mecánicas, especialmente con la Pandilla y Bladeburner. El injerto es útil en todos los BitNodes. La mayoría de la gente completa este BitNode de una sola vez para obtener 8 Mangas, pero si tienes prisa, puedes completarlo una vez y obtener solo el Source-File 10.1. Si compras las 5 Mangas a la facción "The Covenant", tendrás 6 Mangas y acceso al injerto. No es lo ideal, pero sigue siendo suficientemente bueno.

El BitNode 14 mejora IPvGO. IPvGO _no_ está bloqueado detrás de este BitNode. Está disponible al principio del juego. Puedes jugarlo yendo a la CIA (Sector-12) o usando las API en `ns.go`. Si no has probado esa mecánica, deberías hacerlo ahora. IPvGO está ajustado para que siga dando beneficios adecuados incluso si tu script es solo una versión ligeramente mejorada del script del tutorial. El Source-File 14 mejora los beneficios de IPvGO y desbloquea las API de trampa, que puedes usar para mejorar tu tasa de victorias.

El BitNode 9 y el BitNode 13 desbloquean el Servidor de HackNet y el Regalo de Stanek, respectivamente. Son mecánicas poderosas que potencian otras mecánicas, pero estos BitNodes son extremadamente difíciles. Deberías prepararte con cuidado antes de entrar en ellos.

El BitNode 15 mejora la dark net. La darknet _no_ está bloqueada detrás de este BitNode. Está disponible al principio del juego. Puedes desbloquearla comprando `DarkscapeNavigator.exe` desde la terminal una vez que tengas un router TOR. Si no has experimentado con la mecánica, deberías hacerlo antes de entrar en BN15. _Puedes_ completar BN15 con un script simple que solo resuelva algunos de los tipos básicos de acertijos de servidor para obtener contraseñas y se copie a sí mismo, pero será mucho más lento que repasar y resolver una buena fracción de los acertijos de autenticación.

## BitNodes desafiantes

Es difícil recomendar la prioridad de estos BitNodes. Ofrecen desafíos únicos. Algunas personas pueden abordarlos como BitNodes iniciales sin problemas. Otras personas los completan al final, por completitud. Otras los detestan y nunca los tocan.

BitNode 3: este BitNode no es exactamente difícil. Puedes evitar la mecánica de Corporación y completarlo sin problemas usando cualquiera de las mecánicas que tengas. Mucha gente usa la Pandilla o simplemente scripts de hackeo para superarlo. Sin embargo, ese no es el objetivo del BitNode 3. Este BitNode desbloquea la Corporación, que es una de las mecánicas más controvertidas de Bitburner. O la amas o la odias. Siéntete libre de elegir tu camino.

BitNode 8: estás obligado a usar la bolsa de valores en este BitNode. La parte más difícil es escribir un buen script de bolsa de valores anterior a 4S (o al menos utilizable). Incluso con buenos scripts, completar este BitNode lleva mucho tiempo. Es un desafío interesante.

## BitNodes especiales

El BitNode 12 es un BitNode único. En la primera docena de niveles, es fácil y puedes superarlo con cualquier mecánica. Cuando la dificultad aumenta debido a multiplicadores cada vez más duros, tienes que cambiar constantemente tu estrategia y usar diferentes mecánicas. Pensar de forma creativa y aprovechar descuidos en la interacción de las mecánicas son las claves del éxito. Deberías probar este BitNode después de desbloquear todas las mecánicas.

## BitNodes malos

El BitNode 11 es difícil, pero sus recompensas son mediocres. Solo deberías hacerlo al final, por completitud.
