import type { Bladeburner } from "../Bladeburner";

import React from "react";
import { Button, Typography } from "@mui/material";
import { FactionName } from "@enums";
import { BlackOpElem } from "./BlackOpElem";
import { Router } from "../../ui/GameRoot";
import { Page } from "../../ui/Router";
import { CorruptibleText } from "../../ui/React/CorruptibleText";
import { numberOfBlackOperations } from "../data/BlackOperations";
import { finishBitNode } from "../../BitNode/BitNodeUtils";
import { Player } from "@player";

interface BlackOpPageProps {
  bladeburner: Bladeburner;
}

export function BlackOpPage({ bladeburner }: BlackOpPageProps): React.ReactElement {
  const blackOperations = bladeburner.blackOperationArray.slice(0, bladeburner.numBlackOpsComplete + 1).reverse();

  return (
    <>
      <Typography>
        Las Operaciones Negras (Black Ops) son operaciones encubiertas especiales y únicas. Cada Operación Negra
        debe desbloquearse sucesivamente completando la anterior.
        <br />
        <br />
        <b>
          Tu objetivo final al ascender por los rangos de {FactionName.Bladeburners} es completar todas las Operaciones
          Negras.
        </b>
        <br />
        <br />
        Al igual que con las operaciones normales, puedes usar un equipo para las Operaciones Negras. Si fallas una
        Operación Negra sufrirás grandes pérdidas de HP y de rango. El éxito de las Operaciones Negras se ve
        significativamente afectado por las estadísticas de combate. Muchas operaciones se benefician de la habilidad
        de Hackeo. No se ven afectadas por el Carisma.
      </Typography>

      {bladeburner.numBlackOpsComplete >= numberOfBlackOperations && (
        <Button
          sx={{ my: 1, p: 1 }}
          onClick={() => {
            if (!Player.bladeburner || Player.bladeburner.numBlackOpsComplete < numberOfBlackOperations) {
              return;
            }
            finishBitNode();
            Router.toPage(Page.BitVerse, { flume: false, quick: false });
          }}
        >
          <CorruptibleText content="Destroy w0r1d_d43m0n" spoiler={false}></CorruptibleText>
        </Button>
      )}

      {blackOperations.map((blackOperation) => (
        <BlackOpElem key={blackOperation.name} bladeburner={bladeburner} action={blackOperation} />
      ))}
    </>
  );
}
