import { Box, Button, Paper, Tooltip, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { BladeburnerActionType, FactionWorkType, GymType, SpecialBladeburnerActionTypeForSleeve } from "@enums";
import { CONSTANTS } from "../../../Constants";
import { Player } from "@player";
import { formatPercent, formatInt } from "../../../ui/formatNumber";
import { ProgressBar } from "../../../ui/React/Progress";
import { Sleeve } from "../Sleeve";
import { MoreStatsModal } from "./MoreStatsModal";
import { SleeveAugmentationsModal } from "./SleeveAugmentationsModal";
import { EarningsElement, StatsElement } from "./StatsElement";
import { TaskSelector } from "./TaskSelector";
import { TravelModal } from "./TravelModal";
import { type SleeveWork, SleeveWorkType } from "../Work/Work";
import { getEnumHelper } from "../../../utils/EnumHelper";
import { getRecordEntries } from "../../../Types/Record";

const factionWorkTypeDescriptions = {
  [FactionWorkType.field]: "Trabajo de campo",
  [FactionWorkType.hacking]: "Contratos de hackeo",
  [FactionWorkType.security]: "Trabajo de seguridad",
};

const gymTypeDescriptions: Record<GymType, string> = {
  [GymType.strength]: "Entrenar fuerza",
  [GymType.defense]: "Entrenar defensa",
  [GymType.dexterity]: "Entrenar destreza",
  [GymType.agility]: "Entrenar agilidad",
};

function getWorkDescription(sleeve: Sleeve, progress: number): string {
  const work = sleeve.currentWork;
  if (!work) return "Esta manga está inactiva por ahora.";
  switch (work.type) {
    case SleeveWorkType.COMPANY:
      return `Esta manga está trabajando actualmente en tu empleo en ${work.companyName}`;
    case SleeveWorkType.SUPPORT:
      return "Esta manga te está apoyando actualmente en tus actividades de Bladeburner.";
    case SleeveWorkType.CLASS:
      return `Esta manga está actualmente ${work.isGym() ? "entrenando" : "estudiando"} en ${work.location}`;
    case SleeveWorkType.RECOVERY:
      return "Esta manga está configurada para centrarse en recuperarse del shock. Esto hace que el shock de la manga disminuya más rápido.";
    case SleeveWorkType.SYNCHRO:
      return "Esta manga está configurada para sincronizarse con la conciencia original. Esto hace que la sincronización de la manga aumente.";
    case SleeveWorkType.BLADEBURNER: {
      const bladeburner = Player.bladeburner;
      let estimatedSuccessChance;
      if (bladeburner) {
        const action = bladeburner.getActionFromTypeAndName(work.actionId.type, work.actionId.name);
        if (action) {
          const [minChance, maxChance] = action.getSuccessRange(bladeburner, sleeve);
          estimatedSuccessChance =
            formatPercent(minChance, 1) + (minChance === maxChance ? "" : ` ~ ${formatPercent(maxChance, 1)}`);
        }
      }
      return (
        `Esta manga está intentando realizar ${work.actionId.name}.\n\n` +
        (estimatedSuccessChance ? `Probabilidad de éxito estimada: ${estimatedSuccessChance}\n\n` : "") +
        `Tareas completadas: ${formatInt(work.tasksCompleted)}\n \n` +
        `Progreso: ${formatPercent(progress)}`
      );
    }
    case SleeveWorkType.CRIME: {
      const crime = work.getCrime();
      return (
        `Esta manga está intentando ${crime.workName} (probabilidad de éxito: ${formatPercent(
          crime.successRate(sleeve),
        )}).\n\nTareas completadas: ${formatInt(work.tasksCompleted)} 
		\n` + `Progreso: ${formatPercent(progress)}`
      );
    }
    case SleeveWorkType.FACTION: {
      return `Esta manga está realizando actualmente ${factionWorkTypeDescriptions[work.factionWorkType]} para ${
        work.factionName
      }.`;
    }
    case SleeveWorkType.INFILTRATE:
      return (
        "Esta manga está intentando infiltrarse en comunidades de synthoids para generar contratos y operaciones adicionales.\nEsta actividad es menos eficiente cuantas más mangas se le asignen.\n\n" +
        `Progreso: ${formatPercent(progress)}`
      );
  }
}

function calculateABC(work: SleeveWork | null): [string, string, string] {
  if (work === null) {
    return ["Inactiva", "------", "------"];
  }
  switch (work.type) {
    case SleeveWorkType.COMPANY:
      return ["Trabajar para una empresa", work.companyName, "------"];
    case SleeveWorkType.FACTION: {
      return ["Trabajar para una facción", work.factionName, factionWorkTypeDescriptions[work.factionWorkType]];
    }
    case SleeveWorkType.BLADEBURNER:
      if (work.actionId.type === BladeburnerActionType.Contract) {
        return [
          "Realizar acciones de Bladeburner",
          SpecialBladeburnerActionTypeForSleeve.TakeOnContracts,
          work.actionId.name,
        ];
      }
      return ["Realizar acciones de Bladeburner", work.actionId.name, "------"];
    case SleeveWorkType.CLASS: {
      if (!work.isGym()) {
        return ["Tomar un curso universitario", work.classType, work.location];
      }
      return ["Entrenar en el gimnasio", gymTypeDescriptions[work.classType as GymType], work.location];
    }
    case SleeveWorkType.CRIME:
      return ["Cometer un crimen", getEnumHelper("CrimeType").getMember(work.crimeType, { alwaysMatch: true }), "------"];
    case SleeveWorkType.SUPPORT:
      return ["Realizar acciones de Bladeburner", SpecialBladeburnerActionTypeForSleeve.SupportMainSleeve, "------"];
    case SleeveWorkType.INFILTRATE:
      return ["Realizar acciones de Bladeburner", SpecialBladeburnerActionTypeForSleeve.InfiltrateSynthoids, "------"];
    case SleeveWorkType.RECOVERY:
      return ["Recuperación del shock", "------", "------"];
    case SleeveWorkType.SYNCHRO:
      return ["Sincronizar", "------", "------"];
  }
}

interface SleeveElemProps {
  sleeve: Sleeve;
  rerender: () => void;
}
export function SleeveElem(props: SleeveElemProps): React.ReactElement {
  const [statsOpen, setStatsOpen] = useState(false);
  const [travelOpen, setTravelOpen] = useState(false);
  const [augmentationsOpen, setAugmentationsOpen] = useState(false);

  /**
   * "abc" contains values of 3 dropdown inputs. It will be set when:
   * - The player selects a task and its options.
   * - The sleeve's current task is set by non-UI things (e.g., NS API).
   */
  const [abc, setABC] = useState(calculateABC(props.sleeve.currentWork));

  /**
   * Update abc if the sleeve's current task is set by non-UI things.
   */
  useEffect(() => {
    setABC(calculateABC(props.sleeve.currentWork));
  }, [props.sleeve.currentWork]);

  function setTask(): void {
    switch (abc[0]) {
      case "Inactiva":
        props.sleeve.stopWork();
        break;
      case "Trabajar para una empresa":
        if (getEnumHelper("CompanyName").isMember(abc[1])) {
          props.sleeve.workForCompany(abc[1]);
        } else {
          console.error(`Invalid company name in setSleeveTask: ${abc[1]}`);
        }
        break;
      case "Trabajar para una facción":
        if (getEnumHelper("FactionName").isMember(abc[1])) {
          for (const [factionWorkType, description] of getRecordEntries(factionWorkTypeDescriptions)) {
            if (description === abc[2]) {
              props.sleeve.workForFaction(abc[1], factionWorkType);
              break;
            }
          }
        } else {
          console.error(`Invalid faction name in setSleeveTask: ${abc[1]}`);
        }
        break;
      case "Cometer un crimen":
        if (getEnumHelper("CrimeType").isMember(abc[1])) {
          props.sleeve.commitCrime(abc[1]);
        }
        break;
      case "Tomar un curso universitario":
        if (getEnumHelper("UniversityClassType").isMember(abc[1])) {
          props.sleeve.takeUniversityCourse(abc[2], abc[1]);
        }
        break;
      case "Entrenar en el gimnasio":
        for (const [gymType, description] of getRecordEntries(gymTypeDescriptions)) {
          if (description === abc[1]) {
            props.sleeve.workoutAtGym(abc[2], gymType);
            break;
          }
        }
        break;
      case "Realizar acciones de Bladeburner":
        props.sleeve.bladeburner(abc[1], abc[2]);
        break;
      case "Recuperación del shock":
        props.sleeve.shockRecovery();
        break;
      case "Sincronizar":
        props.sleeve.synchronize();
        break;
      default:
        console.error(`Invalid/Unrecognized taskValue in setSleeveTask(): ${abc[0]}`);
    }
    props.rerender();
  }
  let progress = 0;
  let percentBar = <></>;
  const work = props.sleeve.currentWork;
  if (work) {
    switch (work.type) {
      case SleeveWorkType.BLADEBURNER:
      case SleeveWorkType.CRIME:
      case SleeveWorkType.INFILTRATE:
        progress = work.cyclesWorked / work.cyclesNeeded(props.sleeve);
        percentBar = <ProgressBar variant="determinate" value={progress * 100} color="primary" />;
    }
  }
  const desc = getWorkDescription(props.sleeve, progress);
  const checkingPreconditionsResult = props.sleeve.checkPreconditionsOfPurchasingAugmentations();
  return (
    <>
      <Paper sx={{ p: 1, display: "grid", gridTemplateColumns: "1fr 1fr", width: "auto", gap: 1 }}>
        <span>
          <StatsElement sleeve={props.sleeve} />
          <Box display="grid" sx={{ gridTemplateColumns: "1fr 1fr", width: "100%" }}>
            <Button onClick={() => setStatsOpen(true)}>Más estadísticas</Button>
            <Tooltip title={Player.money < CONSTANTS.TravelCost ? <Typography>Fondos insuficientes</Typography> : ""}>
              <span>
                <Button
                  onClick={() => setTravelOpen(true)}
                  disabled={Player.money < CONSTANTS.TravelCost}
                  sx={{ width: "100%", height: "100%" }}
                >
                  Viajar
                </Button>
              </span>
            </Tooltip>
            <Tooltip
              title={
                !checkingPreconditionsResult.success && <Typography>{checkingPreconditionsResult.message}</Typography>
              }
            >
              <span>
                <Button
                  onClick={() => setAugmentationsOpen(true)}
                  disabled={!checkingPreconditionsResult.success}
                  sx={{ width: "100%", height: "100%" }}
                >
                  Gestionar aumentos
                </Button>
              </span>
            </Tooltip>
          </Box>
        </span>
        <span>
          <EarningsElement sleeve={props.sleeve} />
          <TaskSelector sleeve={props.sleeve} abc={abc} setABC={setABC} />
          <Button onClick={setTask} sx={{ width: "100%" }}>
            Establecer tarea
          </Button>
          <Typography whiteSpace={"pre-wrap"}>{desc}</Typography>
          {percentBar}
        </span>
      </Paper>
      <MoreStatsModal open={statsOpen} onClose={() => setStatsOpen(false)} sleeve={props.sleeve} />
      <TravelModal
        open={travelOpen}
        onClose={() => setTravelOpen(false)}
        sleeve={props.sleeve}
        rerender={props.rerender}
      />
      <SleeveAugmentationsModal
        open={augmentationsOpen}
        onClose={() => setAugmentationsOpen(false)}
        sleeve={props.sleeve}
      />
    </>
  );
}
