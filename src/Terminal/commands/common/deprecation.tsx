import React from "react";
import { Terminal } from "../../../Terminal";
import { Settings } from "../../../Settings/Settings";
import { Typography } from "@mui/material";
import { DocumentationLink } from "../../../ui/React/DocumentationLink";

export function sendDeprecationNotice() {
  return Terminal.printRaw(
    <Typography sx={{ color: Settings.theme.error }}>
      No se admite la ejecución de archivos .script.{" "}
      <DocumentationLink page="migrations/ns2.md" color="inherit">
        Aquí tienes las instrucciones
      </DocumentationLink>{" "}
      para migrar tus scripts a archivos .js.
    </Typography>,
  );
}
