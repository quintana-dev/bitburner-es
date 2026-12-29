import React from "react";
import InfoIcon from "@mui/icons-material/Info";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";

import { Favor } from "../../ui/React/Favor";
import MathNotation from "../../Documentation/data/MathNotation.json";
import { MathNotationOutput } from "../../Documentation/ui/MathNotationOutput";

export function FavorInfo({ favor, boldLabel }: { favor: number; boldLabel?: boolean }): React.ReactElement {
  return (
    <Tooltip
      title={
        <>
          <Typography>
            El favor de facción aumenta en un 1 % por favor la velocidad a la que ganas reputación para esta facción.
            Ganas favor de facción cada vez que instalas un Aumento. La cantidad de favor que ganas depende de la
            cantidad total de reputación que ganaste con esta facción en todos los reinicios.
          </Typography>
          <Typography style={{ fontSize: "2rem" }}>r = Ganancia de reputación</Typography>
          <MathNotationOutput notation={MathNotation.FavorBonus} />
        </>
      }
    >
      <Typography component="div" sx={{ display: "flex", alignItems: "center", whiteSpace: "pre-wrap" }}>
        <Typography sx={{ fontWeight: `${boldLabel ? "bold" : "normal"}` }}>Favor: </Typography>
        <Favor favor={favor} />
        <InfoIcon sx={{ fontSize: "1.1em", marginLeft: "10px" }} />
      </Typography>
    </Tooltip>
  );
}
