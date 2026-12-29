import React, { useEffect } from "react";

import { Typography, Link, Button, ButtonGroup, Tooltip, Box, Paper, TextField } from "@mui/material";
import { Settings } from "../../Settings/Settings";
import { IndexedDBVersionError, load } from "../../db";
import { Router } from "../GameRoot";
import { Page } from "../Router";
import { type CrashReport, newIssueUrl, getCrashReport, isSaveDataFromNewerVersions } from "../../utils/ErrorHelper";
import { DeleteGameButton } from "./DeleteGameButton";
import { SoftResetButton } from "./SoftResetButton";

import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import GitHubIcon from "@mui/icons-material/GitHub";
import { isBinaryFormat } from "../../../electron/saveDataBinaryFormat";
import { InvalidSaveData, UnsupportedSaveData } from "../../utils/SaveDataUtils";
import { downloadContentAsFile } from "../../utils/FileUtils";
import { debounce } from "lodash";
import { Engine } from "../../engine";
import { JSONReviverError } from "../../utils/GenericReviver";
import { loadedSaveObjectMiniDump } from "../../SaveObject";
import { CONSTANTS } from "../../Constants";

export let RecoveryMode = false;
let sourceError: unknown;

export function ActivateRecoveryMode(error: unknown): void {
  RecoveryMode = true;
  sourceError = error;
}

interface IProps {
  softReset: () => void;
  crashReport?: CrashReport;
  resetError?: () => void;
}

function exportSaveFile(): void {
  load(true)
    .then((saveData) => {
      if (saveData === undefined) {
        console.error("There is no save data, but the recovery mode was activated.");
        return;
      }
      const extension = isBinaryFormat(saveData) ? "json.gz" : "json";
      const filename = `RECOVERY_BITBURNER_${Date.now()}.${extension}`;
      downloadContentAsFile(saveData, filename);
    })
    .catch((err) => {
      console.error(err);
    });
}

function exportCrashReport(crashReportBody: string): void {
  downloadContentAsFile(crashReportBody, `CRASH_REPORT_BITBURNER_${Date.now()}.txt`);
}

const debouncedExportSaveFile = debounce(exportSaveFile, 1000);

const debouncedExportCrashReport = debounce(exportCrashReport, 2000);

/**
 * The recovery screen can be activated in 2 ways:
 * - Call ActivateRecoveryMode() [1].
 *   - Before loading the save data: An error is thrown in src\ui\LoadingScreen.tsx (e.g., cannot load SWC wasm files,
 * cannot access IndexedDB and load the save data, Engine.load() throws an error).
 *   - isBitNodeFinished() throws an error in src\ui\GameRoot.tsx.
 * - ErrorBoundary [2]: After loading the save data and GameRoot is rendered, an error is thrown anywhere else.
 *
 * [1]: crashReport is undefined and sourceError, which is the error thrown in LoadingScreen.tsx, is set via ActivateRecoveryMode().
 * [2]: RecoveryRoot is rendered twice with 2 different crashReport. For more information, please check the comment in
 * src\ui\ErrorBoundary.tsx.
 */
