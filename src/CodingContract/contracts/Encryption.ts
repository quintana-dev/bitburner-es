import { CodingContractTypes } from "../ContractTypes";
import { CodingContractName } from "../Enums";

export const encryption: Pick<
  CodingContractTypes,
  CodingContractName.EncryptionICaesarCipher | CodingContractName.EncryptionIIVigenereCipher
> = {
  [CodingContractName.EncryptionICaesarCipher]: {
    desc: (data: [string, number]): string => {
      return [
        "El cifrado César es una de las técnicas de cifrado más simples.",
        "Es un tipo de cifrado por sustitución en el que cada letra del texto plano ",
        "se reemplaza por una letra un número fijo de posiciones más abajo en el alfabeto.",
        "Por ejemplo, con un desplazamiento a la izquierda de 3, D se reemplazaría por A, ",
        "E se convertiría en B y A se convertiría en X (por la rotación).\n\n",
        "Se te da un arreglo con dos elementos:\n",
        `  ["${data[0]}", ${data[1]}]\n`,
        "El primer elemento es el texto plano, el segundo elemento es el valor de desplazamiento a la izquierda.\n\n",
        "Devuelve el texto cifrado como una cadena en mayúsculas. Los espacios permanecen igual.",
      ].join(" ");
    },
    difficulty: 1,
    generate: (): [string, number] => {
      // return [plaintext, shift value]
      const words = [
        "ARRAY",
        "CACHE",
        "CLOUD",
        "DEBUG",
        "EMAIL",
        "ENTER",
        "FLASH",
        "FRAME",
        "INBOX",
        "LINUX",
        "LOGIC",
        "LOGIN",
        "MACRO",
        "MEDIA",
        "MODEM",
        "MOUSE",
        "PASTE",
        "POPUP",
        "PRINT",
        "QUEUE",
        "SHELL",
        "SHIFT",
        "TABLE",
        "TRASH",
        "VIRUS",
      ];
      return [
        words
          .sort(() => Math.random() - 0.5)
          .slice(0, 5)
          .join(" "),
        Math.floor(Math.random() * 25 + 1),
      ];
    },
    getAnswer: (data) => {
      // data = [plaintext, shift value]
      // build char array, shifting via map and join to final results
      const cipher = [...data[0]]
        .map((a) => (a === " " ? a : String.fromCharCode(((a.charCodeAt(0) - 65 - data[1] + 26) % 26) + 65)))
        .join("");
      return cipher;
    },
    solver: (data, answer) => {
      return encryption[CodingContractName.EncryptionICaesarCipher].getAnswer(data) === answer;
    },
    convertAnswer: (ans) => ans,
    validateAnswer: (ans): ans is string => typeof ans === "string",
  },
  [CodingContractName.EncryptionIIVigenereCipher]: {
    desc: (data: [string, string]): string => {
      return [
        "El cifrado Vigenère es un tipo de sustitución polialfabética. Utiliza ",
        "el cuadrado de Vigenère para cifrar y descifrar texto plano con una palabra clave.\n\n",
        "  Cuadrado de Vigenère:\n",
        "         A B C D E F G H I J K L M N O P Q R S T U V W X Y Z \n",
        "       +----------------------------------------------------\n",
        "     A | A B C D E F G H I J K L M N O P Q R S T U V W X Y Z \n",
        "     B | B C D E F G H I J K L M N O P Q R S T U V W X Y Z A \n",
        "     C | C D E F G H I J K L M N O P Q R S T U V W X Y Z A B\n",
        "     D | D E F G H I J K L M N O P Q R S T U V W X Y Z A B C\n",
        "     E | E F G H I J K L M N O P Q R S T U V W X Y Z A B C D\n",
        "                ...\n",
        "     Y | Y Z A B C D E F G H I J K L M N O P Q R S T U V W X\n",
        "     Z | Z A B C D E F G H I J K L M N O P Q R S T U V W X Y\n\n",
        "Para cifrar, cada letra del texto plano se empareja con la letra correspondiente de una palabra clave repetida.",
        "Por ejemplo, el texto plano DASHBOARD se cifra con la palabra clave LINUX:\n",
        "   Texto plano: DASHBOARD\n",
        "   Palabra clave:   LINUXLINU\n",
        "Así, la primera letra D se empareja con la primera letra de la clave L. Por lo tanto, la fila D y la columna L del ",
        "cuadrado de Vigenère se usan para obtener la primera letra cifrada O. Esto debe repetirse para todo el texto cifrado.\n\n",
        "Se te da un arreglo con dos elementos:\n",
        `  ["${data[0]}", "${data[1]}"]\n`,
        "El primer elemento es el texto plano, el segundo elemento es la palabra clave.\n\n",
        "Devuelve el texto cifrado como una cadena en mayúsculas.",
      ].join(" ");
    },
    difficulty: 2,
    generate: (): [string, string] => {
      // return [plaintext, keyword]
      const words = [
        "ARRAY",
        "CACHE",
        "CLOUD",
        "DEBUG",
        "EMAIL",
        "ENTER",
        "FLASH",
        "FRAME",
        "INBOX",
        "LINUX",
        "LOGIC",
        "LOGIN",
        "MACRO",
        "MEDIA",
        "MODEM",
        "MOUSE",
        "PASTE",
        "POPUP",
        "PRINT",
        "QUEUE",
        "SHELL",
        "SHIFT",
        "TABLE",
        "TRASH",
        "VIRUS",
      ];
      const keys = [
        "ALGORITHM",
        "BANDWIDTH",
        "BLOGGER",
        "BOOKMARK",
        "BROADBAND",
        "BROWSER",
        "CAPTCHA",
        "CLIPBOARD",
        "COMPUTING",
        "COMMAND",
        "COMPILE",
        "COMPRESS",
        "COMPUTER",
        "CONFIGURE",
        "DASHBOARD",
        "DATABASE",
        "DESKTOP",
        "DIGITAL",
        "DOCUMENT",
        "DOWNLOAD",
        "DYNAMIC",
        "EMOTICON",
        "ENCRYPT",
        "EXABYTE",
        "FIREWALL",
        "FIRMWARE",
        "FLAMING",
        "FLOWCHART",
        "FREEWARE",
        "GIGABYTE",
        "GRAPHICS",
        "HARDWARE",
        "HYPERLINK",
        "HYPERTEXT",
        "INTEGER",
        "INTERFACE",
        "INTERNET",
        "ITERATION",
        "JOYSTICK",
        "JUNKMAIL",
        "KEYBOARD",
        "KEYWORD",
        "LURKING",
        "MACINTOSH",
        "MAINFRAME",
        "MALWARE",
        "MONITOR",
        "NETWORK",
        "NOTEBOOK",
        "COMPUTER",
        "OFFLINE",
        "OPERATING",
        "PASSWORD",
        "PHISHING",
        "PLATFORM",
        "PODCAST",
        "PRINTER",
        "PRIVACY",
        "PROCESS",
        "PROGRAM",
        "PROTOCOL",
        "REALTIME",
        "RESTORE",
        "RUNTIME",
        "SCANNER",
        "SECURITY",
        "SHAREWARE",
        "SNAPSHOT",
        "SOFTWARE",
        "SPAMMER",
        "SPYWARE",
        "STORAGE",
        "TERMINAL",
        "TEMPLATE",
        "TERABYTE",
        "TOOLBAR",
        "TYPEFACE",
        "USERNAME",
        "UTILITY",
        "VERSION",
        "VIRTUAL",
        "WEBMASTER",
        "WEBSITE",
        "WINDOWS",
        "WIRELESS",
        "PROCESSOR",
      ];
      return [
        words
          .sort(() => Math.random() - 0.5)
          .slice(0, 5)
          .join(""),
        keys.sort(() => Math.random() - 0.5)[0],
      ];
    },
    getAnswer: (data) => {
      // data = [plaintext, keyword]
      // build char array, shifting via map and corresponding keyword letter and join to final results
      const cipher = [...data[0]]
        .map((a, i) => {
          return a === " "
            ? a
            : String.fromCharCode(((a.charCodeAt(0) - 2 * 65 + data[1].charCodeAt(i % data[1].length)) % 26) + 65);
        })
        .join("");
      return cipher;
    },
    solver: (data, answer) => {
      return encryption[CodingContractName.EncryptionIIVigenereCipher].getAnswer(data) === answer;
    },
    convertAnswer: (ans) => ans,
    validateAnswer: (ans): ans is string => typeof ans === "string",
  },
};
