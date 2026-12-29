import React, { useState } from "react";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { Modal } from "../../../ui/React/Modal";
import { Money } from "../../../ui/React/Money";
import { MoneyRate } from "../../../ui/React/MoneyRate";
import * as corpConstants from "../../data/Constants";
import * as actions from "../../Actions";
import { useCorporation } from "../Context";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { KEY } from "../../../utils/KeyboardEventKey";
interface IProps {
  open: boolean;
  onClose: () => void;
}

// Create a popup that lets the player issue & manage dividends
// This is created when the player clicks the "Issue Dividends" button in the overview panel
export function IssueDividendsModal(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const [percent, setPercent] = useState(0);

  const canIssue = !isNaN(percent) && percent >= 0 && percent <= corpConstants.dividendMaxRate * 100;
  function issueDividends(): void {
    if (!canIssue) return;
    if (percent === null) return;
    try {
      actions.issueDividends(corp, percent / 100);
    } catch (error) {
      dialogBoxCreate(String(error));
    }

    props.onClose();
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === KEY.ENTER) issueDividends();
  }

  function onChange(event: React.ChangeEvent<HTMLInputElement>): void {
    if (event.target.value === "") setPercent(0);
    else {
      let p = parseFloat(event.target.value);
      if (p > 100) p = 100;
      if (p < 0) p = 0;
      setPercent(p);
    }
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        Los dividendos son la distribución de una parte de las ganancias de la corporación entre los accionistas. Esto
        te incluye a ti también.
        <br />
        <br />
        Ten en cuenta que emitir dividendos afectará negativamente al precio de las acciones de <b>{corp.name}</b>.
        <br />
        <br />
        Para emitir dividendos, simplemente asigna un porcentaje de las ganancias de tu corporación a dividendos. Este
        porcentaje debe ser un número entero entre 0 y 100. (Un porcentaje de 0 significa que no se emitirán
        dividendos.)
        <br />
        <br />
        <b>Ejemplo:</b> Supón que tu corporación gana <MoneyRate money={100e6} /> en ganancias y asignas el 40% de eso
        a dividendos. Eso significa que tu corporación ganará <MoneyRate money={60e6} /> en fondos y los{" "}
        <MoneyRate money={40e6} /> restantes se pagarán como dividendos. Como tu corporación comienza con 1 mil
        millones de acciones, a cada accionista se le pagarán <Money money={0.04} /> por acción por segundo antes de los
        tributos.
      </Typography>
      <br />
      <TextField
        autoFocus
        value={percent}
        onChange={onChange}
        onKeyDown={onKeyDown}
        placeholder="% de dividendos"
        type="number"
      />
      <Button disabled={!canIssue} sx={{ mx: 1 }} onClick={issueDividends}>
        Asignar porcentaje de dividendos
      </Button>
    </Modal>
  );
}
