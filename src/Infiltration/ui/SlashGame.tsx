import { Box, Paper, Typography } from "@mui/material";
import React from "react";
import { GameTimer } from "./GameTimer";
import type { Infiltration } from "../Infiltration";
import type { SlashModel } from "../model/SlashModel";

interface IProps {
  state: Infiltration;
  stage: SlashModel;
}

export function SlashGame({ stage }: IProps): React.ReactElement {
  return (
    <>
      <Paper sx={{ display: "grid", justifyItems: "center" }}>
        <Typography variant="h5" textAlign="center">
          Ataca cuando el centinela baje la guardia y se distraiga.
          <br />
          ¡No lo alertes!
        </Typography>
        <br />
        {stage.phase === 0 && stage.hasMightOfAres && (
          <Box sx={{ my: 1 }}>
            <Typography variant="h5">El centinela bajará la guardia y se distraerá en ...</Typography>
            <GameTimer endTimestamp={stage.guardingEndTime} />
            <br />
          </Box>
        )}

        {stage.phase === 0 && <Typography variant="h4">Vigilando ...</Typography>}
        {stage.phase === 1 && <Typography variant="h4">¡Distraído!</Typography>}
        {stage.phase === 2 && <Typography variant="h4">¡Alerta!</Typography>}
      </Paper>
    </>
  );
}
