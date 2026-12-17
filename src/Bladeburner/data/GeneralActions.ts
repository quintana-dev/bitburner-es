import { BladeburnerGeneralActionName } from "@enums";
import { GeneralAction } from "../Actions/GeneralAction";
import { BladeburnerConstants } from "./Constants";

export const GeneralActions: Record<BladeburnerGeneralActionName, GeneralAction> = {
  [BladeburnerGeneralActionName.Training]: new GeneralAction({
    name: BladeburnerGeneralActionName.Training,
    getActionTime: () => 30,
    desc:
      "Mejora tus habilidades en el centro de entrenamiento especializado de la unidad de Bladeburner. Esto te da experiencia " +
      "en todas las estadísticas de combate y también aumenta tu aguante máximo.",
  }),
  [BladeburnerGeneralActionName.FieldAnalysis]: new GeneralAction({
    name: BladeburnerGeneralActionName.FieldAnalysis,
    getActionTime: () => 30,
    desc:
      "Extrae y analiza datos relacionados con los Synthoids. Esto mejora la inteligencia de la unidad de Bladeburner sobre " +
      "las ubicaciones y actividades de los Synthoids. Completar esta acción mejorará la precisión de la estimación de " +
      "población de Synthoids en la ciudad actual.\n" +
      "NO requiere aguante.",
  }),
  [BladeburnerGeneralActionName.Recruitment]: new GeneralAction({
    name: BladeburnerGeneralActionName.Recruitment,
    getActionTime: function (bladeburner, person) {
      const effCharisma = bladeburner.getEffectiveSkillLevel(person, "charisma");
      const charismaFactor = Math.pow(effCharisma, 0.81) + effCharisma / 90;
      return Math.max(10, Math.round(BladeburnerConstants.BaseRecruitmentTimeNeeded - charismaFactor));
    },
    getSuccessChance: function (bladeburner, person) {
      return Math.pow(person.skills.charisma, 0.45) / (bladeburner.teamSize - bladeburner.sleeveSize + 1);
    },
    desc:
      "Intenta reclutar miembros para tu equipo de Bladeburner. Estos miembros pueden ayudarte a realizar operaciones.\n" +
      "NO requiere aguante.",
    successScaling: "La probabilidad de éxito se ve afectada por Carisma.",
  }),
  [BladeburnerGeneralActionName.Diplomacy]: new GeneralAction({
    name: BladeburnerGeneralActionName.Diplomacy,
    getActionTime: () => 60,
    desc:
      "Mejora las relaciones diplomáticas con la población de Synthoids. Completar esta acción reducirá el nivel de caos de " +
      "tu ciudad actual.\n" +
      "NO requiere aguante.",
  }),
  [BladeburnerGeneralActionName.HyperbolicRegen]: new GeneralAction({
    name: BladeburnerGeneralActionName.HyperbolicRegen,
    getActionTime: () => 60,
    desc:
      "Entra en estasis criogénica usando la Cámara de Regeneración de alta tecnología de la división de Bladeburner. Esto curará lentamente " +
      "tus heridas y aumentará ligeramente tu aguante.",
  }),
  [BladeburnerGeneralActionName.InciteViolence]: new GeneralAction({
    name: BladeburnerGeneralActionName.InciteViolence,
    getActionTime: () => 60,
    desc:
      "Provoca disturbios a propósito en la comunidad de Synthoids para obtener una ventaja política. Esto generará " +
      "contratos y operaciones adicionales a costa de aumentar el nivel de caos de todas las ciudades.\n" +
      "NO requiere aguante.",
    warning: "Esta acción aumenta el caos de todas las ciudades en porcentaje.",
  }),
};
