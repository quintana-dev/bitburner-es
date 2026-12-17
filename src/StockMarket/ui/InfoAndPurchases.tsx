/**
 * React component for the Stock Market UI. This component displays
 * general information about the stock market, buttons for the various purchases,
 * and a link to the documentation (Investopedia)
 */
import React, { useState } from "react";

import { getStockMarket4SDataCost, getStockMarket4STixApiCost } from "../StockMarketCosts";

import { StockMarketConstants } from "../data/Constants";
import { Player } from "@player";
import { Money } from "../../ui/React/Money";
import { initStockMarket, isStockMarketInitialized } from "../StockMarket";

import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import HelpIcon from "@mui/icons-material/Help";
import CheckIcon from "@mui/icons-material/Check";
import { StaticModal } from "../../ui/React/StaticModal";
import { FactionName } from "@enums";

interface IProps {
  rerender: () => void;
}

function Purchase4SMarketDataTixApiAccessButton(props: IProps): React.ReactElement {
  function purchase4SMarketDataTixApiAccess(): void {
    if (Player.has4SDataTixApi) {
      return;
    }
    if (Player.bitNodeOptions.disable4SData) {
      return;
    }
    if (!Player.hasTixApiAccess) {
      return;
    }
    if (!Player.canAfford(getStockMarket4STixApiCost())) {
      return;
    }
    Player.has4SDataTixApi = true;
    Player.loseMoney(getStockMarket4STixApiCost(), "stock");
    props.rerender();
  }

  if (Player.has4SDataTixApi) {
    return (
      <Typography>
        Acceso a la API TIX de Datos de Mercado 4S <CheckIcon />
      </Typography>
    );
  }
  const cost = getStockMarket4STixApiCost();
  let tooltipTitle = "Te permite acceder a los Datos de Mercado 4S mediante Netscript";
  if (Player.bitNodeOptions.disable4SData) {
    tooltipTitle = "Los Datos de Mercado 4S est?n desactivados en las opciones avanzadas de BitNode";
  } else if (!Player.hasTixApiAccess) {
    tooltipTitle = "Requiere acceso a la API TIX";
  } else if (!Player.canAfford(cost)) {
    tooltipTitle = "No tienes suficiente dinero";
  }
  return (
    <Tooltip title={<Typography>{tooltipTitle}</Typography>}>
      <span>
        <Button
          disabled={Player.bitNodeOptions.disable4SData || !Player.hasTixApiAccess || !Player.canAfford(cost)}
          onClick={purchase4SMarketDataTixApiAccess}
        >
          Comprar acceso a la API TIX de Datos de Mercado 4S -&nbsp;
          <Money money={cost} forPurchase={true} />
        </Button>
      </span>
    </Tooltip>
  );
}

function PurchaseWseAccountButton(props: IProps): React.ReactElement {
  if (Player.hasWseAccount) {
    return (
      <Typography>
        Cuenta WSE <CheckIcon />
      </Typography>
    );
  }
  function purchaseWseAccount(): void {
    if (Player.hasWseAccount) {
      return;
    }
    if (!Player.canAfford(StockMarketConstants.WseAccountCost)) {
      return;
    }
    Player.hasWseAccount = true;
    if (!isStockMarketInitialized()) {
      initStockMarket();
    }
    Player.loseMoney(StockMarketConstants.WseAccountCost, "stock");
    props.rerender();
  }

  const cost = StockMarketConstants.WseAccountCost;
  let tooltipTitle = "Te permite negociar acciones mediante la interfaz";
  if (!Player.canAfford(cost)) {
    tooltipTitle = "No tienes suficiente dinero";
  }
  return (
    <>
      <Typography>Si quieres negociar desde el panel de la Bolsa de Valores (UI), debes adquirir una cuenta WSE.</Typography>
      <Tooltip title={<Typography>{tooltipTitle}</Typography>}>
        <span>
          <Button disabled={!Player.canAfford(cost)} onClick={purchaseWseAccount}>
            Comprar cuenta WSE -&nbsp;
            <Money money={cost} forPurchase={true} />
          </Button>
        </span>
      </Tooltip>
    </>
  );
}

function PurchaseTixApiAccessButton(props: IProps): React.ReactElement {
  function purchaseTixApiAccess(): void {
    if (Player.hasTixApiAccess) {
      return;
    }
    if (!Player.canAfford(StockMarketConstants.TixApiCost)) {
      return;
    }
    Player.hasTixApiAccess = true;
    if (!isStockMarketInitialized()) {
      initStockMarket();
    }
    Player.loseMoney(StockMarketConstants.TixApiCost, "stock");
    props.rerender();
  }

  if (Player.hasTixApiAccess) {
    return (
      <Typography>
        Acceso a la API TIX <CheckIcon />
      </Typography>
    );
  }
  const cost = StockMarketConstants.TixApiCost;
  let tooltipTitle = "Te permite negociar acciones mediante las API de NS";
  if (!Player.canAfford(cost)) {
    tooltipTitle = "No tienes suficiente dinero";
  }
  return (
    <>
      <Typography>
        TIX, abreviatura de Trade Information eXchange, es el protocolo de comunicaciones que usa la WSE. Adquirir acceso
        a la API TIX te permite escribir c?digo para crear tus propias estrategias de negociaci?n algor?tmicas o automatizadas.
      </Typography>
      <Typography>Si quieres negociar mediante las API de NS, debes adquirir acceso a la API TIX.</Typography>
      <Tooltip title={<Typography>{tooltipTitle}</Typography>}>
        <span>
          <Button disabled={!Player.canAfford(cost)} onClick={purchaseTixApiAccess}>
            Comprar acceso a la API Trade Information eXchange (TIX) -&nbsp;
            <Money money={cost} forPurchase={true} />
          </Button>
        </span>
      </Tooltip>
    </>
  );
}

