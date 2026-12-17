import React from "react";

import Typography from "@mui/material/Typography";

import { Modal } from "../../ui/React/Modal";

interface IProps {
  open: boolean;
  onClose: () => void;
}

export const TerritoryInfoModal = ({ open, onClose }: IProps): React.ReactElement => {
  return (
    <Modal open={open} onClose={onClose}>
      <>
        <Typography variant="h4">Enfrentamientos</Typography>
        <Typography>
          Cada ~20 segundos, tu pandilla tiene la oportunidad de 'enfrentarse' con otras pandillas. Tu probabilidad de
          ganar un enfrentamiento depende del poder de tu pandilla, que se encuentra en la pantalla de Territorio o con
          métodos de la API de Pandilla. El poder de tu pandilla se acumula lentamente con el tiempo, determinado por
          las estadísticas de todos los miembros de la pandilla que tengas asignados a la tarea 'Guerra por territorio'.
          Los miembros que no estén asignados a esta tarea no contribuyen al poder de tu pandilla. Tu pandilla también
          pierde una pequeña cantidad de poder cada vez que pierde un enfrentamiento.
          <br />
          <br />
          NOTA: Los miembros de la pandilla asignados a 'Guerra por territorio' pueden morir durante los enfrentamientos.
          Esto puede ocurrir tanto si ganas como si pierdes el enfrentamiento. Si un miembro de la pandilla muere, tu
          pandilla pierde tanto respeto como poder.
        </Typography>
        <br />
        <Typography variant="h4">Territorio</Typography>
        <Typography>
          La cantidad de territorio que tienes afecta a todos los aspectos de la producción de los miembros de tu
          pandilla, incluidos el dinero, el respeto y el nivel de búsqueda. Es muy beneficioso tener un alto control del
          territorio.
          <br />
          <br />
          Para aumentar tus probabilidades de ganar territorio, asigna miembros de la pandilla a "Guerra por territorio".
          Esto aumentará el poder de tu pandilla. Luego, activa "Participar en enfrentamientos por territorio" para
          empezar a luchar por territorio.
        </Typography>
        <br />
        <Typography variant="h4">Probabilidad de enfrentamiento por territorio</Typography>
        <Typography>
          Este porcentaje representa la probabilidad que tienes de 'enfrentarte' con otra pandilla. Si no deseas
          ganar o perder territorio, mantén este porcentaje en 0% sin participar en enfrentamientos por territorio.
        </Typography>
      </>
    </Modal>
  );
};
