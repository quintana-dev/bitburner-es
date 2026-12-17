import * as React from "react";

import { Order } from "../Order";
import { OrderType, PositionType } from "@enums";

import { formatShares } from "../../ui/formatNumber";
import { Money } from "../../ui/React/Money";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { cancelOrder } from "../StockMarket";

interface IProps {
  order: Order;
}

/** React component for displaying a single order in a stock's order book */
function orderTypeLabel(type: OrderType): string {
  switch (type) {
    case OrderType.LimitBuy:
      return "Orden de compra limitada";
    case OrderType.LimitSell:
      return "Orden de venta limitada";
    case OrderType.StopBuy:
      return "Orden de compra stop";
    case OrderType.StopSell:
      return "Orden de venta stop";
    default:
      return type;
  }
}

export function StockTickerOrder(props: IProps): React.ReactElement {
  function handleCancelOrderClick(): void {
    cancelOrder({ order: props.order });
  }

  const order = props.order;

  const posTxt = order.pos === PositionType.Long ? "Posici?n larga" : "Posici?n corta";
  const txt = (
    <>
      {orderTypeLabel(order.type)} - {posTxt} - {formatShares(order.shares)} @ <Money money={order.price} />
    </>
  );

  return (
    <Box display="flex" alignItems="center">
      <Typography>{txt}</Typography>
      <Button onClick={handleCancelOrderClick}>Cancelar orden</Button>
    </Box>
  );
}
