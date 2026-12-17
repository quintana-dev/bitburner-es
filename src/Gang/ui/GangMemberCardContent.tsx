/**
 * React Component for the content of the accordion of gang members on the
 * management subpage.
 */
import React from "react";
import { GangMemberStats } from "./GangMemberStats";
import { TaskSelector } from "./TaskSelector";
import { AscensionModal } from "./AscensionModal";

import { Box } from "@mui/system";
import { Button, Typography } from "@mui/material";
import HelpIcon from "@mui/icons-material/Help";

import { GangMember } from "../GangMember";
import { StaticModal } from "../../ui/React/StaticModal";
import { useBoolean, useRerender } from "../../ui/React/hooks";

interface IProps {
  member: GangMember;
}

export function GangMemberCardContent(props: IProps): React.ReactElement {
  const rerender = useRerender();
  const [helpOpen, { on: openHelpModal, off: closeHelpModal }] = useBoolean(false);
  const [ascendOpen, { on: openAscensionModal, off: closeAscensionModal }] = useBoolean(false);

  return (
    <>
      {props.member.canAscend() && (
        <Box sx={{ display: "flex", justifyContent: "space-between", my: 1 }}>
          <Button onClick={openAscensionModal} style={{ flexGrow: 1, borderRightWidth: 0 }}>
            Ascender
          </Button>
          <AscensionModal open={ascendOpen} onClose={closeAscensionModal} member={props.member} onAscend={rerender} />
          <Button onClick={openHelpModal} style={{ width: "fit-content", borderLeftWidth: 0 }}>
            <HelpIcon />
          </Button>
          <StaticModal open={helpOpen} onClose={closeHelpModal}>
            <Typography>
              Ascender a un miembro de la pandilla reinicia su progreso y estadísticas a cambio de un impulso permanente
              a sus multiplicadores de estadísticas.
              <br />
              <br />
              El impulso de estadísticas que gana un miembro al ascender depende de la cantidad de EXP que tenga, y se
              mostrará antes de que elijas ascenderlo.
              <br />
              <br />
              Al ascender, perderá todo su Equipo que no sea Aumentos y tu pandilla perderá un respeto igual al respeto
              total ganado por ese miembro.
            </Typography>
          </StaticModal>
        </Box>
      )}
      <Box display="grid" sx={{ gridTemplateColumns: "1fr 1fr", width: "100%", gap: 1 }}>
        <GangMemberStats member={props.member} />
        <TaskSelector onTaskChange={rerender} member={props.member} />
      </Box>
    </>
  );
}