function Purchase4SMarketDataButton(props: IProps): React.ReactElement {
  function purchase4SMarketData(): void {
    if (Player.has4SData) {
      return;
    }
    if (Player.bitNodeOptions.disable4SData) {
      return;
    }
    if (!Player.hasWseAccount) {
      return;
    }
    if (!Player.canAfford(getStockMarket4SDataCost())) {
      return;
    }
    Player.has4SData = true;
    Player.loseMoney(getStockMarket4SDataCost(), "stock");
    props.rerender();
  }
  if (Player.has4SData) {
    return (
      <Typography>
        Acceso a la interfaz de Datos de Mercado 4S <CheckIcon />
      </Typography>
    );
  }
  const cost = getStockMarket4SDataCost();
  let tooltipTitle = "Te permite ver informaci?n adicional de precios y volatilidad sobre las acciones";
  if (Player.bitNodeOptions.disable4SData) {
    tooltipTitle = "Los Datos de Mercado 4S est?n desactivados en las opciones avanzadas de BitNode";
  } else if (!Player.hasWseAccount) {
    tooltipTitle = "Requiere una cuenta WSE";
  } else if (!Player.canAfford(cost)) {
    tooltipTitle = "No tienes suficiente dinero";
  }
  return (
    <Tooltip title={<Typography>{tooltipTitle}</Typography>}>
      <span>
        <Button
          disabled={Player.bitNodeOptions.disable4SData || !Player.hasWseAccount || !Player.canAfford(cost)}
          onClick={purchase4SMarketData}
        >
          Comprar acceso a los Datos de Mercado 4S -&nbsp;
          <Money money={cost} forPurchase={true} />
        </Button>
      </span>
    </Tooltip>
  );
}

export function InfoAndPurchases(props: IProps): React.ReactElement {
  const [helpOpen, setHelpOpen] = useState(false);
  return (
    <>
      <Typography variant="h4">?Bienvenido al World Stock Exchange (WSE)!</Typography>

      <Typography variant="h5" color="primary">
        Cuenta WSE
      </Typography>
      <PurchaseWseAccountButton {...props} />

      <Typography variant="h5" color="primary">
        API Trade Information eXchange (TIX)
      </Typography>
      <PurchaseTixApiAccessButton {...props} />

      <Typography variant="h5" color="primary">
        {FactionName.FourSigma} (4S) Feed de Datos de Mercado
      </Typography>
      <Typography>
        El Feed de Datos de Mercado (4S) de {FactionName.FourSigma} proporciona informaci?n sobre las acciones que ayudar? a tus
        estrategias de negociaci?n.
        <IconButton onClick={() => setHelpOpen(true)}>
          <HelpIcon />
        </IconButton>
      </Typography>
      <Purchase4SMarketDataTixApiAccessButton {...props} />
      <Purchase4SMarketDataButton {...props} />

      <Typography>
        Comisiones: Cada transacci?n que realices tiene una comisi?n de{" "}
        <Money money={StockMarketConstants.StockMarketCommission} forPurchase={true} />.
      </Typography>
      <br />
      <Typography>
        ADVERTENCIA: Cuando reinicies despu?s de instalar Aumentos, la Bolsa de Valores se reinicia. Conservar?s tu cuenta
        WSE, el acceso a la API TIX y el acceso a los Datos de Mercado 4S. Sin embargo, todas tus posiciones en acciones se
        pierden, as? que aseg?rate de vender tus acciones antes de instalar Aumentos.
      </Typography>
      <StaticModal open={helpOpen} onClose={() => setHelpOpen(false)}>
        <Typography>
          El acceso al feed de Datos de Mercado 4S mostrar? dos piezas de informaci?n adicionales sobre cada acci?n: Pron?stico
          de precio y Volatilidad
          <br />
          <br />
          Price Forecast indicates the probability the stock has of increasing or decreasing. A '+' forecast means the
          stock has a higher chance of increasing than decreasing, and a '-' means the opposite. The number of '+/-'
          symbols is used to illustrate the magnitude of these probabilities. For example, '+++' means that the stock
          has a significantly higher chance of increasing than decreasing, while '+' means that the stock only has a
          slightly higher chance of increasing than decreasing.
          <br />
          <br />
          La volatilidad representa el porcentaje m?ximo en que puede cambiar el precio de una acci?n cada tick (un tick ocurre
          cada pocos segundos mientras el juego est? en ejecuci?n).
          <br />
          <br />El pron?stico de precio de una acci?n puede cambiar con el tiempo. Esto tambi?n se ve afectado por la volatilidad. Cuanto
          m?s vol?til sea una acci?n, m?s cambiar? su pron?stico de precio.
        </Typography>
      </StaticModal>
    </>
  );
}
