# API remota

Bitburner puede conectarse a un servidor WebSocket y, a partir de ahí, ese servidor puede leer y escribir datos de Bitburner mediante algunas API. El uso más común de esta función es sincronizar archivos entre Bitburner y un sistema externo. Con una herramienta de API remota, puedes escribir tus scripts en cualquier editor de texto y sincronizarlos con Bitburner.

Solo necesitas hacer 2 cosas:

- Iniciar la herramienta de API remota.
- En Bitburner, Opciones -> API remota. Establece "hostname" y "port" y luego pulsa "Connect".

## Herramientas de la comunidad

Todas estas herramientas admiten la sincronización de scripts con Bitburner y la transpilación de TypeScript/JSX a JavaScript. Ten en cuenta que Bitburner tiene soporte nativo para TypeScript/JSX.

Enlaces:

- [typescript-template](https://github.com/bitburner-official/typescript-template): una plantilla para sincronizar TypeScript/JavaScript desde tu computadora al juego.
- [viteburner](https://github.com/Tanimodori/viteburner): herramientas demonio de bitburner que usan vite para transformar scripts, sincronizar archivos, monitorizar la RAM y más.
- [bb-external-editor](https://github.com/shyguy1412/bb-external-editor): esta herramienta usa esbuild para transpilar y empaquetar tus scripts. Admite JS, TS y React, así como importar desde cualquier biblioteca npm compatible con el navegador de forma inmediata.
- [BitburnerGoFilesync](https://github.com/CTNOriginals/BitburnerGoFilesync): una herramienta CLI binaria independiente que no requiere configuración ni bibliotecas de terceros. Está diseñada para ser muy minimalista y fácil de usar de inmediato.

Tanto `typescript-template` como `BitburnerGoFilesync` tienen un conjunto pequeño de opciones y funciones; su simplicidad es intencionada.  
`viteburner` y `bb-external-editor` tienen funciones más sofisticadas y pueden ofrecer más control para casos de uso específicos.

## Consejos para solucionar problemas

- Intenta actualizar la herramienta y reiniciarla. Comprueba los mensajes de error impresos en la terminal para ver qué salió mal.
- Cuando apagas la máquina o la pones en modo de suspensión, se cierra la conexión entre Bitburner y la herramienta. Tienes que conectarte de nuevo.
- Algunos programas externos o extensiones del navegador pueden interferir con la conexión. Por ejemplo, algunos programas antivirus y extensiones bloqueadoras de anuncios pueden bloquear la conexión WebSocket.
- Algunas herramientas admiten una función que normalmente se llama "mirroring". Debes leer las instrucciones con atención antes de usarla. Esta función permite la sincronización bidireccional, pero puede sobrescribir tus scripts u otros archivos _en tu máquina_ si la configuras mal.
- Si necesitas más ayuda, pregúntanos en el canal [external-editors](https://discord.com/channels/415207508303544321/923428435618058311).

## Cómo funciona

![remote-file-api-sequence-diagram.svg](../../../images/remote-file-api-sequence-diagram.svg)

## Especificación de la API

Todas las API usan un formato de entrada/salida similar al protocolo JSON RPC 2.0.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": string,
            "params": any
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": any,
            "error": any
        }

### pushFile

Crea o actualiza un archivo.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "pushFile",
            "params": {
                "filename": string,
                "content": string,
                "server": string
            }
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": "OK"
        }

### getFile

Lee un archivo y su contenido.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "getFile",
            "params": {
                "filename": string,
                "server": string
            }
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": string
        }

### getFileMetadata

Lee los metadatos de un archivo.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "getFileMetadata",
            "params": {
                "filename": string,
                "server": string
            }
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": {
                "filename": string,
                "atime": string,
                "btime": string,
                "mtime": string
            }
        }

### deleteFile

Elimina un archivo.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "deleteFile",
            "params": {
                "filename": string,
                "server": string
            }
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": "OK"
        }

### getFileNames

Enumera todos los nombres de archivo de un servidor.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "getFileNames",
            "params": {
                "server": string
            }
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": string[]
        }

### getAllFiles

Obtiene el contenido de todos los archivos de un servidor.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "getAllFiles",
            "params": {
                "server": string
            }
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": {
                "filename": string,
                "content": string
            }[]
        }

### getAllFileMetadata

Entrada:

Obtiene el contenido de todos los archivos de un servidor.

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "getAllFileMetadata",
            "params": {
                "server": string
            }
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": {
                "filename": string,
                "atime": string
                "btime": string,
                "mtime": string,
            }[]
        }

### calculateRam

Calcula el coste de RAM en el juego de un script.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "calculateRam",
            "params": {
                "filename": string,
                "server": string
            }
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": number
        }

### getDefinitionFile

Obtiene el archivo de definición de las API de NS.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "getDefinitionFile"
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": string
        }

### getSaveFile

Obtiene los datos de la partida guardada.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "getSaveFile"
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": {
                "identifier": string,
                "binary": boolean,
                "save": string
            }
        }

### getAllServers

Obtiene todos los servidores.

Entrada:

        {
            "jsonrpc": "2.0",
            "id": number,
            "method": "getAllServers"
        }

Salida:

        {
            "jsonrpc": "2.0",
            "id": number,
            "result": {
                "hostname": string,
                "hasAdminRights": boolean,
                "purchasedByPlayer": boolean
            }[]
        }
