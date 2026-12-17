import React, { useState, useEffect } from "react";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { getRemoteFileApiConnectionStatus } from "../../RemoteFileAPI/RemoteFileAPI";
import OnlinePredictionIcon from "@mui/icons-material/OnlinePrediction";
import { Settings } from "../../Settings/Settings";
import { Router } from "../../ui/GameRoot";
import { Page } from "../../ui/Router";
import { RemoteFileApiConnectionEvents } from "../../RemoteFileAPI/Remote";

export const RemoteFileApiConnectionStatus = ({ showIcon }: { showIcon: boolean }): React.ReactElement => {
  const [rfaConnectionStatus, setRfaConnectionStatus] = useState(getRemoteFileApiConnectionStatus());

  useEffect(
    () =>
      RemoteFileApiConnectionEvents.subscribe((status) => {
        setRfaConnectionStatus(status);
      }),
    [],
  );

  let color;
  let statusSpanish = "";
  switch (rfaConnectionStatus) {
    case "Online":
      color = Settings.theme.success;
      statusSpanish = "En línea";
      break;
    case "Offline":
      color = Settings.theme.error;
      statusSpanish = "Desconectado";
      break;
    case "Reconnecting":
      color = Settings.theme.warning;
      statusSpanish = "Reconectando";
      break;
  }

  return (
    <Box style={{ display: "flex", flex: 1, justifyContent: "flex-start", alignItems: "center" }}>
      {showIcon ? (
        <IconButton aria-label="Estado de la API Remota" onClick={() => Router.toPage(Page.Options, { tab: "Remote API" })}>
          <Tooltip title={`API Remota: ${statusSpanish}`}>
            <OnlinePredictionIcon style={{ fontSize: "30px", color }} />
          </Tooltip>
        </IconButton>
      ) : (
        <Typography>
          Estado: <span style={{ color }}>{statusSpanish}</span>
        </Typography>
      )}
    </Box>
  );
};
