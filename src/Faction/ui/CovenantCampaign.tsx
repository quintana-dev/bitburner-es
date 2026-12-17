import Typography from "@mui/material/Typography";
import { Player } from "@player";
import React, { useState } from "react";
import { CovenantPurchasesRoot } from "../../PersonObjects/Sleeve/ui/CovenantPurchasesRoot";
import { Modal } from "../../ui/React/Modal";
import { Option } from "./Option";
import { knowAboutBitverse } from "../../BitNode/BitNodeUtils";

function CovenantIncompleteCampaign() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Option
        buttonText={"Investigar"}
        infoText={"El comienzo de la verdadera inmortalidad"}
        onClick={() => setOpen(true)}
      ></Option>
      <Modal open={open} onClose={() => setOpen(false)}>
        <Typography component="div">
          Hiciste todo lo posible por ayudar al equipo de investigación, pero esta investigación no avanza.
          <br />
          <br />
          {knowAboutBitverse() ? (
            "¿Quizás esta investigación solo pueda completarse en el BitNode 10?"
          ) : (
            <>
              Los datos de la investigación siempre se corrompen aleatoriamente por razones desconocidas, y se te envía un
              mensaje extraño cada vez que sucede:
              <br />
              <br />
              #@)($*&@__Y0U__^%$#@&*()__HAV3__(&@#*$%(@
              <br />
              ()@#*$%(__N0T__@&$#)@*(__S33N__)(*@#&$)(
              <br />
              @&*($#@&__TH3__#@A&#@*)(@$#@)*
              <br />
              %$#@&()@__TRU1H__()*@#$&()@#$
            </>
          )}
        </Typography>
      </Modal>
    </>
  );
}

export function CovenantCampaign() {
  const [open, setOpen] = useState(false);

  if (Player.bitNodeN !== 10) {
    return <CovenantIncompleteCampaign />;
  }

  return (
    <>
      <Option
        buttonText={"Comprar y mejorar mangas duplicadas"}
        infoText={"Compra mangas duplicadas y mejoras. ¡Estas son permanentes!"}
        onClick={() => setOpen(true)}
      ></Option>
      <CovenantPurchasesRoot open={open} onClose={() => setOpen(false)} />
    </>
  );
}
