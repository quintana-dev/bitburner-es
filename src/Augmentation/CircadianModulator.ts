// This is in a separate file from the normal augmentation helpers to limit import impact on Augmentations.ts

import { Multipliers } from "@nsdefs";
import { FactionName } from "@enums";
import { AugmentationCtorParams } from "./Augmentation";
import { getRecordKeys } from "../Types/Record";
import { WHRNG } from "../Casino/RNG";

export function getUnstableCircadianModulatorParams(): Omit<AugmentationCtorParams, "name"> {
  //Time-Based Augment Test
  const randomBonuses = getRandomBonus();

  const UnstableCircadianModulatorParams: Omit<AugmentationCtorParams, "name"> = {
    moneyCost: 5e9,
    repCost: 3.625e5,
    info:
      "Una inyección experimental de nanobots. Su naturaleza inestable da lugar a " +
      "resultados impredecibles basados en tu ritmo circadiano.",
    factions: [FactionName.SpeakersForTheDead],
  };
  getRecordKeys(randomBonuses.bonuses).forEach(
    (key) => (UnstableCircadianModulatorParams[key] = randomBonuses.bonuses[key]),
  );

  return UnstableCircadianModulatorParams;
}

interface CircadianBonus {
  bonuses: Partial<Multipliers>;
  description: string;
}

function getRandomBonus(): CircadianBonus {
  const bonuses = [
    {
      bonuses: {
        hacking_chance: 1.25,
        hacking_speed: 1.1,
        hacking_money: 1.25,
        hacking_grow: 1.1,
      },
      description:
        "Aumenta la probabilidad de hackeo del jugador un 25%.\n" +
        "Aumenta la velocidad de hackeo del jugador un 10%.\n" +
        "Aumenta la cantidad de dinero que el jugador gana al hackear un 25%.\n" +
        "Mejora la eficacia de grow() un 10%.",
    },
    {
      bonuses: {
        hacking: 1.15,
        hacking_exp: 2,
      },
      description:
        "Aumenta la habilidad de hackeo del jugador un 15%.\n" +
        "Aumenta la tasa de ganancia de experiencia de hackeo del jugador un 100%.",
    },
    {
      bonuses: {
        strength: 1.25,
        strength_exp: 2,
        defense: 1.25,
        defense_exp: 2,
        dexterity: 1.25,
        dexterity_exp: 2,
        agility: 1.25,
        agility_exp: 2,
      },
      description:
        "Aumenta todas las estadísticas de combate del jugador un 25%.\n" +
        "Aumenta la tasa de ganancia de experiencia de todas las estadísticas de combate del jugador un 100%.",
    },
    {
      bonuses: {
        charisma: 1.5,
        charisma_exp: 2,
      },
      description:
        "Este aumento aumenta el carisma del jugador un 50%.\n" +
        "Aumenta la tasa de ganancia de experiencia de carisma del jugador un 100%.",
    },
    {
      bonuses: {
        hacknet_node_money: 1.2,
        hacknet_node_purchase_cost: 0.85,
        hacknet_node_ram_cost: 0.85,
        hacknet_node_core_cost: 0.85,
        hacknet_node_level_cost: 0.85,
      },
      description: "Aumenta la producción de Hacknet un 20%.\n" + "Reduce todos los costos relacionados con Hacknet un 15%.",
    },
    {
      bonuses: {
        company_rep: 1.25,
        faction_rep: 1.15,
        work_money: 1.7,
      },
      description:
        "Aumenta la cantidad de dinero que el jugador gana trabajando un 70%.\n" +
        "Aumenta la cantidad de reputación que el jugador gana al trabajar para una empresa un 25%.\n" +
        "Aumenta la cantidad de reputación que el jugador gana para una facción un 15%.",
    },
    {
      bonuses: {
        crime_success: 2,
        crime_money: 2,
      },
      description:
        "Aumenta la tasa de éxito de crímenes del jugador un 100%.\n" +
        "Aumenta la cantidad de dinero que el jugador gana con crímenes un 100%.",
    },
  ];

  const randomNumber = new WHRNG(Math.floor(Date.now() / 3600000));
  for (let i = 0; i < 5; i++) randomNumber.step();

  return bonuses[Math.floor(bonuses.length * randomNumber.random())];
}
