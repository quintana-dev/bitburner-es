import { getRandomIntInclusive } from "../../utils/helpers/getRandomIntInclusive";
import { CodingContractTypes } from "../ContractTypes";
import { CodingContractName } from "@enums";

export const hammingCode: Pick<
  CodingContractTypes,
  CodingContractName.HammingCodesEncodedBinaryToInteger | CodingContractName.HammingCodesIntegerToEncodedBinary
> = {
  [CodingContractName.HammingCodesIntegerToEncodedBinary]: {
    difficulty: 6,
    desc: (n: number): string => {
      return [
        "Se te da el siguiente valor decimal: \n",
        `${n} \n\n`,
        "Conviértelo a una representación binaria y codifícalo como un 'código Hamming extendido'.\n ",
        "El número debe convertirse a una cadena de '0' y '1' sin ceros iniciales.\n",
        "Un 'código Hamming extendido' tiene un bit de paridad adicional para mejorar la detección de errores.\n",
        "Se inserta un bit de paridad en cada posición N donde N es una potencia de 2, con el bit de paridad adicional en la posición 0.\n",
        "Los bits de paridad se usan para que el número total de bits '1' en un conjunto de datos dado sea par.\n",
        "Cada bit de paridad en la posición N considera alternativamente N bits y luego ignora N bits, comenzando en la posición N y incluyéndola.\n",
        "El bit de paridad adicional en la posición 0 considera todos los bits, incluidos los bits de paridad.\n",
        "Por ejemplo, el bit de paridad en la posición 2 considera los bits 2 a 3 y 6 a 7. El bit de paridad en la posición 1 considera los bits 1, 3, 5 y 7.\n",
        "El endianness de los bits de paridad está invertido en comparación con el endianness de los bits de datos:\n",
        "Los bits de datos se codifican con el bit más significativo primero y los bits de paridad se codifican con el bit menos significativo primero.\n",
        "El bit de paridad adicional en la posición 0 se establece al final.\n\n",
        "Ejemplos:\n\n",
        "8 en binario es 1000, y se codifica como 11110000 (pppdpddd - donde p es un bit de paridad y d es un bit de datos)\n",
        "21 en binario es 10101, y se codifica como 1001101011 (pppdpdddpd)\n\n",
        "Para más información sobre la 'regla' de codificación, consulta Wikipedia (https://wikipedia.org/wiki/Hamming_code)",
        "o los videos de 3Blue1Brown sobre códigos Hamming. (https://youtube.com/watch?v=X8jsijhllIA)\n",
        "NOTA: La entrada de Wikipedia no cubre la estructura específica del 'código Hamming extendido' usado en este contrato.",
      ].join(" ");
    },
    generate: (): number => {
      const x = Math.pow(2, 4);
      const y = Math.pow(2, getRandomIntInclusive(1, 57));
      return getRandomIntInclusive(Math.min(x, y), Math.max(x, y));
    },
    getAnswer: (data) => {
      return HammingEncode(data);
    },
    solver: (data, answer) => {
      return hammingCode[CodingContractName.HammingCodesIntegerToEncodedBinary].getAnswer(data) === answer;
    },
    convertAnswer: (ans) => ans,
    validateAnswer: (ans): ans is string => typeof ans === "string",
  },
  [CodingContractName.HammingCodesEncodedBinaryToInteger]: {
    difficulty: 9,
    desc: (n: string): string => {
      return [
        "Se te da la siguiente cadena binaria codificada: \n",
        `'${n}' \n\n`,
        "Decodifícala como un 'código Hamming extendido' y conviértela a un valor decimal.\n",
        "La cadena binaria puede incluir ceros iniciales.\n",
        "Un 'código Hamming extendido' tiene un bit de paridad adicional para mejorar la detección de errores.\n",
        "Se inserta un bit de paridad en cada posición N donde N es una potencia de 2, con el bit de paridad adicional en la posición 0.\n",
        "Los bits de paridad se usan para que el número total de bits '1' en un conjunto de datos dado sea par.\n",
        "Cada bit de paridad en la posición N considera alternativamente N bits y luego ignora N bits, comenzando en la posición N y incluyéndola.\n",
        "El bit de paridad adicional en la posición 0 considera todos los bits, incluidos los bits de paridad.\n",
        "Por ejemplo, el bit de paridad en la posición 2 considera los bits 2 a 3 y 6 a 7. El bit de paridad en la posición 1 considera los bits 1, 3, 5 y 7.\n",
        "El endianness de los bits de paridad está invertido en comparación con el endianness de los bits de datos:\n",
        "Los bits de datos se codifican con el bit más significativo primero y los bits de paridad se codifican con el bit menos significativo primero.\n",
        "El bit de paridad adicional en la posición 0 se establece al final.\n",
        "Hay una probabilidad de ~55% de que un bit en un índice aleatorio esté alterado.\n",
        "Encuentra el posible bit alterado, corrígelo y extrae el valor decimal.\n\n",
        "Ejemplos:\n\n",
        "'11110000' pasa las comprobaciones de paridad y tiene los bits de datos 1000, que es 8 en binario.\n",
        "'1001101010' falla las comprobaciones de paridad y necesita que se corrija el último bit para obtener '1001101011',",
        "después de lo cual se encuentra que los bits de datos son 10101, que es 21 en binario.\n\n",
        "Para más información sobre la 'regla' de codificación, consulta Wikipedia (https://wikipedia.org/wiki/Hamming_code)",
        "o los videos de 3Blue1Brown sobre códigos Hamming. (https://youtube.com/watch?v=X8jsijhllIA)\n",
        "NOTA: La entrada de Wikipedia no cubre la estructura específica del 'código Hamming extendido' usado en este contrato.",
      ].join(" ");
    },
    generate: (): string => {
      const _alteredBit = Math.round(Math.random());
      const x = Math.pow(2, 4);
      const y = Math.pow(2, getRandomIntInclusive(1, 57));
      const _buildArray: string[] = HammingEncodeProperly(getRandomIntInclusive(Math.min(x, y), Math.max(x, y))).split(
        "",
      );
      if (_alteredBit) {
        const _randomIndex: number = getRandomIntInclusive(0, _buildArray.length - 1);
        _buildArray[_randomIndex] = _buildArray[_randomIndex] == "0" ? "1" : "0";
      }
      return _buildArray.join("");
    },
    getAnswer: (data) => {
      return HammingDecode(data);
    },
    solver: (data, answer) => {
      return hammingCode[CodingContractName.HammingCodesEncodedBinaryToInteger].getAnswer(data) === answer;
    },
    convertAnswer: (ans) => parseInt(ans, 10),
    validateAnswer: (ans): ans is number => typeof ans === "number",
  },
};

