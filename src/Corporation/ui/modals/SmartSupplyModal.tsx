import React, { useState } from "react";

import { Warehouse } from "../../Warehouse";
import { setSmartSupply, setSmartSupplyOption } from "../../Actions";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { Modal } from "../../../ui/React/Modal";
import { useDivision } from "../Context";
import Typography from "@mui/material/Typography";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import { CorpMaterialName } from "@nsdefs";
import { useRerender } from "../../../ui/React/hooks";
import { getRecordKeys } from "../../../Types/Record";

interface ISSoptionProps {
  matName: CorpMaterialName;
  warehouse: Warehouse;
}

function SSoption(props: ISSoptionProps): React.ReactElement {
  const [value, setChecked] = useState(props.warehouse.smartSupplyOptions[props.matName]);

  //leftover switch
  function onLOChange(): void {
    const newValue = value != "leftovers" ? "leftovers" : "none";
    try {
      const matName = props.matName;
      const material = props.warehouse.materials[matName];
      setSmartSupplyOption(props.warehouse, material, newValue);
    } catch (error) {
      dialogBoxCreate(String(error));
      return;
    }
    setChecked(newValue);
  }

  //imports switch
  function onIChange(): void {
    const newValue = value != "imports" ? "imports" : "none";
    try {
      const matName = props.matName;
      const material = props.warehouse.materials[matName];
      setSmartSupplyOption(props.warehouse, material, newValue);
    } catch (error) {
      dialogBoxCreate(String(error));
      return;
    }
    setChecked(newValue);
  }

  return (
    <>
      {<Typography>{props.warehouse.materials[props.matName].name}</Typography>}
      <FormControlLabel
        control={<Switch checked={value == "leftovers"} onChange={onLOChange} />}
        label={<Typography>{"Usar sobrantes"}</Typography>}
      />
      <FormControlLabel
        control={<Switch checked={value == "imports"} onChange={onIChange} />}
        label={<Typography>{"Usar importados"}</Typography>}
      />
      <br />
    </>
  );
}

interface IProps {
  open: boolean;
  onClose: () => void;
  warehouse: Warehouse;
}

export function SmartSupplyModal(props: IProps): React.ReactElement {
  const division = useDivision();
  const rerender = useRerender();

  // Smart Supply Checkbox
  function smartSupplyOnChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setSmartSupply(props.warehouse, e.target.checked);
    rerender();
  }

  // Create React components for materials
  const mats = [];
  for (const matName of getRecordKeys(division.requiredMaterials)) {
    if (!props.warehouse.materials[matName]) continue;
    mats.push(<SSoption key={matName} warehouse={props.warehouse} matName={matName} />);
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <>
        <Typography>El suministro inteligente compra la cantidad exacta de materiales necesaria para la producción máxima.</Typography>
        <br />
        <FormControlLabel
          control={<Switch checked={props.warehouse.smartSupplyEnabled} onChange={smartSupplyOnChange} />}
          label={<Typography>Activar suministro inteligente</Typography>}
        />
        <br />
        <Typography component="div">
          Opciones:
          <ul>
            <li>
              Usar sobrantes toma en cuenta la cantidad de ese material que ya está en almacenamiento al comprar nuevos.
              Esto también considera las importaciones, ya que son "sobrantes" cuando se realiza la compra.
              <br />
              <i>Esta suele ser la opción que quieres.</i>
            </li>
            <li>
              Usar importados toma en cuenta <b>solo</b> la cantidad de ese material que se importó en el ciclo anterior.
              Esto es útil en situaciones especiales, como importar materiales que también impulsan la producción.
            </li>
          </ul>
          Si ninguna está activada, el suministro inteligente ignorará cualquier material almacenado e intentará comprar
          todo lo necesario para la producción.
        </Typography>
        {mats}
      </>
    </Modal>
  );
}
