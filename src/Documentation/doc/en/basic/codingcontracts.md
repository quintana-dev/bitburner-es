# Contratos de Programación

Los Contratos de Programación son una mecánica que permite a los jugadores ganar recompensas a cambio de resolver problemas de programación.

Los Contratos de Programación son archivos con la extensión `.cct`.
Se puede acceder a ellos a través de la [Terminal](terminal.md) o mediante [Scripts](scripts.md) usando la [API de Contratos de Programación](../../../../../markdown/bitburner.codingcontract.md).

Cada contrato tiene un número limitado de intentos.
Si das una respuesta incorrecta demasiadas veces y superas el número de intentos, el contrato se autodestruirá (se eliminará a sí mismo).

Los Contratos de Programación se generan aleatoriamente y aparecen con el tiempo. Inicialmente, solo verás una pequeña gama de los contratos más fáciles, pero a medida que avanzas en el juego se desbloquearán otros más desafiantes.
Pueden aparecer en cualquier [servidor](servers.md) (incluida tu computadora local), excepto en tus [servidores](servers.md) comprados.

## Generación de contratos

### En línea

Cada 10 minutos, el juego hace tres intentos independientes de generar un contrato en servidores normales, cada uno con una probabilidad base del
25%. Esta probabilidad disminuye según el número total de contratos en todos los servidores. En la mayoría de los casos, puedes
asumir una tasa de éxito de ~25% por intento.

### Sin conexión

Cuando se inicia el juego después de estar sin conexión, el tiempo sin conexión se usa para calcular el número de intentos de generación.
Se aplican las mismas reglas y probabilidades del proceso de generación en línea.

### Dark Net

Abrir archivos de caché en servidores de [darknet](../programming/darknet.md) también tiene la probabilidad de generar un contrato, pero con
recompensas más bajas. Los contratos generados de esta manera otorgan recompensas un 50% más bajas que los generados aleatoriamente en servidores normales.

## Ejecutar en la Terminal

Para ejecutar un Contrato de Programación en la [Terminal](terminal.md), simplemente usa el comando `run`:

    $ run some-contract.cct

Hacer esto abrirá una ventana emergente.
La ventana emergente mostrará el problema del contrato, el número de intentos restantes y un área para proporcionar una respuesta.

## Interactuar mediante scripts

Consulta la [API de Contratos de Programación](../../../../../markdown/bitburner.codingcontract.md).
Interactuar con los Contratos de Programación a través de la [Terminal](terminal.md) puede volverse tedioso cuantos más contratos resuelvas.
Considera usar las API para automatizar varios aspectos de tu solución.
Por ejemplo, algunos contratos tienen soluciones largas, mientras que otros tienen soluciones aún más largas.
Puede que quieras usar las API para automatizar el proceso de enviar tu solución en lugar de copiar y pegar una solución larga en un cuadro de respuesta.
Las API también se pueden usar para descubrir información útil sobre un contrato, incluido el número de intentos que te quedan, el tipo de contrato y su dificultad.
También se pueden usar para probar tu algoritmo para un tipo de contrato específico mediante [generar contratos ficticios](../../../../../markdown/bitburner.codingcontract.createdummycontract.md).

Sin embargo, usar las API tiene un coste.
Como la mayoría de las funciones de otras API, casi todas las funciones de las API tienen un coste de RAM.

Dependiendo de qué función uses, es posible que la [RAM](ram.md) inicial de tu servidor local no sea suficiente para permitirte usar varias funciones de la API.
Planea mejorar la [RAM](ram.md) de tu servidor local si quieres usar las API.

La función [`getContractTypes`](../../../../../markdown/bitburner.codingcontract.getcontracttypes.md) es gratuita y devuelve una lista de todos los tipos de contrato que hay actualmente en el juego.

## Enviar soluciones

### Reglas generales

