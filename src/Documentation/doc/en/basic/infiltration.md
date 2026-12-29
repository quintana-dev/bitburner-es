# Infiltración

La infiltración es una mecánica de juego que te permite infiltrarte en las instalaciones de una [Empresa](companies.md) para intentar robar sus secretos clasificados.
Estos secretos se pueden vender por dinero o por [Reputación](reputation.md) con una [Facción](factions.md).

## Descripción general

Muchas empresas tienen instalaciones en las que puedes intentar infiltrarte.
Al infiltrarte, puedes robar secretos clasificados de la [Empresa](companies.md) y luego venderlos por dinero o por [Reputación](reputation.md) de [Facción](factions.md).
Para intentar infiltrarte en una [Empresa](companies.md), visita una [Empresa](companies.md) a través del menú [Mundo](world.md).
Habrá una opción que dice 'Infiltrate [Company](companies.md)'.

Cuando te infiltras en una [Empresa](companies.md), se te presentarán breves desafíos activos.

- Ninguno de los desafíos usa el ratón.
- La mayoría de los desafíos usan la barra espaciadora como `action`.
- Algunos desafíos usan WASD o las flechas de forma intercambiable.
- Unos pocos usan el resto del teclado.

Cada ubicación en la que se puede infiltrar tiene 3 valores importantes:

- Dificultad: afecta a lo difíciles que son los desafíos. Este valor depende de tus estadísticas "comunes" (estadísticas de combate y carisma). Se reduce cuando mejoras tus estadísticas. No se recomienda intentar infiltraciones cuando la dificultad está por encima de lo normal. No podrás infiltrarte en una ubicación si la dificultad de esa ubicación es "Impossible" (100 en la interfaz; 3.5 en la API de NS).
- Nivel de autorización máximo: es el número de desafíos que necesitas superar para recibir la recompensa de la infiltración.
- Nivel de seguridad inicial: afecta a la dificultad y a las recompensas.

Cada vez que completas con éxito un desafío de infiltración y pasas al nivel de autorización superior, la dificultad "efectiva" aumenta. El valor de dificultad en la pantalla de introducción es el valor inicial para el primer nivel de autorización. Cuando pasas a niveles superiores, este valor aumenta, por lo que los desafíos se vuelven más difíciles.

Cada vez que fallas un desafío de infiltración, recibirás daño según el nivel de seguridad inicial de la ubicación.
Si tus HP se reducen a 0, serás hospitalizado y la infiltración terminará de inmediato.

Las recompensas de infiltración dependen de:

- Nivel de autorización máximo. Mayor nivel de autorización máximo = mayores recompensas.
- Nivel de seguridad inicial. Mayor nivel de seguridad inicial = mayores recompensas.
- Aumento "SoA - phyzical WKS harmonizer".
- Demanda del mercado. Es un multiplicador.
- Una estadística del final del juego. Sabrás cuál es cuando llegues al final del juego.
- Un multiplicador del final del juego. Sabrás cuál es cuando llegues al final del juego.

Cada vez que completas una infiltración, la demanda del mercado se reduce, por lo que recibes menos recompensas. La demanda del mercado se recupera de forma natural con el tiempo. El valor efectivo de este multiplicador siempre está en el rango de [0, 1]. La interfaz puede mostrar un valor negativo para indicar lo bajo que está actualmente.

La idea errónea más común sobre las recompensas de infiltración es que dependen de tus niveles de habilidad. Esto es incorrecto. Las recompensas **NO** dependen de tus niveles de habilidad.

Consejos para aumentar las recompensas de infiltración:

- Mejora tus estadísticas. Tener estadísticas más altas no aumenta las recompensas, pero te permite infiltrarte en ubicaciones más difíciles. Entrenar en gimnasios, cometer crímenes y trabajar para empresas/facciones son formas buenas y fáciles de mejorar las estadísticas. Después de obtener estadísticas más altas, puedes infiltrarte en ubicaciones más difíciles (mayor nivel de autorización máximo, mayor nivel de seguridad inicial) para obtener mayores recompensas.
- Aumenta la estadística del final del juego mencionada anteriormente.
- Compra aumentos de SoA (especialmente "SoA - phyzical WKS harmonizer").

## Lista de desafíos

### Ataca al centinela distraído

Pulsa la barra espaciadora para atacar cuando el centinela baje la guardia y esté distraído. ¡No lo alertes!

Hay 3 fases:

1. Vigilando: el centinela está vigilando. Atacar resultará en un fallo.
2. Distraído: el centinela está distraído. Atacar resultará en una victoria.
3. Alertado: el centinela está alertado. Atacar resultará en un fallo.

### Cierra los corchetes

Introduce todos los corchetes correspondientes en orden inverso.

### Escríbelo al revés

Escribe las palabras que están escritas al revés.

### Di algo agradable sobre el guardia.

Usa las flechas para encontrar un cumplido para el guardia.

### ¡Introduce el código!

Coincide con las flechas tal como aparecen.

### ¡Combina los símbolos!

Mueve el cursor hasta el símbolo correspondiente y pulsa espacio para confirmar.

### ¡Recuerda todas las minas!

Al principio, el cursor no se puede mover: recuerda las posiciones de las minas.  
Después, mueve el cursor y pulsa espacio para marcar las minas en el tablero.

### Corta los cables

Sigue las instrucciones y pulsa los números `1` a `9` para cortar los cables adecuados.
