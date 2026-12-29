import React, { useState } from "react";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { Modal } from "../../../ui/React/Modal";
import { IndustriesData } from "../../data/IndustryData";
import { IndustryType } from "@enums";
import * as actions from "../../Actions";
import { useCorporation, useDivision } from "../Context";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { KEY } from "../../../utils/KeyboardEventKey";
import { NumberInput } from "../../../ui/React/NumberInput";
import { CityName } from "@enums";
import { getRecordKeys } from "../../../Types/Record";

interface IProps {
  open: boolean;
  onClose: () => void;
}

function productPlaceholder(type: string): string {
  if (type === IndustryType.Restaurant) {
    return "Nombre del restaurante";
  } else if (type === IndustryType.Healthcare) {
    return "Nombre del hospital";
  } else if (type === IndustryType.RealEstate) {
    return "Nombre de la propiedad";
  }
  return "Nombre del producto";
}

// Create a popup that lets the player create a product for their current industry
export function MakeProductModal(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const division = useDivision();
  const availableCities = getRecordKeys(division.offices);
  const [city, setCity] = useState(availableCities.length > 0 ? availableCities[0] : CityName.Sector12);
  const [name, setName] = useState("");
  const [design, setDesign] = useState<number>(NaN);
  const [marketing, setMarketing] = useState<number>(NaN);
  const data = IndustriesData[division.industry];
  if (division.hasMaximumNumberProducts() || !data.product) return <></>;

  function makeProduct(): void {
    if (isNaN(design) || isNaN(marketing)) return;
    try {
      actions.makeProduct(corp, division, city, name, design, marketing);
    } catch (error) {
      dialogBoxCreate(String(error));
    }
    props.onClose();
  }

  function onCityChange(event: SelectChangeEvent): void {
    setCity(event.target.value as CityName);
  }

  function onProductNameChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setName(event.target.value);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === KEY.ENTER) makeProduct();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        <br />
        {data.product.desc}
        <br />
        <br />
        Para comenzar a desarrollar un producto, primero elige la ciudad en la que se diseñará. Las estadísticas de tus
        empleados en la ciudad seleccionada afectan a las propiedades del producto terminado, como su calidad,
        rendimiento y durabilidad.
        <br />
        <br />
        También puedes optar por invertir dinero en el diseño y el marketing del producto. Invertir dinero en su diseño
        dará como resultado un producto superior. Invertir dinero en el marketing del producto ayudará a sus ventas.
      </Typography>
      <Select style={{ margin: "5px" }} onChange={onCityChange} defaultValue={city}>
        {availableCities.map((cityName: string) => (
          <MenuItem key={cityName} value={cityName}>
            {cityName}
          </MenuItem>
        ))}
      </Select>
      <TextField onChange={onProductNameChange} placeholder={productPlaceholder(division.industry)} />
      <br />
      <NumberInput onChange={setDesign} autoFocus={true} placeholder={"Inversión en diseño"} />
      <NumberInput onChange={setMarketing} onKeyDown={onKeyDown} placeholder={"Inversión en marketing"} />
      <Button onClick={makeProduct}>Desarrollar producto</Button>
    </Modal>
  );
}
