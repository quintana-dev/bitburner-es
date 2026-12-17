import type { Bladeburner } from "../Bladeburner";

import React from "react";
import { OperationElem } from "./OperationElem";
import { Typography } from "@mui/material";

interface OperationPageProps {
  bladeburner: Bladeburner;
}

export function OperationPage({ bladeburner }: OperationPageProps): React.ReactElement {
  const operations = Object.values(bladeburner.operations);
  return (
    <>
      <Typography>
        Realiza operaciones para la división Bladeburner. Fallar una operación reducirá tu rango de Bladeburner. También
        te hará perder HP, lo que puede llevarte a la hospitalización. En general, las operaciones son más difíciles y
        severas que los contratos, pero también son más gratificantes.
        <br />
        <br />
        Las operaciones pueden afectar el nivel de caos y la población de Synthoids de tu ciudad actual. Los efectos
        exactos varían entre las distintas operaciones.
        <br />
        <br />
        En las operaciones puedes usar un equipo. Primero debes reclutar miembros del equipo. Un equipo más grande
        mejorará tus probabilidades de éxito.
        <br />
        <br />
        Puedes desbloquear operaciones de mayor nivel completándolas con éxito. Las operaciones de mayor nivel son más
        difíciles, pero otorgan más rango y experiencia.
      </Typography>
      {operations.map((operation) => (
        <OperationElem key={operation.name} bladeburner={bladeburner} action={operation} />
      ))}
    </>
  );
}
