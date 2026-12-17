import React from "react";
import { Settings } from "../../Settings/Settings";
import { OptionSwitch } from "../../ui/React/OptionSwitch";
import { GameOptionsPage } from "./GameOptionsPage";

export const MiscPage = (): React.ReactElement => {
  return (
    <GameOptionsPage title="Misc">
      <OptionSwitch
        checked={Settings.DisableHotkeys}
        onChange={(newValue) => (Settings.DisableHotkeys = newValue)}
        text="Desactivar atajos de teclado"
        tooltip={
          <>
            Si se activa, se desactivarán la mayoría de los atajos de teclado del juego. Esto incluye los comandos de la
            Terminal, los atajos para navegar entre las distintas partes del juego y el atajo «Guardar y cerrar (Ctrl +
            b)» del Editor de Texto.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.EnableBashHotkeys}
        onChange={(newValue) => (Settings.EnableBashHotkeys = newValue)}
        text="Activar atajos de Bash"
        tooltip={
          <>
            Modo de emulación de Bash mejorado. Activar esta opción (ponerla en 1) habilita varios atajos y funciones
            nuevos de la Terminal que se parecen más a una consola Bash real. Ten en cuenta que, al activar este modo,
            los atajos predeterminados del navegador se sustituyen por los nuevos atajos de Bash.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.EnableHistorySearch}
        onChange={(newValue) => (Settings.EnableHistorySearch = newValue)}
        text="Activar búsqueda en el historial de la terminal con las flechas"
        tooltip={
          <>
            Si hay texto escrito por el usuario en la terminal, usar la flecha hacia arriba buscará en el historial de
            la terminal comandos anteriores que empiecen por el texto actual, en lugar de ir al elemento más reciente
            del historial. Los resultados de la búsqueda se pueden ejecutar de inmediato con «enter» o autocompletar en
            la terminal con «tab».
          </>
        }
      />
      <OptionSwitch
        checked={Settings.MonacoDefaultToVim}
        onChange={(newValue) => (Settings.MonacoDefaultToVim = newValue)}
        text="Activar Vim como editor predeterminado"
        tooltip={
          <>
            Este ajuste solo se usa al abrir un archivo por vías que no determinan el modo del editor. Usar 'nano' o
            'vim' establecerá el modo del editor para los archivos indicados, mientras que 'ls' abrirá el archivo usando
            el valor de este ajuste.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.SyncSteamAchievements}
        onChange={(newValue) => (Settings.SyncSteamAchievements = newValue)}
        text="Sincronizar logros de Steam"
        tooltip={
          <>
            Este ajuste solo se usa en la aplicación de Steam. Si está activado, el juego sincronizará automáticamente
            tus logros de Steam desbloqueados con Steam Cloud.
          </>
        }
      />
    </GameOptionsPage>
  );
};
