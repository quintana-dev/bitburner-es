import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { Player } from "@player";
import React, { useState } from "react";
import { knowAboutBitverse } from "../../BitNode/BitNodeUtils";
import { GangConstants } from "../../Gang/data/Constants";
import { Router } from "../../ui/GameRoot";
import { Modal } from "../../ui/React/Modal";
import { Page } from "../../ui/Router";
import { FactionName } from "../Enums";
import { CreateGangModal } from "./CreateGangModal";
import { Option } from "./Option";

function GangIncompleteCampaign() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Option
        buttonText={"Ejecutar el plan de formación"}
        infoText={
          "La tensión entre nuestra facción y sus rivales ha ido en aumento. El líder planea formar un grupo especializado " +
          "bajo tu mando para fortalecer nuestra posición mejorando nuestra reputación y ampliando nuestros recursos."
        }
        onClick={() => setOpen(true)}
      ></Option>
      <Modal open={open} onClose={() => setOpen(false)}>
        <Typography component="div">
          Cada vez que intentas ejecutar el plan, se interrumpe abruptamente por razones que nadie puede explicar.
          Recibes el mismo mensaje distorsionado cada vez:
          <br />
          <br />
          #@)($*&@__Y0U__^%$#@&*()__HAV3__(&@#*$%(@
          <br />
          ()@#*$%(__N0T__@&$#)@*(__S33N__)(*@#&$)(
          <br />
          @&*($#@&__TH3__#@A&#@*)(@$#@)*
          <br />
          %$#@&()@__TRU1H__()*@#$&()@#$
        </Typography>
      </Modal>
    </>
  );
}

export function GangCampaign({ factionName }: { factionName: FactionName }) {
  const [gangOpen, setGangOpen] = useState(false);

  if (!GangConstants.Names.includes(factionName)) {
    throw new Error(`Cannot create gang with ${factionName}`);
  }
  if (!knowAboutBitverse()) {
    return <GangIncompleteCampaign />;
  }

  const data = {
    enabled: false,
    title: "",
    tooltip: "" as string | React.ReactElement,
    description: "",
  };

  if (Player.gang) {
    if (Player.getGangName() !== factionName) {
      data.enabled = false;
      data.title = "Crear pandilla";
      data.tooltip = "Ya creaste una pandilla con otra facción";
    } else {
      data.enabled = true;
      data.title = "Gestionar pandilla";
      data.description = "Gestiona una pandilla para esta Facción. Las pandillas te darán dinero y reputación de facción";
    }
  } else {
    const checkResult = Player.canAccessGang();
    data.enabled = checkResult.success;
    data.title = "Crear pandilla";
    data.tooltip = !checkResult.success ? checkResult.message : "";
    data.description = "Crea una pandilla para esta Facción. Las pandillas te darán dinero y reputación de facción";
  }

  const manageGang = (): void => {
    // If player already has a gang, just go to the gang UI
    if (Player.inGang()) {
      return Router.toPage(Page.Gang);
    }

    setGangOpen(true);
  };

  return (
    <>
      <Box>
        <Paper sx={{ my: 1, p: 1 }}>
          <Tooltip title={data.tooltip}>
            <span>
              <Button onClick={manageGang} disabled={!data.enabled}>
                {data.title}
              </Button>
            </span>
          </Tooltip>
          <Typography>{data.description}</Typography>
        </Paper>
      </Box>

      <CreateGangModal facName={factionName} open={gangOpen} onClose={() => setGangOpen(false)} />
    </>
  );
}
