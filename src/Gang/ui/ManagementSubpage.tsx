import React from "react";
import { GangStats } from "./GangStats";
import { GangMemberList } from "./GangMemberList";
import { useGang } from "./Context";
import { Typography } from "@mui/material";

/** React Component for the subpage that manages gang members, the main page. */
export function ManagementSubpage(): React.ReactElement {
  const gang = useGang();
  return (
    <>
      <Typography variant="h4" color="primary">
        {gang.facName} (tu pandilla)
      </Typography>
      <Typography>
        <br />
        Si un miembro de la pandilla no está ganando mucho dinero o respeto, la tarea que le asignaste puede ser
        demasiado difícil. Considera asignarle una tarea más fácil o entrenarlo. Las tareas que están más arriba en la
        lista desplegable suelen ser más fáciles. Alternativamente, una producción baja puede ser señal de que tu nivel
        de búsqueda es demasiado alto. Considera hacer{" "}
        {gang.isHackingGang ? "Hackeo ético o " : ""}
        Justicia vigilante para reducir tu nivel de búsqueda.
        <br />
        <br />
        Instalar Aumentos NO reinicia el progreso de tu pandilla, sin embargo, los multiplicadores de ascensión
        disminuirán ligeramente. Además, después de instalar Aumentos, te unirás automáticamente a la Facción con la que
        creaste tu pandilla.
        <br />
        <br />
        También puedes administrar tu pandilla mediante programación a través de Netscript usando la API de Pandilla.
      </Typography>
      <br />
      <GangStats />
      <br />

      <GangMemberList />
    </>
  );
}
