import React, { useState } from "react";
import { Box, InputAdornment, TextField, Tooltip, Typography } from "@mui/material";
import { Settings } from "../../Settings/Settings";
import { parseCommand } from "../../Terminal/Parser";
import { resolveScriptFilePath } from "../../Paths/ScriptFilePath";
import { formatRam } from "../../ui/formatNumber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import { Player } from "@player";

interface IProps {
  tooltip: React.ReactElement;
  label: string;
}

export const AutoexecInput = (props: IProps): React.ReactElement => {
  const [autoexec, setAutoexec] = useState(Settings.AutoexecScript);

  function handleAutoexecChange(event: React.ChangeEvent<HTMLInputElement>): void {
    Settings.AutoexecScript = event.target.value;
    setAutoexec(event.target.value);
  }

  // None of these errors block the saving of the setting; what is invalid now
  // could become valid later.
  function createTooltip() {
    const args = parseCommand(autoexec);
    if (args.length === 0) {
      return (
        <Tooltip title={<Typography>No se iniciará ningún script automáticamente</Typography>}>
          <CheckCircleIcon color="primary" />
        </Tooltip>
      );
    }
    const cmd = String(args[0]);
    const scriptPath = resolveScriptFilePath(cmd);
    if (!scriptPath) {
      return (
        <Tooltip title={<Typography>"{cmd}" no es un nombre de script válido (¿quizá falta el sufijo?)</Typography>}>
          <ErrorIcon color="error" />
        </Tooltip>
      );
    }
    const home = Player.getHomeComputer();
    const script = home.scripts.get(scriptPath);
    if (!script) {
      return (
        <Tooltip title={<Typography>¡{cmd} no existe!</Typography>}>
          <ErrorIcon color="error" />
        </Tooltip>
      );
    }
    const ramUsage = script.getRamUsage(home.scripts);
    if (ramUsage === null) {
      return (
        <Tooltip title={<Typography>¡{cmd} tiene errores!</Typography>}>
          <ErrorIcon color="error" />
        </Tooltip>
      );
    }
    // Stolen from Prestige.ts
    const minRam = Player.activeSourceFileLvl(9) >= 2 ? 128 : Player.activeSourceFileLvl(1) > 0 ? 32 : 8;
    if (ramUsage <= minRam) {
      return (
        <Tooltip
          title={
            <Typography>
              {cmd} cuesta {formatRam(ramUsage)}
            </Typography>
          }
        >
          <CheckCircleIcon color="primary" />
        </Tooltip>
      );
    } else {
      return (
        <Tooltip
          title={
            <Typography>
              {cmd} cuesta {formatRam(ramUsage)}, ¡y quizá solo tengas {formatRam(minRam)} en home!
            </Typography>
          }
        >
          <WarningIcon color="warning" />
        </Tooltip>
      );
    }
  }

  return (
    <Box>
      <Tooltip title={<Typography>{props.tooltip}</Typography>}>
        <Typography>{props.label}</Typography>
      </Tooltip>
      <TextField
        fullWidth
        InputProps={{
          endAdornment: <InputAdornment position="end">{createTooltip()}</InputAdornment>,
        }}
        value={autoexec}
        onChange={handleAutoexecChange}
      />
    </Box>
  );
};
