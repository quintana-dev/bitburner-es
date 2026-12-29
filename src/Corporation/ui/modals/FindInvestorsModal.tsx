import React from "react";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { formatPercent, formatShares } from "../../../ui/formatNumber";
import { Modal } from "../../../ui/React/Modal";
import { Money } from "../../../ui/React/Money";
import { useCorporation } from "../Context";
import { acceptInvestmentOffer } from "../../Actions";

import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

interface IProps {
  open: boolean;
  onClose: () => void;
  rerender: () => void;
}

// Create a popup that lets the player manage investment offers
export function FindInvestorsModal(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const { funds, shares } = corp.getInvestmentOffer();

  function findInvestors(): void {
    if (shares === 0) return;
    try {
      acceptInvestmentOffer(corp);
      dialogBoxCreate(
        <>
          <Typography>Aceptaste la oferta de inversión.</Typography>
          <Typography>
            <b>{corp.name}</b> recibió <Money money={funds} />.
          </Typography>
          <Typography>
            Tu participación restante es <b>{formatPercent(corp.numShares / corp.totalShares, 1)}</b>.
          </Typography>
        </>,
      );
      props.onClose();
      props.rerender();
    } catch (error) {
      dialogBoxCreate(String(error));
    }
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        Una empresa de inversión ha ofrecido comprar {formatShares(shares)} acciones (una participación del{" "}
        <b>{formatPercent(shares / corp.totalShares, 1)}</b> en la empresa).
        <br />
        <br />
        <b>{corp.name}</b> recibirá <Money money={funds} />.
        <br />
        Tu participación caerá a <b>{formatPercent((corp.numShares - shares) / corp.totalShares, 1)}</b>.
        <br />
        <br />
        <b>Consejo</b>: Las empresas de inversión ofrecerán más dinero si tu corporación está obteniendo ganancias.
        <br />
        <br />
        ¿Aceptas esta oferta?
      </Typography>
      <br />
      <Button onClick={findInvestors}>Aceptar</Button> <Button onClick={props.onClose}>Ignorar</Button>
    </Modal>
  );
}
