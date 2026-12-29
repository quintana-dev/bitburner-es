import React, { useState } from "react";
import * as corpConstants from "../data/Constants";
import { CityName } from "@enums";
import { dialogBoxCreate } from "../../ui/React/DialogBox";
import { purchaseOffice } from "../Actions";
import { MoneyCost } from "./MoneyCost";
import { useCorporation, useDivision } from "./Context";
import Typography from "@mui/material/Typography";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { ButtonWithTooltip } from "../../ui/Components/ButtonWithTooltip";

interface IProps {
  cityStateSetter: (city: CityName | "Expand") => void;
}

export function ExpandNewCity(props: IProps): React.ReactElement {
  const corp = useCorporation();
  const division = useDivision();
  const possibleCities = Object.values(CityName).filter((cityName) => !(cityName in division.offices));
  const [city, setCity] = useState(possibleCities[0]);

  const disabledText = corp.funds < corpConstants.officeInitialCost ? "Fondos insuficientes de la corporación" : "";

  function onCityChange(event: SelectChangeEvent): void {
    setCity(event.target.value as CityName);
  }

  function expand(): void {
    try {
      purchaseOffice(corp, division, city);
    } catch (error) {
      dialogBoxCreate(String(error));
      return;
    }

    dialogBoxCreate(`¡Abriste una nueva oficina en ${city}!`);

    props.cityStateSetter(city);
  }
  return (
    <>
      <Typography>
        ¿Te gustaría expandirte a una nueva ciudad abriendo una oficina? Esto costaría{" "}
        <MoneyCost money={corpConstants.officeInitialCost} corp={corp} />
      </Typography>
      <Select value={city} onChange={onCityChange}>
        {possibleCities.map((cityName: string) => (
          <MenuItem key={cityName} value={cityName}>
            {cityName}
          </MenuItem>
        ))}
      </Select>
      <ButtonWithTooltip onClick={expand} disabledTooltip={disabledText}>
        Confirmar
      </ButtonWithTooltip>
    </>
  );
}
