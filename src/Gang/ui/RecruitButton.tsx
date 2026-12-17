import React, { useState } from "react";
import { RecruitModal } from "./RecruitModal";
import { formatRespect } from "../../ui/formatNumber";
import { useGang } from "./Context";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { RecruitmentResult } from "../Gang";
import { pluralize } from "../../utils/I18nUtils";

interface IProps {
  onRecruit: () => void;
}

/** React Component for the recruitment button and text on the gang main page. */
export function RecruitButton(props: IProps): React.ReactElement {
  const gang = useGang();
  const [open, setOpen] = useState(false);
  const recruitsAvailable = gang.getRecruitsAvailable();

  if (gang.canRecruitMember() !== RecruitmentResult.Success) {
    const respectNeeded = gang.respectForNextRecruit();
    return (
      <Box display="flex" alignItems="center" sx={{ mx: 1 }}>
        <Button disabled>Reclutar miembro de la pandilla</Button>
        {respectNeeded === Infinity ? (
          <Typography sx={{ ml: 1 }}>Ya se reclutó el máximo de miembros de la pandilla</Typography>
        ) : (
          <Typography sx={{ ml: 1 }}>{formatRespect(respectNeeded)} de respeto necesarios para reclutar al siguiente miembro</Typography>
        )}
      </Box>
    );
  }

  return (
    <>
      <Box display="flex" alignItems="center" sx={{ mx: 1 }}>
        <Button onClick={() => setOpen(true)}>Reclutar miembro de la pandilla</Button>
        <Typography sx={{ ml: 1 }}>
          Puedes reclutar {pluralize(recruitsAvailable, "miembro más de la pandilla", "miembros más de la pandilla")}
        </Typography>
      </Box>
      <RecruitModal open={open} onClose={() => setOpen(false)} onRecruit={props.onRecruit} />
    </>
  );
}
