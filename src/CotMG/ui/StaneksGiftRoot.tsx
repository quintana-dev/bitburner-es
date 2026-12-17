import React, { useEffect } from "react";
import { convertTimeMsToTimeElapsedString } from "../../utils/StringHelperFunctions";
import { CONSTANTS } from "../../Constants";
import { StaneksGiftEvents } from "../StaneksGiftEvents";
import { MainBoard } from "./MainBoard";
import { StaneksGift } from "../StaneksGift";
import { Info } from "@mui/icons-material";
import { dialogBoxCreate } from "../../ui/React/DialogBox";
import Typography from "@mui/material/Typography";
import { ActiveFragment } from "../ActiveFragment";
import { Fragments } from "../Fragment";
import { DummyGrid } from "./DummyGrid";
import Container from "@mui/material/Container";
import { useRerender } from "../../ui/React/hooks";

interface IProps {
  staneksGift: StaneksGift;
}

export function StaneksGiftRoot({ staneksGift }: IProps): React.ReactElement {
  const rerender = useRerender();
  useEffect(() => StaneksGiftEvents.subscribe(rerender), [rerender]);
  return (
    <Container maxWidth="lg" disableGutters sx={{ mx: 0 }}>
      <Typography variant="h4">
        Regalo de Stanek
        <Info
          sx={{ ml: 1, mb: 0 }}
          color="info"
          onClick={() =>
            dialogBoxCreate(
              <>
                <Typography>
                  El Regalo de Stanek es un aumento poderoso y único que se obtiene al unirte a la Iglesia de la
                  Máquina, que se encuentra en Chongqing. Solo es posible unirte a la iglesia si estás en el BitNode 13
                  o posees al menos un nivel del Source-File 13, y serás rechazado si has comprado o instalado algún
                  aumento que no sea NeuroFlux Governor. Sin embargo, se te permite instalar aumentos de la forma
                  normal una vez que te hayas unido a la iglesia.
                </Typography>
                <br />
                <Typography>
                  Al principio, quienes portan el regalo descubrirán que su abrumador poder empeora todas sus
                  estadísticas en un 10%. Esta penalización puede superarse con el tiempo recibiendo mejoras gratuitas
                  de la facción Iglesia de la Máquina, pero los requisitos de reputación para estas mejoras son
                  elevados, y solo puedes obtener reputación con la iglesia cargando el regalo.
                </Typography>
                <br />
                <Typography>
                  Para cargar el Regalo de Stanek, el usuario primero debe colocar fragmentos que modifican
                  estadísticas dentro de la cuadrícula ubicada en el dispositivo. Esto puede hacerse manualmente o
                  mediante scripts que utilicen la API de Netscript del Regalo de Stanek. No es necesario que cada casilla
                  de la cuadrícula contenga un fragmento, pero los fragmentos no pueden superponerse ni compartir
                  casillas. Los fragmentos se pueden rotar, pero su diseño no permite voltearlos para reflejar su forma
                  original. Ten en cuenta que el tamaño de la cuadrícula está determinado por el BitNode en el que te
                  encuentras actualmente y por el nivel de tu Source-File 13, si corresponde.
                </Typography>
                <br />
                <Typography>
                  Existen dos tipos de fragmentos. Los primeros son los Fragmentos de Estadística, que ocupan 4 casillas
                  de la cuadrícula. Cada Fragmento de Estadística es único, y solo hay uno de cada uno. No hay forma de
                  obtener más de estos fragmentos. Cada Fragmento de Estadística tiene una estadística asociada que
                  mejorará, así como un multiplicador de su eficacia conocido como poder. Cuando se coloca inicialmente,
                  un Fragmento de Estadística no tiene efecto. Para que el fragmento gane bonificaciones de
                  estadísticas, debe cargarse. El otro tipo de fragmentos se conoce como Fragmentos Potenciadores, que
                  ocupan 5 casillas de la cuadrícula. No hay escasez de Fragmentos Potenciadores, y es prácticamente
                  imposible quedarse sin ellos. Aunque no proporcionan aumentos directos de estadísticas a su usuario,
                  los Fragmentos Potenciadores aumentan la eficacia de los Fragmentos de Estadística adyacentes en un
                  10%, y no necesitan cargarse. Varios Fragmentos Potenciadores pueden afectar al mismo Fragmento de
                  Estadística.
                </Typography>
                <br />

                <DummyGrid
                  width={4}
                  height={4}
                  fragments={[
                    new ActiveFragment({
                      x: 0,
                      y: 0,
                      rotation: 0,
                      fragment: Fragments.find((f) => f.id === 5) ?? Fragments[0],
                    }),
                    new ActiveFragment({
                      x: 0,
                      y: 2,
                      rotation: 0,
                      fragment: Fragments.find((f) => f.id === 101) ?? Fragments[0],
                    }),
                  ]}
                />
                <Typography sx={{ fontStyle: "italic" }}>
                  Este Fragmento Potenciador proporciona una bonificación al Fragmento de Estadística adyacente.
                </Typography>
                <br />

                <DummyGrid
                  width={3}
                  height={4}
                  fragments={[
                    new ActiveFragment({
                      x: 0,
                      y: 1,
                      rotation: 3,
                      fragment: Fragments.find((f) => f.id === 100) ?? Fragments[0],
                    }),
                    new ActiveFragment({
                      x: 0,
                      y: 0,
                      rotation: 2,
                      fragment: Fragments.find((f) => f.id === 1) ?? Fragments[0],
                    }),
                  ]}
                />
                <Typography sx={{ fontStyle: "italic" }}>
                  Aunque el Fragmento Potenciador toca el Fragmento de Estadística en varios lugares, la bonificación
                  solo se aplica una vez.
                </Typography>
                <br />

                <DummyGrid
                  width={4}
                  height={4}
                  fragments={[
                    new ActiveFragment({
                      x: 0,
                      y: 0,
                      rotation: 0,
                      fragment: Fragments.find((f) => f.id === 5) ?? Fragments[0],
                    }),
                    new ActiveFragment({
                      x: 1,
                      y: 1,
                      rotation: 0,
                      fragment: Fragments.find((f) => f.id === 105) ?? Fragments[0],
                    }),
                  ]}
                />
                <Typography sx={{ fontStyle: "italic" }}>
                  Este Fragmento Potenciador no hace nada, ya que no está tocando un Fragmento de Estadística.
                </Typography>
                <br />

                <DummyGrid
                  width={4}
                  height={4}
                  fragments={[
                    new ActiveFragment({
                      x: 0,
                      y: 0,
                      rotation: 1,
                      fragment: Fragments.find((f) => f.id === 27) ?? Fragments[0],
                    }),
                    new ActiveFragment({
                      x: 0,
                      y: 1,
                      rotation: 2,
                      fragment: Fragments.find((f) => f.id === 100) ?? Fragments[0],
                    }),
                    new ActiveFragment({
                      x: 2,
                      y: 0,
                      rotation: 1,
                      fragment: Fragments.find((f) => f.id === 30) ?? Fragments[0],
                    }),
                  ]}
                />
                <Typography sx={{ fontStyle: "italic" }}>
                  Este Fragmento Potenciador proporciona una bonificación a ambos Fragmentos de Estadística que toca.
                </Typography>
                <br />

                <Typography>
                  Los Fragmentos de Estadística se cargan usando la función de la API de Netscript
                  stanek.chargeFragment(rootX, rootY). El proceso de carga normalmente tarda 1000ms en completarse, pero
                  solo tarda 200ms durante el tiempo de bonificación. Cuando la función termina de ejecutarse, los
                  niveles de carga del fragmento aumentarán en una cantidad correspondiente al número de hilos
                  utilizados. Ten en cuenta que, por lo general, es más eficaz cargar un fragmento unas pocas veces con
                  muchos hilos que cargarlo muchas veces con pocos hilos, así que hay una ventaja en combinar trabajos de
                  carga en menos scripts. A medida que aumenta el nivel de carga de un Fragmento de Estadística, sus
                  bonificaciones aumentarán, pero con rendimientos decrecientes. Por lo tanto, por lo general es más
                  eficiente cargar todos los fragmentos colocados por igual. El nivel de carga de un fragmento no
                  disminuirá con el tiempo, pero se restablecerá a 0 al retirarlo del tablero o instalar aumentos.
                </Typography>
              </>,
            )
          }
        />
      </Typography>

      <Typography sx={{ mb: 1 }}>
        El regalo es una cuadrícula en la que puedes colocar mejoras llamadas fragmentos. El tipo principal de
        fragmento aumenta una estadística, como tu habilidad de hackeo o tu experiencia de agilidad. Una vez que se
        coloca un fragmento de estadística, debe cargarse mediante scripts para que sea útil. El otro tipo de
        fragmentos se llama fragmentos potenciadores. Aumentan la eficiencia de los fragmentos vecinos (no en
        diagonal). Usa Q/E para rotar fragmentos.
      </Typography>
      {staneksGift.storedCycles > 5 && (
        <Typography sx={{ mb: 1 }}>
          Tiempo de bonificación: {convertTimeMsToTimeElapsedString(CONSTANTS.MilliPerCycle * staneksGift.storedCycles)}
        </Typography>
      )}
      <MainBoard gift={staneksGift} />
    </Container>
  );
}
