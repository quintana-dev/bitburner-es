/**
 * React Component for the text on a stock ticker that display's information
 * about the player's position in that stock
 */
import * as React from "react";

import { Stock } from "../Stock";

import { Player } from "@player";
import { formatPercent, formatShares } from "../../ui/formatNumber";
import { Money } from "../../ui/React/Money";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";

interface IProps {
  stock: Stock;
}

function LongPosition(props: IProps): React.ReactElement {
  const stock = props.stock;

  // Calculate total returns
  const totalCost = stock.playerShares * stock.playerAvgPx;
  const gains = (stock.getBidPrice() - stock.playerAvgPx) * stock.playerShares;
  let percentageGains = gains / totalCost;
  if (isNaN(percentageGains)) {
    percentageGains = 0;
  }

  return (
    <>
      <Box display="flex">
        <Tooltip
          title={
            <Typography>
              Las acciones en posici?n larga aumentar?n de valor si el precio de la acci?n correspondiente sube
            </Typography>
          }
        >
          <Typography variant="h5" color="primary">
            Posici?n larga:
          </Typography>
        </Tooltip>
      </Box>
      <Typography>Acciones: {formatShares(stock.playerShares)}</Typography>
      <Typography>
        Precio promedio: <Money money={stock.playerAvgPx} /> (Coste total: <Money money={totalCost} />)
      </Typography>
      <Typography>
        Ganancia: <Money money={gains} /> ({formatPercent(percentageGains)})
      </Typography>
    </>
  );
}

function ShortPosition(props: IProps): React.ReactElement {
  const stock = props.stock;

  // Calculate total returns
  const totalCost = stock.playerShortShares * stock.playerAvgShortPx;
  const gains = (stock.playerAvgShortPx - stock.getAskPrice()) * stock.playerShortShares;
  let percentageGains = gains / totalCost;
  if (isNaN(percentageGains)) {
    percentageGains = 0;
  }

  if (Player.bitNodeN === 8 || Player.activeSourceFileLvl(8) >= 2) {
    return (
      <>
        <Box display="flex">
          <Tooltip
            title={
              <Typography>
                Las acciones en posici?n corta aumentar?n de valor si el precio de la acci?n correspondiente baja
              </Typography>
            }
          >
            <Typography variant="h5" color="primary">
              Posici?n corta:
            </Typography>
          </Tooltip>
        </Box>

        <Typography>Acciones: {formatShares(stock.playerShortShares)}</Typography>
        <Typography>
          Precio promedio: <Money money={stock.playerAvgShortPx} /> (Coste total: <Money money={totalCost} />)
        </Typography>
        <Typography>
          Ganancia: <Money money={gains} /> ({formatPercent(percentageGains)})
        </Typography>
      </>
    );
  } else {
    return <></>;
  }
}

export function StockTickerPositionText(props: IProps): React.ReactElement {
  const stock = props.stock;

  return (
    <>
      <Typography>Acciones m?ximas: {formatShares(stock.maxShares)}</Typography>
      <Typography>
        Precio Ask: <Money money={stock.getAskPrice()} />
      </Typography>
      <br />
      <Typography>
        Precio Bid: <Money money={stock.getBidPrice()} />
      </Typography>
      <LongPosition {...props} />
      <ShortPosition {...props} />
    </>
  );
}
