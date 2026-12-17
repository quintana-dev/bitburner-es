import type { Bladeburner } from "../Bladeburner";
import type { BlackOperation } from "../Actions/BlackOperation";
import type { Operation } from "../Actions/Operation";

import React, { useState } from "react";
import { dialogBoxCreate } from "../../ui/React/DialogBox";
import { Modal } from "../../ui/React/Modal";
import { Button, TextField, Typography } from "@mui/material";

interface TeamSizeModalProps {
  bladeburner: Bladeburner;
  action: Operation | BlackOperation;
  open: boolean;
  onClose: () => void;
}

export function TeamSizeModal({ bladeburner, action, open, onClose }: TeamSizeModalProps): React.ReactElement {
  const [teamSize, setTeamSize] = useState(0);

  function confirmTeamSize(event: React.FormEvent): void {
    // Prevent reloading page when submitting form
    event.preventDefault();
    if (!Number.isInteger(teamSize) || teamSize < 0) {
      dialogBoxCreate("Valor no válido para el número de miembros del equipo (debe ser un número entero no negativo)");
      return;
    }
    action.teamCount = teamSize;
    onClose();
  }

  function onTeamSize(event: React.ChangeEvent<HTMLInputElement>): void {
    const newTeamSize = Number(event.target.value);
    if (newTeamSize > bladeburner.teamSize) {
      setTeamSize(bladeburner.teamSize);
    } else {
      setTeamSize(newTeamSize);
    }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <form onSubmit={confirmTeamSize}>
        <Typography>
          Ingresa la cantidad de miembros del equipo que quieres llevar a esta operación. Si no tienes el número de
          miembros especificado, se usará la mayor cantidad posible. Ten en cuenta que los miembros del equipo pueden
          perderse durante las operaciones.
        </Typography>
        <TextField autoFocus type="number" placeholder="Tamaño del equipo" value={teamSize} onChange={onTeamSize} />
        <Button sx={{ mx: 2 }} type={"submit"}>
          Confirmar
        </Button>
      </form>
    </Modal>
  );
}
