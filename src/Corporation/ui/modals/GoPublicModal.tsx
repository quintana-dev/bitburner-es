import React, { useState } from "react";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { Modal } from "../../../ui/React/Modal";
import { Money } from "../../../ui/React/Money";
import { formatShares } from "../../../ui/formatNumber";
import { useCorporation } from "../Context";
import Typography from "@mui/material/Typography";
import { ButtonWithTooltip } from "../../../ui/Components/ButtonWithTooltip";
import { NumberInput } from "../../../ui/React/NumberInput";
import Box from "@mui/material/Box";
import { KEY } from "../../../utils/KeyboardEventKey";
import { isPositiveInteger } from "../../../types";
import * as actions from "../../Actions";

interface IProps {
  open: boolean;
  onClose: () => void;
  rerender: () => void;
}

// Create a popup that lets the player manage exports
export function GoPublicModal(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const [shares, setShares] = useState<number>(NaN);

  const ceoOwnership = (corp.numShares - (shares || 0)) / corp.totalShares;
  const initialSharePrice = corp.getTargetSharePrice(ceoOwnership);

  const disabledText =
    shares >= corp.numShares
      ? "No puedes emitir tantas acciones"
      : shares !== 0 && !isPositiveInteger(shares)
      ? "Debes emitir una cantidad entera no negativa de acciones"
      : "";

  function goPublic(): void {
    if (disabledText) return;
    try {
      actions.goPublic(corp, shares);
      dialogBoxCreate(
        <Typography>
          <b>{corp.name}</b> salió a bolsa y ganó <Money money={shares * initialSharePrice} /> en su OPV (IPO).
        </Typography>,
      );
      props.onClose();
      props.rerender();
      setShares(NaN);
    } catch (error) {
      dialogBoxCreate(String(error));
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === KEY.ENTER) goPublic();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography component="div">
        Ingresa la cantidad de acciones que quieres emitir para tu OPV (IPO).
        <ul>
          <li>Estas acciones se venderán públicamente y ya no serán tuyas.</li>
          <li>El dinero de la OPV se depositará directamente en los fondos de tu corporación.</li>
        </ul>
        Puedes emitir algunas, pero no todas, de tus {formatShares(corp.numShares)} acciones.
      </Typography>
      <br />
      <Box display="flex" alignItems="center">
        <NumberInput
          defaultValue={shares || ""}
          onChange={setShares}
          autoFocus
          placeholder="Acciones a emitir"
          onKeyDown={onKeyDown}
        />
        <ButtonWithTooltip disabledTooltip={disabledText} onClick={goPublic}>
          Salir a bolsa
        </ButtonWithTooltip>
      </Box>
      <br />
      <Typography sx={{ minHeight: "3em" }}>
        {isNaN(shares) ? null : disabledText ? (
          disabledText
        ) : (
          <>
            ¿Salir a bolsa a <Money money={initialSharePrice} /> por acción?
            <br />
            <b>{corp.name}</b> recibirá <Money money={initialSharePrice * (shares || 0)} />.
          </>
        )}
      </Typography>
    </Modal>
  );
}
