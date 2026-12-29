import React from "react";
import { Grid, Table, TableBody, TableCell, TableRow, Tooltip, Typography } from "@mui/material";

import { GoOpponent } from "@enums";
import { Go } from "../Go";
import { getOpponentStats, getScore } from "../boardAnalysis/scoring";
import { GoGameboard } from "./GoGameboard";
import { boardStyles } from "../boardState/goStyles";
import { useRerender } from "../../ui/React/hooks";
import { getBonusText, getMaxRep } from "../effects/effect";
import { formatNumber } from "../../ui/formatNumber";
import { GoScoreSummaryTable } from "./GoScoreSummaryTable";
import { getNewBoardState } from "../boardState/boardState";
import { CorruptibleText } from "../../ui/React/CorruptibleText";
import { getRecordKeys } from "../../Types/Record";

export const GoHistoryPage = (): React.ReactElement => {
  useRerender(400);
  const { classes } = boardStyles({});
  const priorBoard = Go.previousGame ?? getNewBoardState(7);
  const score = getScore(priorBoard);
  const opponent = priorBoard.ai;
  const opponentsToShow = getRecordKeys(Go.stats);

  return (
    <div>
      <Grid container>
        <Grid item>
          <div className={classes.statusPageScore}>
            <Typography variant="h5">Subred anterior:</Typography>
            <GoScoreSummaryTable score={score} opponent={opponent} />
          </div>
        </Grid>
        <Grid item>
          <div className={`${classes.historyPageGameboard} ${classes.translucent}`}>
            <GoGameboard
              boardState={priorBoard}
              traditional={false}
              clickHandler={(x, y) => ({ x, y })}
              hover={false}
            />
          </div>
        </Grid>
      </Grid>
      <br />
      <br />
      <Typography variant="h5">Estadísticas de facciones:</Typography>
      <Grid container style={{ maxWidth: "1020px" }}>
        {opponentsToShow.map((faction, index) => {
          const data = getOpponentStats(faction);
          return (
            <Grid item key={opponentsToShow[index]} className={classes.factionStatus}>
              <Typography>
                {" "}
                <strong className={classes.keyText}>
                  {faction === GoOpponent.w0r1d_d43m0n ? (
                    <CorruptibleText content="????????????" spoiler={false} />
                  ) : (
                    faction
                  )}
                </strong>
              </Typography>
              <Table sx={{ display: "table", mb: 1, width: "100%" }}>
                <TableBody>
                  <TableRow>
                    <TableCell className={classes.cellNone}>
                      Victorias:{faction === GoOpponent.none ? " (Negras / Blancas)" : ""}
                    </TableCell>
                    <TableCell className={classes.cellNone}>
                      {data.wins} / {data.losses + data.wins}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className={classes.cellNone}>
                      Racha de victorias actual{faction === GoOpponent.none ? " para negras" : ""}:
                    </TableCell>
                    <TableCell className={classes.cellNone}>{data.winStreak}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                      Racha de victorias más alta{faction === GoOpponent.none ? " para negras" : ""}:
                    </TableCell>
                    <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                      {data.highestWinStreak}
                    </TableCell>
                  </TableRow>
                  <Tooltip
                    title={
                      <>
                        El número total de puntos vacíos y routers <br /> de los que tomaste el control, en todas las
                        subredes
                      </>
                    }
                  >
                    <TableRow>
                      <TableCell className={classes.cellNone}>Nodos capturados:</TableCell>
                      <TableCell className={classes.cellNone}>{data.nodes}</TableCell>
                    </TableRow>
                  </Tooltip>
                  <Tooltip
                    title={
                      <>
                        El poder de nodo es la base sobre la que se escalan las bonificaciones de estadísticas y se
                        obtiene en cada subred completada. <br />
                        Se calcula a partir del número de nodos que controlas, multiplicado por los modificadores de{" "}
                        <br />
                        dificultad del oponente, si ganaste o perdiste, y tu racha de victorias actual.
                      </>
                    }
                  >
                    <TableRow>
                      <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                        Poder de nodo:
                      </TableCell>
                      <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                        {formatNumber(data.nodePower, 2)}
                      </TableCell>
                    </TableRow>
                  </Tooltip>
                  <Tooltip
                    title={
                      <>
                        Dos victorias seguidas contra un oponente te darán {getMaxRep() / 200} de reputación convertida
                        en favor con esa facción (hasta un máximo de {getMaxRep()} de reputación), si eres miembro de
                        esa facción.
                        <br />
                        La reputación se aplica inmediatamente como favor, lo que significa que aumentará la ganancia de
                        reputación de inmediato sin necesidad de instalar.
                      </>
                    }
                  >
                    <TableRow>
                      <Tooltip
                        title={
                          <>
                            Dos victorias seguidas contra un oponente te darán {getMaxRep() / 200} de reputación
                            convertida en favor con esa facción (hasta un máximo de {getMaxRep()} de reputación), si
                            eres miembro de esa facción.
                            <br />
                            La reputación se aplica inmediatamente como favor, lo que significa que aumentará la
                            ganancia de reputación de inmediato sin necesidad de instalar.
                          </>
                        }
                      >
                        <>
                          <TableCell className={classes.cellNone}>
                            Reputación convertida en favor
                            <br />
                            por rachas de victorias:
                          </TableCell>
                          <TableCell className={classes.cellNone}>
                            {data.rep ?? 0} {data.rep === getMaxRep() ? "(máx)" : ""}
                          </TableCell>
                        </>
                      </Tooltip>
                    </TableRow>
                  </Tooltip>
                </TableBody>
              </Table>
              <br />
              <Tooltip title={<>El multiplicador total de estadísticas obtenido mediante tu poder de nodo actual.</>}>
                <Typography>
                  <strong className={classes.keyText}>Bonificación:</strong>
                  <br />
                  <strong className={classes.keyText}>{getBonusText(faction)}</strong>
                </Typography>
              </Tooltip>
            </Grid>
          );
        })}
      </Grid>
    </div>
  );
};
