import React, { useState } from "react";
import { CityName } from "@enums";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { Material } from "../../Material";
import { Export } from "../../Export";
import { Division } from "../../Division";
import * as actions from "../../Actions";
import { Modal } from "../../../ui/React/Modal";
import { useCorporation } from "../Context";
import { isRelevantMaterial } from "../Helpers";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useRerender } from "../../../ui/React/hooks";
import { getRecordKeys } from "../../../Types/Record";
import { ButtonWithTooltip } from "../../../ui/Components/ButtonWithTooltip";

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  mat: Material;
}

// Create a popup that lets the player manage exports
export function ExportModal(props: ExportModalProps): React.ReactElement {
  const corp = useCorporation();
  const [exportAmount, setExportAmount] = useState("");
  const rerender = useRerender();

  const possibleDivisions = [...corp.divisions.values()].filter((division: Division) => {
    return isRelevantMaterial(props.mat.name, division);
  });
  // This weird assignment is used because ts thinks possibleDivisions[0] is always a division
  const defaultDivision = possibleDivisions.length ? possibleDivisions[0] : null;
  const [targetDivision, setTargetDivision] = useState<Division | null>(defaultDivision);

  const possibleCities = targetDivision ? getRecordKeys(targetDivision.warehouses) : [];
  const defaultCity = possibleCities.length ? possibleCities[0] : null;
  const [targetCity, setTargetCity] = useState(defaultCity);

  function onCityChange(event: SelectChangeEvent<CityName>): void {
    setTargetCity(event.target.value as CityName);
  }

  function onTargetDivisionChange(event: SelectChangeEvent): void {
    const division = corp.divisions.get(event.target.value);
    if (!division) return;
    setTargetDivision(division);
  }

  function onAmtChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setExportAmount(event.target.value);
  }

  function exportMaterial(): void {
    try {
      if (!targetDivision || !targetCity) return;
      actions.exportMaterial(targetDivision, targetCity, props.mat, exportAmount);
    } catch (error) {
      dialogBoxCreate(String(error));
    }
    props.onClose();
  }

  function removeExport(exp: Export): void {
    for (let i = 0; i < props.mat.exports.length; ++i) {
      if (
        props.mat.exports[i].division !== exp.division ||
        props.mat.exports[i].city !== exp.city ||
        props.mat.exports[i].amount !== exp.amount
      )
        continue;
      props.mat.exports.splice(i, 1);
      break;
    }
    rerender();
  }

  if (targetCity && !possibleCities.includes(targetCity as CityName)) {
    setTargetCity(possibleCities.length ? possibleCities[0] : null);
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        Selecciona la industria y la ciudad a las que exportar este material, así como cuánto de este material exportar
        por segundo.
        <br />
        <br />
        Puedes usar 'MAX', 'EINV', 'IINV', 'EPROD' o 'IPROD' en la cantidad para:
        <br />
        - 'MAX' para exportar la máxima cantidad posible.
        <br />
        - 'EINV' inventario del material de la ciudad exportadora.
        <br />
        - 'IINV' inventario del material de la ciudad importadora.
        <br />
        - 'EPROD' producción por segundo del material de la ciudad exportadora
        <br />
        - 'IPROD' producción por segundo del material de la ciudad importadora
        <br />
        Nota: El consumo es producción negativa.
        <br />
        <br />
        Por ejemplo: establecer la cantidad en "(EINV-20)/10" intentaría exportar todo el material excepto 20.
      </Typography>
      <Select onChange={onTargetDivisionChange} value={targetDivision?.name ?? ""}>
        {possibleDivisions.map((division) => (
          <MenuItem key={division.name} value={division.name}>
            {division.name}
          </MenuItem>
        ))}
      </Select>
      <Select onChange={onCityChange} value={targetCity ?? ""}>
        {possibleCities.map((cityName) => (
          <MenuItem key={cityName} value={cityName}>
            {cityName}
          </MenuItem>
        ))}
      </Select>
      <TextField placeholder="Cantidad a exportar / s" onChange={onAmtChange} value={exportAmount} />
      <ButtonWithTooltip
        disabledTooltip={!targetDivision ? "No se seleccionó una división de destino" : !targetCity ? "No se seleccionó una ciudad de destino" : ""}
        onClick={exportMaterial}
      >
        Exportar
      </ButtonWithTooltip>
      <Typography>
        A continuación hay una lista de todas las exportaciones actuales de este material desde este almacén. Hacer
        clic en una de las exportaciones de abajo ELIMINARÁ esa exportación.
      </Typography>
      {props.mat.exports.map((exp: Export, index: number) => (
        <Box display="flex" alignItems="center" key={index}>
          <Button sx={{ mx: 2 }} onClick={() => removeExport(exp)}>
            eliminar
          </Button>
          <Typography>
            Industria: {exp.division}
            <br />
            Ciudad: {exp.city}
            <br />
            Cantidad/s: {exp.amount}
          </Typography>
        </Box>
      ))}
    </Modal>
  );
}
