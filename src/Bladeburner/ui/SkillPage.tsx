import type { Bladeburner } from "../Bladeburner";

import React from "react";
import { BladeburnerConstants } from "../data/Constants";
import { formatBigNumber } from "../../ui/formatNumber";
import { Typography } from "@mui/material";
import { useRerender } from "../../ui/React/hooks";
import { SkillElem } from "./SkillElem";
import { Skills } from "../data/Skills";

interface SkillPageProps {
  bladeburner: Bladeburner;
}

export function SkillPage({ bladeburner }: SkillPageProps): React.ReactElement {
  const rerender = useRerender();
  const multDisplays = bladeburner.getSkillMultsDisplay();

  return (
    <>
      <Typography>
        <strong>Puntos de habilidad: {formatBigNumber(bladeburner.skillPoints)}</strong>
      </Typography>
      <Typography>
        Ganarás un punto de habilidad cada {BladeburnerConstants.RanksPerSkillPoint} rangos.
        <br />
        Ten en cuenta que, al mejorar una habilidad, el beneficio de esa habilidad es aditivo. Sin embargo, los efectos
        de las distintas habilidades entre sí son multiplicativos.
      </Typography>
      {multDisplays.map((multDisplay, i) => (
        <Typography key={i}>{multDisplay}</Typography>
      ))}
      {Object.values(Skills).map((skill) => (
        <SkillElem key={skill.name} bladeburner={bladeburner} skill={skill} onUpgrade={rerender} />
      ))}
    </>
  );
}
