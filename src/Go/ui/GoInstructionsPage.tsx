import React from "react";
import { Grid, Link, Typography } from "@mui/material";

import { GoOpponent, GoColor } from "@enums";
import { boardStyles } from "../boardState/goStyles";
import { boardStateFromSimpleBoard } from "../boardAnalysis/boardAnalysis";
import { GoTutorialChallenge } from "./GoTutorialChallenge";
import { getMaxRep } from "../effects/effect";
import { DocumentationLink } from "../../ui/React/DocumentationLink";

const captureChallenge = (
  <GoTutorialChallenge
    state={boardStateFromSimpleBoard([".....", "OX...", "OXX..", "OOX.O", "OOX.."], GoOpponent.none, GoColor.white)}
    description={
      "DESAFÍO: ¡Esta red blanca en la parte inferior es vulnerable! Haz clic en el tablero para colocar un router. Captura algunas piedras blancas cortando su acceso a cualquier nodo vacío."
    }
    correctMoves={[{ x: 0, y: 0 }]}
    correctText={
      "¡Correcto! Sin puertos abiertos, los routers blancos son destruidos. Ahora rodea y controla los nodos vacíos en la parte inferior derecha."
    }
    incorrectText={
      "Lamentablemente, los routers blancos aún tocan al menos un nodo vacío. Presiona 'Reiniciar' para intentarlo de nuevo."
    }
  />
);

const saveTheNetworkChallenge = (
  <GoTutorialChallenge
    state={boardStateFromSimpleBoard(["OO.##", "XO..#", "XX..#", "XO...", "XO..."], GoOpponent.none, GoColor.white)}
    description={
      "DESAFÍO: ¡Tus routers están en problemas! Solo tienen un puerto abierto. Salva la red negra conectándolos a más nodos vacíos."
    }
    correctMoves={[{ x: 2, y: 2 }]}
    correctText={
      "¡Correcto! Ahora la red toca tres nodos vacíos en lugar de uno, lo que hace mucho más difícil cortarlos."
    }
    incorrectText={
      "Lamentablemente, la red aún puede ser cortada de todos los puertos vacíos en un solo movimiento por las blancas. Presiona 'Reiniciar' para intentarlo de nuevo."
    }
  />
);

const onlyGoodMoveChallenge = (
  <GoTutorialChallenge
    state={boardStateFromSimpleBoard(["XXO.O", "XO.O.", ".OOOO", "XXXXX", "X.X.X"], GoOpponent.none, GoColor.white)}
    description={"DESAFÍO: ¡Salva la red negra de la izquierda! Conecta la red a más de un nodo vacío."}
    correctMoves={[{ x: 2, y: 0 }]}
    correctText={
      "¡Correcto! Ahora la red toca dos nodos vacíos en lugar de uno, lo que hace mucho más difícil cortarlos."
    }
    incorrectText={
      "Incorrecto. Tu red de la izquierda aún puede ser cortada de los puertos vacíos en un solo movimiento. Además, ¡bloqueaste uno de tus únicos puertos abiertos de tu red de la derecha!"
    }
  />
);

const makeTwoEyesChallenge = (
  <GoTutorialChallenge
    state={boardStateFromSimpleBoard(["XXOO.", ".XXOO", ".XXO.", ".XXOO", "XXOO."], GoOpponent.none, GoColor.white)}
    description={
      "DESAFÍO: Los routers negros solo están conectados a un grupo de nodos vacíos. Coloca un router de modo que estén conectados a DOS grupos de nodos vacíos en su lugar."
    }
    correctMoves={[{ x: 2, y: 0 }]}
    correctText={
      "¡Correcto! Ahora que tu red rodea nodos vacíos en varias áreas diferentes, es imposible que las blancas capturen la red debido a la regla de suicidio (¡a menos que rellenes tus propios nodos vacíos!)."
    }
    incorrectText={
      "Incorrecto. La red negra aún solo toca un grupo de nodos abiertos. (Pista: intenta dividir el grupo de nodos abiertos en la parte inferior). Presiona 'Reiniciar' para intentarlo de nuevo."
    }
  />
);

