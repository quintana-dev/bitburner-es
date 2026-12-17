import type { Bladeburner } from "../Bladeburner";

import React from "react";
import { Button, Typography } from "@mui/material";
import { CityName } from "@enums";
import { WorldMap } from "../../ui/React/WorldMap";
import { Modal } from "../../ui/React/Modal";
import { Settings } from "../../Settings/Settings";

interface TravelModalProps {
  bladeburner: Bladeburner;
  open: boolean;
  onClose: () => void;
}

export function TravelModal({ bladeburner, open, onClose }: TravelModalProps): React.ReactElement {
  function travel(city: CityName): void {
    bladeburner.city = city;
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose}>
      <>
        <Typography>
          Viaja a una ciudad diferente para tus actividades de Bladeburner. Esto no cuesta dinero. La ciudad en la que
          estás para tus funciones de Bladeburner no afecta tu ubicación en el juego de ninguna otra manera.
        </Typography>
        {Settings.DisableASCIIArt ? (
          Object.values(CityName).map((city) => (
            <Button key={city} onClick={() => travel(city)}>
              {city}
            </Button>
          ))
        ) : (
          <WorldMap currentCity={bladeburner.city} onTravel={travel} />
        )}
      </>
    </Modal>
  );
}
