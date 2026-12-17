import React from "react";
import { Modal } from "../../ui/React/Modal";
import { Typography, Link, Button } from "@mui/material";

import { CONSTANTS } from "../../Constants";

interface CreditsModalProps {
  open: boolean;
  onClose: () => void;
}

const enclosed = /(\([^)]+\))/gm; //grab all filled () pairs
const recentPatchData = Array.from(new Set(CONSTANTS.LatestUpdate.match(enclosed)));

const isDate = (data: string) => {
  const regex = /^\(last update/gm; //(this) isn't @name, but may be useful
  return regex.test(data);
};
const updateMessage = []; //store last update message, eg (last updated 9/12/23)
if (isDate(recentPatchData[0])) updateMessage.push(recentPatchData[0]);

const handle: string[] = [];
for (let i = 0; i < recentPatchData.length; i++) {
  const atName = /(?:^[(]?(@[^\s),]+)[),]?)/gm; //make an array of only unique @handles
  const whatWeWant = recentPatchData[i].replace(atName, "$1");
  if (isDate(recentPatchData[i]) || !recentPatchData[i].includes("@")) continue;
  if (recentPatchData[i].includes(", ")) {
    //if (@1, @2, ...@n)
    recentPatchData.push(...recentPatchData[i].split(", "));
    continue;
  }
  if (!handle.includes(whatWeWant)) handle.push(whatWeWant);
}

export function CreditsModal(props: CreditsModalProps): React.ReactElement {
  const leadDevs = ["danielyxie", "hydroflame", "Snarling"];

  const currentMaintainers = ["Snarling", "d0sboots"];

  const handles = handle.sort((a, b) => a.localeCompare(b)).join(", ");
  const contributorsURL = `https://github.com/bitburner-official/bitburner-src/graphs/contributors`;
  const contributorsMessage = `Visita GitHub para ver a todos los colaboradores
o para participar tú mismo`;
  const maxEM = Math.floor(contributorsMessage.length / 2);

  return (
    <Modal
      open={props.open}
      onClose={props.onClose}
      sx={{
        textAlign: "center",
      }}
    >
      <Typography alignContent={"start"} variant="h3">
        Bitburner
      </Typography>
      <Typography sx={{ textDecoration: "underline" }}>Código y concepto originales</Typography>
      <Typography>danielyxie</Typography>
      <br />
      <Typography sx={{ textDecoration: "underline" }}>Desarrolladores principales</Typography>
      <Typography style={{ whiteSpace: "pre-wrap" }}>{leadDevs.join("\n")}</Typography>
      <br />
      <Typography sx={{ textDecoration: "underline" }}>Mantenedores actuales</Typography>
      <Typography whiteSpace={"pre-wrap"}>{currentMaintainers.join("\n")}</Typography>
      <br />
      <Typography sx={{ textDecoration: "underline" }}>Colaboradores recientes de parches:</Typography>
      <Typography style={{ whiteSpace: "pre-wrap", maxWidth: maxEM + "rem", textOverflow: "clip" }}>
        {/*rem unit = character px based, dynamic with font. balance contributor overflow vs longest other message*/}
        {/*textoverflow "clip" forces very long @names to stretch a single line, it's silly*/}
        {handles}
      </Typography>
      <br />
      <Typography style={{ whiteSpace: "pre-wrap" }}>
        <Link href={contributorsURL} target="_blank">
          {contributorsMessage}
        </Link>
      </Typography>
      <br />
      <Typography fontSize={"large"}>
        <Button onClick={props.onClose} size="large">
          ¡Gracias por jugar!
        </Button>
      </Typography>
    </Modal>
  );
}
