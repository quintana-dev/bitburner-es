import React, { useState } from "react";
import { formatShares, formatPercent } from "../../../ui/formatNumber";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { Modal } from "../../../ui/React/Modal";
import { Money } from "../../../ui/React/Money";
import { useCorporation } from "../Context";
import Typography from "@mui/material/Typography";
import { NumberInput } from "../../../ui/React/NumberInput";
import { ButtonWithTooltip } from "../../../ui/Components/ButtonWithTooltip";
import { KEY } from "../../../utils/KeyboardEventKey";
import * as actions from "../../Actions";
import * as corpConstants from "../../data/Constants";
import { issueNewSharesFailureReason } from "../../helpers";

interface IProps {
  open: boolean;
  onClose: () => void;
  rerender: () => void;
}

// Create a popup that lets the player issue new shares
// This is created when the player clicks the "Issue New Shares" buttons in the overview panel
export function IssueNewSharesModal(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const [shares, setShares] = useState<number>(NaN);

  const maxNewShares = corp.calculateMaxNewShares();
  const newShares = Math.round((shares || 0) / 10e6) * 10e6;

  const ceoOwnership = corp.numShares / (corp.totalShares + (newShares || 0));
  const newSharePrice = corp.getTargetSharePrice(ceoOwnership);
  const profit = ((shares || 0) * (corp.sharePrice + newSharePrice)) / 2;

  const privateOwnedRatio = corp.investorShares / corp.totalShares;
  const maxPrivateShares = Math.round(((newShares / 2) * privateOwnedRatio) / 10e6) * 10e6;

  const disabledText = issueNewSharesFailureReason(corp, shares);

  function issueNewShares(): void {
    if (disabledText) return;
    try {
      const [profit, newShares, privateShares] = actions.issueNewShares(corp, shares);
      dialogBoxCreate(
        <>
          <Typography>
            Emitiste {formatShares(newShares)} nuevas acciones y recaudaste <Money money={profit} />.
          </Typography>
          {privateShares > 0 ? (
            <Typography>Los inversores privados compraron {formatShares(privateShares)} de estas acciones.</Typography>
          ) : null}
          <Typography>
            El precio de las acciones de <b>{corp.name}</b> cayó a <Money money={corp.sharePrice} />.
          </Typography>
        </>,
      );
      props.onClose();
      props.rerender();
    } catch (error) {
      dialogBoxCreate(String(error));
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === KEY.ENTER) issueNewShares();
  }

  const nextCooldown = corpConstants.issueNewSharesCooldown * (corp.totalShares / corpConstants.initialShares);

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography component="div">
        Puedes emitir nuevas acciones de capital para recaudar fondos.
        <ul>
          <li>Emitir nuevas acciones causará dilución, lo que reducirá el precio de las acciones y los dividendos por acción.</li>
          <li>Las nuevas acciones se venden entre el precio actual y el precio actualizado.</li>
          <li>El dinero de la emisión de nuevas acciones se depositará directamente en los fondos de tu corporación.</li>
          <li>
            Los accionistas privados tienen prioridad para comprar nuevas acciones, hasta la mitad de su participación
            existente en la empresa <b>({formatPercent(privateOwnedRatio / 2, 1)})</b>.
            <br />
            Si eligen ejercer esta opción, estas acciones recién emitidas se convierten en acciones privadas
            restringidas, lo que significa que no podrás recomprarlas.
          </li>
          <li>
            No podrás emitir nuevas acciones de nuevo durante <b>{corp.convertCooldownToString(nextCooldown)}</b>.
          </li>
        </ul>
        Puedes emitir como máximo {formatShares(maxNewShares)} nuevas acciones.
        <br />
        La cantidad de nuevas acciones emitidas debe ser un múltiplo de 10 millones.
      </Typography>
      <br />
      <NumberInput
        defaultValue={shares || ""}
        autoFocus
        placeholder="# Nuevas acciones"
        onChange={setShares}
        onKeyDown={onKeyDown}
      />
      <ButtonWithTooltip disabledTooltip={disabledText} onClick={issueNewShares}>
        Emitir nuevas acciones
      </ButtonWithTooltip>
      <br />
      <Typography sx={{ minHeight: "6em" }}>
        {disabledText ? (
          disabledText
        ) : (
          <>
            ¿Emitir {formatShares(newShares)} nuevas acciones?
            <br />
            {maxPrivateShares > 0
              ? `Los inversores privados pueden comprar hasta ${formatShares(
                  maxPrivateShares,
                )} de estas acciones y mantenerlas fuera del mercado.`
              : null}
            <br />
            <b>{corp.name}</b> recibirá <Money money={profit} />.
            <br />
            El precio de las acciones de <b>{corp.name}</b> caerá a <Money money={newSharePrice} /> por acción.
          </>
        )}
      </Typography>
    </Modal>
  );
}
