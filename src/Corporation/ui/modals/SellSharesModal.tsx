import React, { useState } from "react";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { formatShares } from "../../../ui/formatNumber";
import { Modal } from "../../../ui/React/Modal";
import { Money } from "../../../ui/React/Money";
import { useCorporation } from "../Context";
import * as corpConstants from "../../data/Constants";
import Typography from "@mui/material/Typography";
import { ButtonWithTooltip } from "../../../ui/Components/ButtonWithTooltip";
import { sellShares } from "../../Actions";
import { KEY } from "../../../utils/KeyboardEventKey";
import { NumberInput } from "../../../ui/React/NumberInput";
import { sellSharesFailureReason } from "../../helpers";

interface IProps {
  open: boolean;
  onClose: () => void;
  rerender: () => void;
}

// Create a popup that lets the player sell Corporation shares
// This is created when the player clicks the "Sell Shares" button in the overview panel
export function SellSharesModal(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const [shares, setShares] = useState<number>(NaN);

  const [profit, sharePrice] = corp.calculateShareSale((props.open && shares) || 0);
  const disabledText = sellSharesFailureReason(corp, shares);

  function sell(): void {
    if (disabledText) return;
    try {
      sellShares(corp, shares);
      dialogBoxCreate(
        <>
          <Typography>
            Vendiste {formatShares(shares)} acciones por <Money money={profit} />.
          </Typography>
          <Typography>
            El precio de las acciones de <b>{corp.name}</b> cayó a <Money money={sharePrice} /> por acción.
          </Typography>
        </>,
      );
      props.onClose();
      props.rerender();
      setShares(NaN);
    } catch (error) {
      dialogBoxCreate(String(error));
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === KEY.ENTER) sell();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography component="div">
        Ingresa la cantidad de acciones que quieres vender.
        <ul>
          <li>Vender acciones hará que el precio de las acciones caiga debido a las fuerzas del mercado.</li>
          <li>El dinero de la venta de tus acciones irá directamente a ti (NO a tu corporación).</li>
          <li>
            No podrás volver a vender acciones durante{" "}
            <b>{corp.convertCooldownToString(corpConstants.sellSharesCooldown)}</b>.
          </li>
        </ul>
        Actualmente tienes {formatShares(corp.numShares)} acciones de <b>{corp.name}</b>, valoradas en{" "}
        <Money money={corp.sharePrice} /> por acción.
      </Typography>
      <br />
      <NumberInput
        defaultValue={shares || ""}
        variant="standard"
        autoFocus
        placeholder="Acciones a vender"
        onChange={setShares}
        onKeyDown={onKeyDown}
      />
      <ButtonWithTooltip disabledTooltip={disabledText} onClick={sell}>
        Vender acciones
      </ButtonWithTooltip>
      <br />
      <Typography sx={{ minHeight: "3em" }}>
        {!shares ? null : disabledText ? (
          disabledText
        ) : (
          <>
            Recibirás <Money money={profit} />.
            <br />
            El precio de las acciones de <b>{corp.name}</b> se establecerá en <Money money={sharePrice} /> por acción.
          </>
        )}
      </Typography>
    </Modal>
  );
}
