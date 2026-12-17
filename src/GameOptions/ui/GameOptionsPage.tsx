import { Paper, Typography } from "@mui/material";
import React from "react";
import { OptionsTabName } from "./GameOptionsRoot";

interface IProps {
  children: React.ReactNode;
  title: OptionsTabName;
}

const titleSpanish: Record<OptionsTabName, string> = {
  System: "Sistema",
  Interface: "Interfaz",
  "Numeric Display": "Visualización Numérica",
  Gameplay: "Jugabilidad",
  Misc: "Varios",
  "Remote API": "API Remota",
  "Key Binding": "Atajos de Teclado",
};

export const GameOptionsPage = (props: IProps): React.ReactElement => {
  return (
    <Paper sx={{ height: "fit-content", p: 1 }}>
      <Typography variant="h6">{titleSpanish[props.title]}</Typography>
      {props.children}
    </Paper>
  );
};
