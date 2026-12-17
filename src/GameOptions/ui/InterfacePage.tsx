import React, { useState } from "react";
import { TextField, Tooltip, Typography } from "@mui/material";
import { Settings } from "../../Settings/Settings";
import { OptionSwitch } from "../../ui/React/OptionSwitch";
import { GameOptionsPage } from "./GameOptionsPage";
import { formatTime } from "../../utils/helpers/formatTime";

export const InterfacePage = (): React.ReactElement => {
  const [timestampFormat, setTimestampFormat] = useState(Settings.TimestampsFormat);

  function handleTimestampFormatChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setTimestampFormat(event.target.value);
    Settings.TimestampsFormat = event.target.value;
  }
  return (
    <GameOptionsPage title="Interface">
      <OptionSwitch
        checked={Settings.DisableASCIIArt}
        onChange={(newValue) => (Settings.DisableASCIIArt = newValue)}
        text="Desactivar arte ASCII"
        tooltip={
          <>
            Si se activa, se desactivará el arte ASCII de los elementos de la interfaz. Este ajuste no afecta al arte
            ASCII de la descripción de las facciones.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.DisableTextEffects}
        onChange={(newValue) => (Settings.DisableTextEffects = newValue)}
        text="Desactivar efectos de texto"
        tooltip={
          <>
            Si se activa, no se mostrarán los efectos de texto. Esto puede ayudar si el texto cuesta de leer en ciertas
            zonas.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.DisableOverviewProgressBars}
        onChange={(newValue) => (Settings.DisableOverviewProgressBars = newValue)}
        text="Desactivar barras de progreso de la vista general"
        tooltip={<>Si se activa, se ocultarán las barras de progreso de la vista general del personaje.</>}
      />
      <OptionSwitch
        checked={Settings.ShowMiddleNullTimeUnit}
        onChange={(newValue) => (Settings.ShowMiddleNullTimeUnit = newValue)}
        text="Mostrar todas las unidades de tiempo intermedias, aunque sean cero."
        tooltip={<>Ejemplo: 1 hora 13 segundos pasa a ser 1 hora 0 minutos 13 segundos.</>}
      />
      <Tooltip
        title={
          <Typography>
            Los comandos de la Terminal y las entradas del registro llevarán marca de tiempo. Consulta
            https://date-fns.org/docs/Getting-Started/
          </Typography>
        }
      >
        <TextField
          key={"timestampFormat"}
          InputProps={{
            startAdornment: (
              <Typography
                color={formatTime(timestampFormat) === "format error" && timestampFormat !== "" ? "error" : "success"}
              >
                Formato&nbsp;de&nbsp;marca&nbsp;de&nbsp;tiempo:&nbsp;
              </Typography>
            ),
          }}
          value={timestampFormat}
          onChange={handleTimestampFormatChange}
          placeholder="yyyy-MM-dd hh:mm:ss"
        />
      </Tooltip>
      <Typography>
        Ejemplo de marca de tiempo: {timestampFormat !== "" ? formatTime(timestampFormat) : "sin marca de tiempo"}
      </Typography>
      <br />
    </GameOptionsPage>
  );
};
