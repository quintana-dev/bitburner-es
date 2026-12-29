import React, { useState } from "react";

import { Modal } from "../../../ui/React/Modal";
import { Money } from "../../../ui/React/Money";
import { MoneyRate } from "../../../ui/React/MoneyRate";
import { StatsTable } from "../../../ui/React/StatsTable";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useCorporation } from "../../ui/Context";
import { removeDivision } from "../../Actions";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { getRecordKeys } from "../../../Types/Record";

interface IProps {
  open: boolean;
  onClose: () => void;
}

export function SellDivisionModal(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const allDivisions = [...corp.divisions.values()];
  const [divisionToSell, setDivisionToSell] = useState(allDivisions[0]);
  if (allDivisions.length === 0) return <></>;
  const price = divisionToSell.calculateRecoupableValue();

  function onDivisionChange(event: SelectChangeEvent): void {
    const div = corp.divisions.get(event.target.value);
    if (!div) return;
    setDivisionToSell(div);
  }

  function sellDivision() {
    const soldPrice = removeDivision(corp, divisionToSell.name);
    props.onClose();
    dialogBoxCreate(
      <Typography>
        Vendiste <b>{divisionToSell.name}</b> por <Money money={soldPrice} />, ahora tienes espacio para{" "}
        {corp.maxDivisions - corp.divisions.size} divisiones más.
      </Typography>,
    );
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <>
        <Typography>
          ¿Quieres vender una división?
          <br></br>
          Recuperarás la mitad del dinero que gastaste en iniciar la división y expandirte a oficinas y almacenes.
        </Typography>
        <Select value={divisionToSell.name} onChange={onDivisionChange}>
          {allDivisions.map((div) => (
            <MenuItem key={div.name} value={div.name}>
              {div.name}
            </MenuItem>
          ))}
        </Select>
        <Typography>La división {divisionToSell.name} tiene:</Typography>
        <StatsTable
          rows={[
            [
              "Ganancias:",
              <MoneyRate
                key="profit"
                money={(divisionToSell.lastCycleRevenue - divisionToSell.lastCycleExpenses) / 10}
              />,
            ],
            ["Ciudades:", getRecordKeys(divisionToSell.offices).length],
            ["Almacenes:", getRecordKeys(divisionToSell.warehouses).length],
            divisionToSell.makesProducts ? ["Productos:", divisionToSell.products.size] : [],
          ]}
        />
        <br />
        <Typography>
          Precio de venta: <Money money={price} />
        </Typography>
        <Button onClick={sellDivision}>Vender división</Button>
      </>
    </Modal>
  );
}
