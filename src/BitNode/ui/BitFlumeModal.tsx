import React, { useState, useEffect } from "react";
import { Modal } from "../../ui/React/Modal";
import { Router } from "../../ui/GameRoot";
import { Page } from "../../ui/Router";
import { EventEmitter } from "../../utils/EventEmitter";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export const BitFlumeEvent = new EventEmitter<[]>();

export function BitFlumeModal(): React.ReactElement {
  const [open, setOpen] = useState(false);
  function flume(): void {
    Router.toPage(Page.BitVerse, { flume: true, quick: false });
    setOpen(false);
  }

  useEffect(() => BitFlumeEvent.subscribe(() => setOpen(true)), []);

  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <Typography>
        ADVERTENCIA: USAR ESTE PROGRAMA HARÁ QUE PIERDAS TODO TU PROGRESO EN EL BITNODE ACTUAL.
        <br />
        <br />
        ¿Quieres viajar al Nexo de BitNodes? Esto te permite reiniciar el BitNode actual y seleccionar uno nuevo.
      </Typography>
      <br />
      <br />
      <Button onClick={flume}>Viajar al BitVerse</Button>
    </Modal>
  );
}
