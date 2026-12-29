import React, { useState } from "react";
import { formatMultiplier, formatPercent } from "../../../ui/formatNumber";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { OfficeSpace } from "../../OfficeSpace";
import * as actions from "../../Actions";
import { MoneyCost } from "../MoneyCost";
import { Modal } from "../../../ui/React/Modal";
import { useCorporation } from "../Context";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { KEY } from "../../../utils/KeyboardEventKey";

interface IProps {
  open: boolean;
  onClose: () => void;
  office: OfficeSpace;
  rerender: () => void;
}

export function ThrowPartyModal(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const [cost, setCost] = useState(0);

  const totalCost = cost * props.office.numEmployees;
  const canParty = corp.funds >= totalCost;
  function changeCost(event: React.ChangeEvent<HTMLInputElement>): void {
    let x = parseFloat(event.target.value);
    if (isNaN(x)) x = 0;
    setCost(x);
  }

  function throwParty(): void {
    if (cost === null || isNaN(cost) || cost < 0) {
      dialogBoxCreate("Valor introducido no válido");
    } else if (!canParty) {
      dialogBoxCreate("¡No tienes suficientes fondos de la empresa para organizar una fiesta!");
    } else {
      const mult = actions.throwParty(corp, props.office, cost);
      // Each 10% multiplier gives an extra flat +1 to morale to make recovering from low morale easier.
      const increase = mult > 1 ? (mult - 1) * 0.1 : 0;

      if (mult > 0) {
        dialogBoxCreate(
          "¡Organizaste una fiesta en la oficina! La moral de cada empleado aumentó en " +
            formatPercent(increase) +
            " y se multiplicó por " +
            formatMultiplier(mult),
        );
      }

      props.rerender();
      props.onClose();
    }
  }

  function EffectText(): React.ReactElement {
    if (isNaN(cost) || cost < 0) return <Typography>¡Valor introducido no válido!</Typography>;
    return (
      <Typography>
        Organizar esta fiesta costará un total de <MoneyCost money={totalCost} corp={corp} />
      </Typography>
    );
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === KEY.ENTER) throwParty();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>Ingresa la cantidad de dinero que quieres gastar POR EMPLEADO en esta fiesta de oficina</Typography>
      <EffectText />
      <Box display="flex" alignItems="center">
        <TextField autoFocus={true} type="number" value={cost} onChange={changeCost} onKeyDown={onKeyDown} />
        <Button disabled={!canParty} onClick={throwParty}>
          Organizar fiesta
        </Button>
      </Box>
    </Modal>
  );
}
