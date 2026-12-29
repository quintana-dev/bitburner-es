import React from "react";
import {
  Box,
  Collapse,
  ListItemButton,
  ListItemText,
  Paper,
  Table,
  TableBody,
  Tooltip,
  Typography,
} from "@mui/material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

import { Player } from "@player";
import { SpecialServers } from "../../Server/data/SpecialServers";
import { Settings } from "../../Settings/Settings";
import { StatsRow } from "../../ui/React/StatsRow";
import { defaultMultipliers, getBitNodeMultipliers } from "../BitNode";
import { BitNodeMultipliers } from "../BitNodeMultipliers";
import { PartialRecord, getRecordEntries } from "../../Types/Record";
import { canAccessBitNodeFeature, getBitNodeLevel } from "../BitNodeUtils";

interface IProps {
  n: number;
  level?: number;
  hideMultsIfCannotAccessFeature: boolean;
}

export function BitNodeMultiplierDescription({ n, level, hideMultsIfCannotAccessFeature }: IProps): React.ReactElement {
  const [open, setOpen] = React.useState(false);
  if (n === 1) {
    return <></>;
  }

  return (
    <Box component={Paper} sx={{ mt: 1, p: 1 }}>
      <ListItemButton disableGutters onClick={() => setOpen((old) => !old)} sx={{ padding: "4px 8px" }}>
        <ListItemText primary={<Typography variant="h6">Multiplicadores de BitNode</Typography>} />
        {open ? <ExpandLess color="primary" /> : <ExpandMore color="primary" />}
      </ListItemButton>
      <Collapse in={open}>
        <BitNodeMultipliersDisplay
          n={n}
          level={level}
          hideMultsIfCannotAccessFeature={hideMultsIfCannotAccessFeature}
        />
      </Collapse>
    </Box>
  );
}

export const BitNodeMultipliersDisplay = ({ n, level, hideMultsIfCannotAccessFeature }: IProps): React.ReactElement => {
  // If a level argument has been provided, use that as the multiplier level
  // If not, then we have to assume that we want the next level up from the
  // current node's source file, so we get the min of that, the SF's max level,
  // or if it's BN12, ∞
  const mults = getBitNodeMultipliers(n, level ?? getBitNodeLevel(n));

  return (
    <Box sx={{ columnCount: 2, columnGap: 1, mb: n === 1 ? 0 : -2 }}>
      <GeneralMults n={n} mults={mults} />
      <SkillMults n={n} mults={mults} />
      <FactionMults n={n} mults={mults} />
      <AugmentationMults n={n} mults={mults} />
      <HackingMults n={n} mults={mults} />
      <CloudServersMults n={n} mults={mults} />
      <StockMults n={n} mults={mults} />
      <CrimeMults n={n} mults={mults} />
      <DarknetMults n={n} mults={mults} />
      <InfiltrationMults n={n} mults={mults} />
      <CompanyMults n={n} mults={mults} />
      <GangMults n={n} mults={mults} hideMultsIfCannotAccessFeature={hideMultsIfCannotAccessFeature} />
      <CorporationMults n={n} mults={mults} hideMultsIfCannotAccessFeature={hideMultsIfCannotAccessFeature} />
      <BladeburnerMults n={n} mults={mults} hideMultsIfCannotAccessFeature={hideMultsIfCannotAccessFeature} />
      <StanekMults n={n} mults={mults} hideMultsIfCannotAccessFeature={hideMultsIfCannotAccessFeature} />
      <GoMults n={n} mults={mults} />
    </Box>
  );
};

type IBNMultRows = PartialRecord<
  keyof BitNodeMultipliers,
  {
    name: string;
    content?: string;
    color?: string;
    tooltipText?: string;
  }
>;

interface IBNMultTableProps {
  sectionName: string;
  rowData: IBNMultRows;
  mults: BitNodeMultipliers;
}

const BNMultTable = (props: IBNMultTableProps): React.ReactElement => {
  const rowsArray = getRecordEntries(props.rowData)
    .filter(([key]) => props.mults[key] !== defaultMultipliers[key])
    .map(([key, value]) => {
      const name = value.tooltipText ? (
        <Tooltip title={<span>{value.tooltipText}</span>}>
          <span>
            {value.name}
            <sup>(*)</sup>
          </span>
        </Tooltip>
      ) : (
        value.name
      );
      return (
        <StatsRow
          key={`${props.sectionName}-${value.name}`}
          name={name}
          data={{ content: value.content ?? `${(props.mults[key] * 100).toFixed(3)}%` }}
          color={value.color ?? Settings.theme.primary}
        />
      );
    });

  return rowsArray.length > 0 ? (
    <span style={{ display: "inline-block", width: "100%", marginBottom: "16px" }}>
      <Typography variant="h6">{props.sectionName}</Typography>
      <Table>
        <TableBody>{rowsArray}</TableBody>
      </Table>
    </span>
  ) : (
    <></>
  );
};

