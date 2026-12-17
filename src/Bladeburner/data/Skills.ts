import { BladeburnerMultName, BladeburnerSkillName } from "@enums";
import { Skill } from "../Skill";

export const Skills: Record<BladeburnerSkillName, Skill> = {
  [BladeburnerSkillName.BladesIntuition]: new Skill({
    name: BladeburnerSkillName.BladesIntuition,
    desc: "Cada nivel de esta habilidad aumenta tu probabilidad de éxito en todos los Contratos, Operaciones y Operaciones Negras en un 3%",
    baseCost: 3,
    costInc: 2.1,
    mults: { [BladeburnerMultName.SuccessChanceAll]: 3 },
  }),
  [BladeburnerSkillName.Cloak]: new Skill({
    name: BladeburnerSkillName.Cloak,
    desc:
      "Cada nivel de esta habilidad aumenta tu " +
      "probabilidad de éxito en Contratos, Operaciones y Operaciones Negras relacionados con el sigilo en un 5.5%",
    baseCost: 2,
    costInc: 1.1,
    mults: { [BladeburnerMultName.SuccessChanceStealth]: 5.5 },
  }),
  [BladeburnerSkillName.ShortCircuit]: new Skill({
    name: BladeburnerSkillName.ShortCircuit,
    desc:
      "Cada nivel de esta habilidad aumenta tu probabilidad de éxito " +
      "en Contratos, Operaciones y Operaciones Negras que implican retiros en un 5.5%",
    baseCost: 2,
    costInc: 2.1,
    mults: { [BladeburnerMultName.SuccessChanceKill]: 5.5 },
  }),
  [BladeburnerSkillName.DigitalObserver]: new Skill({
    name: BladeburnerSkillName.DigitalObserver,
    desc: "Cada nivel de esta habilidad aumenta tu probabilidad de éxito en todas las Operaciones y Operaciones Negras en un 4%",
    baseCost: 2,
    costInc: 2.1,
    mults: { [BladeburnerMultName.SuccessChanceOperation]: 4 },
  }),
  [BladeburnerSkillName.Tracer]: new Skill({
    name: BladeburnerSkillName.Tracer,
    desc: "Cada nivel de esta habilidad aumenta tu probabilidad de éxito en todos los Contratos en un 4%",
    baseCost: 2,
    costInc: 2.1,
    mults: { [BladeburnerMultName.SuccessChanceContract]: 4 },
  }),
  [BladeburnerSkillName.Overclock]: new Skill({
    name: BladeburnerSkillName.Overclock,
    desc:
      "Cada nivel de esta habilidad reduce el tiempo que se tarda " +
      "en intentar un Contrato, una Operación y una Operación Negra en un 1% (Nivel máximo: 90)",
    baseCost: 3,
    costInc: 1.4,
    maxLvl: 90,
    mults: { [BladeburnerMultName.ActionTime]: -1 },
  }),
  [BladeburnerSkillName.Reaper]: new Skill({
    name: BladeburnerSkillName.Reaper,
    desc: "Cada nivel de esta habilidad aumenta tus estadísticas de combate efectivas para las acciones de Bladeburner en un 2%",
    baseCost: 2,
    costInc: 2.1,
    mults: {
      [BladeburnerMultName.EffStr]: 2,
      [BladeburnerMultName.EffDef]: 2,
      [BladeburnerMultName.EffDex]: 2,
      [BladeburnerMultName.EffAgi]: 2,
    },
  }),
  [BladeburnerSkillName.EvasiveSystem]: new Skill({
    name: BladeburnerSkillName.EvasiveSystem,
    desc: "Cada nivel de esta habilidad aumenta tu destreza y agilidad efectivas para las acciones de Bladeburner en un 4%",
    baseCost: 2,
    costInc: 2.1,
    mults: { [BladeburnerMultName.EffDex]: 4, [BladeburnerMultName.EffAgi]: 4 },
  }),
  [BladeburnerSkillName.Datamancer]: new Skill({
    name: BladeburnerSkillName.Datamancer,
    desc:
      "Cada nivel de esta habilidad aumenta tu efectividad en " +
      "el análisis e investigación de población de Synthoids en un 5%. " +
      "Esto afecta a todas las acciones que pueden aumentar " +
      "la precisión de tus estimaciones de población/comunidades de Synthoids.",
    baseCost: 3,
    costInc: 1,
    mults: { [BladeburnerMultName.SuccessChanceEstimate]: 5 },
  }),
  [BladeburnerSkillName.CybersEdge]: new Skill({
    name: BladeburnerSkillName.CybersEdge,
    desc: "Cada nivel de esta habilidad aumenta tu aguante máximo en un 2%",
    baseCost: 1,
    costInc: 3,
    mults: { [BladeburnerMultName.Stamina]: 2 },
  }),
  [BladeburnerSkillName.HandsOfMidas]: new Skill({
    name: BladeburnerSkillName.HandsOfMidas,
    desc: "Cada nivel de esta habilidad aumenta la cantidad de dinero que recibes de los Contratos en un 10%",
    baseCost: 2,
    costInc: 2.5,
    mults: { [BladeburnerMultName.Money]: 10 },
  }),
  [BladeburnerSkillName.Hyperdrive]: new Skill({
    name: BladeburnerSkillName.Hyperdrive,
    desc: "Cada nivel de esta habilidad aumenta la experiencia obtenida de Contratos, Operaciones y Operaciones Negras en un 10%",
    baseCost: 1,
    costInc: 2.5,
    mults: { [BladeburnerMultName.ExpGain]: 10 },
  }),
};
