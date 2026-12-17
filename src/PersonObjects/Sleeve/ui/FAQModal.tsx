import React from "react";

import { Modal } from "../../../ui/React/Modal";
import Typography from "@mui/material/Typography";
import { FactionName } from "@enums";

interface IProps {
  open: boolean;
  onClose: () => void;
}

export function FAQModal({ open, onClose }: IProps): React.ReactElement {
  return (
    <Modal open={open} onClose={onClose}>
      <>
        <Typography variant="h4">¿Cómo funcionan las mangas duplicadas?</Typography>
        <br />
        <Typography>
          Las mangas duplicadas son esencialmente clones. Puedes usarlas para realizar cualquier tipo de acción de
          trabajo, como trabajar para una empresa o facción o cometer un crimen. Hacer que las mangas realicen estas
          tareas te otorga dinero, experiencia y reputación.
        </Typography>
        <br />
        <br />
        <Typography>
          Las mangas son individuos propios, lo que significa que cada una tiene su propia experiencia y estadísticas.
        </Typography>
        <br />
        <br />
        <Typography>
          Cuando una manga gana experiencia, la gana para sí misma, para la "conciencia" original del jugador, así como
          para todas las demás mangas del jugador.
        </Typography>
        <br />
        <br />
        <Typography variant="h4">¿Qué es la Sincronización (Sync)?</Typography>
        <br />
        <Typography>
          La sincronización es una medida de cuán alineada está tu conciencia con la de tus mangas duplicadas. Es un
          valor numérico entre 1 y 100, y afecta cuánta experiencia se gana cuando la manga realiza una tarea.
        </Typography>
        <br />
        <br />
        <Typography>
          Sea N la sincronización de la manga. Cuando la manga gana experiencia al realizar una tarea, tanto la manga
          como la conciencia anfitriona original del jugador ganan N% de la cantidad de experiencia que normalmente se
          gana por la tarea. Todas las demás mangas del jugador ganan ((N/100)^2 * 100)% de la experiencia.
        </Typography>
        <br />
        <br />
        <Typography>
          La sincronización se puede aumentar asignando mangas a la tarea 'Sincronizar'.
        </Typography>
        <br />
        <br />
        <Typography variant="h4">¿Qué es el Shock?</Typography>
        <br />
        <Typography>
          El shock de una manga es una medida del trauma que tiene la manga debido a ser colocada en un cuerpo nuevo. Es
          un valor numérico entre 0 y 99, donde 99 indica shock total y 0 indica ausencia de shock. El shock afecta la
          cantidad de experiencia que gana la manga.
        </Typography>
        <br />
        <br />
        <Typography>
          El shock de la manga disminuye lentamente con el tiempo. Puedes aumentar aún más la velocidad a la que
          disminuye asignando mangas a la tarea 'Recuperación del shock'.
        </Typography>
        <br />
        <br />
        <Typography variant="h4">¿Por qué no puedo trabajar para esta empresa o facción?</Typography>
        <br />
        <Typography>
          Solo una de tus mangas puede trabajar para una empresa o facción determinada a la vez. Para aclarar más, si
          tienes dos mangas, pueden trabajar para dos empresas o facciones diferentes, pero no pueden trabajar ambas
          para la misma empresa o facción.
        </Typography>
        <br />
        <br />
        <Typography variant="h4">¿Cómo compro aumentos para mis mangas?</Typography>
        <br />
        <Typography>
          Tu manga necesita tener un Shock de 0 para que puedas comprarle aumentos.
        </Typography>
        <br />
        <br />
        <Typography variant="h4">¿Por qué no puedo comprar el aumento X para mi manga?</Typography>
        <br />
        <Typography>
          Ciertos aumentos, como los específicos de {FactionName.Bladeburners} y NeuroFlux Governor, no están
          disponibles para las mangas. También necesitas suficiente reputación actual en alguna facción que ofrezca ese
          aumento.
        </Typography>
        <br />
        <br />
        <Typography variant="h4">
          ¿Se reinician las mangas al instalar aumentos o cambiar de BitNode?
        </Typography>
        <br />
        <Typography>
          Las mangas se reinician al cambiar de BitNode, pero no al instalar aumentos. Sin embargo, instalar aumentos en
          una manga sí reinicia sus estadísticas.
        </Typography>
        <br />
        <br />
        <Typography variant="h4">¿Qué es la Memoria?</Typography>
        <br />
        <Typography>
          La memoria de una manga determina cuál será su sincronización cuando se reinicie al cambiar de BitNode. Por
          ejemplo, si una manga tiene una memoria de 25, cuando cambies de BitNode su sincronización se establecerá
          inicialmente en 25, en lugar de 1.
        </Typography>
        <br />
        <br />
        <Typography>
          La memoria solo se puede aumentar comprando mejoras a {FactionName.TheCovenant}. Es una estadística
          persistente, lo que significa que nunca se reinicia a 1. El valor máximo posible para la memoria de una manga
          es 100.
        </Typography>
        <br />
        <br />
        <Typography variant="h4">¿Qué es el tiempo de bonificación?</Typography>
        <br />
        <Typography>
          Las mangas acumulan tiempo de bonificación cuando están inactivas o cuando abres el juego tras haber estado
          desconectado. Usan el tiempo de bonificación para reducir el tiempo requerido de sus tareas, de modo que
          puedan completarlas más rápido.
        </Typography>
      </>
    </Modal>
  );
}