interface IMultsProps {
  n: number;
  mults: BitNodeMultipliers;
}

interface IEndGameMultsProps extends IMultsProps {
  hideMultsIfCannotAccessFeature: boolean;
}

function GeneralMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    WorldDaemonDifficulty: { name: `Dificultad de ${SpecialServers.WorldDaemon}` },
    DaedalusAugsRequirement: {
      name: "Requisito de aumentos de Daedalus",
      content: String(mults.DaedalusAugsRequirement),
    },
    HacknetNodeMoney: { name: "Producción de Hacknet" },
    CodingContractMoney: { name: "Recompensa de contratos de programación" },
    ClassGymExpGain: { name: "Experiencia de clases/gimnasio" },
  };

  return <BNMultTable sectionName="General" rowData={rows} mults={mults} />;
}

function AugmentationMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    AugmentationMoneyCost: { name: "Coste en dinero" },
    AugmentationRepCost: {
      name: "Coste en reputación",
      color: Settings.theme.rep,
    },
  };

  return <BNMultTable sectionName="Aumentos" rowData={rows} mults={mults} />;
}

function CompanyMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    CompanyWorkMoney: {
      name: "Dinero por trabajo",
      color: Settings.theme.money,
    },
    CompanyWorkRepGain: {
      name: "Reputación por trabajo",
      color: Settings.theme.rep,
    },
    CompanyWorkExpGain: { name: "Experiencia por trabajo" },
  };

  return <BNMultTable sectionName="Empresa" rowData={rows} mults={mults} />;
}

function StockMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    FourSigmaMarketDataCost: { name: "Coste de datos de mercado" },
    FourSigmaMarketDataApiCost: { name: "Coste de la API de datos de mercado" },
  };

  return <BNMultTable sectionName="Mercado de valores" rowData={rows} mults={mults} />;
}

function FactionMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    FavorToDonateToFaction: { name: "Favor al donar" },
    FactionWorkRepGain: {
      name: "Reputación por trabajo",
      color: Settings.theme.rep,
    },
    FactionWorkExpGain: { name: "Experiencia por trabajo" },
    FactionPassiveRepGain: {
      name: "Reputación pasiva",
      color: Settings.theme.rep,
    },
  };

  return <BNMultTable sectionName="Facción" rowData={rows} mults={mults} />;
}

function CrimeMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    CrimeExpGain: {
      name: "Experiencia por crimen",
    },
    CrimeMoney: {
      name: "Dinero por crimen",
      color: Settings.theme.money,
    },
    CrimeSuccessRate: {
      name: "Probabilidad de éxito en crímenes",
    },
  };

  return <BNMultTable sectionName="Crimen" rowData={rows} mults={mults} />;
}

function DarknetMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    DarknetMoneyMultiplier: {
      name: "Dinero de la Darknet",
      color: Settings.theme.money,
    },
  };

  return <BNMultTable sectionName="Darknet" rowData={rows} mults={mults} />;
}

function SkillMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    HackingLevelMultiplier: {
      name: "Nivel de hackeo",
      color: Settings.theme.hack,
    },
    StrengthLevelMultiplier: {
      name: "Nivel de fuerza",
      color: Settings.theme.combat,
    },
    DefenseLevelMultiplier: {
      name: "Nivel de defensa",
      color: Settings.theme.combat,
    },
    DexterityLevelMultiplier: {
      name: "Nivel de destreza",
      color: Settings.theme.combat,
    },
    AgilityLevelMultiplier: {
      name: "Nivel de agilidad",
      color: Settings.theme.combat,
    },
    CharismaLevelMultiplier: {
      name: "Nivel de carisma",
      color: Settings.theme.cha,
    },
  };

  return <BNMultTable sectionName="Habilidades" rowData={rows} mults={mults} />;
}

function HackingMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    HackExpGain: {
      name: "Experiencia de hackeo",
      color: Settings.theme.hack,
    },
    HackingSpeedMultiplier: {
      name: "Velocidad de hackeo",
      color: Settings.theme.hack,
    },
    ServerGrowthRate: { name: "Tasa de crecimiento de servidores" },
    ServerMaxMoney: { name: "Dinero máximo de servidores", color: Settings.theme.money },
    ServerStartingMoney: { name: "Dinero inicial de servidores", color: Settings.theme.money },
    ServerStartingSecurity: { name: "Seguridad inicial de servidores" },
    ServerWeakenRate: { name: "Tasa de debilitamiento de servidores" },
    ManualHackMoney: {
      name: "Dinero obtenido por hackeo manual",
      color: Settings.theme.money,
      tooltipText: `Influye en cuánto dinero gana realmente el jugador cuando hackea un servidor desde la terminal. Es distinto de "Dinero robado al hackear". Cuando el jugador hackea un servidor desde la terminal, la cantidad de dinero de ese servidor se reduce, pero no gana esa misma cantidad.`,
    },
    ScriptHackMoney: {
      name: "Dinero robado al hackear",
      color: Settings.theme.money,
      tooltipText: "Influye en cuánto dinero se roba de un servidor cuando el jugador realiza un hackeo contra él.",
    },
    ScriptHackMoneyGain: {
      name: "Dinero obtenido por hackeo con script",
      color: Settings.theme.money,
      tooltipText: `Influye en cuánto dinero gana realmente el jugador cuando un script hackea un servidor. Es distinto de "Dinero robado al hackear". Cuando un script hackea un servidor, la cantidad de dinero de ese servidor se reduce, pero el jugador no gana esa misma cantidad.`,
    },
  };

  return <BNMultTable sectionName="Hackeo" rowData={rows} mults={mults} />;
}

function CloudServersMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    CloudServerCost: {
      name: "Coste base",
      content: mults.CloudServerCost.toFixed(3),
    },
    CloudServerSoftcap: {
      name: "Coste del límite",
      content: mults.CloudServerSoftcap.toFixed(3),
    },
    CloudServerLimit: { name: "Límite de servidores" },
    CloudServerMaxRam: { name: "RAM máxima" },
    HomeComputerRamCost: { name: "Coste de RAM local" },
  };

  return <BNMultTable sectionName="Servidores en la nube" rowData={rows} mults={mults} />;
}

function InfiltrationMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    InfiltrationMoney: {
      name: "Dinero por infiltración",
      color: Settings.theme.money,
    },
    InfiltrationRep: {
      name: "Reputación por infiltración",
      color: Settings.theme.rep,
    },
  };

  return <BNMultTable sectionName="Infiltración" rowData={rows} mults={mults} />;
}

function BladeburnerMults({ mults, hideMultsIfCannotAccessFeature }: IEndGameMultsProps): React.ReactElement {
  if (!Player.canAccessBladeburner() && hideMultsIfCannotAccessFeature) {
    return <></>;
  }

  if (mults.BladeburnerRank === 0) {
    const rows: IBNMultRows = {
      BladeburnerRank: { name: "Desactivado", content: "" },
    };

    return <BNMultTable sectionName="Bladeburner" rowData={rows} mults={mults} />;
  }

  const rows: IBNMultRows = {
    BladeburnerRank: { name: "Ganancia de rango" },
    BladeburnerSkillCost: { name: "Coste de habilidades" },
  };

  return <BNMultTable sectionName="Bladeburner" rowData={rows} mults={mults} />;
}

function StanekMults({ mults, hideMultsIfCannotAccessFeature }: IEndGameMultsProps): React.ReactElement {
  if (!Player.canAccessCotMG() && hideMultsIfCannotAccessFeature) {
    return <></>;
  }

  const extraSize = mults.StaneksGiftExtraSize.toFixed(5);
  const rows: IBNMultRows = {
    StaneksGiftPowerMultiplier: { name: "Poder del Regalo" },
    StaneksGiftExtraSize: {
      name: "Modificador de tamaño base",
      content: `${mults.StaneksGiftExtraSize > defaultMultipliers.StaneksGiftExtraSize ? `+${extraSize}` : extraSize}`,
    },
  };

  return <BNMultTable sectionName="Regalo de Stanek" rowData={rows} mults={mults} />;
}

function GangMults({ mults, hideMultsIfCannotAccessFeature }: IEndGameMultsProps): React.ReactElement {
  if (!canAccessBitNodeFeature(2) && hideMultsIfCannotAccessFeature) {
    return <></>;
  }

  const rows: IBNMultRows = {
    GangSoftcap: {
      name: "Límite de la pandilla",
      content: mults.GangSoftcap.toFixed(3),
    },
    GangUniqueAugs: { name: "Aumentos únicos" },
  };

  return <BNMultTable sectionName="Pandilla" rowData={rows} mults={mults} />;
}

function CorporationMults({ mults, hideMultsIfCannotAccessFeature }: IEndGameMultsProps): React.ReactElement {
  if (!Player.canAccessCorporation() && hideMultsIfCannotAccessFeature) {
    return <></>;
  }

  if (mults.CorporationSoftcap < 0.15) {
    const rows: IBNMultRows = {
      CorporationSoftcap: {
        name: "Desactivado",
        content: "",
      },
    };

    return <BNMultTable sectionName="Corporación" rowData={rows} mults={mults} />;
  }

  const rows: IBNMultRows = {
    CorporationSoftcap: {
      name: "Límite de la corporación",
      content: mults.CorporationSoftcap.toFixed(3),
    },
    CorporationValuation: { name: "Valoración" },
    CorporationDivisions: { name: "Límite de divisiones" },
  };

  return <BNMultTable sectionName="Corporación" rowData={rows} mults={mults} />;
}

function GoMults({ mults }: IMultsProps): React.ReactElement {
  const rows: IBNMultRows = {
    GoPower: { name: "Bonificación de Poder de Nodos IPvGO" },
  };

  return <BNMultTable sectionName="Toma de subredes IPvGO" rowData={rows} mults={mults} />;
}
