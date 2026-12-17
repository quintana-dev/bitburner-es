import React, { useState } from "react";
import { MenuItem, Select, SelectChangeEvent, TextField, Typography } from "@mui/material";
import { Settings } from "../../Settings/Settings";
import { OptionSwitch } from "../../ui/React/OptionSwitch";
import { GameOptionsPage } from "./GameOptionsPage";
import { FormatsNeedToChange } from "../../ui/formatNumber";
import { OptionsSlider } from "./OptionsSlider";

const DEFAULT_CURRENCY_SYMBOL = "$";

export const NumericDisplayPage = (): React.ReactElement => {
  const [locale, setLocale] = useState(Settings.Locale);
  const [currencySymbol, setCurrencySymbol] = useState(Settings.CurrencySymbol);

  function handleFractionalDigitChange(_event: Event | React.SyntheticEvent, newValue: number | number[]): void {
    Settings.fractionalDigits = newValue as number;
    FormatsNeedToChange.emit();
  }

  function handleLocaleChange(event: SelectChangeEvent): void {
    setLocale(event.target.value);
    Settings.Locale = event.target.value;
    FormatsNeedToChange.emit();
  }

  // Handler for the text field (Currency Symbol)
  function handleCurrencySymbolChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const raw = event.target.value;
    setCurrencySymbol(raw);
    Settings.CurrencySymbol = raw.trim() === "" ? DEFAULT_CURRENCY_SYMBOL : raw;
    FormatsNeedToChange.emit();
  }

  return (
    <GameOptionsPage title="Numeric Display">
      <OptionSwitch
        checked={Settings.useEngineeringNotation}
        onChange={(newValue) => {
          Settings.useEngineeringNotation = newValue;
          FormatsNeedToChange.emit();
        }}
        text="Usar notación de ingeniería en lugar de notación científica para la forma exponencial"
        tooltip={
          <>
            Si se activa, los números mostrados en forma exponencial usarán notación de ingeniería en lugar de notación
            científica.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.disableSuffixes}
        onChange={(newValue) => {
          Settings.disableSuffixes = newValue;
          FormatsNeedToChange.emit();
        }}
        text="Usar forma exponencial en lugar de forma con sufijos"
        tooltip={
          <>
            Si se activa, no se usará la forma con sufijos y los números que habrían llevado sufijo se mostrarán en
            forma exponencial.
          </>
        }
      />
      <OptionSwitch
        checked={Settings.hideThousandsSeparator}
        onChange={(newValue) => {
          Settings.hideThousandsSeparator = newValue;
          FormatsNeedToChange.emit();
        }}
        text="Ocultar separador de miles"
        tooltip={<>Si se activa, no se mostrarán los separadores de miles.</>}
      />
      <OptionsSlider
        label="Dígitos fraccionarios"
        initialValue={Settings.fractionalDigits}
        callback={handleFractionalDigitChange}
        step={1}
        min={0}
        max={5}
        tooltip={<>El número predeterminado de decimales que se muestran en los números pequeños. Valor predeterminado: 3</>}
      />
      <OptionSwitch
        checked={Settings.hideTrailingDecimalZeros}
        onChange={(newValue) => {
          Settings.hideTrailingDecimalZeros = newValue;
          FormatsNeedToChange.emit();
        }}
        text="Ocultar ceros fraccionarios finales en los decimales"
        tooltip={<>Si se activa, no se mostrarán los ceros al final de la parte fraccionaria de un decimal.</>}
      />
      <OptionSwitch
        checked={Settings.UseIEC60027_2}
        onChange={(newValue) => {
          Settings.UseIEC60027_2 = newValue;
          FormatsNeedToChange.emit();
        }}
        text="Usar GiB en lugar de GB"
        tooltip={
          <>Si se activa, todas las referencias a la memoria usarán GiB en lugar de GB, conforme a la norma IEC 60027-2.</>
        }
      />
      <Select startAdornment={<Typography>Configuración regional:&nbsp;</Typography>} value={locale} onChange={handleLocaleChange}>
        <MenuItem value="en">en</MenuItem>
        <MenuItem value="bg">bg</MenuItem>
        <MenuItem value="cs">cs</MenuItem>
        <MenuItem value="da-dk">da-dk</MenuItem>
        <MenuItem value="de">de</MenuItem>
        <MenuItem value="en-au">en-au</MenuItem>
        <MenuItem value="en-gb">en-gb</MenuItem>
        <MenuItem value="es">es</MenuItem>
        <MenuItem value="fr">fr</MenuItem>
        <MenuItem value="hu">hu</MenuItem>
        <MenuItem value="it">it</MenuItem>
        <MenuItem value="lv">lv</MenuItem>
        <MenuItem value="no">no</MenuItem>
        <MenuItem value="pl">pl</MenuItem>
        <MenuItem value="ru">ru</MenuItem>
      </Select>
      <div style={{ marginTop: "16px" }}>
        <TextField
          InputProps={{
            startAdornment: <Typography sx={{ whiteSpace: "nowrap" }}>Símbolo de moneda:&nbsp;</Typography>,
          }}
          value={currencySymbol}
          onChange={handleCurrencySymbolChange}
          placeholder={DEFAULT_CURRENCY_SYMBOL}
          style={{ marginRight: "16px" }}
        />
        <OptionSwitch
          checked={Settings.CurrencySymbolAfterValue}
          onChange={(newValue) => {
            Settings.CurrencySymbolAfterValue = newValue;
            FormatsNeedToChange.emit();
          }}
          text="Colocar el símbolo de moneda después del valor"
          tooltip={<>Si se activa, el símbolo de moneda aparece después del número (p. ej., 100€ en lugar de €100)</>}
        />
      </div>
    </GameOptionsPage>
  );
};
