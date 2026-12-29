import type { Augmentation } from "../../../Augmentation/Augmentation";

import { Player } from "@player";
import { AugmentationName, CityName } from "@enums";

import React, { useState } from "react";
import { CheckBox, CheckBoxOutlineBlank, Construction, Search } from "@mui/icons-material";
import { Box, Button, Container, List, ListItemButton, Paper, TextField, Typography } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";

import { GraftingWork } from "../../../Work/GraftingWork";
import { Augmentations } from "../../../Augmentation/Augmentations";
import { CONSTANTS } from "../../../Constants";
import { hasAugmentationPrereqs } from "../../../Faction/FactionHelpers";
import { PurchaseAugmentationsOrderSetting } from "../../../Settings/SettingEnums";
import { Settings } from "../../../Settings/Settings";
import { Page, Router } from "../../../ui/Router";
import { ConfirmationModal } from "../../../ui/React/ConfirmationModal";
import { Money } from "../../../ui/React/Money";
import { formatNumberNoSuffix } from "../../../ui/formatNumber";
import { convertTimeMsToTimeElapsedString } from "../../../utils/StringHelperFunctions";
import { GraftableAugmentation } from "../GraftableAugmentation";
import { calculateGraftingTimeWithBonus, getGraftingAvailableAugs } from "../GraftingHelpers";
import { useCycleRerender } from "../../../ui/React/hooks";
import type { Result } from "@nsdefs";
import { dialogBoxCreate } from "../../../ui/React/DialogBox";

export const GraftableAugmentations = (): Record<string, GraftableAugmentation> => {
  const gAugs: Record<string, GraftableAugmentation> = {};
  for (const aug of Object.values(Augmentations)) {
    const name = aug.name;
    const graftableAug = new GraftableAugmentation(aug);
    gAugs[name] = graftableAug;
  }
  return gAugs;
};

const canGraft = (aug: GraftableAugmentation): Result => {
  if (Player.city !== CityName.NewTokyo) {
    return { success: false, message: "You must be in New Tokyo to begin grafting an augmentation." };
  }
  if (Player.money < aug.cost) {
    return { success: false, message: "You do not have enough money." };
  }
  if (!hasAugmentationPrereqs(aug.augmentation)) {
    return { success: false, message: "You do not have the pre-requisites augmentations." };
  }
  return { success: true };
};

interface IProps {
  aug: Augmentation;
}

const AugPreReqsChecklist = (props: IProps): React.ReactElement => {
  const aug = props.aug;

  return (
    <Typography color={Settings.theme.money}>
      <b>Requisitos previos:</b>
      <br />
      {aug.prereqs.map((preAug) => (
        <span key={preAug} style={{ display: "flex", alignItems: "center" }}>
          {Player.hasAugmentation(preAug) ? <CheckBox sx={{ mr: 1 }} /> : <CheckBoxOutlineBlank sx={{ mr: 1 }} />}
          {preAug}
        </span>
      ))}
    </Typography>
  );
};

