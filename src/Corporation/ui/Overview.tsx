// React Component for displaying Corporation Overview info
import React, { useState } from "react";
import { LevelableUpgrade } from "./LevelableUpgrade";
import { Unlock } from "./Unlock";
import { BribeFactionModal } from "./modals/BribeFactionModal";
import { SellSharesModal } from "./modals/SellSharesModal";
import { BuybackSharesModal } from "./modals/BuybackSharesModal";
import { IssueDividendsModal } from "./modals/IssueDividendsModal";
import { IssueNewSharesModal } from "./modals/IssueNewSharesModal";
import { FindInvestorsModal } from "./modals/FindInvestorsModal";
import { GoPublicModal } from "./modals/GoPublicModal";
import { Factions } from "../../Faction/Factions";

import * as corpConstants from "../data/Constants";
import { CorpUnlocks } from "../data/CorporationUnlocks";

import { CONSTANTS } from "../../Constants";
import { formatCorpMultiplier, formatNumber, formatPercent, formatShares } from "../../ui/formatNumber";
import { convertTimeMsToTimeElapsedString } from "../../utils/StringHelperFunctions";
import { Money } from "../../ui/React/Money";
import { MoneyRate } from "../../ui/React/MoneyRate";
import { StatsTable } from "../../ui/React/StatsTable";
import { Player } from "@player";
import { useCorporation } from "./Context";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { MultiplierButtons } from "./MultiplierButtons";
import { SellDivisionModal } from "./modals/SellDivisionModal";
import { getRecordKeys } from "../../Types/Record";
import { PositiveInteger } from "../../types";
import { ButtonWithTooltip } from "../../ui/Components/ButtonWithTooltip";
import { CreateCorporationModal } from "./modals/CreateCorporationModal";
import InfoIcon from "@mui/icons-material/Info";
import { CorruptibleText } from "../../ui/React/CorruptibleText";
import MathNotation from "../../Documentation/data/MathNotation.json";
import { MathNotationOutput } from "../../Documentation/ui/MathNotationOutput";

interface IProps {
  rerender: () => void;
}

export function Overview({ rerender }: IProps): React.ReactElement {
  const corp = useCorporation();
  const profit: number = corp.revenue - corp.expenses;

  const multRows: string[][] = [];
  function appendMult(name: string, value: number): void {
    if (value === 1) return;
    multRows.push([name, formatCorpMultiplier(value)]);
  }
  appendMult("Multiplicador de producción: ", corp.getProductionMultiplier());
  appendMult("Multiplicador de almacenamiento: ", corp.getStorageMultiplier());
  appendMult("Multiplicador de publicidad: ", corp.getAdvertisingMultiplier());
  appendMult("Multiplicador de creatividad de empl.: ", corp.getEmployeeCreMultiplier());
  appendMult("Multiplicador de carisma de empl.: ", corp.getEmployeeChaMult());
  appendMult("Multiplicador de inteligencia de empl.: ", corp.getEmployeeIntMult());
  appendMult("Multiplicador de eficiencia de empl.: ", corp.getEmployeeEffMult());
  appendMult("Multiplicador de ventas: ", corp.getSalesMult());
  appendMult("Multiplicador de investigación científica: ", corp.getScientificResearchMult());

  return (
    <>
      <StatsTable
        rows={[
          ["Fondos totales:", <Money key="funds" money={corp.funds} />],
          ["Activos totales:", <Money key="assets" money={corp.totalAssets} />],
          ["Ingresos totales:", <MoneyRate key="revenue" money={corp.revenue} />],
          ["Gastos totales:", <MoneyRate key="expenses" money={corp.expenses} />],
          ["Ganancias totales:", <MoneyRate key="profit" money={corp.revenue - corp.expenses} />],
          ["Cotiza en bolsa:", corp.public ? "Sí" : "No"],
          ["Acciones propias:", formatShares(corp.numShares)],
          ["Precio de la acción:", corp.public ? <Money key="price" money={corp.sharePrice} /> : "N/D"],
        ]}
      />
      <br />
      <Box display="flex">
        <Tooltip
          title={
            <StatsTable
              rows={[
                [
                  "Acciones propias:",
                  formatShares(corp.numShares),
                  `(${formatPercent(corp.numShares / corp.totalShares)})`,
                ],
                [
                  "Acciones en circulación:",
                  formatShares(corp.issuedShares),
                  `(${formatPercent(corp.issuedShares / corp.totalShares)})`,
                ],
                [
                  "Acciones privadas:",
                  formatShares(corp.investorShares),
                  `(${formatPercent(corp.investorShares / corp.totalShares)})`,
                ],
              ]}
            />
          }
        >
          <Typography>Acciones totales: {formatShares(corp.totalShares)}</Typography>
        </Tooltip>
      </Box>
      <br />
      <DividendsStats profit={profit} />
      <br />
      <StatsTable rows={multRows} />
      <br />
      <BonusTime />
      <div>
        <ButtonWithTooltip
          normalTooltip={
            <>
              Obtén una copia y lee <i>Breve introducción para crear una corporación exitosa</i>. Este es un archivo .lit
              que te guía por el comienzo de la configuración de una corporación y ofrece algunos consejos para ayudarte
              a empezar a gestionarla.
            </>
          }
          onClick={() => corp.getStarterGuide()}
        >
          Guía de introducción
        </ButtonWithTooltip>
        <BribeButton />
        {corp.divisions.size > 0 && <SellDivisionButton />}
        <RestartButton />
      </div>
      <div>{corp.public ? <PublicButtons rerender={rerender} /> : <PrivateButtons rerender={rerender} />}</div>
      <br />
      <Upgrades rerender={rerender} />
    </>
  );
}

