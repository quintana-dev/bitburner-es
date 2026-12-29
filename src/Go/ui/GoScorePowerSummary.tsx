import type { GoScore } from "../Types";

import React from "react";
import { Table, TableBody, TableCell, TableRow, Typography, Tooltip } from "@mui/material";

import { Player } from "@player";
import { GoOpponent, GoColor } from "@enums";
import { Go } from "../Go";
import { getBonusText, getDifficultyMultiplier, getMaxRep, getWinstreakMultiplier } from "../effects/effect";
import { boardStyles } from "../boardState/goStyles";
import { formatNumber } from "../../ui/formatNumber";
import { getOpponentStats } from "../boardAnalysis/scoring";
import { getEnumHelper } from "../../utils/EnumHelper";

interface Props {
  finalScore: GoScore;
  opponent: GoOpponent;
}

export const GoScorePowerSummary = ({ finalScore, opponent }: Props) => {
  const { classes } = boardStyles({});
  const status = getOpponentStats(opponent);
  const winStreak = status.winStreak;
  const oldWinStreak = status.winStreak;
  const nodePower = formatNumber(status.nodePower, 2);
  const blackScore = finalScore[GoColor.black];
  const whiteScore = finalScore[GoColor.white];
  const faction = getEnumHelper("FactionName").getMember(opponent);

  const difficultyMultiplier = getDifficultyMultiplier(whiteScore.komi, Go.currentGame.board[0].length);
  const winstreakMultiplier = getWinstreakMultiplier(winStreak, oldWinStreak);
  const nodePowerIncrease = formatNumber(blackScore.sum * difficultyMultiplier * winstreakMultiplier, 2);
  const showFavorGain = faction && winStreak > 0 && winStreak % 2 === 0 && Player.factions.includes(faction);

  return (
    <>
      <Typography>
        <strong>Poder de subred obtenido:</strong>
      </Typography>
      <br />
      <Table sx={{ display: "table", mb: 1, width: "100%" }}>
        <TableBody>
          <Tooltip title={<>El número total de puntos vacíos y routers de los que tomaste el control en esta subred</>}>
            <TableRow>
              <TableCell className={classes.cellNone}>Nodos capturados:</TableCell>
              <TableCell className={classes.cellNone}>{blackScore.sum}</TableCell>
            </TableRow>
          </Tooltip>
          <Tooltip title={<>El multiplicador de dificultad para esta facción oponente</>}>
            <TableRow>
              <TableCell className={classes.cellNone}>Multiplicador de dificultad:</TableCell>
              <TableCell className={classes.cellNone}>{formatNumber(difficultyMultiplier, 2)}x</TableCell>
            </TableRow>
          </Tooltip>
          <TableRow>
            <TableCell className={classes.cellNone}>
              {winStreak >= 0 ? "Racha de victorias" : "Racha de derrotas"}:
            </TableCell>
            <TableCell className={classes.cellNone}>{winStreak}</TableCell>
          </TableRow>
          <Tooltip
            title={
              <>
                Las victorias consecutivas otorgan multiplicadores progresivamente mayores para el poder de nodo.
                Recuperarse de una racha de derrotas también otorga una bonificación extra.
              </>
            }
          >
            <TableRow>
              <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                {winStreak >= 0 ? "Multiplicador de racha de victorias" : "Multiplicador de racha de derrotas"}:
              </TableCell>
              <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                {formatNumber(winstreakMultiplier, 2)}x
              </TableCell>
            </TableRow>
          </Tooltip>
          <Tooltip
            title={
              <>
                El poder de nodo es la base sobre la que se escalan las bonificaciones de estadísticas y se obtiene en
                cada subred completada. <br />
                Se calcula a partir del número de nodos que controlas, multiplicado por los modificadores de <br />
                dificultad del oponente, si ganaste o perdiste, y tu racha de victorias actual.
              </>
            }
          >
            <TableRow>
              <TableCell className={classes.cellNone}>Poder de nodo obtenido:</TableCell>
              <TableCell className={classes.cellNone}>{nodePowerIncrease}</TableCell>
            </TableRow>
          </Tooltip>
          <Tooltip title={<>Tu poder de nodo total de todas las subredes</>}>
            <TableRow>
              <TableCell className={classes.cellNone}>Poder de nodo total:</TableCell>
              <TableCell className={classes.cellNone}>{nodePower}</TableCell>
            </TableRow>
          </Tooltip>
        </TableBody>
      </Table>
      {showFavorGain ? (
        <Tooltip
          title={
            <>
              Dos victorias seguidas contra un oponente te darán {getMaxRep() / 200} de reputación convertida en favor
              con esa facción (hasta un máximo de {getMaxRep()} de reputación), si eres miembro de esa facción.
              <br />
              La reputación se aplica inmediatamente como favor, lo que significa que aumentará la ganancia de
              reputación de inmediato sin necesidad de instalar.
            </>
          }
        >
          <Typography className={`${classes.inlineFlexBox} ${classes.keyText}`}>
            <span>Bonificación por racha de victorias: </span>
            <span>{getMaxRep() / 200} de reputación convertida en favor</span>
          </Typography>
        </Tooltip>
      ) : (
        ""
      )}
      <Tooltip title={<>El multiplicador total de estadísticas obtenido mediante tu poder de nodo actual.</>}>
        <Typography className={`${classes.inlineFlexBox} ${classes.keyText}`}>
          <span>Nueva bonificación total: </span>
          <span>{getBonusText(opponent)}</span>
        </Typography>
      </Tooltip>
    </>
  );
};