Diferentes tipos de problemas de contrato requerirán diferentes tipos de soluciones.
Algunas pueden ser números, otras pueden ser cadenas o arrays.

Si un contrato pide un formato de solución específico, usa ese.
De lo contrario, sigue estas reglas al enviar soluciones:

- Las soluciones de tipo cadena (por ejemplo, Ruta más corta en una cuadrícula) **no** deben tener comillas que rodeen la cadena (a menos que se pida específicamente). Por ejemplo, si tu respuesta es `foo` (3 caracteres: f, o, o), simplemente envía esos 3 caracteres. No envíes `"foo"` (5 caracteres).
  Solo se deben incluir las comillas que formen parte de la solución real de la cadena.
- En las soluciones de array de cadenas (por ejemplo, Generar direcciones IP), necesitas usar comillas dobles alrededor de los valores de cadena. No uses comillas simples (`''`) ni comillas invertidas (\`\`). Por ejemplo, si tu respuesta es un array que contiene `foo` (3 caracteres: f, o, o) y `bar` (3 caracteres: b, a, r), debes enviar `["foo", "bar"]`. No envíes `['foo', 'bar']`.
- Las soluciones de tipo array deben enviarse con cada elemento del array separado por comas.
- Las soluciones numéricas deben enviarse normalmente, como se espera.
- Lee la descripción con atención. Algunos contratos (por ejemplo, el contrato "Square Root") especifican claramente el formato de solución esperado.
- Si el formato de solución no es una cadena, no debes convertir la respuesta a una cadena. Lee las siguientes secciones con atención si lo haces.

### Conversión de cadenas

Por comodidad (por ejemplo, enviar la respuesta a través de la interfaz) y por compatibilidad hacia atrás, el juego acepta una respuesta de cadena incluso cuando
el formato de solución no es una cadena. En estos casos, el juego convierte tu respuesta de cadena al formato esperado. Sin embargo,
esta conversión tiene muchas trampas.

La conversión de cadenas solo importa cuando envías la respuesta a través de la interfaz (tu respuesta, escrita en el cuadro de texto, siempre es una cadena). Cuando llamas a la API `ns.codingcontract.attempt`, nunca debes convertir tu respuesta que no es cadena a una cadena, a menos que se pida específicamente.

Primero, con los arrays, el par de corchetes más externo es opcional. Por ejemplo, ambos de los siguientes son formatos de solución válidos:

- `1,2,3`
- `[1,2,3]`

Nota:

- Si la solución es un array multidimensional, entonces todos los arrays que no sean el array más externo SÍ requieren los corchetes. Por ejemplo, un array de arrays se puede enviar como uno de los siguientes:
  - `[1,2],[3,4]`
  - `[[1,2],[3,4]]`
- La cadena vacía se convierte en un array vacío.
- `"[]"` (la cadena que contiene solo 2 caracteres de corchete; las comillas dobles no forman parte de esa cadena) se convierte en un array vacío.

Segundo, en la interfaz:

- Si tu respuesta es una cadena vacía, debes dejar el cuadro de texto vacío. NO uses `""`, `''` ni \`\`.
- Si la respuesta es una cadena no vacía, escríbela tal cual. Por ejemplo, si tu respuesta es la palabra `foo`, escribe `foo` (3 caracteres: f, o, o). NO añadas ningún tipo de comillas.
- Si la respuesta es un array que contiene cadenas, usa comillas dobles para las cadenas. NO uses comillas simples ni comillas invertidas. Por ejemplo, si tu respuesta es un array que contiene la palabra `foo`, escribe `["foo"]` (7 caracteres: corchete, comilla doble, f, o, o, comilla doble, corchete). Los corchetes son opcionales, como se indicó anteriormente, pero recomendamos incluirlos.

### Consejos

Si un contrato no espera una cadena, no debes enviar una cadena. Para los contratos que no esperan una solución de cadena,
tu respuesta nunca debe ser una cadena, así que si envías una cadena, significa que convertiste tu respuesta que no era cadena
a una cadena. Esto suele ser lo incorrecto.

Recuerda que la conversión de cadenas es por comodidad de la interfaz y compatibilidad hacia atrás. Si usas las API de NS, no realices ninguna
conversión de cadenas a menos que se pida específicamente.

Por ejemplo, supongamos que un contrato requiere que la respuesta sea un array que contenga cadenas, y determinas que esas
cadenas son `foo` y `bar`. Tu código debería verse así:

```js
const firstString = "foo";
const secondString = "bar";
const answer = [firstString, secondString];
ns.codingcontract.attempt(answer, "filename.cct");
```

¡No hay conversión!

En la sección "Reglas generales" anterior, con las soluciones de array de cadenas, decimos `Don't use single quotes or backticks`.
Sin embargo, este código funciona:

<!-- prettier-ignore -->
```js
const firstString = 'foo'; // Single quotes
const secondString = 'bar'; // Single quotes
const answer = [firstString, secondString];
ns.codingcontract.attempt(answer, "filename.cct");
```

¿Por qué?

En este código, envías un array que contiene 2 cadenas. En JS, `"foo"` y `'foo'` son la misma cadena. Sin embargo, si
envías tu respuesta como una cadena, necesitas convertir tu array a una cadena, y la cadena `["foo", "bar"]` no es
igual que la cadena `['foo', 'bar']`.

Internamente, usamos `JSON.parse` para convertir la respuesta de cadena, y `['foo', 'bar']` no es una representación de cadena válida
de un array. En JSON, una cadena debe estar encerrada entre comillas dobles. No se permiten comillas simples ni comillas invertidas.

Esta es una razón por la que no debes convertir tu respuesta a una cadena a menos que se solicite. Si envías tu array tal cual,
no necesitas preocuparte por los tipos de comillas.

Veamos otro ejemplo:

```js
const firstString = "foo";
const secondString = "bar";
const answer = [firstString, secondString];
ns.codingcontract.attempt(answer.toString(), "filename.cct");
ns.codingcontract.attempt(String(answer), "filename.cct");
```

NO llames a toString() ni uses métodos similares para convertir tu array de cadenas a una cadena. `["foo", "bar"]` se
convertirá en `foo,bar`. Para los contratos que esperan un array de cadenas, enviar esta cadena hace que se interprete como
`[foo,bar]`, que luego se pasa a `JSON.parse`. Sin embargo, `[foo,bar]` no es JSON válido (le faltan las comillas dobles), por lo que
tu respuesta será inválida.

## Recompensas

Actualmente hay cuatro recompensas posibles por resolver un Contrato de Programación:

- [Reputación](reputation.md) de [Facción](factions.md) para una [Facción](factions.md) específica
- [Reputación](reputation.md) de [Facción](factions.md) para todas las [Facciones](factions.md) de las que eres miembro
- [Reputación](reputation.md) de [Empresa](companies.md) para una [Empresa](companies.md) específica
- Dinero

El tipo de recompensa se elige aleatoriamente en el momento de aparición. Si la recompensa elegida no es válida al completarlo (por ejemplo, no se cumplen los requisitos),
se recurre a un tipo alternativo:

- Reputación de una facción específica → Dinero
- Reputación de todas las facciones → Dinero
- Reputación de empresa → Reputación de una facción específica o reputación de todas las facciones (50% de probabilidad cada una).
  Si la recompensa alternativa tampoco es válida, la recompensa predeterminada es Dinero.

Por ejemplo, si un contrato está configurado para recompensar "Reputación de todas las facciones" pero no te has unido a ninguna facción en el momento
de enviarlo, recibirás Dinero en su lugar.

La cantidad de la recompensa varía según la dificultad del problema planteado por el Contrato de Programación.

## Notas

- El comando CLI `scp` y la API `ns.scp` no funcionan en los Contratos de Programación.
