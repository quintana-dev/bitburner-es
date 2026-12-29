// React Component for displaying an Division's overview information
// (top-left panel in the Division UI)
import React, { useState } from "react";

import { IndustryType } from "@enums";
import { hireAdVert } from "../Actions";
import { formatBigNumber, formatCorpMultiplier } from "../../ui/formatNumber";
import { createProgressBarText } from "../../utils/helpers/createProgressBarText";
import { MakeProductModal } from "./modals/MakeProductModal";
import { ResearchModal } from "./modals/ResearchModal";
import { Money } from "../../ui/React/Money";
import { MoneyRate } from "../../ui/React/MoneyRate";
import { StatsTable } from "../../ui/React/StatsTable";
import { StaticModal } from "../../ui/React/StaticModal";
import { MoneyCost } from "./MoneyCost";
import { useCorporation, useDivision } from "./Context";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { ButtonWithTooltip } from "../../ui/Components/ButtonWithTooltip";
import Tooltip from "@mui/material/Tooltip";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import HelpIcon from "@mui/icons-material/Help";
import Box from "@mui/material/Box";
import MathNotation from "../../Documentation/data/MathNotation.json";
import { MathNotationOutput } from "../../Documentation/ui/MathNotationOutput";

function MakeProductButton(): React.ReactElement {
  const corp = useCorporation();
  const division = useDivision();
  const [makeOpen, setMakeOpen] = useState(false);

  const hasMaxProducts = division.hasMaximumNumberProducts();

  function shouldFlash(): boolean {
    return division.products.size === 0;
  }

  function onButtonClick() {
    if (hasMaxProducts) return;
    setMakeOpen(true);
  }

  let createProductButtonText = "";
  switch (division.industry) {
    case IndustryType.Restaurant:
      createProductButtonText = "Construir restaurante";
      break;
    case IndustryType.Tobacco:
      createProductButtonText = "Crear producto";
      break;
    case IndustryType.Pharmaceutical:
      createProductButtonText = "Crear fármaco";
      break;
    case IndustryType.Computers:
      createProductButtonText = "Crear producto";
      break;
    case IndustryType.Robotics:
      createProductButtonText = "Diseñar robot";
      break;
    case IndustryType.Software:
      createProductButtonText = "Desarrollar software";
      break;
    case IndustryType.Healthcare:
      createProductButtonText = "Construir hospital";
      break;
    case IndustryType.RealEstate:
      createProductButtonText = "Desarrollar propiedad";
      break;
    default:
      createProductButtonText = "Crear producto";
      return <></>;
  }

  const disabledText = hasMaxProducts
    ? `${division.name} ya tiene el número máximo de productos (${division.maxProducts})`
    : corp.funds < 0
    ? "Fondos insuficientes de la corporación"
    : "";

  return (
    <>
      <ButtonWithTooltip
        disabledTooltip={disabledText}
        onClick={onButtonClick}
        buttonProps={{ color: shouldFlash() ? "error" : "primary" }}
      >
        {createProductButtonText}
      </ButtonWithTooltip>
      <MakeProductModal open={makeOpen} onClose={() => setMakeOpen(false)} />
    </>
  );
}

interface DivisionOverviewProps {
  rerender: () => void;
}

