export const ConsoleHelpText: {
  [key: string]: string[];
  helpList: string[];
  automate: string[];
  clear: string[];
  cls: string[];
  help: string[];
  log: string[];
  skill: string[];
  start: string[];
  stop: string[];
} = {
  helpList: [
    "Usa 'help [command]' para obtener más información sobre un comando de consola de Bladeburner en particular.",
    " ",
    "    automate [var] [val] [hi/low] Configura una automatización simple para las tareas de Bladeburner",
    "    clear/cls                     Limpia la consola",
    "    help [cmd]                    Muestra este texto de ayuda, o el texto de ayuda de un comando específico",
    "    log [en/dis] [type]           Activa o desactiva el registro de eventos y acciones",
    "    skill [action] [name]         Sube de nivel o muestra información sobre tus habilidades de Bladeburner",
    "    start [type] [name]           Inicia una acción/tarea de Bladeburner",
    "    stop                          Detiene tu acción/tarea actual de Bladeburner",
    " ",
  ],
  automate: [
    "Uso: automate [var] [val] [hi/low]",
    " ",
    "Una forma sencilla de automatizar tus acciones de Bladeburner. Este comando de consola se puede usar " +
      "para iniciar automáticamente una acción cuando tu aguante supera cierto umbral, y " +
      "cambiar automáticamente a otra acción cuando tu aguante cae por debajo de otro umbral.",
    " ",
    "    automate status - Consulta el estado actual de tu automatización y obtén una breve descripción de lo que hará",
    "    automate en - Activa la función de automatización",
    "    automate dis - Desactiva la función de automatización",
    " ",
    "Hay cuatro propiedades que deben configurarse para que esta automatización funcione correctamente. Así es como se configuran:",
    " ",
    "    automate stamina 100 high",
    "    automate contract Tracking high",
    "    automate stamina 50 low",
    "    automate general 'Field Analysis' low",
    " ",
    "Usar los cuatro comandos de consola anteriores configurará la automatización para realizar contratos de Tracking " +
      "si tu aguante es de 100 o más, y luego cambiar a Field Analysis si tu aguante cae por debajo de " +
      "50. Ten en cuenta que, al configurar la acción, el nombre de la acción DISTINGUE entre mayúsculas y minúsculas. Debe " +
      "coincidir exactamente con el nombre que se muestra en la interfaz.",
    " ",
  ],
  clear: ["Uso: clear", " ", "Limpia la consola", " "],
  cls: ["Uso: cls", " ", "Limpia la consola", " "],
  help: [
    "Uso: help [command]",
    " ",
    "Ejecutar 'help' sin argumentos muestra el texto de ayuda general, que enumera todos los comandos de consola " +
      "y una breve descripción de lo que hacen. Se puede especificar un comando para obtener un texto de ayuda más específico " +
      "sobre ese comando en particular. Por ejemplo:",
    " ",
    "    help automate",
    " ",
    "mostrará información específica sobre el uso del comando de consola automate",
    " ",
  ],
  log: [
    "Uso: log [en/dis] [type]",
    " ",
    "Activa o desactiva el registro. Por defecto, los resultados de completar acciones como contratos/operaciones se registran " +
      "en la consola. También hay eventos aleatorios que se registran en la consola. Las cinco categorías de " +
      "cosas que se registran son:",
    " ",
    "[general, contracts, ops, blackops, events]",
    " ",
    "El registro de estas categorías se puede activar o desactivar así:",
    " ",
    "    log dis contracts - Desactiva el registro que ocurre cuando se completan contratos",
    "    log en contracts - Activa el registro que ocurre cuando se completan contratos",
    "    log dis events - Desactiva el registro de eventos aleatorios de Bladeburner",
    " ",
    "El registro se puede activar/desactivar de forma universal usando la palabra clave 'all':",
    " ",
    "    log dis all",
    "    log en all",
    " ",
  ],
  skill: [
    "Uso: skill [action] [name]",
    " ",
    "Sube de nivel o muestra información sobre tus habilidades.",
    " ",
    "Para mostrar información sobre todas tus habilidades y tus multiplicadores, usa:",
    " ",
    "    skill list",
    " ",
    "Para mostrar información sobre una habilidad específica, especifica el nombre de la habilidad a continuación. " +
      "Ten en cuenta que el nombre de la habilidad distingue entre mayúsculas y minúsculas. Escríbelo exactamente como se ve en la interfaz. Si " +
      "el nombre de la habilidad contiene espacios, encierra el nombre de la habilidad entre comillas dobles:",
    " ",
    "    skill list Reaper",
    "    skill list 'Digital Observer'",
    " ",
    "Este comando de consola también se puede usar para subir de nivel las habilidades:",
    " ",
    "    skill level [skill name]",
    " ",
  ],
  start: [
    "Uso: start [type] [name]",
    " ",
    "Inicia una acción. Una acción se especifica por su tipo y su nombre. El " +
      "nombre distingue entre mayúsculas y minúsculas. Debe aparecer exactamente como aparece en la interfaz. Si " +
      "el nombre de la acción contiene espacios, enciérralo entre comillas dobles. " +
      "Los tipos de acción válidos incluyen:",
    " ",
    "[general, contract, op, blackop]",
    " ",
    "Ejemplos:",
    " ",
    "    start contract Tracking",
    "    start op 'Undercover Operation'",
    " ",
  ],
  stop: ["Uso: stop", " ", "Detiene tu acción actual y te deja inactivo.", " "],
};
