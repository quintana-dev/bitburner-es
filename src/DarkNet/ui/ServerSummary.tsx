import React from "react";
import { SvgIcon, Tooltip, Typography } from "@mui/material";
import { Code, Description, Inventory2, LockPerson, Terminal, Bolt, DoorBackSharp } from "@mui/icons-material";
import { formatNumber } from "../../ui/formatNumber";
import { CompletedProgramName } from "@enums";
import { formatToMaxDigits } from "./uiUtilities";

import type { DarknetServer } from "../../Server/DarknetServer";
import { DarknetConstants } from "../Constants";

export type ServerSummaryProps = {
  server: DarknetServer;
  enableAuth: boolean;
  showDetails?: boolean;
  classes: {
    [key: string]: string;
  };
};

export function ServerSummary({
  server,
  enableAuth,
  classes,
  showDetails = false,
}: ServerSummaryProps): React.ReactElement {
  if (!server.hasAdminRights && enableAuth) {
    return <Typography>[ autenticación requerida ]</Typography>;
  }
  if (!server.hasAdminRights && !enableAuth) {
    return <Typography color="secondary">(sin conexión)</Typography>;
  }

  const cacheCount = server.caches.length;
  const dataFiles = Array.from(server.textFiles.keys()).filter((f) => f.endsWith(DarknetConstants.DataFileSuffix));
  const textFiles = [...dataFiles, ...server.messages];
  const fileCount = textFiles.length;
  const textFilesTooltip =
    textFiles.length > 0
      ? `Archivos de datos en el servidor: ${textFiles.slice(0, 3).join(", ")}${
          textFiles.length > 3 ? ` +${textFiles.length - 3}` : ""
        }`
      : "No hay archivos de datos en el servidor";
  const contractCount = server.contracts.length;
  const runningScriptNames = Array.from(server.runningScriptMap.keys()).map((script) => script.replace("*[]", ""));
  const runningScriptsTooltip =
    runningScriptNames.length > 0
      ? `Scripts en ejecución en el servidor: ${runningScriptNames.slice(0, 3).join(", ")}${
          runningScriptNames.length > 3 ? ` +${runningScriptNames.length - 3}` : ""
        }`
      : "No hay scripts en ejecución en el servidor";
  const dataCacheTooltip = `Cachés de recompensa en el servidor: ${server.caches.slice(0, 3).join(", ")}${
    server.caches.length > 3 ? ` +${server.caches.length - 3}` : ""
  }`;
  const hasStormSeed = server.programs.includes(CompletedProgramName.stormSeed);
  const hasBackdoor = server.backdoorInstalled && !server.hasStasisLink;
  const ramBlockedDetails = formatToMaxDigits(server.blockedRam, 2) + "GB";
  const ramBlocked = showDetails ? ramBlockedDetails : formatNumber(server.blockedRam, 0);

  const runningScriptsComponent = (
    <Tooltip key="runningScript" title={<>{runningScriptsTooltip}</>}>
      <Typography color={runningScriptNames.length > 0 ? "primary" : "secondary"}>
        <SvgIcon component={Terminal} className={classes.serverStatusIcon} />
        {runningScriptNames.length}
      </Typography>
    </Tooltip>
  );

  const components = [];
  if (cacheCount) {
    components.push(
      <Tooltip key="cache" title={<>{dataCacheTooltip}</>}>
        <Typography>
          <SvgIcon component={Inventory2} className={`${classes.gold} ${classes.serverStatusIcon}`} />
          {cacheCount}
        </Typography>
      </Tooltip>,
    );
  }
  if (hasStormSeed) {
    components.push(
      <Tooltip key="stormSeed" title={<>Se ha encontrado un ejecutable misterioso aquí...</>}>
        <Typography>
          <SvgIcon component={Bolt} className={`${classes.gold} ${classes.serverStatusIcon}`} />?
        </Typography>
      </Tooltip>,
    );
  }
  if (hasBackdoor) {
    components.push(
      <Tooltip key="backdoor" title={<>Backdoor instalado. Advertencia: esto aumenta la inestabilidad de Dark Net.</>}>
        <Typography>
          <SvgIcon component={DoorBackSharp} className={`${classes.red} ${classes.serverStatusIcon}`} />
        </Typography>
      </Tooltip>,
    );
  }
  if (server.hasStasisLink) {
    components.push(
      <Tooltip
        key="backdoor"
        title={
          <>
            Enlace de estasis instalado. Esto permite conectarse al servidor de forma remota, así como usar ns.exec desde cualquier distancia.
          </>
        }
      >
        <Typography>
          <SvgIcon component={DoorBackSharp} className={`${classes.gold} ${classes.serverStatusIcon}`} />
        </Typography>
      </Tooltip>,
    );
  }
  if (contractCount) {
    components.push(
      <Tooltip key="contract" title={<>Cantidad de Contratos de Programación: {contractCount}</>}>
        <Typography>
          <SvgIcon component={Code} className={classes.serverStatusIcon} />
          {contractCount}
        </Typography>
      </Tooltip>,
    );
  }
  if (fileCount) {
    components.push(
      <Tooltip key="file" title={<>{textFilesTooltip}</>}>
        <Typography color={fileCount ? "primary" : "secondary"}>
          <SvgIcon component={Description} className={classes.serverStatusIcon} />
          {fileCount}
        </Typography>
      </Tooltip>,
    );
  }
  if (server.blockedRam) {
    components.push(
      <Tooltip
        key="ramBlocked"
        title={<>RAM bloqueada por el propietario: {ramBlockedDetails}. Se puede liberar usando ns.dnet.memoryReallocation()</>}
      >
        <Typography color={"secondary"}>
          <SvgIcon component={LockPerson} className={classes.serverStatusIcon} />
          {ramBlocked}
        </Typography>
      </Tooltip>,
    );
  }
  const maxIcons = showDetails ? components.length : 2;
  const componentsToShow = [...components.slice(0, maxIcons), runningScriptsComponent];

  return (
    <div style={{ display: "inline-flex", flexDirection: "row", width: "100%", justifyContent: "space-between" }}>
      {componentsToShow}
    </div>
  );
}
