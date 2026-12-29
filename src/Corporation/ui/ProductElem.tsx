import React, { useState } from "react";
import { Box, Button, Paper, Tooltip, Typography } from "@mui/material";
import { CityName, CorpUnlockName } from "@enums";
import * as corpConstants from "../data/Constants";
import { Product } from "../Product";
import { DiscontinueProductModal } from "./modals/DiscontinueProductModal";
import { LimitProductProductionModal } from "./modals/LimitProductProductionModal";
import { SellProductModal } from "./modals/SellProductModal";
import { CancelProductModal } from "./modals/CancelProductModal";

import { formatBigNumber, formatPercent } from "../../ui/formatNumber";

import { Money } from "../../ui/React/Money";
import { useCorporation, useDivision } from "./Context";
import { StatsTable } from "../../ui/React/StatsTable";

interface IProductProps {
  city: CityName;
  product: Product;
  rerender: () => void;
}

// Creates the UI for a single Product type
export function ProductElem(props: IProductProps): React.ReactElement {
  const corp = useCorporation();
  const division = useDivision();
  const [sellOpen, setSellOpen] = useState(false);
  const [limitOpen, setLimitOpen] = useState(false);
  const [discontinueOpen, setDiscontinueOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const city = props.city;
  const product = props.product;
  const cityData = product.cityData[city];
  const hasUpgradeDashboard = division.hasResearch("uPgrade: Dashboard");

  // Total product gain = production - sale
  const totalGain = cityData.productionAmount - cityData.actualSellAmount;

  // Sell button
  let sellButtonText: JSX.Element;
  const desiredSellAmount = cityData.desiredSellAmount;
  if (desiredSellAmount !== null) {
    if (typeof desiredSellAmount === "string") {
      sellButtonText = (
        <>
          Vender ({formatBigNumber(cityData.actualSellAmount)}/{desiredSellAmount})
        </>
      );
    } else {
      sellButtonText = (
        <>
          Vender ({formatBigNumber(cityData.actualSellAmount)}/{formatBigNumber(desiredSellAmount)})
        </>
      );
    }
  } else {
    sellButtonText = <>Vender (0.000/0.000)</>;
  }

  sellButtonText = (
    <>
      {sellButtonText} @ <Money money={product.uiMarketPrice[city]} />
    </>
  );
  // Limit Production button
  const productionLimit = cityData.productionLimit;
  const limitProductionButtonText =
    "Limitar producción" + (productionLimit !== null ? " (" + formatBigNumber(productionLimit) + ")" : "");

  return (
    <Paper>
      {!product.finished ? (
        <>
          <Typography>
            Diseñando {product.name} (requiere Operaciones/Ingenieros en {product.creationCity})...
          </Typography>
          <br />
          <Typography>{formatPercent(product.developmentProgress / 100, 2)} completado</Typography>
          <Button onClick={() => setCancelOpen(true)}>Cancelar</Button>
          <CancelProductModal
            product={product}
            rerender={props.rerender}
            open={cancelOpen}
            onClose={() => setCancelOpen(false)}
          />
        </>
      ) : (
        <>
          <Box display="flex">
            <Tooltip
              title={
                <StatsTable
                  rows={[
                    ["Prod.:", formatBigNumber(cityData.productionAmount)],
                    ["Venta:", formatBigNumber(-cityData.actualSellAmount || 0)],
                  ]}
                />
              }
            >
              <Typography>
                {product.name}: {formatBigNumber(cityData.stored)} ({formatBigNumber(totalGain)}
                /s)
              </Typography>
            </Tooltip>
          </Box>
          <Box display="flex">
            <Tooltip
              title={
                <Typography>
                  La calificación efectiva se calcula a partir de la calificación del producto y la calidad de los materiales usados <br />
                  Calificación: {formatBigNumber(product.rating)} <br /> <br />
                  Calidad: {formatBigNumber(product.stats.quality)} <br />
                  Rendimiento: {formatBigNumber(product.stats.performance)} <br />
                  Durabilidad: {formatBigNumber(product.stats.durability)} <br />
                  Fiabilidad: {formatBigNumber(product.stats.reliability)} <br />
                  Estética: {formatBigNumber(product.stats.aesthetics)} <br />
                  Características: {formatBigNumber(product.stats.features)}
                  {corp.unlocks.has(CorpUnlockName.MarketResearchDemand) && (
                    <>
                      <br />
                      {"Demanda: " + formatBigNumber(product.demand)}
                    </>
                  )}
                  {corp.unlocks.has(CorpUnlockName.MarketDataCompetition) && (
                    <>
                      <br />
                      {"Competencia: " + formatBigNumber(product.competition)}
                    </>
                  )}
                </Typography>
              }
            >
              <Typography>Calificación efectiva: {formatBigNumber(cityData.effectiveRating)}</Typography>
            </Tooltip>
          </Box>
          <Box display="flex">
            <Tooltip title={<Typography>Una estimación del costo de materiales necesarios para crear este producto.</Typography>}>
              <Typography>
                Costo de producción est.: <Money money={cityData.productionCost / corpConstants.baseProductProfitMult} />
              </Typography>
            </Tooltip>
          </Box>
          <Box display="flex">
            <Tooltip
              title={
                <Typography>
                  Una estimación de cuánto están dispuestos a pagar los consumidores por este producto. Fijar el precio
                  de venta por encima de esto puede reducir las ventas. Fijarlo por debajo puede aumentar las ventas.
                </Typography>
              }
            >
              <Typography>
                Precio de mercado est.: <Money money={cityData.productionCost} />
              </Typography>
            </Tooltip>
          </Box>
          <Button onClick={() => setDiscontinueOpen(true)}>Descontinuar</Button>
          <DiscontinueProductModal
            product={product}
            rerender={props.rerender}
            open={discontinueOpen}
            onClose={() => setDiscontinueOpen(false)}
          />
        </>
      )}

      {(hasUpgradeDashboard || product.finished) && (
        <>
          <Button onClick={() => setSellOpen(true)}>{sellButtonText}</Button>
          <SellProductModal
            key={`SellProductModal-${division.name}-${city}-${product.name}`}
            product={product}
            div={division}
            city={city}
            open={sellOpen}
            onClose={() => setSellOpen(false)}
          />
          <br />
          <Button onClick={() => setLimitOpen(true)}>{limitProductionButtonText}</Button>
          <LimitProductProductionModal
            product={product}
            city={city}
            open={limitOpen}
            onClose={() => setLimitOpen(false)}
          />
        </>
      )}
    </Paper>
  );
}
