import React from "react";
import { Modal } from "./Modal";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

interface IProps {
  open: boolean;
  onClose: () => void;
  killScripts: () => void;
}

export function KillScriptsModal(props: IProps): React.ReactElement {
  function onClick(): void {
    props.killScripts();
    props.onClose();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        ¿Forzar la detención de todos los scripts en ejecución? Esto también guardará tu partida y recargará el juego.
      </Typography>
      <Button onClick={onClick}>DETENER</Button>
    </Modal>
  );
}
