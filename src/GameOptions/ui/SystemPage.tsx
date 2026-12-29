import React, { useState } from "react";
import { Settings } from "../../Settings/Settings";
import { GameOptionsPage } from "./GameOptionsPage";
import { OptionsSlider } from "./OptionsSlider";
import { AutoexecInput } from "./AutoexecInput";
import { OptionSwitch } from "../../ui/React/OptionSwitch";

export const SystemPage = (): React.ReactElement => {
  const [recentScriptsSize, setRecentScriptsSize] = useState(Settings.MaxRecentScriptsCapacity);
  const [logSize, setLogSize] = useState(Settings.MaxLogCapacity);
  const [portSize, setPortSize] = useState(Settings.MaxPortCapacity);
  const [terminalSize, setTerminalSize] = useState(Settings.MaxTerminalCapacity);
  const [autosaveInterval, setAutosaveInterval] = useState(Settings.AutosaveInterval);
  const [tailRenderInterval, setTailRenderInterval] = useState(Settings.TailRenderInterval);

  function handlePortSizeChange(_event: Event | React.SyntheticEvent, newValue: number | number[]): void {
    setPortSize(newValue as number);
    Settings.MaxPortCapacity = newValue as number;
  }

  function handleTerminalSizeChange(_event: Event | React.SyntheticEvent, newValue: number | number[]): void {
    setTerminalSize(newValue as number);
    Settings.MaxTerminalCapacity = newValue as number;
  }

  function handleTailIntervalChange(_event: Event | React.SyntheticEvent, newValue: number | number[]): void {
    setTailRenderInterval(newValue as number);
    Settings.TailRenderInterval = newValue as number;
  }

  function handleRecentScriptsSizeChange(_event: Event | React.SyntheticEvent, newValue: number | number[]): void {
    setRecentScriptsSize(newValue as number);
    Settings.MaxRecentScriptsCapacity = newValue as number;
  }

  function handleLogSizeChange(_event: Event | React.SyntheticEvent, newValue: number | number[]): void {
    setLogSize(newValue as number);
    Settings.MaxLogCapacity = newValue as number;
  }

  function handleAutosaveIntervalChange(_event: Event | React.SyntheticEvent, newValue: number | number[]): void {
    setAutosaveInterval(newValue as number);
    Settings.AutosaveInterval = newValue as number;
  }
  return (
    <GameOptionsPage title="System">
      {/* Wrap in a React fragment to prevent the sliders from breaking as list items */}
      <>
        <AutoexecInput
          label="Script y argumentos de autoexec"
          tooltip={
            <>
              Ruta de un script (con argumentos opcionales) que se ejecutará al cargar el juego. El script se ejecutará
              en home, antes que cualquier script guardado que esté en marcha. Tendrá el ajuste «temporal», así que si
              sigue ejecutándose no se guardará.
            </>
          }
        />
        <br />
        <OptionsSlider
          label="Tamaño de scripts eliminados recientemente"
          initialValue={recentScriptsSize}
          callback={handleRecentScriptsSizeChange}
          step={25}
          min={0}
          max={500}
          tooltip={<>El número máximo de scripts eliminados recientemente que conservará el juego.</>}
        />
        <OptionsSlider
          label="Tamaño del registro de Netscript"
          initialValue={logSize}
          callback={handleLogSizeChange}
          step={20}
          min={20}
          max={500}
          tooltip={
            <>
              El número máximo de líneas que pueden contener los registros de un script. Si lo pones demasiado alto, el
              juego puede usar mucha memoria si tienes muchos scripts en ejecución.
            </>
          }
        />
        <OptionsSlider
          label="Tamaño del puerto de Netscript"
          initialValue={portSize}
          callback={handlePortSizeChange}
          step={1}
          min={20}
          max={100}
          tooltip={
            <>
              El número máximo de entradas que se pueden escribir en un puerto mediante la función write() de
              Netscript. Si lo pones demasiado alto, el juego puede usar mucha memoria.
            </>
          }
        />
        <OptionsSlider
          label="Capacidad de la Terminal"
          initialValue={terminalSize}
          callback={handleTerminalSizeChange}
          step={50}
          min={50}
          max={500}
          tooltip={
            <>
              El número máximo de entradas que se pueden escribir en la Terminal. Si lo pones demasiado alto, el juego
              puede usar mucha memoria.
            </>
          }
          marks
        />
        <OptionsSlider
          label="Intervalo de guardado automático (s)"
          initialValue={autosaveInterval}
          callback={handleAutosaveIntervalChange}
          step={30}
          min={0}
          max={600}
          tooltip={<>El tiempo (en segundos) entre cada guardado automático. Ponlo en 0 para desactivarlo.</>}
          marks
        />
        <OptionsSlider
          label="Intervalo de renderizado de tail (ms)"
          initialValue={tailRenderInterval}
          callback={handleTailIntervalChange}
          step={100}
          min={100}
          max={5000}
          tooltip={
            <>
              El número mínimo de milisegundos entre cada redibujado de tail. Si lo pones demasiado bajo, el rendimiento
              puede empeorar si tienes muchas ventanas de tail abiertas.
            </>
          }
        />
      </>

      <OptionSwitch
        checked={Settings.SuppressSavedGameToast}
        onChange={(newValue) => (Settings.SuppressSavedGameToast = newValue)}
        text="Suprimir notificación de guardado automático"
        tooltip={<>Si se activa, no aparecerá la notificación «¡Partida guardada!» tras un guardado automático.</>}
      />
      <OptionSwitch
        checked={Settings.SuppressAutosaveDisabledWarnings}
        onChange={(newValue) => (Settings.SuppressAutosaveDisabledWarnings = newValue)}
        text="Suprimir aviso de guardado automático desactivado"
        tooltip={<>Si se activa, no se mostrará ningún aviso cuando el guardado automático esté desactivado (en 0).</>}
      />
      <OptionSwitch
        checked={Settings.EnableSaveDataBackupReminder}
        onChange={(newValue) => {
          Settings.EnableSaveDataBackupReminder = newValue;
        }}
        promptOptions={{
          // Only require confirmation if the player is disabling the reminder.
          shouldShowPrompt: (switchNewValue) => !switchNewValue,
          text: "¿Estás seguro de que quieres desactivar el recordatorio?",
        }}
        text="Activar recordatorio de copia de seguridad"
        tooltip={<>Si se desactiva, no te recordaremos hacer una copia de seguridad de tus datos guardados.</>}
      />
      <OptionSwitch
        checked={Settings.SaveGameOnFileSave}
        onChange={(newValue) => (Settings.SaveGameOnFileSave = newValue)}
        text="Guardar partida al guardar un archivo"
        tooltip={<>Guarda tu partida cada vez que se guarde un archivo en el Editor de Scripts.</>}
      />
      <OptionSwitch
        checked={Settings.ExcludeRunningScriptsFromSave}
        onChange={(newValue) => (Settings.ExcludeRunningScriptsFromSave = newValue)}
        text="Excluir scripts en ejecución de la partida guardada"
        tooltip={
          <>
            Si se activa, el archivo de guardado excluirá todos los scripts en ejecución. Esto solo sirve si tu partida
            va muy lenta por lag. Tendrás que reiniciar tus scripts cada vez que inicies el juego, quizá usando la
            opción «autoexec».
          </>
        }
      />
    </GameOptionsPage>
  );
};
