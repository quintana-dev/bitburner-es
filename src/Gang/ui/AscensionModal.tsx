import React, { useEffect } from "react";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import { GangMember } from "../GangMember";
import { formatPreciseMultiplier, formatRespect } from "../../ui/formatNumber";
import { dialogBoxCreate } from "../../ui/React/DialogBox";
import { Modal } from "../../ui/React/Modal";
import { useGang } from "./Context";
import { useRerender } from "../../ui/React/hooks";
import { Player } from "@player";

type AscensionModalProps = {
  open: boolean;
  onClose: () => void;
  member: GangMember;
  onAscend: () => void;
};

/**
 * React Component for the content of the popup before the player confirms the
 * ascension of a gang member.
 */
export function AscensionModal({ open, onClose, member, onAscend }: AscensionModalProps): React.ReactElement {
  const gang = useGang();
  useRerender(1000);

  //Cleanup if modal is closed for other reasons, ie. ns.gang.ascendMember()
  useEffect(() => onClose, [onClose]);

  function confirm(): void {
    onAscend();
    const res = gang.ascendMember(member);
    dialogBoxCreate(
      <>
        ¡{member.name} ha ascendido!
        <br />
        {res.respect > 0 && (
          <div>
            <br />
            Tu pandilla, {Player.gang?.facName}, perdió {formatRespect(res.respect)} de respeto.
            <br />
          </div>
        )}
        <br />
        {member.name} obtuvo los siguientes multiplicadores de estadísticas por ascender:
        <br />
        <br />
        Hackeo: x{formatPreciseMultiplier(res.hack)}
        <br />
        Fuerza: x{formatPreciseMultiplier(res.str)}
        <br />
        Defensa: x{formatPreciseMultiplier(res.def)}
        <br />
        Destreza: x{formatPreciseMultiplier(res.dex)}
        <br />
        Agilidad: x{formatPreciseMultiplier(res.agi)}
        <br />
        Carisma: x{formatPreciseMultiplier(res.cha)}
        <br />
      </>,
    );
    onClose();
  }

  // const ascendBenefits = props.member.getAscensionResults();
  const preAscend = member.getCurrentAscensionMults();
  const postAscend = member.getAscensionMultsAfterAscend();

  return (
    <Modal open={open} onClose={onClose}>
      <Typography>
        ¿Seguro que quieres ascender a este miembro? Perderá todas sus
        <br />
        mejoras que no sean Aumentos y sus estadísticas volverán a 1.
        <br />
        {member.earnedRespect > 0 && (
          <div>
            <br />
            Además, tu pandilla perderá {formatRespect(member.earnedRespect)} de respeto.
            <br />
          </div>
        )}
        <br />
        A cambio, {member.name} obtendrá el siguiente impulso permanente a sus multiplicadores de estadísticas:
        <br />
        <br />
        Hackeo: x{formatPreciseMultiplier(preAscend.hack)} =&gt; x{formatPreciseMultiplier(postAscend.hack)}
        <br />
        Fuerza: x{formatPreciseMultiplier(preAscend.str)} =&gt; x{formatPreciseMultiplier(postAscend.str)}
        <br />
        Defensa: x{formatPreciseMultiplier(preAscend.def)} =&gt; x{formatPreciseMultiplier(postAscend.def)}
        <br />
        Destreza: x{formatPreciseMultiplier(preAscend.dex)} =&gt; x{formatPreciseMultiplier(postAscend.dex)}
        <br />
        Agilidad: x{formatPreciseMultiplier(preAscend.agi)} =&gt; x{formatPreciseMultiplier(postAscend.agi)}
        <br />
        Carisma: x{formatPreciseMultiplier(preAscend.cha)} =&gt; x{formatPreciseMultiplier(postAscend.cha)}
        <br />
        <br />
      </Typography>
      <Button onClick={confirm}>Ascender</Button>
      <Button onClick={onClose}>Cancelar</Button>
    </Modal>
  );
}
