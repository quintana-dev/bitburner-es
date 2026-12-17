import React from "react";

import { AchievementList } from "./AchievementList";
import { achievements } from "./Achievements";
import { Box, Typography } from "@mui/material";
import { Player } from "@player";

export function AchievementsRoot(): JSX.Element {
  return (
    <div style={{ width: "100%" }}>
      <Typography variant="h4">Logros</Typography>
      <Box mx={2}>
        <Typography>
          Los logros son recompensas persistentes por diversas acciones y desafíos. Un número limitado de logros de
          Bitburner tienen logros correspondientes en Steam.
        </Typography>
        <AchievementList achievements={Object.values(achievements)} playerAchievements={Player.achievements} />
      </Box>
    </div>
  );
}
