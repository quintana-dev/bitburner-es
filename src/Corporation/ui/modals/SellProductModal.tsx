import type { CityName } from "@enums";
import type { Division } from "../../Division";
import type { Product } from "../../Product";

import React, { useState } from "react";
import { Button, FormControlLabel, Switch, TextField, Tooltip, Typography } from "@mui/material";
import { Modal } from "../../../ui/React/Modal";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";

import * as actions from "../../Actions";
import { KEY } from "../../../utils/KeyboardEventKey";

interface IProps {
  open: boolean;
  onClose: () => void;
  product: Product;
  city: CityName;
  div: Division;
}

// Create a popup that let the player manage sales of a material
export function SellProductModal(props: IProps): React.ReactElement {
  const [checked, setChecked] = useState(true);
  const [amt, setAmt] = useState<string>(String(props.product.cityData[props.city].desiredSellAmount));
  const [price, setPrice] = useState<string>(String(props.product.cityData[props.city].desiredSellPrice));

  function onCheckedChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setChecked(event.target.checked);
  }

  function sellProduct(): void {
    try {
      actions.sellProduct(props.product, props.city, amt, price, checked);
    } catch (error) {
      dialogBoxCreate(String(error));
    }

    props.onClose();
  }

  function onAmtChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setAmt(event.target.value);
  }

  function onPriceChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setPrice(event.target.value);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
    if (event.key === KEY.ENTER) sellProduct();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        Ingresa la cantidad máxima de {props.product.name} que quieres vender por segundo, así como el precio al que
        quieres venderlo.
        <br />
        <br />
        Si la cantidad a vender se establece en 0, el producto no se venderá. Si el precio de venta se establece en 0,
        el producto se descartará.
        <br />
        <br />
        Establecer la cantidad a vender en 'MAX' hará que siempre vendas la máxima cantidad posible del producto.
        <br />
        <br />
        Al establecer la cantidad a vender, puedes usar la variable 'PROD' para designar una cantidad dinámica que
        depende de tu producción. Por ejemplo, si estableces la cantidad a vender en 'PROD-1', siempre venderás 1
        unidad menos del producto de la que produces.
        <br />
        <br />
        Al establecer el precio de venta, puedes usar la variable 'MP' para fijar un precio dinámico que depende del
        precio de mercado estimado del producto. Por ejemplo, si lo estableces en 'MP*5', siempre se venderá a cinco
        veces el precio de mercado estimado.
      </Typography>
      <br />
      <TextField
        value={amt}
        autoFocus={true}
        type="text"
        placeholder="Cantidad a vender"
        onChange={onAmtChange}
        onKeyDown={onKeyDown}
      />
      <TextField value={price} type="text" placeholder="Precio de venta" onChange={onPriceChange} onKeyDown={onKeyDown} />
      <Button onClick={sellProduct} style={{ marginLeft: ".5rem", marginRight: ".5rem" }}>
        Confirmar
      </Button>
      <FormControlLabel
        style={{ marginRight: ".5rem" }}
        control={<Switch checked={checked} onChange={onCheckedChange} />}
        label={<Typography>Establecer para todas las ciudades</Typography>}
      />
      {props.div.hasResearch("Market-TA.I") && (
        <FormControlLabel
          style={{ marginRight: "1rem" }}
          control={
            <Switch
              checked={props.product.marketTa1}
              onChange={(event) => (props.product.marketTa1 = event.target.checked)}
            />
          }
          label={
            <Tooltip
              title={
                <Typography>
                  Si está activado, este material se venderá automáticamente al precio de mercado + margen.
                  <br />
                  Esto anula el precio fijado por el jugador y es anulado por un TA2 activo.
                </Typography>
              }
            >
              <Typography>Market-TA.I</Typography>
            </Tooltip>
          }
        />
      )}
      {props.div.hasResearch("Market-TA.II") && (
        <FormControlLabel
          control={
            <Switch
              checked={props.product.marketTa2}
              onChange={(event) => (props.product.marketTa2 = event.target.checked)}
            />
          }
          label={
            <Tooltip
              title={
                <Typography>
                  Si está activado, este material se venderá automáticamente al precio óptimo para que la cantidad
                  vendida coincida con la cantidad especificada.
                  <br />
                  Esto anula el precio fijado por el jugador y TA1.
                </Typography>
              }
            >
              <Typography>Market-TA.II</Typography>
            </Tooltip>
          }
        />
      )}
    </Modal>
  );
}
