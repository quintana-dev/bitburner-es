import React, { useState } from "react";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import { ThemeEditorModal } from "./ThemeEditorModal";
import ColorizeIcon from "@mui/icons-material/Colorize";

export function ThemeEditorButton(): React.ReactElement {
  const [themeEditorOpen, setThemeEditorOpen] = useState(false);
  return (
    <>
      <Tooltip title="El editor de temas te permite modificar los colores que usa el juego.">
        <Button id="bb-theme-editor-button" startIcon={<ColorizeIcon />} onClick={() => setThemeEditorOpen(true)}>
          Editor de Temas
        </Button>
      </Tooltip>
      <ThemeEditorModal open={themeEditorOpen} onClose={() => setThemeEditorOpen(false)} />
    </>
  );
}
