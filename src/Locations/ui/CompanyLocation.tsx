/**
 * React Subcomponent for displaying a location's UI, when that location is a company
 *
 * This subcomponent renders all of the buttons for applying to jobs at a company
 */
import React, { useState } from "react";
import { Paper, Box, Tooltip, Button, Typography } from "@mui/material";

import { Locations } from "../Locations";
import { CompanyName } from "@enums";

import { Companies } from "../../Company/Companies";
import { CompanyPositions } from "../../Company/CompanyPositions";

import { Reputation } from "../../ui/React/Reputation";
import { Favor } from "../../ui/React/Favor";
import { Router } from "../../ui/GameRoot";
import { Page } from "../../ui/Router";
import { Player } from "@player";
import { QuitJobModal } from "../../Company/ui/QuitJobModal";
import { CompanyWork } from "../../Work/CompanyWork";
import { useCycleRerender } from "../../ui/React/hooks";
import { companyNameAsLocationName } from "../../Company/utils";
import { JobSummary } from "../../Company/ui/JobSummary";
import { StatsTable } from "../../ui/React/StatsTable";
import { JobListings } from "../../Company/ui/JobListings";
import { addRepToFavor } from "../../Faction/formulas/favor";

interface IProps {
  companyName: CompanyName;
}

export function CompanyLocation(props: IProps): React.ReactElement {
  const [quitOpen, setQuitOpen] = useState(false);
  const rerender = useCycleRerender();

  /**
   * We'll keep a reference to the Company that this component is being rendered for,
   * so we don't have to look it up every time
   */
  const company = Companies[props.companyName];
  if (company == null)
    throw new Error(`CompanyLocation component constructed with invalid company: ${props.companyName}`);

  /** Reference to the Location that this component is being rendered for */
  const location = Locations[props.companyName];
  if (location == null) {
    throw new Error(`CompanyLocation component constructed with invalid location: ${props.companyName}`);
  }

  /** Name of company position that player holds, if applicable */
  const jobTitle = Player.jobs[props.companyName] ? Player.jobs[props.companyName] : null;

  /**
   * CompanyPosition object for the job that the player holds at this company, if applicable
   */
  const currentPosition = jobTitle ? CompanyPositions[jobTitle] : null;

  Player.gotoLocation(companyNameAsLocationName(props.companyName));

  function startInfiltration(e: React.MouseEvent<HTMLElement>): void {
    if (!e.isTrusted) {
      return;
    }

    Player.initInfiltration(location);
    Router.toPage(Page.Infiltration);
  }

  function work(e: React.MouseEvent<HTMLElement>): void {
    if (!e.isTrusted) {
      return;
    }

    if (currentPosition) {
      Player.startWork(
        new CompanyWork({
          singularity: false,
          companyName: props.companyName,
        }),
      );
      Player.startFocusing();
      Router.toPage(Page.Work);
    }
  }

  const isEmployedHere = currentPosition != null;

  return (
    <>
      <Box sx={{ display: "grid", width: "fit-content", minWidth: "25em" }}>
        {isEmployedHere && (
          <Paper sx={{ p: "0.5em 1em", mt: 2, mb: 2 }}>
            <JobSummary company={company} position={currentPosition} />
            <StatsTable
              wide
              rows={[
                [
                  <Tooltip
                    key="repLabel"
                    title={
                      <>
                        Tendrás <Favor favor={addRepToFavor(company.favor, company.playerReputation)} /> de favor de la
                        empresa al reiniciar después de instalar Aumentos
                      </>
                    }
                  >
                    <Typography>Reputación total:</Typography>
                  </Tooltip>,
                  <Reputation key="rep" reputation={company.playerReputation} />,
                ],
                [
                  <Tooltip
                    key="favorLabel"
                    title={
                      <>
                        El favor de la empresa aumenta en un 1% por cada punto de favor la velocidad a la que ganas
                        reputación con esta empresa. Ganas favor de la empresa cada vez que reinicias después de
                        instalar Aumentos. La cantidad de favor que ganas depende de cuánta reputación tengas con la
                        empresa.
                      </>
                    }
                  >
                    <Typography>Favor de la empresa:</Typography>
                  </Tooltip>,
                  <Favor key="favor" favor={company.favor} />,
                ],
              ]}
            />
          </Paper>
        )}

        {isEmployedHere && (
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <Button onClick={work}>Trabajar</Button>
            <Button onClick={() => setQuitOpen(true)}>Renunciar</Button>
            <QuitJobModal
              companyName={props.companyName}
              company={company}
              onQuit={rerender}
              open={quitOpen}
              onClose={() => setQuitOpen(false)}
            />
          </Box>
        )}

        {company.companyPositions.size > 0 && <JobListings company={company} currentPosition={currentPosition} />}

        {location.infiltrationData != null && <Button onClick={startInfiltration}>Infiltrar empresa</Button>}
      </Box>
    </>
  );
}