export function RecoveryRoot({ softReset, crashReport, resetError }: IProps): React.ReactElement {
  function recover(): void {
    if (resetError) resetError();
    RecoveryMode = false;
    sourceError = undefined;
    Router.toPage(Page.Terminal);
  }
  Settings.AutosaveInterval = 0;

  // This happens in [1] mentioned above. crashReport is undefined, so we need to parse sourceError to get crashReport.
  if (crashReport == null && sourceError) {
    crashReport = getCrashReport(sourceError, undefined, Page.LoadingScreen);
  }

  useEffect(() => {
    // This hook is called twice in [2], so we need to debounce exportSaveFile().
    debouncedExportSaveFile();

    /**
     * This hook can be called with 3 types of crashReport:
     * - In [1]: crashReport.metadata.page is Page.LoadingScreen
     * - In [2]:
     *   - First render: crashReport.metadata.reactErrorInfo is undefined
     *   - Second render: crashReport.metadata.reactErrorInfo contains componentStack
     *
     * The following check makes sure that we do not write the crash report in the "first render" of [2].
     */
    if (crashReport && (crashReport.metadata.reactErrorInfo || crashReport.metadata.page === Page.LoadingScreen)) {
      debouncedExportCrashReport(crashReport.body);
    }
  }, [crashReport]);

  let instructions;
  if (sourceError instanceof UnsupportedSaveData) {
    instructions = (
      <Typography variant="h4" color={Settings.theme.warning}>
        Actualiza tu navegador, por favor.
      </Typography>
    );
  } else if (sourceError instanceof InvalidSaveData) {
    instructions = (
      <Typography variant="h4" color={Settings.theme.warning}>
        Tus datos de guardado no son válidos. Importa un archivo de partida de respaldo válido.
      </Typography>
    );
  } else if (
    (sourceError instanceof JSONReviverError && isSaveDataFromNewerVersions(loadedSaveObjectMiniDump.VersionSave)) ||
    sourceError instanceof IndexedDBVersionError
  ) {
    instructions = (
      <Typography variant="h5" color={Settings.theme.warning}>
        {loadedSaveObjectMiniDump.VersionSave !== undefined && (
          <>
            Tus datos de guardado son de una versión más nueva (Número de versión:{" "}
            {loadedSaveObjectMiniDump.VersionSave}). El número de versión actual es {CONSTANTS.VersionNumber}.
            <br />
          </>
        )}
        Verifica que estés usando la compilación correcta. Esto puede ocurrir cuando cargas los datos de guardado de la
        compilación de desarrollo (Steam Beta o https://bitburner-official.github.io/bitburner-src) en la compilación
        estable.
      </Typography>
    );
  } else {
    instructions = (
      <Box>
        <Typography>Se recomienda avisar a un desarrollador.</Typography>
        <Typography>
          <Link href={crashReport?.issueUrl ?? newIssueUrl} target="_blank">
            Reportar un problema en GitHub
          </Link>
        </Typography>
        <Typography>
          <Link href="https://discord.gg/TFc3hKD" target="_blank">
            Publica en el canal #bug-report de Discord.
          </Link>
        </Typography>
        <Typography>
          <Link href="https://www.reddit.com/r/Bitburner/" target="_blank">
            Haz una publicación en Reddit
          </Link>
        </Typography>
        <Typography variant="h4" color={Settings.theme.warning}>
          Incluye tu archivo de partida y el informe de errores.
        </Typography>
      </Box>
    );
  }

  /**
   * If Engine.isRunning is false, it means that the loading process in src\ui\LoadingScreen.tsx failed, and the loaded
   * data is either empty or corrupted (partially or fully). In this case, there is no reason to allow the player to
   * disable the recovery mode and go back to the main UI.
   */
  const canDisableRecoveryMode = Engine.isRunning;

  return (
    <Box sx={{ padding: "8px 16px", minHeight: "100vh", boxSizing: "border-box" }}>
      <Typography variant="h3">MODO DE RECUPERACIÓN ACTIVADO</Typography>
      <Typography>
        Ocurrió un error con tu archivo de guardado y el juego entró en modo de recuperación. En este modo, guardar está
        deshabilitado y el juego exportará automáticamente tu archivo de guardado para evitar que se corrompa.
      </Typography>
      <br />
      {sourceError && (
        <Box>
          <Typography variant="h6" color={Settings.theme.error}>
            Error: {String(sourceError)}
          </Typography>
          <br />
        </Box>
      )}
      {instructions}
      <div>
        <Button onClick={exportSaveFile}>Exportar archivo de guardado</Button>
        {crashReport && (
          <Button onClick={() => exportCrashReport(crashReport.body)} style={{ marginLeft: "20px" }}>
            Exportar informe de errores
          </Button>
        )}
      </div>
      <br />
      {canDisableRecoveryMode && (
        <Typography>
          Puedes desactivar el modo de recuperación, pero es posible que el juego no funcione correctamente y que tus
          datos de guardado se corrompan.
        </Typography>
      )}
      <ButtonGroup sx={{ my: 2 }}>
        {canDisableRecoveryMode && (
          <Tooltip title="Desactiva el modo de recuperación e intenta volver a la página de Terminal. Puede funcionar o no. Asegúrate de haber guardado el archivo de recuperación.">
            <Button onClick={recover} startIcon={<DirectionsRunIcon />}>
              Desactivar modo de recuperación
            </Button>
          </Tooltip>
        )}
        <SoftResetButton color="warning" onTriggered={softReset} />
        <DeleteGameButton color="error" />
      </ButtonGroup>

      {crashReport && (
        <>
          {crashReport.metadata.error.stack && (
            <Paper>
              <TextField
                label="Traza de la pila"
                value={crashReport.metadata.error.stack}
                variant="outlined"
                multiline
                fullWidth
                spellCheck={false}
              />
            </Paper>
          )}
          <Typography variant="h4" color={Settings.theme.warning}>
            NO tomes una captura de pantalla de esta pantalla. Debes publicar el texto del informe de errores que
            aparece abajo.
          </Typography>
          <Paper sx={{ px: 2, pt: 1, pb: 2, mt: 2 }}>
            <Typography variant="h5">{crashReport.title}</Typography>
            <Box sx={{ my: 2 }}>
              <TextField
                label={<Typography sx={{ fontSize: "20px" }}>Texto del informe de errores</Typography>}
                value={crashReport.body}
                variant="outlined"
                color="secondary"
                multiline
                fullWidth
                rows={40}
                spellCheck={false}
                sx={{
                  "& .MuiOutlinedInput-root": { color: Settings.theme.secondary },
                  "& .MuiOutlinedInput-input": { scrollbarWidth: "thin" },
                }}
              />
            </Box>
            <Tooltip title="¡Enviar un informe de problema a GitHub nos ayuda mucho a mejorar el juego!">
              <Button
                component={Link}
                startIcon={<GitHubIcon />}
                color="info"
                sx={{ px: 2 }}
                href={crashReport.issueUrl ?? newIssueUrl}
                target={"_blank"}
              >
                Enviar problema a GitHub
              </Button>
            </Tooltip>
          </Paper>
        </>
      )}
    </Box>
  );
}