export const GoInstructionsPage = (): React.ReactElement => {
  const { classes } = boardStyles({});
  return (
    <div className={classes.instructionScroller}>
      <>
        <Typography variant="h4">IPvGO</Typography>
        <br />
        <Typography>
          A finales de 2070, estalló la burbuja de los .org y la mayor parte de la 'red IPvGO recién implementada
          colapsó de la noche a la mañana. Desde entonces, varias facciones han estado luchando por pequeñas subredes
          para controlar su poder computacional. Estas subredes son muy valiosas en las manos correctas, si puedes
          arrebatárselas a sus actuales dueños.
          <br />
          <br />
          (Para obtener detalles sobre cómo automatizar con la API, y para un script inicial que funcione, visita la
          sección <DocumentationLink page="programming/go_algorithms.md">IPvGO</DocumentationLink> de la documentación
          del juego.)
        </Typography>
        <br />
        <br />
        <Grid container columns={2}>
          <Grid item className={classes.instructionsBlurb}>
            <Typography variant="h5">Cómo tomar el control de las subredes IPvGO</Typography>
            <br />
            <Typography>
              Tu objetivo es controlar más <i>nodos vacíos</i> en la subred que la facción que actualmente la posee,
              rodeando esos nodos abiertos con tus routers.
              <br />
              <br />
              En cada turno colocas un router en un nodo vacío (o pasas). El router se conectará a tus routers
              adyacentes, formando redes. Los puertos abiertos restantes de una red se indican con líneas que salen
              hacia los nodos vacíos adyacentes a la red.
              <br />
              <br />
              Si un grupo de routers deja de estar conectado a cualquier nodo vacío, experimentará una intensa pérdida
              de paquetes y será eliminado de la subred. ¡Asegúrate de tener SIEMPRE acceso a varios nodos vacíos en cada
              una de tus redes! Una red con un solo puerto abierto restante comenzará a aparecer y desaparecer, porque
              corre el riesgo de ser destruida.
              <br />
              <br />
              También puedes usar tus routers para limitar al máximo el acceso de tu oponente a los nodos vacíos. ¡Corta
              una red de cualquier nodo vacío y todo su grupo de routers será eliminado!
              <br />
              <br />
            </Typography>
          </Grid>
          <Grid item className={classes.instructionBoardWrapper}>
            {captureChallenge}
          </Grid>
        </Grid>
        <br />
        <br />
        <Grid container>
          <Grid item className={classes.instructionBoardWrapper}>
            {saveTheNetworkChallenge}
          </Grid>
          <Grid item className={classes.instructionsBlurb}>
            <Typography variant="h5">Ganar la subred</Typography>
            <br />
            <Typography>
              La partida termina cuando todos los nodos abiertos de la subred están completamente rodeados por un solo
              color, o cuando ambos jugadores pasan de forma consecutiva.
              <br />
              <br />
              Una vez que la subred esté reclamada por completo, cada jugador obtendrá un punto por cada nodo vacío que
              rodee completamente en la subred, más un punto por cada router que tenga. Puedes usar el borde del tablero
              junto con tus routers para rodear completamente y reclamar nodos vacíos. <br />
              <br />
              Las blancas también obtendrán algunos puntos (llamados "komi") como ventaja de jugar en casa en la subred,
              y para equilibrar la ventaja de las negras de tener el primer movimiento.
              <br />
              <br />
              Cualquier territorio que controles al final de la partida te otorgará bonificaciones de multiplicador de
              estadísticas. Ganar el nodo aumentará la cantidad obtenida, pero no es obligatorio.
              <br />
              <br />
              Dos victorias seguidas contra un oponente te darán {getMaxRep() / 200} de reputación convertida en favor
              con esa facción (hasta un máximo de {getMaxRep()} de reputación), si eres miembro de esa facción.
              <br />
              La reputación se aplica inmediatamente como favor, lo que significa que aumentará la ganancia de reputación
              de inmediato sin necesidad de instalar.
              <br />
              <br />
              Para jugadores experimentados de Go: IPvGO usa las antiguas reglas tradicionales de puntuación de Go, la
              puntuación por área, en lugar de la puntuación por territorio japonesa que se popularizó a mediados del
              siglo XXI. Todas las piedras están vivas y cuentan para la puntuación a menos que sean capturadas durante
              la partida. Las cadenas que podrían estar muertas no se capturan automáticamente después de la partida y no
              se calculan los prisioneros. Esto se eligió por su simplicidad para enseñar y calcular, en lugar de usar los
              atajos de puntuación por territorio diseñados para acelerar las partidas físicas.
            </Typography>
          </Grid>
        </Grid>
        <br />
        <br />
        <Grid container>
          <Grid item className={classes.instructionsBlurb}>
            <Typography variant="h5">Detalles de las reglas especiales</Typography>
            <br />
            <Typography>
              * Como estas subredes han caído en el abandono, no siempre son perfectamente cuadradas. Las zonas muertas,
              como la esquina superior izquierda del ejemplo anterior, no forman parte de la subred. No cuentan como
              territorio ni proporcionan puertos abiertos a los routers adyacentes.
              <br />
              <br />
              * No puedes suicidar tus propios routers cortando el acceso a su último nodo abierto restante. Tampoco
              puedes suicidar un router colocándolo en un nodo completamente rodeado por los routers de tu oponente.
              <br />
              <br />
              * Hay una excepción a la regla del suicidio: puedes colocar un router en CUALQUIER nodo si capturaría
              alguno de los routers del oponente.
              <br />
              <br />
              * No puedes repetir estados anteriores del tablero. Esta regla evita bucles infinitos de captura y
              recaptura. Esto significa que en algunos casos no puedes capturar de inmediato una red enemiga que está
              parpadeando y es vulnerable.
              <br />
              <br />
              Ten en cuenta que SÍ puedes volver a capturar eventualmente, pero primero debes jugar en otro lugar del
              tablero para que el estado general del tablero sea diferente.
            </Typography>
          </Grid>
          <Grid item className={classes.instructionBoardWrapper}>
            {onlyGoodMoveChallenge}
          </Grid>
        </Grid>
        <br />
        <br />
        <Grid container>
          <Grid item className={classes.instructionBoardWrapper}>
            {makeTwoEyesChallenge}
          </Grid>
          <Grid item className={classes.instructionsBlurb}>
            <Typography variant="h5">Estrategia</Typography>
            <br />
            <br />
            <Typography>
              * Puedes colocar routers y consultar el estado del tablero mediante la API "ns.go". Para obtener más
              detalles, ve a la página <DocumentationLink page="programming/go_algorithms.md">IPvGO</DocumentationLink>{" "}
              en la pestaña de documentación.
              <br />
              <br />
              * Si una red rodea un solo nodo vacío, el oponente eventualmente puede capturarla rellenando ese nodo. Sin
              embargo, si tu red tiene dos nodos vacíos separados en su interior, la regla del suicidio impide que el
              oponente rellene cualquiera de ellos. ¡Esto significa que tu red no puede ser capturada! Intenta construir
              tus redes para rodear varios nodos vacíos diferentes, y evita rellenar los nodos vacíos de tu red cuando
              sea posible.
              <br />
              <br />
              * ¡Presta atención a cuándo una red de routers tiene solo uno o dos puertos abiertos hacia espacios vacíos!
              Esa es tu oportunidad para defender tu red o capturar la de la facción oponente.
              <br />
              <br />
              * Cada facción tiene un estilo diferente y debilidades diferentes. Intenta identificar en qué son buenas y
              en qué son malas.
              <br />
              <br />
              * La mejor forma de aprender estrategias es experimentar y descubrir qué funciona.
              <br />
              <br />* Este juego es Go con una puntuación ligeramente simplificada. Para obtener más detalles sobre las
              reglas y estrategias, prueba la{" "}
              <Link href={"https://way-to-go.gitlab.io/#/en/capture-stones"} target={"_blank"} rel="noreferrer">
                guía interactiva The Way to Go.
              </Link>{" "}
              <br />
              <br />
            </Typography>
          </Grid>
        </Grid>
        <br />
      </>
    </div>
  );
};
