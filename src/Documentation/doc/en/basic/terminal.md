# Terminal

La Terminal es un programa emulador de consola que te permite interactuar con otros [Servidores](servers.md) del juego.
Se puede acceder a ella haciendo clic en la pestaña `Terminal` del menú de navegación en el lado izquierdo del juego (es posible que tengas que expandir el encabezado 'Hacking' para ver la pestaña `Terminal`).
Como alternativa, se puede usar el atajo Alt + t para abrir la Terminal.

## Sistema de archivos (Directorios)

La Terminal contiene un sistema de archivos muy básico para ayudarte a organizar archivos en diferentes directorios.
Ten en cuenta que **no** es una implementación de sistema de archivos _real_, sino que se basa casi por completo en manipulación de cadenas.
Por esta razón, algunas características que se encuentran en los sistemas de archivos del mundo real no existen en nuestra Terminal. Por ejemplo:

- El autocompletado con tabulador no funciona con rutas relativas
- **Los comandos `mv` y `rm` solo aceptan rutas de archivo completas en sus argumentos.**
  **No actúan sobre directorios.**

Estas características suelen estar presentes en los sistemas de archivos Linux y aún no se han añadido al juego.

## Directorios

Para crear un directorio, simplemente nombra un archivo usando una ruta absoluta completa al estilo Linux:

    /scripts/myScript.js

Esto creará automáticamente un "directorio" llamado `scripts`.
También funcionará para subdirectorios:

    /scripts/hacking/helpers/myHelperScripts.js

Los archivos en el directorio raíz no necesitan comenzar con una barra inclinada:

    thisIsAFileInTheRootDirectory.txt

Ten en cuenta que **no hay forma de crear o eliminar directorios manualmente.**
La creación y eliminación de "directorios" se gestiona automáticamente a medida que creas, renombras o eliminas archivos en el juego.

## Rutas absolutas y relativas

Muchos comandos de la Terminal aceptan tanto rutas absolutas como relativas para especificar un archivo.

Una ruta absoluta especifica la ubicación del archivo desde el directorio raíz (/).
Cualquier ruta que comience con la barra inclinada es una ruta absoluta:

    $ nano /scripts/myScript.js
    $ cat /serverList.txt

Una ruta relativa especifica la ubicación del archivo en relación con el directorio de trabajo actual.
Cualquier ruta que **no** comience con una barra inclinada es una ruta relativa.
Ten en cuenta que los símbolos de punto al estilo Linux funcionarán para rutas relativas:

    . (un solo punto) - representa el directorio actual
    .. (dos puntos) - representa el directorio superior

    $ cd ..
    $ nano ../scripts/myScript.js
    $ nano ../../helper.js

Para obtener detalles adicionales sobre cómo especificar rutas y referencias en scripts, consulta [Scripts](scripts.md).

## Análisis de argumentos

Al evaluar un comando de terminal, los argumentos se analizan inicialmente según los espacios en blanco (normalmente espacios).
Cada carácter de espacio en blanco indica el final de un argumento y, potencialmente, el inicio de uno nuevo.
Para la mayoría de los comandos de terminal, esto es todo lo que necesitas saber.

Sin embargo, al ejecutar scripts, puede ser importante conocer detalles específicos, especialmente dos puntos principales:

- Se pueden usar comillas para envolver un solo argumento y forzar que se analice como una cadena.
  Cualquier espacio en blanco dentro de las comillas no hará que se analice un nuevo argumento.
- Cualquier cosa que pueda representar un número se convierte automáticamente a número, a menos que esté rodeada de comillas.

Aquí tienes un ejemplo que muestra cómo funcionan estas reglas.
Considera el siguiente script `argType.js`:

    export async function main(ns) {
        ns.tprint("Number of args: " + ns.args.length);
        for (var i = 0; i < ns.args.length; ++i) {
            ns.tprint(typeof ns.args[i]);
        }
    }

Entonces, si ejecutamos el siguiente comando de terminal:

    $ run argType.js 123 1e3 "5" "this is a single argument"

Veremos lo siguiente en la Terminal:

    Running script with 1 thread(s), pid 1 and args: [123, 1000, "5", "this is a single argument"].
    argType.js: Number of args: 4
    argType.js: number
    argType.js: number
    argType.js: string
    argType.js: string

## Encadenar comandos

Puedes ejecutar varios comandos de Terminal a la vez separando cada comando
con un punto y coma (;). Por ejemplo:

    $ run foo.js; tail foo.js

Los comandos encadenados **no** esperan a que funcionen como `hack` o `wget` terminen su ejecución, por lo que puede que no siempre funcionen como se espera.

## Peculiaridades

Cuando tus scripts renderizan un cuadro de texto (por ejemplo, `<input>`, `<textarea>`) con el atributo `autoFocus` en la terminal o en la ventana de registro de tail, es posible que no reciba el foco automáticamente como se espera. Para ser precisos, el cuadro de texto recibe el foco, pero la terminal puede volver a recuperarlo de inmediato. Esto depende del momento específico del renderizado.
