import { Box, Button, Container, Paper, Typography } from "@mui/material";
import React, { useCallback } from "react";
import { Settings } from "../../Settings/Settings";
import { formatHp, formatMoney, formatNumberNoSuffix, formatPercent, formatReputation } from "../../ui/formatNumber";
import { Player } from "@player";
import type { Infiltration } from "../Infiltration";
import { calculateDamageAfterFailingInfiltration } from "../utils";
import {
  calculateInfiltratorsRepReward,
  calculateSellInformationCashReward,
  calculateTradeInformationRepReward,
} from "../formulas/victory";
import { Factions } from "../../Faction/Factions";
import { FactionName } from "../../Faction/Enums";
import { calculateMarketDemandMultiplier, calculateReward, MaxDifficultyForInfiltration } from "../formulas/game";
import { useRerender } from "../../ui/React/hooks";

interface IProps {
  state: Infiltration;
}

function arrowPart(color: string, length: number): JSX.Element {
  let arrow = "";
  if (length <= 0) length = 0;
  else if (length > 13) length = 13;
  else {
    length--;
    arrow = ">";
  }
  return (
    <span style={{ color: color }}>
      {"=".repeat(length)}
      {arrow}
      {" ".repeat(13 - arrow.length - length)}
    </span>
  );
}

function coloredArrow(difficulty: number): JSX.Element {
  const cappedDifficulty = Math.min(difficulty, MaxDifficultyForInfiltration);
  if (cappedDifficulty === 0) {
    return (
      <span style={{ color: Settings.theme.success }}>
        {">"}
        {" ".repeat(51)}
      </span>
    );
  } else {
    return (
      <>
        {arrowPart(Settings.theme.success, cappedDifficulty * 13)}
        {arrowPart(Settings.theme.warning, (cappedDifficulty - 1) * 13)}
        {arrowPart(Settings.theme.warning, (cappedDifficulty - 2) * 13)}
        {arrowPart(Settings.theme.error, (cappedDifficulty - 3) * 26)}
      </>
    );
  }
}

export function Intro({ state }: IProps): React.ReactElement {
  // We need to rerender ourselves based on things that change that aren't
  // reflected in Infiltration itself.
  useRerender(1000);

  const timestampNow = Date.now();

  const reward = calculateReward(state.startingSecurityLevel);
  const repGain = calculateTradeInformationRepReward(reward, state.maxLevel, state.startingSecurityLevel, timestampNow);
  const moneyGain = calculateSellInformationCashReward(
    reward,
    state.maxLevel,
    state.startingSecurityLevel,
    timestampNow,
  );
  const soaRepGain = calculateInfiltratorsRepReward(
    Factions[FactionName.ShadowsOfAnarchy],
    state.maxLevel,
    state.startingSecurityLevel,
    timestampNow,
  );
  const marketRateMultiplier = calculateMarketDemandMultiplier(timestampNow, false);

  const start = useCallback(() => state.startInfiltration(), [state]);
  const cancel = useCallback(() => state.cancel(), [state]);

  let warningMessage;
  if (state.startingDifficulty >= MaxDifficultyForInfiltration) {
    warningMessage = (
      <Typography color={Settings.theme.error} textAlign="center">
        Esta ubicación es demasiado segura para tus habilidades actuales. No puedes infiltrarte en ella.
      </Typography>
    );
  } else if (state.startingDifficulty >= 1.5) {
    warningMessage = (
      <Typography
        color={state.startingDifficulty > 2 ? Settings.theme.error : Settings.theme.warning}
        textAlign="center"
      >
        Esta ubicación está demasiado vigilada para tus estadísticas actuales. Deberías entrenar más o buscar una
        ubicación más fácil.
      </Typography>
    );
  }

  return (
    <Container sx={{ alignItems: "center" }}>
      <Paper sx={{ p: 1, mb: 1, display: "grid", justifyItems: "center" }}>
        <Typography variant="h4">
          Infiltrándote en <b>{state.location.name}</b>
        </Typography>

        <Typography variant="h6">
          <b>HP: {`${formatHp(Player.hp.current)} / ${formatHp(Player.hp.max)}`}</b>
        </Typography>
        <Typography variant="h6">
          <b>
            Pierdes {formatHp(calculateDamageAfterFailingInfiltration(state.startingSecurityLevel))} de HP por cada
            fallo
          </b>
        </Typography>

        <Typography variant="h6">
          <b>Nivel de autorización máximo: </b>
          {state.maxLevel}
        </Typography>

        <br />
        <Typography variant="h6">
          <b>Recompensa: </b>
        </Typography>
        <Typography component="div">
          <ul style={{ marginTop: 0 }}>
            <li>Reputación: {formatReputation(repGain)}</li>
            <li>Dinero: {formatMoney(moneyGain)}</li>
            {Player.factions.includes(FactionName.ShadowsOfAnarchy) && (
              <li>Reputación de SoA: {formatReputation(soaRepGain)}</li>
            )}
            <li>
              Demanda de mercado:{" "}
              {marketRateMultiplier >= 0
                ? formatPercent(marketRateMultiplier, marketRateMultiplier !== 100 ? 3 : 0)
                : `0% (${formatPercent(marketRateMultiplier)})`}
            </li>
          </ul>
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color:
              state.startingDifficulty > 2
                ? Settings.theme.error
                : state.startingDifficulty > 1
                ? Settings.theme.warning
                : Settings.theme.primary,
            display: "flex",
            alignItems: "center",
          }}
        >
          <b>Dificultad:&nbsp;</b>
          {formatNumberNoSuffix(state.startingDifficulty * (100 / MaxDifficultyForInfiltration))} / 100
        </Typography>
        <Typography sx={{ lineHeight: "1em", whiteSpace: "pre" }}>
          [{coloredArrow(state.startingDifficulty)}]
        </Typography>
        <Typography
          sx={{ lineHeight: "1em", whiteSpace: "pre" }}
        >{`▲            ▲            ▲            ▲           ▲`}</Typography>
        <Typography
          sx={{ lineHeight: "1em", whiteSpace: "pre" }}
        >{`  Trivial       Normal        Difícil     Brutal    Imposible`}</Typography>

        {warningMessage && (
          <>
            <br />
            {warningMessage}
          </>
        )}
      </Paper>

      <Paper sx={{ p: 1, display: "grid", justifyItems: "center" }}>
        <Typography sx={{ width: "75%", textAlign: "center" }}>
          <b>Infiltración</b> es una serie de minijuegos cortos que se vuelven progresivamente más difíciles. Recibes
          daño si fallas. Alcanzar el nivel máximo te recompensa con información que puedes canjear por dinero o
          reputación.
          <br />
          <br />
          <b>Jugabilidad:</b>
        </Typography>
        <ul>
          <Typography>
            <li>
              Los minijuegos que juegas se eligen al azar.
              <br />
              Puede que necesites varios intentos para acostumbrarte a ellos.
            </li>
            <li>Ningún juego requiere el uso del ratón.</li>
            <li>
              <b>La barra espaciadora</b> es el botón de acción/confirmación predeterminado.
            </li>
            <li>
              Las <b>teclas de flecha</b> y <b>WASD</b> se pueden usar indistintamente.
            </li>
            <li>A veces se usa el resto del teclado.</li>
          </Typography>
        </ul>

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", width: "100%" }}>
          <Button onClick={start} disabled={state.startingDifficulty >= MaxDifficultyForInfiltration}>
            Empezar
          </Button>
          <Button onClick={cancel}>Cancelar</Button>
        </Box>
      </Paper>
    </Container>
  );
}
