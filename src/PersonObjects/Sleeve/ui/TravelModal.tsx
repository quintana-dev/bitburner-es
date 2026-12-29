import React from "react";
import { Button, Typography } from "@mui/material";
import { CityName } from "@enums";
import { Sleeve } from "../Sleeve";
import { CONSTANTS } from "../../../Constants";
import { Money } from "../../../ui/React/Money";
import { WorldMap } from "../../../ui/React/WorldMap";
import { Settings } from "../../../Settings/Settings";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";
import { Modal } from "../../../ui/React/Modal";

interface TravelModalProps {
  open: boolean;
  onClose: () => void;
  sleeve: Sleeve;
  rerender: () => void;
}

export function TravelModal(props: TravelModalProps): React.ReactElement {
  function travel(city: CityName): void {
    if (!props.sleeve.travel(city)) {
      dialogBoxCreate("No tienes dinero suficiente para que esta manga viaje a otra ciudad");
      return;
    }
    props.rerender();
    props.onClose();
  }

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <>
        <Typography>
          Haz que esta manga viaje a una ciudad diferente. Esto afecta a los gimnasios y universidades en los que esta
          manga puede estudiar. Viajar a otra ciudad cuesta{" "}
          <Money money={CONSTANTS.TravelCost} forPurchase={true} />. También establecerá la tarea actual de tu manga
          como inactiva.
        </Typography>
        {Settings.DisableASCIIArt ? (
          Object.values(CityName).map((city) => (
            <Button key={city} onClick={() => travel(city)}>
              {city}
            </Button>
          ))
        ) : (
          <WorldMap currentCity={props.sleeve.city} onTravel={travel} />
        )}
      </>
    </Modal>
  );
}
