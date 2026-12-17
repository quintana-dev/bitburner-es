import React from "react";
import { stealthIcon } from "../data/Icons";

import { Tooltip, Typography } from "@mui/material";

export function StealthIcon(): React.ReactElement {
  return <Tooltip title={<Typography>Esta acción implica sigilo</Typography>}>{stealthIcon}</Tooltip>;
}
