import { Container, Typography, Paper } from "@mui/material";
import React from "react";
import { PurchasableAugmentations } from "../../../Augmentation/ui/PurchasableAugmentations";
import { Modal } from "../../../ui/React/Modal";
import { Sleeve } from "../Sleeve";
import { useRerender } from "../../../ui/React/hooks";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";

interface IProps {
  open: boolean;
  onClose: () => void;
  sleeve: Sleeve;
}

export function SleeveAugmentationsModal(props: IProps): React.ReactElement {
  const rerender = useRerender(150);

  // Array of all owned Augmentations. Names only
  const ownedAugNames = props.sleeve.augmentations.map((e) => e.name);

  // You can only purchase Augmentations that are actually available from
  // your factions. I.e. you must be in a faction that has the Augmentation
  // and you must also have enough rep in that faction in order to purchase it.
  const availableAugs = props.sleeve.findPurchasableAugs();

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <Container component={Paper} disableGutters maxWidth="lg" sx={{ mx: 0, mb: 1, p: 1 }}>
        <Typography>
          Puedes comprar aumentos para tus Mangas. Estos aumentos tienen el mismo efecto que tendrían para ti.
          Solo puedes comprar aumentos que hayas desbloqueado mediante facciones. Si un aumento es inútil para las
          Mangas, no estará disponible. Las mangas pueden instalar un aumento sin sus requisitos previos.
          <br />
          <br />
          Al comprar un aumento para una Manga, se instala de inmediato. Esto significa que la manga perderá
          inmediatamente toda su experiencia en estadísticas.
          <br />
          <br />
          Los aumentos aparecerán abajo a medida que estén disponibles.
        </Typography>
      </Container>
      <PurchasableAugmentations
        augNames={availableAugs.map((aug) => aug.name)}
        ownedAugNames={ownedAugNames}
        canPurchase={(aug) => {
          return props.sleeve.canPurchaseAugmentation(aug).success;
        }}
        purchaseAugmentation={(aug) => {
          const result = props.sleeve.purchaseAugmentation(aug);
          if (!result.success) {
            dialogBoxCreate(result.message);
            return;
          }
          rerender();
        }}
        rerender={rerender}
        sleeveAugs
      />
    </Modal>
  );
}