function HammingEncode(data: number): string {
  const enc: number[] = [0];
  const data_bits: number[] = data
    .toString(2)
    .split("")
    .reverse()
    .map((value) => parseInt(value));

  let k = data_bits.length;

  /* NOTE: writing the data like this flips the endianness, this is what the
   * original implementation by Hedrauta did so I'm keeping it like it was. */
  for (let i = 1; k > 0; i++) {
    if ((i & (i - 1)) != 0) {
      enc[i] = data_bits[--k];
    } else {
      enc[i] = 0;
    }
  }

  let parityNumber = 0;

  /* Figure out the subsection parities */
  for (let i = 0; i < enc.length; i++) {
    if (enc[i]) {
      parityNumber ^= i;
    }
  }

  const parityArray = parityNumber
    .toString(2)
    .split("")
    .reverse()
    .map((value) => parseInt(value));

  /* Set the parity bits accordingly */
  for (let i = 0; i < parityArray.length; i++) {
    enc[2 ** i] = parityArray[i] ? 1 : 0;
  }

  parityNumber = 0;
  /* Figure out the overall parity for the entire block */
  for (let i = 0; i < enc.length; i++) {
    if (enc[i]) {
      parityNumber++;
    }
  }

  /* Finally set the overall parity bit */
  enc[0] = parityNumber % 2 == 0 ? 0 : 1;

  return enc.join("");
}

function HammingEncodeProperly(data: number): string {
  /* How many bits do we need?
   * n = 2^m
   * k = 2^m - m - 1
   * where k is the number of data bits, m the number
   * of parity bits and n the number of total bits. */

  let m = 1;

  while (2 ** (2 ** m - m - 1) - 1 < data) {
    m++;
  }

  const n: number = 2 ** m;
  const k: number = 2 ** m - m - 1;

  const enc: number[] = [0];
  const data_bits: number[] = data
    .toString(2)
    .split("")
    .reverse()
    .map((value) => parseInt(value));

  /* Flip endianness as in the original implementation by Hedrauta
   * and write the data back to front
   * XXX why do we do this? */
  for (let i = 1, j = k; i < n; i++) {
    if ((i & (i - 1)) != 0) {
      enc[i] = data_bits[--j] ? data_bits[j] : 0;
    }
  }

  let parityNumber = 0;

  /* Figure out the subsection parities */
  for (let i = 0; i < n; i++) {
    if (enc[i]) {
      parityNumber ^= i;
    }
  }

  const parityArray = parityNumber
    .toString(2)
    .split("")
    .reverse()
    .map((value) => parseInt(value));

  /* Set the parity bits accordingly */
  for (let i = 0; i < m; i++) {
    enc[2 ** i] = parityArray[i] ? 1 : 0;
  }

  parityNumber = 0;
  /* Figure out the overall parity for the entire block */
  for (let i = 0; i < n; i++) {
    if (enc[i]) {
      parityNumber++;
    }
  }

  /* Finally set the overall parity bit */
  enc[0] = parityNumber % 2 == 0 ? 0 : 1;

  return enc.join("");
}

function HammingDecode(data: string): number {
  let err = 0;
  const bits: number[] = [];

  /* TODO why not just work with an array of digits from the start? */
  const bitStringArray = data.split("");
  for (let i = 0; i < bitStringArray.length; ++i) {
    const bit = parseInt(bitStringArray[i]);
    bits[i] = bit;

    if (bit) {
      err ^= +i;
    }
  }

  /* If err != 0 then it spells out the index of the bit that was flipped */
  if (err) {
    /* Flip to correct */
    bits[err] = bits[err] ? 0 : 1;
  }

  /* Now we have to read the message, bit 0 is unused (it's the overall parity bit
   * which we don't care about). Each bit at an index that is a power of 2 is
   * a parity bit and not part of the actual message. */

  let ans = "";

  for (let i = 1; i < bits.length; i++) {
    /* i is not a power of two so it's not a parity bit */
    if ((i & (i - 1)) != 0) {
      ans += bits[i];
    }
  }

  /* TODO to avoid ambiguity about endianness why not let the player return the extracted (and corrected)
   * data bits, rather than guessing at how to convert it to a decimal string? */
  return parseInt(ans, 2);
}
