import React, { useState } from "react";

import { Box, Typography, Button, Container } from "@mui/material";

import { Player } from "@player";

import { SleeveElem } from "./SleeveElem";
import { FAQModal } from "./FAQModal";
import { useCycleRerender } from "../../../ui/React/hooks";
import { Settings } from "../../../Settings/Settings";

export function SleeveRoot(): React.ReactElement {
  const [FAQOpen, setFAQOpen] = useState(false);
  const rerender = useCycleRerender();

  return (
    <>
      <Container disableGutters maxWidth="md" sx={{ mx: 0 }}>
        <Typography variant="h4">Mangas</Typography>
        <Typography>
          Las Mangas Duplicadas son Synthoids MK-V (androides sintéticos) en los que se ha copiado tu conciencia. En
          otras palabras, estos Synthoids contienen un duplicado perfecto de tu mente.
          <br />
          <br />
          Las mangas se pueden usar para realizar distintas tareas simultáneamente.
          <br />
          <br />
        </Typography>
        {Player.bitNodeOptions.disableSleeveExpAndAugmentation && (
          <Typography color={Settings.theme.warning}>
            Has activado la opción "Desactivar experiencia y aumentos de las Mangas". Tus mangas no ganarán experiencia
            y no podrán instalar aumentos.
            <br />
            <br />
          </Typography>
        )}
      </Container>

      <Button onClick={() => setFAQOpen(true)}>FAQ</Button>
      <Box display="grid" sx={{ gridTemplateColumns: "repeat(2, 1fr)", mt: 1 }}>
        {Player.sleeves.map((sleeve, i) => (
          <SleeveElem key={i} rerender={rerender} sleeve={sleeve} />
        ))}
      </Box>
      <FAQModal open={FAQOpen} onClose={() => setFAQOpen(false)} />
    </>
  );
}
