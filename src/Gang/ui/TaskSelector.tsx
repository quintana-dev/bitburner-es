/**
 * React Component for the middle part of the gang member accordion. Contains
 * the task selector as well as some stats.
 */
import React, { useState } from "react";
import { useGang } from "./Context";
import { TaskDescription } from "./TaskDescription";

import { Box } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";

import { GangMember } from "../GangMember";

interface IProps {
  member: GangMember;
  onTaskChange: () => void;
}

const taskDisplayNames: Record<string, string> = {
  Unassigned: "Sin asignar",
  Ransomware: "Ransomware",
  Phishing: "Phishing",
  "Identity Theft": "Robo de identidad",
  "DDoS Attacks": "Ataques DDoS",
  "Plant Virus": "Plantar virus",
  "Fraud & Counterfeiting": "Fraude y falsificación",
  "Money Laundering": "Blanqueo de dinero",
  Cyberterrorism: "Ciberterrorismo",
  "Ethical Hacking": "Hackeo ético",
  "Mug People": "Atracar personas",
  "Deal Drugs": "Vender drogas",
  "Strongarm Civilians": "Intimidar civiles",
  "Run a Con": "Ejecutar una estafa",
  "Armed Robbery": "Robo a mano armada",
  "Traffick Illegal Arms": "Traficar armas ilegales",
  "Threaten & Blackmail": "Amenazar y extorsionar",
  "Human Trafficking": "Trata de personas",
  Terrorism: "Terrorismo",
  "Vigilante Justice": "Justicia vigilante",
  "Train Combat": "Entrenar combate",
  "Train Hacking": "Entrenar hackeo",
  "Train Charisma": "Entrenar carisma",
  "Territory Warfare": "Guerra por territorio",
};

export function TaskSelector(props: IProps): React.ReactElement {
  const gang = useGang();
  const [currentTask, setCurrentTask] = useState(props.member.task);

  const contextMember = gang.members.find((member) => member.name == props.member.name);
  if (contextMember && contextMember.task != currentTask) {
    setCurrentTask(contextMember.task);
  }

  function onChange(event: SelectChangeEvent): void {
    const task = event.target.value;
    props.member.assignToTask(task);
    setCurrentTask(task);
    props.onTaskChange();
  }

  const tasks = gang.getAllTaskNames();

  return (
    <Box>
      <Select onChange={onChange} value={currentTask} sx={{ width: "100%" }}>
        <MenuItem key={0} value={"Unassigned"}>
          Sin asignar
        </MenuItem>
        {tasks.map((task: string, i: number) => (
          <MenuItem key={i + 1} value={task}>
            {taskDisplayNames[task] ?? task}
          </MenuItem>
        ))}
      </Select>
      <TaskDescription member={props.member} />
    </Box>
  );
}
