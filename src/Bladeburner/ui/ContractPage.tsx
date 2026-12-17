import type { Bladeburner } from "../Bladeburner";

import * as React from "react";
import { ContractElem } from "./ContractElem";
import { Typography } from "@mui/material";

interface ContractPageProps {
  bladeburner: Bladeburner;
}

export function ContractPage({ bladeburner }: ContractPageProps): React.ReactElement {
  const contracts = Object.values(bladeburner.contracts);
  return (
    <>
      <Typography>
        Completa contratos para aumentar tu rango de Bladeburner y ganar dinero. Si fallas un contrato perderás HP,
        lo que puede llevarte a la hospitalización.
        <br />
        <br />
        Puedes desbloquear contratos de mayor nivel completándolos con éxito. Los contratos de mayor nivel son más
        difíciles, pero otorgan más rango, experiencia y dinero.
      </Typography>
      {contracts.map((contract) => (
        <ContractElem key={contract.name} bladeburner={bladeburner} action={contract} />
      ))}
    </>
  );
}
