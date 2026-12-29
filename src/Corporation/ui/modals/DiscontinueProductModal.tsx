import React from "react";

import { Product } from "../../Product";
import { Modal } from "../../../ui/React/Modal";
import { useDivision } from "../Context";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

interface IProps {
  open: boolean;
  onClose: () => void;
  product: Product;
  rerender: () => void;
}

// Create a popup that lets the player discontinue a product
export function DiscontinueProductModal(props: IProps): React.ReactElement {
  const division = useDivision();
  function discontinue(): void {
    division.discontinueProduct(props.product.name);
    props.onClose();
    props.rerender();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Typography>
        ¿Estás seguro de que quieres hacer esto? Descontinuar un producto lo elimina completa y permanentemente. Ya no
        producirás este producto y todo su inventario existente se eliminará y quedará sin vender
      </Typography>
      <Button onClick={discontinue}>Descontinuar</Button>
    </Modal>
  );
}
