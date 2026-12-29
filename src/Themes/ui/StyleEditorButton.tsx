import React, { useState } from "react";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import TextFormatIcon from "@mui/icons-material/TextFormat";
import { StyleEditorModal } from "./StyleEditorModal";

export function StyleEditorButton(): React.ReactElement {
  const [styleEditorOpen, setStyleEditorOpen] = useState(false);
  return (
    <>
      <Tooltip title="El editor de estilos te permite modificar ciertas reglas CSS usadas por el juego.">
        <Button startIcon={<TextFormatIcon />} onClick={() => setStyleEditorOpen(true)}>
          Editor de Estilos
        </Button>
      </Tooltip>
      <StyleEditorModal open={styleEditorOpen} onClose={() => setStyleEditorOpen(false)} />
    </>
  );
}
