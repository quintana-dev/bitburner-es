// React Component for displaying an Industry's OfficeSpace information
// (bottom-left panel in the Industry UI)
import React, { useState } from "react";

import { OfficeSpace } from "../OfficeSpace";
import { CorpEmployeeJob, CorpUpgradeName, CorpProductResearchName } from "@enums";
import { buyTea } from "../Actions";

import { MoneyCost } from "./MoneyCost";
import { formatBigNumber, formatCorpStat, formatCorpMultiplier } from "../../ui/formatNumber";

import { UpgradeOfficeSizeModal } from "./modals/UpgradeOfficeSizeModal";
import { ThrowPartyModal } from "./modals/ThrowPartyModal";
import { Money } from "../../ui/React/Money";
import { useCorporation, useDivision } from "./Context";

import Typography from "@mui/material/Typography";
import { ButtonWithTooltip } from "../../ui/Components/ButtonWithTooltip";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import InfoIcon from "@mui/icons-material/Info";
import Tooltip from "@mui/material/Tooltip";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import { TableCell } from "../../ui/React/Table";
import { Box } from "@mui/material";
import { StatsTable } from "../../ui/React/StatsTable";

interface OfficeProps {
  office: OfficeSpace;
  rerender: () => void;
}

interface IAutoAssignProps {
  office: OfficeSpace;
  job: CorpEmployeeJob;
  desc: React.ReactElement;
  rerender: () => void;
}

function EmployeeCount(props: { num: number; next: number }): React.ReactElement {
  return (
    <Typography display="flex" alignItems="center" justifyContent="flex-end">
      {props.num === props.next ? null : props.num}
      {props.num === props.next ? null : <ArrowForwardIcon fontSize="inherit" />}
      {props.next}
    </Typography>
  );
}

