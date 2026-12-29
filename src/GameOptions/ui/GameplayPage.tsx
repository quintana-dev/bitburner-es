import React from "react";
import { OptionSwitch } from "../../ui/React/OptionSwitch";
import { Settings } from "../../Settings/Settings";
import { GameOptionsPage } from "./GameOptionsPage";
import { Player } from "@player";
import { toggleSuppressErrorModals } from "../../ErrorHandling/ErrorState";

export const GameplayPage = (): React.ReactElement => {
  const toggleSuppressErrorModalsSetting = (newValue: boolean): void => {
    Settings.SuppressErrorModals = newValue;
    toggleSuppressErrorModals(newValue, true);
  };
  return (
    <GameOptionsPage title="Gameplay">
      <OptionSwitch
        checked={Settings.SuppressMessages}
        onChange={(newValue) => (Settings.SuppressMessages = newValue)}
        text="Suprimir mensajes de historia"
        tooltip={
          <>
            Si se activa, los mensajes que recibas no aparecerán como ventanas emergentes en la pantalla. Igualmente se
            enviarán a tu computadora local como archivos '.msg' y podrás verlos con el comando 'cat' de la Terminal.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.SuppressFactionInvites}
        onChange={(newValue) => (Settings.SuppressFactionInvites = newValue)}
        text="Suprimir invitaciones de facción"
        tooltip={
          <>
            Si se activa, las invitaciones de facción que recibas no aparecerán como ventanas emergentes en la pantalla.
            Tus invitaciones de facción pendientes se pueden ver en la página «Facciones».
          </>
        }
      />
      <OptionSwitch
        checked={Settings.SuppressTravelConfirmation}
        onChange={(newValue) => (Settings.SuppressTravelConfirmation = newValue)}
        text="Suprimir confirmaciones de viaje"
        tooltip={
          <>
            Si se activa, no aparecerá el mensaje de confirmación antes de viajar. Se te descontará automáticamente el
            coste del viaje en cuanto hagas clic.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.SuppressBuyAugmentationConfirmation}
        onChange={(newValue) => (Settings.SuppressBuyAugmentationConfirmation = newValue)}
        text="Suprimir confirmación de compra de aumentos"
        tooltip={<>Si se activa, no aparecerá el mensaje de confirmación antes de comprar un aumento.</>}
      />
      <OptionSwitch
        checked={Settings.SuppressTIXPopup}
        onChange={(newValue) => (Settings.SuppressTIXPopup = newValue)}
        text="Suprimir mensajes de TIX"
        tooltip={<>Si se activa, la Bolsa de Valores nunca creará ventanas emergentes.</>}
      />
      <OptionSwitch
        checked={Settings.SuppressErrorModals}
        onChange={toggleSuppressErrorModalsSetting}
        text="Suprimir ventanas de error"
        tooltip={
          <>
            Si se activa, los errores de script nunca crearán ventanas emergentes. Los errores aún se pueden ver en la
            pestaña «Errores Recientes» de la página Scripts Activos.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.SuppressLoadPopups}
        onChange={(newValue) => (Settings.SuppressLoadPopups = newValue)}
        text="Suprimir ventanas emergentes al iniciar el juego"
        tooltip={
          <>
            Si se activa, no se mostrará el resumen de progreso fuera de línea al cargar el juego, y el trabajo en curso
            continuará en segundo plano en lugar de abrir la página de trabajo. Esto también oculta la ventana de
            información de la rama de desarrollo y varias ventanas emergentes del final del juego.
          </>
        }
      />
      {Player.bladeburner && (
        <OptionSwitch
          checked={Settings.SuppressBladeburnerPopup}
          onChange={(newValue) => (Settings.SuppressBladeburnerPopup = newValue)}
          text="Suprimir ventana de Bladeburner"
          tooltip={
            <>
              Si se activa, que tus acciones de Bladeburner se interrumpan por estar ocupado con otra cosa no mostrará un
              mensaje emergente.
            </>
          }
        />
      )}
    </GameOptionsPage>
  );
};
