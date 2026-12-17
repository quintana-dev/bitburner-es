import React from "react";
import { Modal } from "../../ui/React/Modal";
import { Router } from "../../ui/GameRoot";
import { Page } from "../../ui/Router";
import { Player } from "@player";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { KEY } from "../../utils/KeyboardEventKey";
import { FactionName } from "@enums";
import { canCreateGang } from "../../Gang/helpers";
import { dialogBoxCreate } from "../../ui/React/DialogBox";

interface IProps {
  open: boolean;
  onClose: () => void;
  facName: FactionName;
}

/** React Component for the popup used to create a new gang. */
export function CreateGangModal(props: IProps): React.ReactElement {
  const combatGangText =
    props.facName +
    " es una pandilla de COMBATE y sus miembros tendrán tareas diferentes a las de las pandillas de HACKEO. " +
    "En comparación con las pandillas de hackeo, progresar con una pandilla de combate puede ser más difícil, ya que la gestión del territorio " +
    "es más importante. Sin embargo, las pandillas de combate bien gestionadas pueden progresar más rápido que las de hackeo.";

  const hackingGangText =
    props.facName +
    " es una pandilla de HACKEO y sus miembros tendrán tareas diferentes a las de las pandillas de COMBATE. " +
    "En comparación con las pandillas de combate, progresar con una pandilla de hackeo es más lento pero más sencillo, ya que la guerra por territorios " +
    "no es tan importante.";

  function isHacking(): boolean {
    return [FactionName.NiteSec, FactionName.TheBlackHand].includes(props.facName);
  }

  function createGang(): void {
    const checkResult = canCreateGang(props.facName);
    if (!checkResult.success) {
      dialogBoxCreate(checkResult.message);
      return;
    }
    Player.startGang(props.facName, isHacking());
    props.onClose();
    Router.toPage(Page.Gang);
  }

  function onKeyUp(event: React.KeyboardEvent): void {
    if (event.key === KEY.ENTER) createGang();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        ¿Te gustaría crear una nueva Pandilla con {props.facName}?
        <br />
        <br />
        Esto te impedirá crear una Pandilla con cualquier otra Facción hasta que el BitNode sea destruido o abandonado.
        También restablecerá tu reputación con {props.facName}.
        <br />
        <br />
        {isHacking() ? hackingGangText : combatGangText}
        <br />
        <br />
        Aparte de hackeo frente a combate y del nombre, no hay diferencias entre pandillas.
      </Typography>
      <Button onClick={createGang} onKeyUp={onKeyUp} autoFocus>
        Crear Pandilla
      </Button>
      <Button onClick={props.onClose}>Cancelar</Button>
    </Modal>
  );
}
