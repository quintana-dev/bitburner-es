import * as React from "react";
import { Gang } from "../Gang";
import { CONSTANTS } from "../../Constants";
import { convertTimeMsToTimeElapsedString } from "../../utils/StringHelperFunctions";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";

interface IProps {
  gang: Gang;
}

/** React Component for displaying the bonus time remaining. */
export function BonusTime(props: IProps): React.ReactElement {
  const CyclerPerSecond = 1000 / CONSTANTS.MilliPerCycle;
  if ((props.gang.storedCycles / CyclerPerSecond) * 1000 <= 5000) return <></>;
  const bonusMillis = (props.gang.storedCycles / CyclerPerSecond) * 1000;
  return (
    <Box display="flex">
      <Tooltip
        title={
          <Typography>
            Ganas tiempo extra mientras estás desconectado o cuando el juego está inactivo (por ejemplo, cuando el
            navegador limita la pestaña). El tiempo extra hace que la mecánica de Pandilla avance más rápido, hasta 25x
            la velocidad normal.
          </Typography>
        }
      >
        <Typography>Tiempo extra: {convertTimeMsToTimeElapsedString(bonusMillis)}</Typography>
      </Tooltip>
    </Box>
  );
}
