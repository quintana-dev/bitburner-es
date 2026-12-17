/**
 * React Component for the stats related to the gang, like total respect and
 * money per second.
 */
import React from "react";
import { Factions } from "../../Faction/Factions";

import { formatNumberNoSuffix, formatRespect, formatWanted } from "../../ui/formatNumber";
import { MoneyRate } from "../../ui/React/MoneyRate";
import { Reputation } from "../../ui/React/Reputation";
import { AllGangs } from "../AllGangs";
import { BonusTime } from "./BonusTime";
import { useGang } from "./Context";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import { GangConstants } from "../data/Constants";

export function GangStats(): React.ReactElement {
  const gang = useGang();
  const territoryMult = AllGangs[gang.facName].territory * 100;
  let territoryStr;
  if (territoryMult <= 0) {
    territoryStr = formatNumberNoSuffix(0, 2);
  } else if (territoryMult >= 100) {
    territoryStr = formatNumberNoSuffix(100, 2);
  } else {
    territoryStr = formatNumberNoSuffix(territoryMult, 2);
  }
  const hasEnoughBonusTime = gang.storedCycles > GangConstants.maxCyclesToProcess;
  const bonusCyclesInOneSecond = 5 * GangConstants.maxCyclesToProcess;
  const respectGainRateInBonusTime = hasEnoughBonusTime
    ? `[Ganancia efectiva: ${formatRespect(gang.respectGainRate * bonusCyclesInOneSecond)} / seg]`
    : "";
  const wantedGainRateInBonusTime = hasEnoughBonusTime
    ? `[Ganancia efectiva: ${formatWanted(gang.wantedGainRate * bonusCyclesInOneSecond)} / seg]`
    : "";
  const moneyGainRateInBonusTime = hasEnoughBonusTime ? (
    <>
      [Ganancia efectiva: <MoneyRate money={gang.moneyGainRate * bonusCyclesInOneSecond} />]
    </>
  ) : (
    ""
  );

  return (
    <>
      <Box display="flex">
        <Tooltip
          title={
            <Typography>
              Representa el respeto que tu pandilla recibe de otras pandillas y organizaciones criminales. Tu respeto
              afecta la cantidad de dinero que ganarán los miembros de tu pandilla y también determina cuánta reputación
              ganas con la Facción correspondiente a tu pandilla.
            </Typography>
          }
        >
          <Typography>
            Respeto: {formatRespect(gang.respect)} ({formatRespect(5 * gang.respectGainRate)} / seg){" "}
            {respectGainRateInBonusTime}
          </Typography>
        </Tooltip>
      </Box>

      <Box display="flex">
        <Tooltip
          title={
            <Typography>
              Representa el nivel de búsqueda que las autoridades tienen de la pandilla. Cuanto mayor sea el nivel de
              búsqueda de tu pandilla, más difícil será que los miembros ganen dinero y respeto. Ten en cuenta que el
              nivel de búsqueda mínimo es 1.
            </Typography>
          }
        >
          <Typography>
            Nivel de búsqueda: {formatWanted(gang.wanted)} ({formatWanted(5 * gang.wantedGainRate)} / seg){" "}
            {wantedGainRateInBonusTime}
          </Typography>
        </Tooltip>
      </Box>

      <Box display="flex">
        <Tooltip title={<Typography>Penalización de las tasas de ganancia de respeto y dinero debido al nivel de búsqueda</Typography>}>
          <Typography>
            Penalización por nivel de búsqueda: -{formatNumberNoSuffix((1 - gang.getWantedPenalty()) * 100, 2)}%
          </Typography>
        </Tooltip>
      </Box>

      <Typography>
        Tasa de ganancia de dinero: <MoneyRate money={5 * gang.moneyGainRate} /> {moneyGainRateInBonusTime}
      </Typography>

      <Box display="flex">
        <Tooltip title={<Typography>El porcentaje del territorio total que controla tu pandilla</Typography>}>
          <Typography>Territorio: {territoryStr}%</Typography>
        </Tooltip>
      </Box>
      <Typography>
        Reputación de facción: <Reputation reputation={Factions[gang.facName].playerReputation} />
      </Typography>

      <BonusTime gang={gang} />
    </>
  );
}
