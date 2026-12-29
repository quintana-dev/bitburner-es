import React, { useState } from "react";

import { Button, Tooltip } from "@mui/material";
import { ConfirmationModal } from "./ConfirmationModal";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { knowAboutBitverse } from "../../BitNode/BitNodeUtils";

interface IProps {
  color?: "primary" | "warning" | "error";
  noConfirmation?: boolean;
  onTriggered: () => void;
}

export function SoftResetButton({
  color = "primary",
  noConfirmation = false,
  onTriggered,
}: IProps): React.ReactElement {
  const [modalOpened, setModalOpened] = useState(false);

  function handleButtonClick(): void {
    if (noConfirmation) {
      onTriggered();
    } else {
      setModalOpened(true);
    }
  }

  const confirmationMessage = `El Reinicio suave hará lo siguiente:

  - Reiniciar tus estadísticas básicas y tu dinero
  - Acumular Favor para empresas y facciones
  - Instalar Aumentos si tienes alguno comprado
  - Reiniciar servidores, programas, scripts recientes y terminal 
  - Los scripts en tu servidor home se detendrán, pero no se eliminarán
  - Detener algunas mecánicas especiales (crimen, estudio, ${knowAboutBitverse() ? `acción de Bladeburner, tarea de Injerto, ` : ""}etc.)
  - No perderás el progreso general ni el acceso a mecánicas especiales

¿Estás seguro? 
  `;

  return (
    <>
      <Tooltip title="Realiza un Reinicio suave, similar a instalar Aumentos, incluso si no tienes ninguno.">
        <Button startIcon={<RestartAltIcon />} color={color} onClick={handleButtonClick}>
          Reinicio suave
        </Button>
      </Tooltip>
      <ConfirmationModal
        onConfirm={onTriggered}
        open={modalOpened}
        onClose={() => setModalOpened(false)}
        confirmationText={<span style={{ whiteSpace: "pre-wrap" }}>{confirmationMessage}</span>}
        additionalButton={<Button onClick={() => setModalOpened(false)}>Cancelar</Button>}
      />
    </>
  );
}