export const GraftingRoot = (): React.ReactElement => {
  const graftableAugmentations = useState(GraftableAugmentations())[0];

  const [selectedAug, setSelectedAug] = useState<AugmentationName | undefined>(getGraftingAvailableAugs()[0]);
  const [graftOpen, setGraftOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const rerender = useCycleRerender();

  const matches = (s1: string, s2: string) => s1.toLowerCase().includes(s2.toLowerCase());
  const getAugsSorted = (): AugmentationName[] => {
    const augs = getGraftingAvailableAugs();
    if (Settings.PurchaseAugmentationsOrder === PurchaseAugmentationsOrderSetting.Cost) {
      augs.sort((a, b) => graftableAugmentations[a].cost - graftableAugmentations[b].cost);
    }
    if (filterText !== "") {
      return augs.filter(
        (aug: AugmentationName) =>
          matches(Augmentations[aug].name, filterText) ||
          matches(Augmentations[aug].info, filterText) ||
          matches(Augmentations[aug].stats, filterText),
      );
    }
    return augs;
  };

  const switchSortOrder = (newOrder: PurchaseAugmentationsOrderSetting): void => {
    Settings.PurchaseAugmentationsOrder = newOrder;
    rerender();
  };

  const selected =
    selectedAug !== undefined
      ? {
          name: selectedAug,
          augmentation: Augmentations[selectedAug],
          checkResult: canGraft(graftableAugmentations[selectedAug]),
        }
      : undefined;

  return (
    <Container disableGutters maxWidth="lg" sx={{ mx: 0 }}>
      <Button onClick={() => Router.back()}>Volver</Button>
      <Typography variant="h4">Laboratorio de Injertos</Typography>
      <Typography>
        Te encuentras en un laboratorio secreto, propiedad de un investigador misterioso.
        <br />
        <br />
        <br />
        El científico explica que ha estado estudiando el injerto de aumentos, el proceso de aplicar aumentos sin
        requerir un reinicio del cuerpo.
        <br />
        <br />
        A través de conexiones legalmente cuestionables, el científico tiene acceso a un vasto conjunto de planos de
        aumentos, incluso diseños privados. Se ofrece a construir e injertarte los aumentos, a cambio de una cuantiosa
        suma de dinero y de que sirvas como conejillo de indias.
        <br />
        <br />
        Cuando se injertan aumentos, los requisitos previos funcionan de la misma manera que siempre. Si un aumento
        tiene requisitos previos, debes comprar, instalar o injertar esos requisitos previos antes de poder injertar el
        aumento.
      </Typography>

      <Box sx={{ my: 3 }}>
        <Paper sx={{ p: 1 }}>
          <Typography variant="h5">Injertar aumentos</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <Button sx={{ width: "100%" }} onClick={() => switchSortOrder(PurchaseAugmentationsOrderSetting.Cost)}>
              Ordenar por coste
            </Button>
            <Button sx={{ width: "100%" }} onClick={() => switchSortOrder(PurchaseAugmentationsOrderSetting.Default)}>
              Ordenar por orden predeterminado
            </Button>
          </Box>
        </Paper>
        {selected ? (
          <Paper sx={{ mb: 1, width: "fit-content", display: "grid", gridTemplateColumns: "1fr 3fr" }}>
            <Box>
              <TextField
                style={{ width: "100%" }}
                value={filterText}
                onChange={(e) => {
                  setFilterText(e.target.value);
                }}
                InputProps={{ startAdornment: <Search /> }}
              />
              <List sx={{ height: 400, overflowY: "scroll", borderRight: `1px solid ${Settings.theme.welllight}` }}>
                {getAugsSorted().map((k, i) => (
                  <ListItemButton key={i + 1} onClick={() => setSelectedAug(k)} selected={selectedAug === k}>
                    <Typography
                      sx={{
                        color: canGraft(graftableAugmentations[k]).success
                          ? Settings.theme.primary
                          : Settings.theme.disabled,
                      }}
                    >
                      {k}
                    </Typography>
                  </ListItemButton>
                ))}
              </List>
            </Box>
            <Box sx={{ m: 1 }}>
              <Typography variant="h6" sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                <Construction sx={{ mr: 1 }} /> {selectedAug}
              </Typography>
              <Tooltip title={selected.checkResult.message}>
                <span>
                  <Button
                    onClick={() => setGraftOpen(true)}
                    sx={{ width: "100%" }}
                    disabled={!selected.checkResult.success}
                  >
                    Injertar aumento (
                    <Typography>
                      <Money money={graftableAugmentations[selected.name].cost} forPurchase={true} />
                    </Typography>
                    )
                  </Button>
                </span>
              </Tooltip>
              <ConfirmationModal
                open={graftOpen}
                onClose={() => setGraftOpen(false)}
                onConfirm={() => {
                  const checkResult = canGraft(graftableAugmentations[selected.name]);
                  if (!checkResult.success) {
                    setGraftOpen(false);
                    dialogBoxCreate(checkResult.message);
                    return;
                  }
                  Player.startWork(
                    new GraftingWork({
                      augmentation: selected.name,
                      singularity: false,
                    }),
                  );
                  Player.startFocusing();
                  Router.toPage(Page.Work);
                }}
                confirmationText={
                  <Typography component="div" paddingBottom="1rem">
                    Cancelar el injerto <b>no</b> guardará el progreso del injerto, y el dinero que gastes <b>no</b> se
                    reembolsará.
                    {!Player.hasAugmentation(AugmentationName.CongruityImplant) &&
                      selectedAug !== AugmentationName.CongruityImplant && (
                        <>
                          <br />
                          <br />
                          Además, injertar un aumento incrementará la potencia del virus Entropía.
                        </>
                      )}
                  </Typography>
                }
              />
              <Box sx={{ maxHeight: 330, overflowY: "scroll" }}>
                <Typography color={Settings.theme.info}>
                  <b>Tiempo para injertar:</b>{" "}
                  {convertTimeMsToTimeElapsedString(
                    calculateGraftingTimeWithBonus(graftableAugmentations[selected.name]),
                  )}
                  {/* Use formula so the displayed creation time is accurate to player bonus */}
                </Typography>

                {selected.augmentation.prereqs.length > 0 && <AugPreReqsChecklist aug={selected.augmentation} />}

                <br />

                <Typography whiteSpace={"pre-wrap"}>
                  {(() => {
                    const info =
                      typeof selected.augmentation.info === "string" ? (
                        <span>{selected.augmentation.info}</span>
                      ) : (
                        selected.augmentation.info
                      );
                    const tooltip = (
                      <>
                        {info}
                        <br />
                        <br />
                        {selected.augmentation.stats}
                      </>
                    );
                    return tooltip;
                  })()}
                </Typography>
              </Box>
            </Box>
          </Paper>
        ) : (
          <Typography>Ya tienes todos los aumentos</Typography>
        )}
      </Box>

      <Box sx={{ my: 3 }}>
        <Typography variant="h5">Virus Entropía</Typography>

        <Paper sx={{ my: 1, p: 1, width: "fit-content" }}>
          <Typography>
            <b>Intensidad de Entropía:</b> {Player.entropy}
            <br />
            <b>Todos los multiplicadores reducidos en:</b>{" "}
            {formatNumberNoSuffix((1 - CONSTANTS.EntropyEffect ** Player.entropy) * 100, 3)}% (multiplicativo)
          </Typography>
        </Paper>

        <Typography>
          Cuando se instalan en un individuo inconsciente, los aumentos son escaneados por el cuerpo al despertar,
          eliminando malware oculto. Sin embargo, los aumentos injertados no ofrecen esta medida de seguridad.
          <br />
          <br />
          Los individuos que probaron el injerto de aumentos han informado síntomas de un virus desconocido, que
          persiste incluso después de un reinicio del cuerpo. Lo han apodado "Entropía". Este virus parece volverse más
          potente con cada aumento injertado...
        </Typography>
      </Box>
    </Container>
  );
};