interface IPrivateButtonsProps {
  rerender: () => void;
}
// Render the buttons for when your Corporation is still private
function PrivateButtons({ rerender }: IPrivateButtonsProps): React.ReactElement {
  const corp = useCorporation();
  const [findInvestorsopen, setFindInvestorsopen] = useState(false);
  const [goPublicopen, setGoPublicopen] = useState(false);

  const fundingAvailable = corp.fundingRound < corpConstants.fundingRoundShares.length;
  const findInvestorsTooltip = fundingAvailable
    ? "Busca inversores privados que te den financiamiento inicial a cambio de participación (acciones) en tu empresa"
    : "";

  return (
    <>
      <ButtonWithTooltip
        normalTooltip={findInvestorsTooltip}
        disabledTooltip={fundingAvailable ? "" : "Ya se alcanzó el número máximo de rondas de financiamiento"}
        onClick={() => setFindInvestorsopen(true)}
      >
        Buscar inversores
      </ButtonWithTooltip>
      <ButtonWithTooltip
        normalTooltip={
          <>
            Conviértete en una entidad de capital abierto y cotizada en bolsa. Salir a bolsa implica emitir acciones para
            una OPV (IPO). Una vez que tu empresa sea pública, sus acciones se negociarán en la bolsa de valores.
          </>
        }
        onClick={() => setGoPublicopen(true)}
      >
        Salir a bolsa
      </ButtonWithTooltip>
      <FindInvestorsModal open={findInvestorsopen} onClose={() => setFindInvestorsopen(false)} rerender={rerender} />
      <GoPublicModal open={goPublicopen} onClose={() => setGoPublicopen(false)} rerender={rerender} />
    </>
  );
}

interface IUpgradeProps {
  rerender: () => void;
}
// Render the UI for Corporation upgrades
function Upgrades({ rerender }: IUpgradeProps): React.ReactElement {
  const [purchaseMultiplier, setPurchaseMultiplier] = useState<PositiveInteger | "MAX">(
    corpConstants.PurchaseMultipliers.x1,
  );

  const corp = useCorporation();
  // Don't show upgrades
  if (corp.divisions.size === 0) {
    return <Typography variant="h4">Las mejoras se desbloquean cuando creas una industria.</Typography>;
  }

  const unlocksNotOwned = Object.values(CorpUnlocks)
    .filter((unlock) => !corp.unlocks.has(unlock.name))
    .map(({ name }) => <Unlock rerender={rerender} name={name} key={name} />);

  return (
    <>
      <Paper sx={{ p: 1, my: 1 }}>
        <Typography variant="h4">Desbloqueos</Typography>
        <Grid container>
          {unlocksNotOwned.length ? unlocksNotOwned : <Typography>Todos los desbloqueos ya están adquiridos.</Typography>}
        </Grid>
      </Paper>
      <Paper sx={{ p: 1, my: 1 }}>
        <Typography variant="h4">Mejoras</Typography>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <MultiplierButtons setMultiplier={setPurchaseMultiplier} selectedMultiplier={purchaseMultiplier} />
          </Grid>
        </Grid>
        <Grid container>
          {getRecordKeys(corp.upgrades).map((name) => (
            <LevelableUpgrade rerender={rerender} upgradeName={name} key={name} mult={purchaseMultiplier} />
          ))}
        </Grid>
      </Paper>
    </>
  );
}

