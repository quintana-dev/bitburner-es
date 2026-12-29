import { Sleeve } from "../Sleeve";
import { formatExp, formatPercent } from "../../../ui/formatNumber";
import { convertTimeMsToTimeElapsedString } from "../../../utils/StringHelperFunctions";
import { CONSTANTS } from "../../../Constants";
import { Typography } from "@mui/material";
import { StatsTable } from "../../../ui/React/StatsTable";
import { Modal } from "../../../ui/React/Modal";
import React from "react";
import { canAccessBitNodeFeature } from "../../../BitNode/BitNodeUtils";

interface IProps {
  open: boolean;
  onClose: () => void;
  sleeve: Sleeve;
}

export function MoreStatsModal(props: IProps): React.ReactElement {
  return (
    <Modal open={props.open} onClose={props.onClose}>
      <StatsTable
        rows={[
          [<>Hackeo:&nbsp;</>, props.sleeve.skills.hacking, <>&nbsp;({formatExp(props.sleeve.exp.hacking)} exp)</>],
          [<>Fuerza:&nbsp;</>, props.sleeve.skills.strength, <>&nbsp;({formatExp(props.sleeve.exp.strength)} exp)</>],
          [<>Defensa:&nbsp;</>, props.sleeve.skills.defense, <>&nbsp;({formatExp(props.sleeve.exp.defense)} exp)</>],
          [
            <>Destreza:&nbsp;</>,
            props.sleeve.skills.dexterity,
            <>&nbsp;({formatExp(props.sleeve.exp.dexterity)} exp)</>,
          ],
          [<>Agilidad:&nbsp;</>, props.sleeve.skills.agility, <>&nbsp;({formatExp(props.sleeve.exp.agility)} exp)</>],
          [<>Carisma:&nbsp;</>, props.sleeve.skills.charisma, <>&nbsp;({formatExp(props.sleeve.exp.charisma)} exp)</>],
          [
            ...(canAccessBitNodeFeature(5)
              ? [
                  <>Inteligencia:&nbsp;</>,
                  props.sleeve.skills.intelligence,
                  <>&nbsp;({formatExp(props.sleeve.exp.intelligence)} exp)</>,
                ]
              : [<></>]),
          ],
          [<></>],
        ]}
        title="Estadísticas:"
      />
      <br />
      <StatsTable
        rows={[
          [<>Multiplicador de nivel de hackeo:&nbsp;</>, formatPercent(props.sleeve.mults.hacking)],
          [<>Multiplicador de experiencia de hackeo:&nbsp;</>, formatPercent(props.sleeve.mults.hacking_exp)],
          [<>Multiplicador de nivel de fuerza:&nbsp;</>, formatPercent(props.sleeve.mults.strength)],
          [<>Multiplicador de experiencia de fuerza:&nbsp;</>, formatPercent(props.sleeve.mults.strength_exp)],
          [<>Multiplicador de nivel de defensa:&nbsp;</>, formatPercent(props.sleeve.mults.defense)],
          [<>Multiplicador de experiencia de defensa:&nbsp;</>, formatPercent(props.sleeve.mults.defense_exp)],
          [<>Multiplicador de nivel de destreza:&nbsp;</>, formatPercent(props.sleeve.mults.dexterity)],
          [<>Multiplicador de experiencia de destreza:&nbsp;</>, formatPercent(props.sleeve.mults.dexterity_exp)],
          [<>Multiplicador de nivel de agilidad:&nbsp;</>, formatPercent(props.sleeve.mults.agility)],
          [<>Multiplicador de experiencia de agilidad:&nbsp;</>, formatPercent(props.sleeve.mults.agility_exp)],
          [<>Multiplicador de nivel de carisma:&nbsp;</>, formatPercent(props.sleeve.mults.charisma)],
          [<>Multiplicador de experiencia de carisma:&nbsp;</>, formatPercent(props.sleeve.mults.charisma_exp)],
          [<>Multiplicador de ganancia de reputación de facción:&nbsp;</>, formatPercent(props.sleeve.mults.faction_rep)],
          [<>Multiplicador de ganancia de reputación de empresa:&nbsp;</>, formatPercent(props.sleeve.mults.company_rep)],
          [<>Multiplicador de salario:&nbsp;</>, formatPercent(props.sleeve.mults.work_money)],
          [<>Multiplicador de dinero por crimen:&nbsp;</>, formatPercent(props.sleeve.mults.crime_money)],
          [<>Multiplicador de éxito en crímenes:&nbsp;</>, formatPercent(props.sleeve.mults.crime_success)],
        ]}
        title="Multiplicadores:"
      />

      {/* Check for storedCycles to be a bit over 0 to prevent jittering */}
      {props.sleeve.storedCycles > 10 && (
        <Typography sx={{ py: 2 }}>
          Tiempo de bonificación: {convertTimeMsToTimeElapsedString(props.sleeve.storedCycles * CONSTANTS.MilliPerCycle)}
        </Typography>
      )}
    </Modal>
  );
}
