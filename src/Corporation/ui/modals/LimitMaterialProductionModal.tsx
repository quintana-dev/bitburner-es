import React, { useEffect, useState } from "react";
import * as actions from "../../Actions";
import { Modal } from "../../../ui/React/Modal";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { KEY } from "../../../utils/KeyboardEventKey";
import { Material } from "../../Material";

interface IProps {
  open: boolean;
  onClose: () => void;
  material: Material;
}

// Create a popup that lets the player limit the production of a product
export function LimitMaterialProductionModal(props: IProps): React.ReactElement {
  const [limit, setLimit] = useState<number | null>(null);

  // reset modal internal state on modal close
  useEffect(() => {
    if (!props.open) {
      setLimit(null);
    }
  }, [props.open]);

  function limitMaterialProduction(): void {
    let qty = limit;
    if (qty === null) qty = -1;
    actions.limitMaterialProduction(props.material, qty);
    props.onClose();
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === KEY.ENTER) limitMaterialProduction();
  }

  function onChange(event: React.ChangeEvent<HTMLInputElement>): void {
    if (event.target.value === "") setLimit(null);
    else setLimit(parseFloat(event.target.value));
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        Ingresa un límite para la cantidad de este material que quieres producir por segundo. Deja el campo vacío para
        no establecer un límite.
        <br />
        <br />
        Este límite se aplica solo a la producción; no afecta al consumo de insumos.
        <br />
        <br />
        Por ejemplo, en Agricultura, supón que la producción bruta de la división es de 1000. Necesitas consumir 500 de
        agua y 200 de productos químicos para producir 1000 de plantas y 1000 de alimentos. Si estableces los límites
        de plantas y alimentos en 200 y 100 respectivamente, seguirás consumiendo 500 de agua y 200 de productos
        químicos, pero solo producirás 200 de plantas y 100 de alimentos.
      </Typography>
      <br />
      <TextField autoFocus={true} placeholder="Límite" type="number" onChange={onChange} onKeyDown={onKeyDown} />
      <Button onClick={limitMaterialProduction}>Limitar producción</Button>
    </Modal>
  );
}
