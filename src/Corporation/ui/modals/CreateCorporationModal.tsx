import React, { useState } from "react";

import { Money } from "../../../ui/React/Money";
import { Modal } from "../../../ui/React/Modal";
import { Router } from "../../../ui/GameRoot";
import { Page } from "../../../ui/Router";
import { formatShares } from "../../../ui/formatNumber";
import { Player } from "@player";
import Typography from "@mui/material/Typography";
import { ButtonWithTooltip } from "../../../ui/Components/ButtonWithTooltip";
import TextField from "@mui/material/TextField";
import { createCorporation } from "../../Actions";
import { costOfCreatingCorporation } from "../../helpers";
import { exceptionAlert } from "../../../utils/helpers/exceptionAlert";

interface IProps {
  open: boolean;
  onClose: () => void;
  restart: boolean;
}

export function CreateCorporationModal(props: IProps): React.ReactElement {
  const cost = costOfCreatingCorporation(props.restart);
  const canSelfFund = Player.canAfford(cost);
  const [name, setName] = useState("");

  if (!Player.canAccessCorporation() || (Player.corporation && !props.restart)) {
    return <></>;
  }

  const disabledTextForNoName = name === "" ? "Ingresa un nombre para la corporación" : "";

  function onChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setName(event.target.value);
  }

  function createCorporationWithUI(corporationName: string, selfFund: boolean): void {
    const result = createCorporation(corporationName, selfFund, props.restart);
    if (!result.success) {
      /**
       * This should not happen. We always check if the player can create a corporation before enabling UI elements
       * needed to do that.
       */
      exceptionAlert(new Error(result.message));
      return;
    }
    props.onClose();
    Router.toPage(Page.Corporation);
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        {!props.restart ? (
          <>
            ¿Quieres iniciar una corporación? Esto requerirá <Money money={cost} forPurchase={true} /> para el
            registro y el financiamiento inicial.{" "}
            {Player.bitNodeN === 3 && (
              <>
                Este <Money money={cost} /> puede autofinanciarse, o puedes obtener el capital semilla del gobierno a
                cambio de {formatShares(500e6)} acciones (una participación del <b>33.3%</b> en la empresa).
              </>
            )}
          </>
        ) : (
          <>
            ¿Quieres vender tu puesto como CEO y empezar una nueva corporación? Todo de tu corporación actual
            desaparecerá y empezarás de cero.
          </>
        )}
        <br />
        <br />
        Si quieres iniciar {props.restart ? "una nueva" : "una"}, ingresa un nombre para tu corporación a continuación:
      </Typography>
      <br />
      <TextField autoFocus={true} placeholder="Nombre de la corporación" onChange={onChange} value={name} />
      {Player.bitNodeN === 3 && (
        <ButtonWithTooltip onClick={() => createCorporationWithUI(name, false)} disabledTooltip={disabledTextForNoName}>
          Usar capital semilla
        </ButtonWithTooltip>
      )}
      <ButtonWithTooltip
        onClick={() => createCorporationWithUI(name, true)}
        disabledTooltip={disabledTextForNoName || (canSelfFund ? "" : "Fondos insuficientes del jugador")}
      >
        Autofinanciar (<Money money={cost} forPurchase={true} />)
      </ButtonWithTooltip>
    </Modal>
  );
}
