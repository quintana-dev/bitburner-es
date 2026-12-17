import { Button, Typography } from "@mui/material";
import React, { useState } from "react";
import { Modal } from "../ui/React/Modal";
import { DocumentationLink } from "../ui/React/DocumentationLink";

let v2ModalOpen = false;

export const openV2Modal = (): void => {
  v2ModalOpen = true;
};

export const V2Modal = (): React.ReactElement => {
  const [open, setOpen] = useState(v2ModalOpen);
  return (
    <Modal open={open} onClose={() => undefined}>
      <Typography>AVISO SOBRE CAMBIOS INCOMPATIBLES EN V2</Typography>
      <Typography>
        Se agregó un archivo a tu computadora local llamado V2_0_0_API_BREAK.txt y se recomienda encarecidamente que lo
        revises. Explica dónde ocurrieron la mayoría de los cambios incompatibles de la API.
      </Typography>{" "}
      <Typography>
        También deberías revisar{" "}
        <DocumentationLink page="migrations/v2.md">la guía de migración</DocumentationLink> así como{" "}
        <DocumentationLink page="changelog.md">el registro de cambios</DocumentationLink>.
      </Typography>
      <Button onClick={() => setOpen(false)}>Entendido</Button>
    </Modal>
  );
};
