import React, { useState } from "react";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { Modal } from "../../../ui/React/Modal";
import { Money } from "../../../ui/React/Money";
import { formatShares } from "../../../ui/formatNumber";
import { useCorporation } from "../Context";
import Typography from "@mui/material/Typography";
import { ButtonWithTooltip } from "../../../ui/Components/ButtonWithTooltip";
import { NumberInput } from "../../../ui/React/NumberInput";
import { buyBackShares } from "../../Actions";
import { KEY } from "../../../utils/KeyboardEventKey";
import { buybackSharesFailureReason } from "../../helpers";

interface IProps {
  open: boolean;
  onClose: () => void;
  rerender: () => void;
}

// Create a popup that lets the player buyback shares
// This is created when the player clicks the "Buyback Shares" button in the overview panel
export function BuybackSharesModal(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const [shares, setShares] = useState<number>(NaN);

  const [cost, sharePrice] = corp.calculateShareBuyback((props.open && shares) || 0);
  const disabledText = buybackSharesFailureReason(corp, shares);

  function buy(): void {
    if (disabledText) return;
    try {
      buyBackShares(corp, shares);
      dialogBoxCreate(
        <>
          <Typography>
            Compraste {formatShares(shares)} acciones por <Money money={cost} />.
          </Typography>
          <Typography>
            El precio de las acciones de <b>{corp.name}</b> subió a <Money money={sharePrice} /> por acción.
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
    if (event.key === KEY.ENTER) buy();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography component="div">
        Ingresa la cantidad de acciones en circulación que quieres recomprar.
        <ul>
          <li>Recomprar acciones hará que el precio de las acciones suba debido a las fuerzas del mercado.</li>
          <li>Estas acciones deben comprarse con una prima del 10% sobre el precio de mercado.</li>
          <li>Compras estas acciones con tu propio dinero (NO con los fondos de tu corporación).</li>
        </ul>
        <b>{corp.name}</b> tiene actualmente {formatShares(corp.issuedShares)} acciones en circulación, valoradas en{" "}
        <Money money={corp.sharePrice} /> por acción.
      </Typography>
      <br />
      <NumberInput
        defaultValue={shares || ""}
        autoFocus={true}
        placeholder="Acciones a recomprar"
        onChange={setShares}
        onKeyDown={onKeyDown}
      />
      <ButtonWithTooltip disabledTooltip={disabledText} onClick={buy}>
        Comprar acciones
        {cost > 0 ? (
          <>
            &nbsp;-&nbsp;
            <Money money={cost} forPurchase={true} />{" "}
          </>
        ) : (
          <></>
        )}
      </ButtonWithTooltip>
      <br />
      <Typography sx={{ minHeight: "1.5em" }}>
        {!shares ? null : disabledText ? (
          disabledText
        ) : (
          <>
            El precio de las acciones de <b>{corp.name}</b> se establecerá en <Money money={sharePrice} /> por acción.
          </>
        )}
      </Typography>
    </Modal>
  );
}
