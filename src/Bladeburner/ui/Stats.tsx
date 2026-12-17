import type { Bladeburner } from "../Bladeburner";

import React, { useState } from "react";
import { Box, Button, Paper, Tooltip, Typography } from "@mui/material";
import { Player } from "@player";
import { FactionName } from "@enums";
import { convertTimeMsToTimeElapsedString } from "../../utils/StringHelperFunctions";
import { BladeburnerConstants } from "../data/Constants";
import { Money } from "../../ui/React/Money";
import { useRerender } from "../../ui/React/hooks";
import { formatNumberNoSuffix, formatPopulation, formatBigNumber } from "../../ui/formatNumber";
import { Factions } from "../../Faction/Factions";
import { Router } from "../../ui/GameRoot";
import { Page } from "../../ui/Router";
import { TravelModal } from "./TravelModal";
import WarningIcon from "@mui/icons-material/Warning";
import { Settings } from "../../Settings/Settings";

interface StatsProps {
  bladeburner: Bladeburner;
}

export function Stats({ bladeburner }: StatsProps): React.ReactElement {
  const [travelOpen, setTravelOpen] = useState(false);
  useRerender(1000);

  const inFaction = bladeburner.rank >= BladeburnerConstants.RankNeededForFaction;

  function openFaction(): void {
    const success = bladeburner.joinFaction();
    if (success) Router.toPage(Page.Faction, { faction: Factions[FactionName.Bladeburners] });
  }

  let populationTextColor = Settings.theme.primary;
  let populationWarning: string | null = null;
  /**
   * The initial population is randomized between 1e9 and 1.5e9. If it drops below 1e9, the success chance is reduced.
   * We use 2 thresholds:
   * - 8e8: The success chance is reduced by ~15%. On average, random events usually do not reduce the population to
   * this low number.
   * - 1e8: The success chance is reduced by ~80%. If the population is reduced to this number, it's very likely that
   * the player is performing actions that decrease the population by percentage.
   */
  if (bladeburner.getCurrentCity().pop <= 1e8) {
    populationTextColor = Settings.theme.error;
    populationWarning = "extremadamente baja";
  } else if (bladeburner.getCurrentCity().pop < 8e8) {
    populationTextColor = Settings.theme.warning;
    populationWarning = "baja";
  }

  let chaosTextColor = Settings.theme.primary;
  let chaosWarning: string | null = null;
  // When chaos is 1e4, the success chance is reduced by ~99%.
  if (bladeburner.getCurrentCity().chaos >= 1e4) {
    chaosTextColor = Settings.theme.error;
    chaosWarning = "extremadamente alto";
  } else if (bladeburner.getCurrentCity().chaos >= BladeburnerConstants.ChaosThreshold) {
    chaosTextColor = Settings.theme.warning;
    chaosWarning = "alto";
  }

  return (
    <Paper sx={{ p: 1, overflowY: "auto", overflowX: "hidden", wordBreak: "break-all" }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1, maxHeight: "60vh" }}>
        <Box sx={{ alignSelf: "flex-start", width: "100%" }}>
          <Button onClick={() => setTravelOpen(true)} sx={{ width: "50%" }}>
            Viajar
          </Button>
          <Tooltip title={!inFaction ? <Typography>Se requiere rango 25.</Typography> : ""}>
            <span>
              <Button disabled={!inFaction} onClick={openFaction} sx={{ width: "50%" }}>
                Facción
              </Button>
            </span>
          </Tooltip>
          <TravelModal open={travelOpen} onClose={() => setTravelOpen(false)} bladeburner={bladeburner} />
        </Box>
        <Box display="flex">
          <Tooltip title={<Typography>Tu rango dentro de la división Bladeburner.</Typography>}>
            <Typography>Rango: {formatBigNumber(bladeburner.rank)}</Typography>
          </Tooltip>
        </Box>
        <br />
        <Box display="flex">
          <Tooltip
            title={
              <Typography>
                Realizar acciones consumirá tu aguante.
                <br />
                <br />
                Tu aguante máximo se determina principalmente por tu estadística de agilidad.
                <br />
                <br />
                Tu tasa de recuperación de aguante se determina tanto por tu agilidad como por tu aguante máximo. Un
                aguante máximo más alto conlleva una tasa de recuperación mayor.
                <br />
                <br />
                Cuando tu aguante cae por debajo del 50% de su valor máximo, empieza a afectar negativamente la
                probabilidad de éxito de tus contratos/operaciones. Esta penalización se muestra en el panel de resumen.
                Si la penalización es del 15%, significa que tu probabilidad de éxito se multiplicará por 85% (100 - 15).
                <br />
                <br />
                Tu aguante máximo y tu tasa de recuperación de aguante también pueden aumentarse mediante entrenamiento,
                o a través de habilidades y mejoras de Aumentos.
              </Typography>
            }
          >
            <Typography>
              Aguante: {formatBigNumber(bladeburner.stamina)} / {formatBigNumber(bladeburner.maxStamina)}
            </Typography>
          </Tooltip>
        </Box>
        <Typography>
          Penalización de aguante: {formatNumberNoSuffix((1 - bladeburner.calculateStaminaPenalty()) * 100, 1)}%
        </Typography>
        <br />
        <Typography>Tamaño del equipo: {formatNumberNoSuffix(bladeburner.teamSize, 0)}</Typography>
        <Typography>Miembros del equipo perdidos: {formatNumberNoSuffix(bladeburner.teamLost, 0)}</Typography>
        <br />
        <Typography>Veces hospitalizado: {bladeburner.numHosp}</Typography>
        <Typography>
          Dinero perdido por hospitalizaciones: <Money money={bladeburner.moneyLost} />
        </Typography>
        <br />
        <Typography>Ciudad actual: {bladeburner.city}</Typography>
        <Box display="flex">
          <Tooltip
            title={
              <Typography component="div">
                <Typography>
                  Esta es la estimación de tu división Bladeburner de cuántos Synthoids existen en tu ciudad actual. Una
                  estimación precisa de la población mejora las estimaciones de probabilidad de éxito.
                </Typography>
                <br />
                <Typography>
                  Debes tener cuidado con las acciones que disminuyen la población de Synthoids en porcentaje. Esas
                  acciones pueden matar a una gran cantidad de Synthoids en poco tiempo. Una población baja reduce la
                  probabilidad de éxito de la mayoría de las acciones. Si la población es demasiado baja, tendrás que
                  mudarte a otra ciudad.
                </Typography>
                {populationWarning && (
                  <>
                    <br />
                    La agencia de inteligencia nos informa de que la población de Synthoids es {populationWarning}.
                  </>
                )}
              </Typography>
            }
          >
            <Typography color={populationTextColor} display="flex">
              Población estimada de Synthoids: {formatPopulation(bladeburner.getCurrentCity().popEst)}
              {populationWarning && <WarningIcon sx={{ marginLeft: "10px" }} />}
            </Typography>
          </Tooltip>
        </Box>
        <Box display="flex">
          <Tooltip
            title={
              <Typography>
                Esta es la estimación de tu división Bladeburner de cuántas comunidades de Synthoids existen en tu
                ciudad actual.
              </Typography>
            }
          >
            <Typography>Comunidades de Synthoids: {formatNumberNoSuffix(bladeburner.getCurrentCity().comms, 0)}</Typography>
          </Tooltip>
        </Box>
        <Box display="flex">
          <Tooltip
            title={
              <Typography component="div">
                <Typography>
                  Las tensiones y los conflictos entre humanos y Synthoids aumentan el nivel de caos de la ciudad. Un
                  nivel de caos alto hace que los contratos y las operaciones sean más difíciles.
                </Typography>
                {chaosWarning && (
                  <>
                    <br />
                    El nivel de caos es {chaosWarning}.
                  </>
                )}
              </Typography>
            }
          >
            <Typography color={chaosTextColor} display="flex">
              Caos de la ciudad: {formatBigNumber(bladeburner.getCurrentCity().chaos)}
              {chaosWarning && <WarningIcon sx={{ marginLeft: "10px" }} />}
            </Typography>
          </Tooltip>
        </Box>
        <br />
        {bladeburner.storedCycles / BladeburnerConstants.CyclesPerSecond > 3 && (
          <>
            <Box display="flex">
              <Tooltip
                title={
                  <Typography>
                    Ganas tiempo extra mientras estás desconectado o cuando el juego está inactivo (por ejemplo, cuando
                    el navegador limita la pestaña). El tiempo extra hace que la mecánica de Bladeburner avance más
                    rápido, hasta 5 veces la velocidad normal.
                  </Typography>
                }
              >
                <Typography>
                  Tiempo extra:{" "}
                  {convertTimeMsToTimeElapsedString(
                    (bladeburner.storedCycles / BladeburnerConstants.CyclesPerSecond) * 1000,
                  )}
                </Typography>
              </Tooltip>
            </Box>
            <br />
          </>
        )}
        <Typography>Puntos de habilidad: {formatBigNumber(bladeburner.skillPoints)}</Typography>
        <br />
        <Typography>
          Mult. de probabilidad de éxito de Aumentos:{" "}
          {formatNumberNoSuffix(Player.mults.bladeburner_success_chance * 100, 1)}%
          <br />
          Mult. de aguante máximo de Aumentos: {formatNumberNoSuffix(Player.mults.bladeburner_max_stamina * 100, 1)}%
          <br />
          Mult. de recuperación de aguante de Aumentos: {formatNumberNoSuffix(Player.mults.bladeburner_stamina_gain * 100, 1)}%
          <br />
          Mult. de eficacia de Field Analysis de Aumentos: {formatNumberNoSuffix(Player.mults.bladeburner_analysis * 100, 1)}%
        </Typography>
      </Box>
    </Paper>
  );
}
