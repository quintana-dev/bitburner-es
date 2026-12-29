import type { GangTaskName } from "@nsdefs";
import { GangTaskNameEnum } from "../Enums";
import { ITaskParams } from "../ITaskParams";

/**
 * Defines the parameters that can be used to initialize and describe a GangMemberTask
 * (defined in Gang.js)
 */
interface IGangMemberTaskMetadata {
  /** Description of the task */
  desc: string;

  /** Whether or not this task is meant for Combat-type gangs */
  isCombat: boolean;

  /** Whether or not this task is for Hacking-type gangs */
  isHacking: boolean;

  /** Name of the task */
  name: GangTaskName;

  /**
   * An object containing weighting parameters for the task. These parameters are used for
   * various calculations (respect gain, wanted gain, etc.)
   */
  params: ITaskParams;
}

/**
 * Array of metadata for all Gang Member tasks. Used to construct the global GangMemberTask
 * objects in Gang.js
 */
export const gangMemberTasksMetadata: IGangMemberTaskMetadata[] = [
  {
    desc: "Este miembro de la pandilla está inactivo por ahora",
    isCombat: true,
    isHacking: true,
    name: GangTaskNameEnum.Unassigned,
    params: { hackWeight: 100 }, // This is just to get by the weight check in the GangMemberTask constructor
  },
  {
    desc: "Asigna a este miembro de la pandilla para crear y distribuir ransomware<br><br>Gana dinero - Aumenta ligeramente el respeto - Aumenta ligeramente el nivel de búsqueda",
    isCombat: false,
    isHacking: true,
    name: GangTaskNameEnum.Ransomware,
    params: {
      baseRespect: 0.00005,
      baseWanted: 0.0001,
      baseMoney: 3,
      hackWeight: 100,
      difficulty: 1,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para intentar estafas y ataques de phishing<br><br>Gana dinero - Aumenta ligeramente el respeto - Aumenta ligeramente el nivel de búsqueda",
    isCombat: false,
    isHacking: true,
    name: GangTaskNameEnum.Phishing,
    params: {
      baseRespect: 0.00008,
      baseWanted: 0.003,
      baseMoney: 7.5,
      hackWeight: 85,
      chaWeight: 15,
      difficulty: 3.5,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para cometer robo de identidad<br><br>Gana dinero - Aumenta el respeto - Aumenta el nivel de búsqueda",
    isCombat: false,
    isHacking: true,
    name: GangTaskNameEnum.IdentityTheft,
    params: {
      baseRespect: 0.0001,
      baseWanted: 0.075,
      baseMoney: 18,
      hackWeight: 80,
      chaWeight: 20,
      difficulty: 5,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para llevar a cabo ataques DDoS<br><br>Aumenta el respeto - Aumenta el nivel de búsqueda",
    isCombat: false,
    isHacking: true,
    name: GangTaskNameEnum.DDoSAttacks,
    params: {
      baseRespect: 0.0004,
      baseWanted: 0.2,
      hackWeight: 100,
      difficulty: 8,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para crear y distribuir virus maliciosos<br><br>Aumenta el respeto - Aumenta el nivel de búsqueda",
    isCombat: false,
    isHacking: true,
    name: GangTaskNameEnum.PlantVirus,
    params: {
      baseRespect: 0.0006,
      baseWanted: 0.4,
      hackWeight: 100,
      difficulty: 12,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para cometer fraude financiero y falsificación digital<br><br>Gana dinero - Aumenta ligeramente el respeto - Aumenta ligeramente el nivel de búsqueda",
    isCombat: false,
    isHacking: true,
    name: GangTaskNameEnum.FraudAndCounterfeiting,
    params: {
      baseRespect: 0.0004,
      baseWanted: 0.3,
      baseMoney: 45,
      hackWeight: 80,
      chaWeight: 20,
      difficulty: 20,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para blanquear dinero<br><br>Gana dinero - Aumenta el respeto - Aumenta el nivel de búsqueda",
    isCombat: false,
    isHacking: true,
    name: GangTaskNameEnum.MoneyLaundering,
    params: {
      baseRespect: 0.001,
      baseWanted: 1.25,
      baseMoney: 360,
      hackWeight: 75,
      chaWeight: 25,
      difficulty: 25,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para cometer actos de ciberterrorismo<br><br>Aumenta enormemente el respeto - Aumenta enormemente el nivel de búsqueda",
    isCombat: false,
    isHacking: true,
    name: GangTaskNameEnum.Cyberterrorism,
    params: {
      baseRespect: 0.01,
      baseWanted: 6,
      hackWeight: 80,
      chaWeight: 20,
      difficulty: 36,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para ser un hacker ético para corporaciones<br><br>Gana dinero - Reduce el nivel de búsqueda",
    isCombat: false,
    isHacking: true,
    name: GangTaskNameEnum.EthicalHacking,
    params: {
      baseWanted: -0.001,
      baseMoney: 3,
      hackWeight: 90,
      chaWeight: 10,
      difficulty: 1,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para atracar a personas al azar en las calles<br><br>Gana dinero - Aumenta ligeramente el respeto - Aumenta muy ligeramente el nivel de búsqueda",
    isCombat: true,
    isHacking: false,
    name: GangTaskNameEnum.MugPeople,
    params: {
      baseRespect: 0.00005,
      baseWanted: 0.00005,
      baseMoney: 3.6,
      strWeight: 25,
      defWeight: 25,
      dexWeight: 25,
      agiWeight: 10,
      chaWeight: 15,
      difficulty: 1,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para vender drogas<br><br>Gana dinero - Aumenta ligeramente el respeto - Aumenta ligeramente el nivel de búsqueda - Escala ligeramente con el territorio",
    isCombat: true,
    isHacking: false,
    name: GangTaskNameEnum.DealDrugs,
    params: {
      baseRespect: 0.00006,
      baseWanted: 0.002,
      baseMoney: 15,
      agiWeight: 20,
      dexWeight: 20,
      chaWeight: 60,
      difficulty: 3.5,
      territory: {
        money: 1.2,
        respect: 1,
        wanted: 1.15,
      },
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para extorsionar a civiles en tu territorio<br><br>Gana dinero - Aumenta ligeramente el respeto - Aumenta el nivel de búsqueda - Escala fuertemente con el territorio",
    isCombat: true,
    isHacking: false,
    name: GangTaskNameEnum.StrongarmCivilians,
    params: {
      baseRespect: 0.00004,
      baseWanted: 0.02,
      baseMoney: 7.5,
      hackWeight: 10,
      strWeight: 25,
      defWeight: 25,
      dexWeight: 20,
      agiWeight: 10,
      chaWeight: 10,
      difficulty: 5,
      territory: {
        money: 1.6,
        respect: 1.1,
        wanted: 1.5,
      },
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para ejecutar estafas<br><br>Gana dinero - Aumenta el respeto - Aumenta el nivel de búsqueda",
    isCombat: true,
    isHacking: false,
    name: GangTaskNameEnum.RunACon,
    params: {
      baseRespect: 0.00012,
      baseWanted: 0.05,
      baseMoney: 45,
      strWeight: 5,
      defWeight: 5,
      agiWeight: 25,
      dexWeight: 25,
      chaWeight: 40,
      difficulty: 14,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para cometer robos a mano armada en tiendas, bancos y camiones blindados<br><br>Gana dinero - Aumenta el respeto - Aumenta el nivel de búsqueda",
    isCombat: true,
    isHacking: false,
    name: GangTaskNameEnum.ArmedRobbery,
    params: {
      baseRespect: 0.00014,
      baseWanted: 0.1,
      baseMoney: 114,
      hackWeight: 20,
      strWeight: 15,
      defWeight: 15,
      agiWeight: 10,
      dexWeight: 20,
      chaWeight: 20,
      difficulty: 20,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para traficar armas ilegales<br><br>Gana dinero - Aumenta el respeto - Aumenta el nivel de búsqueda - Escala fuertemente con el territorio",
    isCombat: true,
    isHacking: false,
    name: GangTaskNameEnum.TraffickIllegalArms,
    params: {
      baseRespect: 0.0002,
      baseWanted: 0.24,
      baseMoney: 174,
      hackWeight: 15,
      strWeight: 20,
      defWeight: 20,
      dexWeight: 20,
      chaWeight: 25,
      difficulty: 32,
      territory: {
        money: 1.4,
        respect: 1.3,
        wanted: 1.25,
      },
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para amenazar y chantajear a objetivos de alto perfil<br><br>Gana dinero - Aumenta ligeramente el respeto - Aumenta ligeramente el nivel de búsqueda",
    isCombat: true,
    isHacking: false,
    name: GangTaskNameEnum.ThreatenAndBlackmail,
    params: {
      baseRespect: 0.0002,
      baseWanted: 0.125,
      baseMoney: 72,
      hackWeight: 25,
      strWeight: 25,
      dexWeight: 25,
      chaWeight: 25,
      difficulty: 28,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para participar en operaciones de trata de personas<br><br>Gana dinero - Aumenta el respeto - Aumenta el nivel de búsqueda - Escala fuertemente con el territorio",
    isCombat: true,
    isHacking: false,
    name: GangTaskNameEnum.HumanTrafficking,
    params: {
      baseRespect: 0.004,
      baseWanted: 1.25,
      baseMoney: 360,
      hackWeight: 30,
      strWeight: 5,
      defWeight: 5,
      dexWeight: 30,
      chaWeight: 30,
      difficulty: 36,
      territory: {
        money: 1.5,
        respect: 1.5,
        wanted: 1.6,
      },
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para cometer actos de terrorismo<br><br>Aumenta enormemente el respeto - Aumenta enormemente el nivel de búsqueda - Escala fuertemente con el territorio",
    isCombat: true,
    isHacking: false,
    name: GangTaskNameEnum.Terrorism,
    params: {
      baseRespect: 0.01,
      baseWanted: 6,
      hackWeight: 20,
      strWeight: 20,
      defWeight: 20,
      dexWeight: 20,
      chaWeight: 20,
      difficulty: 36,
      territory: {
        money: 1,
        respect: 2,
        wanted: 2,
      },
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para ser un justiciero y proteger la ciudad de los criminales<br><br>Reduce el nivel de búsqueda",
    isCombat: true,
    isHacking: true,
    name: GangTaskNameEnum.VigilanteJustice,
    params: {
      baseWanted: -0.001,
      hackWeight: 20,
      strWeight: 20,
      defWeight: 20,
      dexWeight: 20,
      agiWeight: 20,
      difficulty: 1,
      territory: {
        money: 1,
        respect: 1,
        wanted: 0.9, // Gets harder with more territory
      },
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para aumentar sus estadísticas de combate (fuerza, defensa, destreza, agilidad)",
    isCombat: true,
    isHacking: true,
    name: GangTaskNameEnum.TrainCombat,
    params: {
      strWeight: 25,
      defWeight: 25,
      dexWeight: 25,
      agiWeight: 25,
      difficulty: 100,
    },
  },
  {
    desc: "Asigna a este miembro de la pandilla para entrenar sus habilidades de hackeo",
    isCombat: true,
    isHacking: true,
    name: GangTaskNameEnum.TrainHacking,
    params: { hackWeight: 100, difficulty: 45 },
  },
  {
    desc: "Asigna a este miembro de la pandilla para entrenar su carisma",
    isCombat: true,
    isHacking: true,
    name: GangTaskNameEnum.TrainCharisma,
    params: { chaWeight: 100, difficulty: 8 },
  },
  {
    desc: "Los miembros asignados a esta tarea aumentan el poder de tu pandilla. También lucharán por territorio si los 'Enfrentamientos territoriales' están activados.<br /><br />Los miembros que realicen esta tarea pueden morir durante los enfrentamientos.",
    isCombat: true,
    isHacking: true,
    name: GangTaskNameEnum.TerritoryWarfare,
    params: {
      hackWeight: 15,
      strWeight: 20,
      defWeight: 20,
      dexWeight: 20,
      agiWeight: 20,
      chaWeight: 5,
      difficulty: 5,
    },
  },
];
