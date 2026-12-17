import React from "react";
import { Typography } from "@mui/material";

import { Modal } from "../../ui/React/Modal";
import { boardStyles } from "../boardState/goStyles";

interface Props {
  open: boolean;
  onClose: () => void;
}

export const GoScoreExplanation = ({ open, onClose }: Props): React.ReactElement => {
  const { classes } = boardStyles({});

  return (
    <Modal open={open} onClose={onClose}>
      <>
        <div className={classes.scoreExplanationModal}>
          <Typography component="div">
            <h2>Explicación de la puntuación de IPvGO</h2>
            IPvGO usa uno de los sistemas de puntuación más antiguos del Go, la "puntuación por área", en lugar de la
            "puntuación por territorio" que Japón popularizó más tarde. Todas las piedras están vivas a menos que sean
            capturadas, las cadenas que podrían estar muertas no se capturan automáticamente tras la partida y no se
            calculan los prisioneros. La puntuación mostrada siempre es la puntuación final si ambos jugadores pasan.{" "}
            <br /> <br />
            Este conjunto de reglas de puntuación se eligió por su simplicidad para enseñar y calcular, en lugar de usar
            los atajos de puntuación por territorio diseñados para acelerar las partidas físicas.
            <br /> <br />
            La puntuación por territorio depende en gran medida de que todos los jugadores comprendan claramente qué
            cadenas del tablero estarán "vivas" o "muertas" con un juego perfecto futuro. Es mucho más complicado de
            implementar y requiere un conocimiento mucho más profundo de Go para los jugadores nuevos y para sus scripts
            de automatización de IPvGO.
            <br /> <br />
            En la mayoría de los casos, el ganador y la diferencia de puntuación entre los jugadores son los mismos en
            ambos sistemas de puntuación, pero en la puntuación por área "muestras tu trabajo" y demuestras que algo
            está vivo o muerto, y ofrece oportunidades para que el jugador aproveche los errores de la computadora (o
            viceversa).
          </Typography>
        </div>
      </>
    </Modal>
  );
};
