import React from "react";
import { FactionName } from "@enums";
import { Router } from "../../ui/GameRoot";
import { Page } from "../../ui/Router";
import { CinematicText } from "../../ui/React/CinematicText";

export function BladeburnerCinematic(): React.ReactElement {
  return (
    <CinematicText
      lines={[
        `A mediados del siglo XXI, ${FactionName.OmniTekIncorporated} hizo avanzar la evolución robótica `,
        "con sus Synthoids (androides sintéticos), seres prácticamente idénticos a los humanos.",
        "------",
        "Sus Synthoids de sexta generación, llamados MK-VI, eran más fuertes, rápidos e ",
        "inteligentes que los humanos. Muchos argumentaban que los Synthoids MK-VI eran el primer ",
        "ejemplo de IA consciente.",
        "------",
        `Desgraciadamente, en 2070 un grupo terrorista llamado Ascendis Totalis hackeó ${FactionName.OmniTekIncorporated} y `,
        "subió una IA corrupta a sus instalaciones de fabricación de Synthoids.",
        "------",
        "Los Synthoids MK-VI infectados por la IA corrupta se volvieron hostiles hacia la humanidad, iniciando ",
        "el conflicto más mortífero de la historia humana. Este oscuro capítulo se conoce ahora como el Levantamiento Synthoid.",
        "------",
        "Tras el Levantamiento, se prohibió seguir fabricando Synthoids con IA avanzada. ",
        "Los Synthoids MK-VI que no tenían la IA corrupta de Ascendis Totalis ",
        "pudieron seguir existiendo.",
        "------",
        "La comunidad de inteligencia cree que no todos los Synthoids MK-VI corruptos del Levantamiento fueron ",
        "encontrados y destruidos, y que muchos se camuflan como humanos normales en la sociedad actual. ",
        `Como resultado, muchas naciones han creado divisiones de ${FactionName.Bladeburners}, unidades especiales encargadas de `,
        "investigar y ocuparse de las amenazas Synthoid.",
      ]}
      onDone={() => {
        Router.toPage(Page.Terminal);
      }}
    />
  );
}