export function DivisionOverview(props: DivisionOverviewProps): React.ReactElement {
  const corp = useCorporation();
  const division = useDivision();
  const [helpOpen, setHelpOpen] = useState(false);
  const [researchOpen, setResearchOpen] = useState(false);
  const profit = division.lastCycleRevenue - division.lastCycleExpenses;

  const advertisingFactors = division.getAdvertisingFactors();
  const awarenessFac = advertisingFactors[1];
  const popularityFac = advertisingFactors[2];
  const ratioFac = advertisingFactors[3];
  const totalAdvertisingFac = advertisingFactors[0];

  function convertEffectFacToGraphic(fac: number): string {
    return createProgressBarText({
      progress: fac,
      totalTicks: 20,
    });
  }

  return (
    <Paper>
      <Typography>
        Industria: {division.industry} (Fondos de la corporación: <Money money={corp.funds} />)
      </Typography>
      <br />
      <StatsTable
        rows={[
          ["Notoriedad:", formatBigNumber(division.awareness)],
          ["Popularidad:", formatBigNumber(division.popularity)],
        ]}
      />
      <Tooltip
        title={
          <>
            <Typography>Multiplicador de ventas de esta industria debido a su notoriedad y popularidad.</Typography>
            <br />
            <Typography>
              Industria {division.industry}: 𝞪 = {division.advertisingFactor}
            </Typography>
            <br />
            <MathNotationOutput notation={MathNotation.CorpAdvertFactor} />
            <br />
            <StatsTable
              rows={[
                ["Bono de notoriedad:", formatCorpMultiplier(Math.pow(awarenessFac, 0.85))],
                ["Bono de popularidad:", formatCorpMultiplier(Math.pow(popularityFac, 0.85))],
                ["Multiplicador de proporción:", formatCorpMultiplier(Math.pow(ratioFac, 0.85))],
                [<b key={1}>Total:</b>, <b key={2}>{formatCorpMultiplier(totalAdvertisingFac)}</b>],
              ]}
            />
          </>
        }
      >
        <Typography>Multiplicador de publicidad: {formatCorpMultiplier(totalAdvertisingFac)}</Typography>
      </Tooltip>
      <br />
      <StatsTable
        rows={[
          ["Ingresos:", <MoneyRate key="revenue" money={division.lastCycleRevenue} />],
          ["Gastos:", <MoneyRate key="expenses" money={division.lastCycleExpenses} />],
          ["Ganancias:", <MoneyRate key="profit" money={profit} />],
        ]}
      />
      <br />
      <Box display="flex" alignItems="center">
        <Tooltip
          title={
            <>
              Ganancia de producción por poseer materiales que impulsan la producción, como
              <br />
              hardware, robots, núcleos de IA y bienes raíces.
            </>
          }
        >
          <Typography>Multiplicador de producción: {formatCorpMultiplier(division.productionMult)}</Typography>
        </Tooltip>
        <IconButton onClick={() => setHelpOpen(true)}>
          <HelpIcon />
        </IconButton>
        <StaticModal open={helpOpen} onClose={() => setHelpOpen(false)}>
          <Typography>
            Poseer hardware, robots, núcleos de IA y bienes raíces puede impulsar la producción de tu industria. El efecto
            que tienen estos materiales sobre tu producción varía entre industrias. Por ejemplo, los bienes raíces pueden
            ser muy eficaces para algunas industrias, pero ineficaces para otras.
            <br />
            <br />
            El multiplicador de producción de esta división se calcula sumando el multiplicador de producción individual
            de cada una de sus ubicaciones de oficina. Este multiplicador de producción se aplica a cada oficina. Por lo
            tanto, es beneficioso expandirse a nuevas ciudades, ya que esto puede aumentar enormemente el multiplicador de
            producción de toda tu división.
            <br />
            <br />
            A continuación se muestran aproximaciones de la eficacia de cada material para impulsar el multiplicador de
            producción de esta industria (barras más grandes = más eficaz):
            <br />
            <br />
            Hardware:&nbsp;&nbsp;&nbsp; {convertEffectFacToGraphic(division.hardwareFactor)}
            <br />
            Robots:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {convertEffectFacToGraphic(division.robotFactor)}
            <br />
            Núcleos de IA:&nbsp;&nbsp;&nbsp; {convertEffectFacToGraphic(division.aiCoreFactor)}
            <br />
            Bienes raíces: {convertEffectFacToGraphic(division.realEstateFactor)}
          </Typography>
        </StaticModal>
      </Box>
      <Box display="flex" alignItems="center">
        <Tooltip title={"La investigación científica aumenta la calidad de los materiales y productos que produces."}>
          <Typography>Investigación científica: {formatBigNumber(division.researchPoints)}</Typography>
        </Tooltip>
        <Button sx={{ mx: 1 }} onClick={() => setResearchOpen(true)}>
          Investigación
        </Button>
        <ResearchModal open={researchOpen} onClose={() => setResearchOpen(false)} industry={division} />
      </Box>
      <br />
      <Box display="flex" alignItems="center">
        <ButtonWithTooltip
          normalTooltip={
            <>
              Contrata a <b>AdVert.Inc</b> para anunciar tu empresa. Cada nivel de esta mejora otorga a tu empresa un
              aumento fijo de 3 y 1 a su notoriedad y popularidad, respectivamente. Luego aumentará la notoriedad de tu
              empresa en un 0.5% y su popularidad en un porcentaje aleatorio entre 0.5% y 1.5%. Estos efectos se
              incrementan con otras mejoras que aumentan la potencia de tu publicidad.
            </>
          }
          disabledTooltip={division.getAdVertCost() > corp.funds ? "Fondos insuficientes de la corporación" : ""}
          onClick={() => {
            hireAdVert(corp, division);
            props.rerender();
          }}
        >
          Contratar AdVert -&nbsp; <MoneyCost money={division.getAdVertCost()} corp={corp} />
        </ButtonWithTooltip>
        {division.makesProducts && <MakeProductButton />}
      </Box>
    </Paper>
  );
}
