import type { Division } from "../../Division";
import type { Material } from "../../Material";

import React, { useState } from "react";
import { Button, FormControlLabel, Switch, TextField, Tooltip, Typography } from "@mui/material";
import { Modal } from "../../../ui/React/Modal";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";

import * as actions from "../../Actions";
import { KEY } from "../../../utils/KeyboardEventKey";

import { formatMoney } from "../../../ui/formatNumber";

interface IProps {
  open: boolean;
  onClose: () => void;
  mat: Material;
  div: Division;
}

// Create a popup that let the player manage sales of a material
export function SellMaterialModal(props: IProps): React.ReactElement {
  const [amt, setAmt] = useState<string>(String(props.mat.desiredSellAmount));
  const [price, setPrice] = useState<string>(String(props.mat.desiredSellPrice));

  function sellMaterial(): void {
    try {
      actions.sellMaterial(props.mat, amt, price);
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
    if (event.key === KEY.ENTER) sellMaterial();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        Ingresa la cantidad máxima de {props.mat.name} que quieres vender por segundo, así como el precio al que
        quieres venderlo.
        <br />
        <br />
        Si la cantidad a vender se establece en 0, el material no se venderá. Si el precio de venta se establece en 0,
        el material se descartará.
        <br />
        <br />
        Establecer la cantidad a vender en 'MAX' hará que siempre vendas la máxima cantidad posible del material.
        <br />
        <br />
        Al establecer la cantidad a vender, puedes usar la variable 'PROD' para designar una cantidad dinámica que
        depende de tu producción. Por ejemplo, si estableces la cantidad a vender en 'PROD-5', siempre venderás 5
        unidades menos del material de las que produces.
        <br />
        <br />
        Al establecer el precio de venta, puedes usar la variable 'MP' para designar un precio dinámico que depende del
        precio de mercado. Por ejemplo, si estableces el precio de venta en 'MP+10', siempre se venderá a{" "}
        {formatMoney(10)} por encima del precio de mercado.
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
      <Button onClick={sellMaterial} style={{ marginLeft: ".5rem", marginRight: ".5rem" }}>
        Confirmar
      </Button>
      {props.div.hasResearch("Market-TA.I") && (
        <FormControlLabel
          style={{ marginRight: "1rem" }}
          control={
            <Switch checked={props.mat.marketTa1} onChange={(event) => (props.mat.marketTa1 = event.target.checked)} />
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
            <Switch checked={props.mat.marketTa2} onChange={(event) => (props.mat.marketTa2 = event.target.checked)} />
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