function AutoAssignJob(props: IAutoAssignProps): React.ReactElement {
  const currJob = props.office.employeeJobs[props.job];
  const nextJob = props.office.employeeNextJobs[props.job];
  const nextUna = props.office.employeeNextJobs[CorpEmployeeJob.Unassigned];

  function assignEmployee(): void {
    if (nextUna <= 0) return console.warn("Cannot assign employee. No unassigned employees available");

    props.office.autoAssignJob(props.job, nextJob + 1);
    props.rerender();
  }

  function unassignEmployee(): void {
    props.office.autoAssignJob(props.job, nextJob - 1);
    props.rerender();
  }

  return (
    <TableRow>
      <TableCell>
        <Tooltip title={props.desc}>
          <Typography sx={{ display: "flex", alignItems: "center" }}>
            {props.job}
            {props.job === CorpEmployeeJob.Intern && <InfoIcon sx={{ fontSize: "1.1em", marginLeft: "10px" }} />}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell>
        <EmployeeCount num={currJob} next={nextJob} />
      </TableCell>
      <TableCell width="1px">
        <IconButton disabled={nextUna === 0} onClick={assignEmployee}>
          <ArrowDropUpIcon />
        </IconButton>
      </TableCell>
      <TableCell width="1px">
        <IconButton disabled={nextJob === 0} onClick={unassignEmployee}>
          <ArrowDropDownIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}

function AutoManagement(props: OfficeProps): React.ReactElement {
  const corp = useCorporation();
  const division = useDivision();

  const currUna = props.office.employeeJobs[CorpEmployeeJob.Unassigned];
  const nextUna = props.office.employeeNextJobs[CorpEmployeeJob.Unassigned];

  const totalMaterialProduction =
    division.getOfficeProductivity(props.office) *
    corp.getProductionMultiplier() *
    division.productionMult *
    division.getProductionMultiplier();
  const materialBreakdown = (
    <StatsTable
      rows={[
        ["Producción de empleados:", formatBigNumber(division.getOfficeProductivity(props.office, { forProduct: false }))],
        ["Materiales de impulso:", formatCorpMultiplier(division.productionMult)],
        ["Investigación:", formatCorpMultiplier(division.getProductionMultiplier())],
        [`${CorpUpgradeName.SmartFactories}:`, formatCorpMultiplier(corp.getProductionMultiplier())],
        [<b key={1}>Producción total de materiales:</b>, <b key={2}>{formatCorpStat(totalMaterialProduction)}</b>],
      ]}
    />
  );

  const totalProductProduction =
    division.getOfficeProductivity(props.office, { forProduct: true }) *
    corp.getProductionMultiplier() *
    division.productionMult *
    division.getProductionMultiplier() *
    division.getProductProductionMultiplier();
  const productBreakdown = (
    <StatsTable
      rows={[
        ["Producción de empleados:", formatBigNumber(division.getOfficeProductivity(props.office, { forProduct: true }))],
        ["Materiales de impulso:", formatCorpMultiplier(division.productionMult)],
        ["Investigación:", formatCorpMultiplier(division.getProductionMultiplier())],
        [`${CorpProductResearchName.Fulcrum}:`, formatCorpMultiplier(division.getProductProductionMultiplier())],
        [`${CorpUpgradeName.SmartFactories}:`, formatCorpMultiplier(corp.getProductionMultiplier())],
        [<b key={1}>Producción total de productos:</b>, <b key={2}>{formatCorpStat(totalProductProduction)}</b>],
      ]}
    />
  );

  // Sale multipliers
  const businessFactor = division.getBusinessFactor(props.office); //Business employee productivity
  const [adsTotal] = division.getAdvertisingFactors(); //Awareness + popularity
  const researchMult = division.getSalesMultiplier();
  const upgradeMult = corp.getSalesMult();
  const totalSaleMultiplier = businessFactor * adsTotal * researchMult * upgradeMult;
  const salesBreakdown = (
    <StatsTable
      rows={[
        ["Empleados de negocios:", formatCorpMultiplier(businessFactor)],
        ["Publicidad:", formatCorpMultiplier(adsTotal)],
        researchMult !== 1 ? ["Investigación:", formatCorpMultiplier(researchMult)] : [],
        [`${CorpUpgradeName.ABCSalesBots}:`, formatCorpMultiplier(upgradeMult)],
        [<b key={1}>Multiplicador total de ventas:</b>, <b key={2}>{formatCorpMultiplier(totalSaleMultiplier)}</b>],
      ]}
    />
  );

  return (
    <Table padding="none">
      <TableBody>
        <TableRow>
          <TableCell>
            <Typography>Empleados sin asignar:</Typography>
          </TableCell>
          <TableCell>
            <EmployeeCount num={currUna} next={nextUna} />
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>
            <Typography>Moral promedio de empleados:</Typography>
          </TableCell>
          <TableCell align="right">
            <Typography>{formatCorpStat(props.office.avgMorale)}</Typography>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>
            <Typography>Energía promedio de empleados:</Typography>
          </TableCell>
          <TableCell align="right">
            <Typography>{formatCorpStat(props.office.avgEnergy)}</Typography>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>
            <Typography>Experiencia promedio de empleados:</Typography>
          </TableCell>
          <TableCell align="right">
            <Typography>{formatCorpStat(props.office.totalExperience / props.office.numEmployees || 0)}</Typography>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>
            <Typography>Salario total de empleados:</Typography>
          </TableCell>
          <TableCell>
            <Typography align="right">
              <Money money={props.office.totalSalary} />
            </Typography>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>
            <Tooltip
              title={
                <Typography component="div">
                  La cantidad de material que esta oficina puede producir.
                  <br />
                  Este valor se basa en la productividad de tus empleados de
                  <br />
                  Operaciones, Ingeniería y Gestión.
                </Typography>
              }
            >
              <Typography>Producción de materiales:</Typography>
            </Tooltip>
          </TableCell>
          <TableCell>
            <Tooltip title={materialBreakdown}>
              <Typography align="right">{formatCorpStat(totalMaterialProduction)}</Typography>
            </Tooltip>
          </TableCell>
        </TableRow>
        {division.makesProducts && (
          <TableRow>
            <TableCell>
              <Tooltip
                title={
                  <Typography component="div">
                    La cantidad de un producto determinado que esta oficina puede producir.
                    <br />
                    Este valor se basa en la productividad de tus empleados de
                    <br />
                    Operaciones, Ingeniería y Gestión.
                  </Typography>
                }
              >
                <Typography>Producción de productos:</Typography>
              </Tooltip>
            </TableCell>
            <TableCell>
              <Tooltip title={productBreakdown}>
                <Typography align="right">{formatCorpStat(totalProductProduction)}</Typography>
              </Tooltip>
            </TableCell>
          </TableRow>
        )}
        <TableRow>
          <TableCell>
            <Tooltip
              title={
                <Typography>
                  La eficacia de ventas de esta oficina para todos los materiales y productos.
                  <br />
                  Se basa en tus empleados de negocios y en tu publicidad.
                  <br />
                  Esto se modificará aún más según la demanda y la competencia de cada artículo.
                </Typography>
              }
            >
              <Typography>Multiplicador de ventas:</Typography>
            </Tooltip>
          </TableCell>
          <TableCell align="right">
            <Tooltip title={salesBreakdown}>
              <Typography>{formatCorpMultiplier(totalSaleMultiplier)}</Typography>
            </Tooltip>
          </TableCell>
        </TableRow>
        <AutoAssignJob
          rerender={props.rerender}
          office={props.office}
          job={CorpEmployeeJob.Operations}
          desc={<>Gestiona las operaciones de la cadena de suministro. Mejora la cantidad de materiales y productos que produces.</>}
        />

        <AutoAssignJob
          rerender={props.rerender}
          office={props.office}
          job={CorpEmployeeJob.Engineer}
          desc={
            <>
              Desarrolla y mantiene productos y sistemas de producción. Aumenta la calidad de todo lo que produces.
              También aumenta la cantidad que produces (aunque no tanto como Operaciones).
            </>
          }
        />

        <AutoAssignJob
          rerender={props.rerender}
          office={props.office}
          job={CorpEmployeeJob.Business}
          desc={<>Se encarga de las ventas y las finanzas. Mejora la cantidad de materiales y productos que puedes vender.</>}
        />

        <AutoAssignJob
          rerender={props.rerender}
          office={props.office}
          job={CorpEmployeeJob.Management}
          desc={
            <>
              Lidera y supervisa a los empleados y las operaciones de la oficina. Mejora la eficacia de los empleados
              de Ingeniería y Operaciones.
            </>
          }
        />

        <AutoAssignJob
          rerender={props.rerender}
          office={props.office}
          job={CorpEmployeeJob.RandD}
          desc={
            <>
              Investiga nuevas formas innovadoras de mejorar la empresa. Genera investigación científica. También aumenta
              la calidad de todo lo que produces (aunque no tanto como Ingeniería).
            </>
          }
        />

        <AutoAssignJob
          rerender={props.rerender}
          office={props.office}
          job={CorpEmployeeJob.Intern}
          desc={
            <>
              Asigna al empleado como pasante, lo que aumentará algunas de sus estadísticas. Los empleados en prácticas
              no afectan a ninguna operación de la empresa, pero ganan más experiencia y mejoran su moral y energía.
              <br />
              <br />
              Usar pasantes es útil para mantener la moral y la energía sin programar scripts ni investigación costosa,
              pero escribir un script para comprar té y organizar fiestas es fácil. Deberías hacer eso y dejar de
              desperdiciar a tus empleados en este puesto.
            </>
          }
        />
      </TableBody>
    </Table>
  );
}

export function DivisionOffice(props: OfficeProps): React.ReactElement {
  const corp = useCorporation();
  const division = useDivision();
  const [upgradeOfficeSizeOpen, setUpgradeOfficeSizeOpen] = useState(false);
  const [throwPartyOpen, setThrowPartyOpen] = useState(false);

  function autohireEmployeeButtonOnClick(): void {
    if (props.office.atCapacity()) return;
    props.office.hireRandomEmployee(CorpEmployeeJob.Unassigned);
    props.rerender();
  }

  const hireEmployeeDisabledText = props.office.atCapacity() ? "Espacio de oficina insuficiente" : "";
  const teaDisabledText =
    corp.funds < props.office.getTeaCost()
      ? "Fondos insuficientes de la corporación"
      : props.office.teaPending
      ? "El té ya está pendiente para este ciclo"
      : "";
  const partyPending = props.office.partyMult > 1;
  const partyDisabledText =
    corp.funds < 0 ? "Fondos insuficientes de la corporación" : partyPending ? "Ya hay una fiesta pendiente para este ciclo" : "";

  return (
    <Paper>
      <Typography>Espacio de oficina</Typography>
      <Typography>
        Tamaño: {props.office.numEmployees} / {props.office.size} empleados
      </Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr", width: "fit-content" }}>
        <Box sx={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          <ButtonWithTooltip disabledTooltip={hireEmployeeDisabledText} onClick={autohireEmployeeButtonOnClick}>
            Contratar empleado
          </ButtonWithTooltip>
          <ButtonWithTooltip
            normalTooltip={"¡Mejora el tamaño de la oficina para que pueda albergar más empleados!"}
            onClick={() => setUpgradeOfficeSizeOpen(true)}
          >
            Mejorar tamaño
          </ButtonWithTooltip>
          <UpgradeOfficeSizeModal
            rerender={props.rerender}
            office={props.office}
            open={upgradeOfficeSizeOpen}
            onClose={() => setUpgradeOfficeSizeOpen(false)}
          />

          {!division.hasResearch("AutoBrew") && (
            <ButtonWithTooltip
              normalTooltip={"Ofrece té a tus empleados para aumentar su energía"}
              disabledTooltip={teaDisabledText}
              onClick={() => buyTea(corp, props.office)}
            >
              {props.office.teaPending ? (
                "Comprando té"
              ) : (
                <>
                  Comprar té - <MoneyCost money={props.office.getTeaCost()} corp={corp} />
                </>
              )}
            </ButtonWithTooltip>
          )}

          {!division.hasResearch("AutoPartyManager") && (
            <>
              <ButtonWithTooltip
                normalTooltip={"Organiza una fiesta de oficina para aumentar la moral de tus empleados"}
                disabledTooltip={partyDisabledText}
                onClick={() => setThrowPartyOpen(true)}
              >
                {props.office.partyMult > 1 ? "Organizando fiesta..." : "Organizar fiesta"}
              </ButtonWithTooltip>
              <ThrowPartyModal
                rerender={props.rerender}
                office={props.office}
                open={throwPartyOpen}
                onClose={() => setThrowPartyOpen(false)}
              />
            </>
          )}
        </Box>
      </Box>
      <AutoManagement rerender={props.rerender} office={props.office} />
    </Paper>
  );
}