interface IPublicButtonsProps {
  rerender: () => void;
}

// Render the buttons for when your Corporation has gone public
function PublicButtons({ rerender }: IPublicButtonsProps): React.ReactElement {
  const corp = useCorporation();
  const [sellSharesOpen, setSellSharesOpen] = useState(false);
  const [buybackSharesOpen, setBuybackSharesOpen] = useState(false);
  const [issueNewSharesOpen, setIssueNewSharesOpen] = useState(false);
  const [issueDividendsOpen, setIssueDividendsOpen] = useState(false);

  const sellSharesOnCd = corp.shareSaleCooldown > 0;
  const sellSharesTooltip =
    "Vende tus acciones de la empresa. El dinero ganado al vender tus " +
    "acciones va a tu cuenta personal, no a la de la corporación. " +
    "Esta es una de las únicas formas de obtener ganancias de tu emprendimiento.";

  const issueNewSharesOnCd = corp.issueNewSharesCooldown > 0;

  return (
    <>
      <ButtonWithTooltip
        normalTooltip={sellSharesTooltip}
        disabledTooltip={
          sellSharesOnCd ? "No puedes vender acciones durante " + corp.convertCooldownToString(corp.shareSaleCooldown) : ""
        }
        onClick={() => setSellSharesOpen(true)}
      >
        Vender acciones
      </ButtonWithTooltip>
      <SellSharesModal open={sellSharesOpen} onClose={() => setSellSharesOpen(false)} rerender={rerender} />
      <ButtonWithTooltip
        normalTooltip={"Recompra acciones en circulación que emitiste o vendiste anteriormente en el mercado"}
        disabledTooltip={corp.issuedShares < 1 ? "No hay acciones disponibles para recomprar" : ""}
        onClick={() => setBuybackSharesOpen(true)}
      >
        Recomprar acciones
      </ButtonWithTooltip>
      <BuybackSharesModal open={buybackSharesOpen} onClose={() => setBuybackSharesOpen(false)} rerender={rerender} />
      <ButtonWithTooltip
        normalTooltip={"Emite nuevas acciones para recaudar capital"}
        disabledTooltip={
          issueNewSharesOnCd ? `En espera durante ${corp.convertCooldownToString(corp.issueNewSharesCooldown)}` : ""
        }
        onClick={() => setIssueNewSharesOpen(true)}
      >
        Emitir nuevas acciones
      </ButtonWithTooltip>
      <IssueNewSharesModal open={issueNewSharesOpen} onClose={() => setIssueNewSharesOpen(false)} rerender={rerender} />
      <ButtonWithTooltip
        normalTooltip={"Gestiona los dividendos que se pagan a los accionistas (incluido tú)"}
        onClick={() => setIssueDividendsOpen(true)}
      >
        Emitir dividendos
      </ButtonWithTooltip>
      <IssueDividendsModal open={issueDividendsOpen} onClose={() => setIssueDividendsOpen(false)} />
    </>
  );
}

