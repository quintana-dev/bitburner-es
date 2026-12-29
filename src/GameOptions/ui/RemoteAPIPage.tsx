import React, { useEffect, useState } from "react";
import { Button, TextField, Tooltip, Typography } from "@mui/material";
import { GameOptionsPage } from "./GameOptionsPage";
import { Settings } from "../../Settings/Settings";
import { isValidConnectionHostname, isValidRFAConnectionPortSetting } from "../../Settings/SettingsUtils";
import { RemoteFileApiConnectionStatus } from "./RemoteFileApiConnectionStatus";
import {
  canCreateNewRemoteFileApiConnection,
  closeRemoteFileApiConnection,
  isRemoteFileApiConnectionLive,
  newRemoteFileApiConnection,
} from "../../RemoteFileAPI/RemoteFileAPI";
import { OptionSwitch } from "../../ui/React/OptionSwitch";
import { DocumentationLink } from "../../ui/React/DocumentationLink";
import { RemoteFileApiConnectionEvents, RemoteFileApiConnectionSettingEvents } from "../../RemoteFileAPI/Remote";
import { useRerender } from "../../ui/React/hooks";

export const RemoteAPIPage = (): React.ReactElement => {
  const [remoteFileApiHostname, setRemoteFileApiHostname] = useState(Settings.RemoteFileApiAddress);
  const [hostnameError, setHostnameError] = useState(
    isValidConnectionHostname(Settings.RemoteFileApiAddress).message ?? "",
  );
  const [remoteFileApiPort, setRemoteFileApiPort] = useState(Settings.RemoteFileApiPort.toString());
  const [portError, setPortError] = useState(isValidRFAConnectionPortSetting(Settings.RemoteFileApiPort).message ?? "");
  const [remoteFileApiReconnectionDelay, setRemoteFileApiReconnectionDelay] = useState(
    Settings.RemoteFileApiReconnectionDelay.toString(),
  );
  const [reconnectionDelayError, setReconnectionDelayError] = useState("");

  const rerender = useRerender();

  useEffect(
    () =>
      RemoteFileApiConnectionEvents.subscribe(() => {
        rerender();
      }),
    [rerender],
  );

  const isValidHostname = hostnameError === "";
  const isValidPort = portError === "";
  const isValidReconnectionDelay = reconnectionDelayError === "";

  function handleRemoteFileApiHostnameChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const newValue = event.target.value.trim();
    setRemoteFileApiHostname(newValue);
    const result = isValidConnectionHostname(newValue);
    if (!result.success) {
      setHostnameError(result.message);
      return;
    }
    Settings.RemoteFileApiAddress = newValue;
    RemoteFileApiConnectionSettingEvents.emit();
    setHostnameError("");
  }

  function handleRemoteFileApiPortChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const newValue = event.target.value.trim();
    setRemoteFileApiPort(newValue);
    const port = Number(newValue);
    const result = isValidRFAConnectionPortSetting(port);
    if (!result.success) {
      setPortError(result.message);
      return;
    }
    Settings.RemoteFileApiPort = port;
    RemoteFileApiConnectionSettingEvents.emit();
    setPortError("");
  }

  function handleRemoteFileApiReconnectionDelayChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const newValue = event.target.value.trim();
    setRemoteFileApiReconnectionDelay(newValue);
    const reconnectionDelay = Number(newValue);
    if (!Number.isFinite(reconnectionDelay) || reconnectionDelay < 0) {
      setReconnectionDelayError("Retraso de reconexión inválido");
      return;
    }
    Settings.RemoteFileApiReconnectionDelay = reconnectionDelay;
    RemoteFileApiConnectionSettingEvents.emit();
    setReconnectionDelayError("");
  }

  function handleOnSubmitEvent(event: React.KeyboardEvent<HTMLDivElement>): void {
    event.preventDefault();
    if (canCreateNewRemoteFileApiConnection() && !isRemoteFileApiConnectionLive()) newRemoteFileApiConnection();
  }

  return (
    <GameOptionsPage title="Remote API">
      <Typography>
        Estos ajustes controlan la API Remota de Bitburner. Normalmente se usa para escribir scripts con un editor de
        texto externo y luego subir los archivos al servidor home.
      </Typography>
      <Typography>
        <DocumentationLink page="programming/remote_api.md">Documentación</DocumentationLink>
      </Typography>
      <RemoteFileApiConnectionStatus showIcon={false} />
      <Tooltip
        title={
          <Typography>
            Este nombre de host se usa para conectarse a una API Remota; asegúrate de que coincida con el de tu servidor
            de API Remota.
            <br />
            Si usas IPv6, debes encerrarlo entre corchetes. Por ejemplo: [::1]
            <br />
            Predeterminado: localhost.
          </Typography>
        }
      >
        <div>
          <TextField
            error={!isValidHostname}
            InputProps={{
              startAdornment: <Typography style={{ minWidth: "200px" }}>Host:&nbsp;</Typography>,
            }}
            value={remoteFileApiHostname}
            onChange={handleRemoteFileApiHostnameChange}
            onKeyDown={(e) => e.key == "Enter" && handleOnSubmitEvent(e)}
            placeholder="localhost"
            size={"medium"}
          />
          {hostnameError && <Typography color={Settings.theme.error}>{hostnameError}</Typography>}
        </div>
      </Tooltip>
      <Tooltip
        title={
          <Typography>
            Este número de puerto se usa para conectarse a la API Remota. Asegúrate de que coincida con el puerto de tu
            servidor de API Remota.
            <br />
            El valor debe estar en el rango [0, 65535]. Ponlo en 0 para desactivar la función.
          </Typography>
        }
      >
        <div>
          <TextField
            error={!isValidPort}
            InputProps={{
              startAdornment: (
                <Typography color={isValidPort ? "success" : "error"} style={{ minWidth: "200px" }}>
                  Puerto:&nbsp;
                </Typography>
              ),
            }}
            value={remoteFileApiPort}
            onChange={handleRemoteFileApiPortChange}
            onKeyDown={(e) => e.key == "Enter" && handleOnSubmitEvent(e)}
            placeholder="12525"
            size={"medium"}
          />
          {portError && <Typography color={Settings.theme.error}>{portError}</Typography>}
        </div>
      </Tooltip>
      <Tooltip
        title={
          <Typography>
            Si un intento de conexión falla o la conexión actual se cierra inesperadamente, Bitburner intentará
            reconectarse automáticamente después de este tiempo.
            <br />
            Ten en cuenta que Bitburner NO se reconectará automáticamente si te desconectas manualmente.
            <br />
            El valor debe estar en segundos. Ponlo en 0 para desactivar la función.
          </Typography>
        }
      >
        <div>
          <TextField
            error={!isValidReconnectionDelay}
            InputProps={{
              startAdornment: (
                <Typography color={isValidReconnectionDelay ? "success" : "error"} style={{ minWidth: "200px" }}>
                  Retraso de reconexión:&nbsp;
                </Typography>
              ),
            }}
            value={remoteFileApiReconnectionDelay}
            onChange={handleRemoteFileApiReconnectionDelayChange}
            placeholder="0"
            size={"medium"}
          />
          {reconnectionDelayError && <Typography color={Settings.theme.error}>{reconnectionDelayError}</Typography>}
        </div>
      </Tooltip>
      <OptionSwitch
        checked={Settings.UseWssForRemoteFileApi}
        onChange={(newValue) => {
          Settings.UseWssForRemoteFileApi = newValue;
          RemoteFileApiConnectionSettingEvents.emit();
        }}
        text="Usar wss"
        tooltip={<>Usa wss en lugar de ws al conectarse a clientes RFA.</>}
      />
      <Button
        disabled={!isRemoteFileApiConnectionLive() && !canCreateNewRemoteFileApiConnection()}
        onClick={() => {
          if (!isRemoteFileApiConnectionLive()) {
            newRemoteFileApiConnection();
          } else {
            closeRemoteFileApiConnection();
          }
        }}
      >
        {!isRemoteFileApiConnectionLive() ? "Conectar" : "Desconectar"}
      </Button>
    </GameOptionsPage>
  );
};