function BribeButton(): React.ReactElement {
  const corp = useCorporation();
  const [open, setOpen] = useState(false);
  const isValuationHighEnough = corp.valuation >= corpConstants.bribeThreshold;
  const isMemberOfBribableFaction = Player.factions.filter((f) => Factions[f].getInfo().offersWork()).length > 0;
  const canBribe = isValuationHighEnough && isMemberOfBribableFaction;
  const errorMessages = [];
  if (!isValuationHighEnough) {
    errorMessages.push(
      `Tu corporación no es lo suficientemente poderosa para sobornar a líderes de facciones. La valoración de la corporación está por debajo del umbral. Umbral: ${formatNumber(
        corpConstants.bribeThreshold,
      )}.`,
    );
  }
  if (!isMemberOfBribableFaction) {
    errorMessages.push(
      `No eres miembro de ninguna facción sobornable. Solo puedes sobornar facciones que ofrezcan al menos 1 tipo de trabajo.`,
    );
  }

  function openBribe(): void {
    if (!canBribe) {
      return;
    }
    setOpen(true);
  }

  return (
    <>
      <ButtonWithTooltip
        normalTooltip={"Usa el poder y la influencia de tu corporación para sobornar a líderes de facciones a cambio de reputación"}
        disabledTooltip={
          canBribe ? "" : errorMessages.map((error, index) => <Typography key={index}>{error}</Typography>)
        }
        onClick={openBribe}
      >
        Sobornar facciones
      </ButtonWithTooltip>
      <BribeFactionModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function SellDivisionButton(): React.ReactElement {
  const [open, setOpen] = useState(false);

  function sellDiv(): void {
    setOpen(true);
  }
  return (
    <>
      <ButtonWithTooltip normalTooltip={"Vende una división para hacer espacio para otras divisiones"} onClick={sellDiv}>
        Vender división
      </ButtonWithTooltip>
      <SellDivisionModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function RestartButton(): React.ReactElement {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ButtonWithTooltip normalTooltip={"Vende la corporación y empieza de nuevo"} onClick={() => setOpen(true)}>
        Vender puesto de CEO
      </ButtonWithTooltip>
      <CreateCorporationModal open={open} onClose={() => setOpen(false)} restart={true} />
    </>
  );
}

interface IDividendsStatsProps {
  profit: number;
}
function DividendsStats({ profit }: IDividendsStatsProps): React.ReactElement {
  const corp = useCorporation();
  if (corp.dividendRate <= 0 || profit <= 0) return <></>;
  const totalDividends = corp.dividendRate * profit;
  const retainedEarnings = profit - totalDividends;
  const dividendsPerShare = totalDividends / corp.totalShares;
  const playerEarnings = corp.getCycleDividends() / corpConstants.secondsPerMarketCycle;
  return (
    <StatsTable
      rows={[
        ["Ganancias retenidas (después de dividendos):", <MoneyRate key="profits" money={retainedEarnings} />],
        ["Porcentaje de dividendos:", formatPercent(corp.dividendRate, 0)],
        [
          "Dividendos por acción:",
          <MoneyRate key="dividends" money={dividendsPerShare} useExponentialFormForSmallValue={true} />,
        ],
        [
          <>
            <Tooltip
              title={
                <>
                  Todo tiene un precio.
                  <br />
                  <br />
                  Aunque tu corporación te otorga riqueza ilimitada, nadie se atreve a intentar sabotear tu corporación
                  y quitarte esa riqueza. ¿Por qué? Todos los CEOs (vivos) conocen esta regla no escrita: si pagas un
                  "pequeño" tributo a "ellos", "ellos" te protegerán. Solo paga una pequeña tarifa y estarás a salvo.
                  Garantizado.
                  <br />
                  <br />
                  ¿Quiénes son "ellos"? Nadie lo sabe con certeza. Se rumorea que son{" "}
                  <CorruptibleText content={"||| DESBORDAMIENTO DE BÚFER DETECTADO |||"} spoiler={true} />.
                  <br />
                  <br />
                  Debido a este tributo, tu dividendo se ve afectado negativamente por un modificador de penalización
                  llamado "TributeModifier". Fórmulas:
                  <br />
                  <br />
                  <MathNotationOutput notation={MathNotation.CorpTotalDividends} />
                  <br />
                  <MathNotationOutput notation={MathNotation.CorpDividend} />
                </>
              }
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                Tus ganancias como accionista:
                <InfoIcon sx={{ fontSize: "1.1em", marginLeft: "10px" }} />
              </div>
            </Tooltip>
          </>,
          <MoneyRate key="earnings" money={playerEarnings} />,
        ],
      ]}
    />
  );
}

// Returns a string with general information about Corporation
function BonusTime(): React.ReactElement {
  const corp = useCorporation();
  const storedTime = corp.storedCycles * CONSTANTS.MilliPerCycle;
  if (storedTime <= 15000) return <></>;
  return (
    <Box display="flex">
      <Tooltip
        title={
          <Typography>
            Obtienes tiempo extra mientras estás desconectado o cuando el juego está inactivo (por ejemplo, cuando la
            pestaña se ralentiza en el navegador). El tiempo extra hace que la mecánica de la corporación avance más
            rápido, hasta 10 veces la velocidad normal.
          </Typography>
        }
      >
        <Typography>
          Tiempo extra: {convertTimeMsToTimeElapsedString(storedTime)}
          <br />
          <br />
        </Typography>
      </Tooltip>
    </Box>
  );
}
