import { BladeburnerOperationName } from "@enums";
import { Operation } from "../Actions/Operation";
import { getRandomIntInclusive } from "../../utils/helpers/getRandomIntInclusive";
import { LevelableActionClass } from "../Actions/LevelableAction";
import { assertLoadingType } from "../../utils/TypeAssertion";

export function createOperations(): Record<BladeburnerOperationName, Operation> {
  return {
    [BladeburnerOperationName.Investigation]: new Operation({
      name: BladeburnerOperationName.Investigation,
      desc:
        "Como agente de campo, investiga e identifica poblaciones, movimientos y operaciones de Synthoids.\n" +
        "Las operaciones de Investigación exitosas aumentarán la precisión de tus datos sobre Synthoids.\n" +
        "NO perderás HP por operaciones de Investigación fallidas.",
      successScaling: "Se ve afectado significativamente por la habilidad de Hackeo y Carisma. Bono menor por estadísticas de combate.",
      baseDifficulty: 400,
      difficultyFac: 1.03,
      rewardFac: 1.07,
      rankGain: 2.2,
      rankLoss: 0.2,
      weights: {
        hacking: 0.25,
        strength: 0.05,
        defense: 0.05,
        dexterity: 0.2,
        agility: 0.1,
        charisma: 0.25,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.85,
        strength: 0.9,
        defense: 0.9,
        dexterity: 0.9,
        agility: 0.9,
        charisma: 0.7,
        intelligence: 0.9,
      },
      isStealth: true,
      growthFunction: () => getRandomIntInclusive(10, 40) / 10,
      maxCount: 100,
    }),
    [BladeburnerOperationName.Undercover]: new Operation({
      name: BladeburnerOperationName.Undercover,
      desc:
        "Realiza operaciones encubiertas para identificar comunidades y organizaciones de Synthoids ocultas y clandestinas.\n" +
        "Las operaciones encubiertas exitosas aumentarán la precisión de tus datos sobre Synthoids.",
      successScaling:
        "Se ve afectado por la habilidad de Hackeo, Destreza, Agilidad y Carisma. Bono menor por Defensa y Fuerza.",
      baseDifficulty: 500,
      difficultyFac: 1.04,
      rewardFac: 1.09,
      rankGain: 4.4,
      rankLoss: 0.4,
      hpLoss: 2,
      weights: {
        hacking: 0.2,
        strength: 0.05,
        defense: 0.05,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0.2,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.8,
        strength: 0.9,
        defense: 0.9,
        dexterity: 0.9,
        agility: 0.9,
        charisma: 0.7,
        intelligence: 0.9,
      },
      isStealth: true,
      growthFunction: () => getRandomIntInclusive(10, 40) / 10,
      maxCount: 100,
    }),
    [BladeburnerOperationName.Sting]: new Operation({
      name: BladeburnerOperationName.Sting,
      desc:
        "Realiza una operación encubierta para atraer y capturar a criminales Synthoid particularmente notorios.\n" +
        "Completar esta operación aumentará el nivel de caos de tu ciudad actual. Si la completas con éxito, disminuirá la población de Synthoids de tu ciudad actual.",
      warning: "Esta acción disminuye la población en porcentaje.",
      successScaling:
        "Se ve afectado significativamente por la habilidad de Hackeo y Destreza. Bono mayor por Carisma. Bono menor por estadísticas de combate.",
      baseDifficulty: 650,
      difficultyFac: 1.04,
      rewardFac: 1.095,
      rankGain: 5.5,
      rankLoss: 0.5,
      hpLoss: 2.5,
      weights: {
        hacking: 0.25,
        strength: 0.05,
        defense: 0.05,
        dexterity: 0.25,
        agility: 0.1,
        charisma: 0.2,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.8,
        strength: 0.85,
        defense: 0.85,
        dexterity: 0.85,
        agility: 0.85,
        charisma: 0.7,
        intelligence: 0.9,
      },
      isStealth: true,
      growthFunction: () => getRandomIntInclusive(3, 40) / 10,
    }),
    [BladeburnerOperationName.Raid]: new Operation({
      name: BladeburnerOperationName.Raid,
      desc:
        "Lidera un asalto contra una comunidad de Synthoids conocida. Ten en cuenta que debe existir una comunidad de Synthoids en tu " +
        "ciudad actual para que esta Operación tenga éxito.\n" +
        "Completar esta operación disminuirá la población de Synthoids de tu ciudad actual y aumentará su nivel de caos.",
      warning: "Esta acción disminuye la población y aumenta el caos en porcentaje.",
      successScaling: "Se ve afectado por estadísticas de combate. Bono menor por la habilidad de Hackeo. No le afecta el Carisma.",
      baseDifficulty: 800,
      difficultyFac: 1.045,
      rewardFac: 1.1,
      rankGain: 55,
      rankLoss: 2.5,
      hpLoss: 50,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.7,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.9,
      },
      isKill: true,
      growthFunction: () => getRandomIntInclusive(2, 40) / 10,
      getAvailability: function (bladeburner) {
        if (bladeburner.getCurrentCity().comms < 1) return { error: "No hay comunidades de Synthoids en la ciudad actual" };
        return LevelableActionClass.prototype.getAvailability.call(this, bladeburner);
      },
    }),
    [BladeburnerOperationName.StealthRetirement]: new Operation({
      name: BladeburnerOperationName.StealthRetirement,
      desc:
        "Lidera una operación encubierta para retirar Synthoids. El objetivo es completar la tarea sin llamar la " +
        "atención. El sigilo y la discreción son clave.\n" +
        "Completar esta operación DISMINUIRÁ el nivel de caos de tu ciudad actual. Si la completas con éxito, disminuirá la población de Synthoids de tu ciudad actual.",
      warning: "Esta acción disminuye la población en porcentaje.",
      successScaling:
        "Se ve afectado significativamente por Destreza y Agilidad. Bono menor por estadísticas de combate y la habilidad de Hackeo. No le afecta el Carisma.",
      baseDifficulty: 1000,
      difficultyFac: 1.05,
      rewardFac: 1.11,
      rankGain: 22,
      rankLoss: 2,
      hpLoss: 10,
      weights: {
        hacking: 0.1,
        strength: 0.1,
        defense: 0.1,
        dexterity: 0.3,
        agility: 0.3,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.7,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.9,
      },
      isStealth: true,
      isKill: true,
      growthFunction: () => getRandomIntInclusive(1, 20) / 10,
    }),
    [BladeburnerOperationName.Assassination]: new Operation({
      name: BladeburnerOperationName.Assassination,
      desc:
        "Asesina a Synthoids identificados como líderes sociales y políticos importantes y de alto perfil en las " +
        "comunidades de Synthoids.\n" +
        "Completar esta operación puede aumentar el nivel de caos de tu ciudad actual. Si la completas con éxito, disminuirá la población de Synthoids de tu ciudad actual.",
      warning: "Esta acción puede aumentar el caos en porcentaje.",
      successScaling:
        "Se ve afectado significativamente por Destreza y Agilidad. Bono menor por estadísticas de combate y la habilidad de Hackeo.\n" +
        "No le afecta el Carisma.",
      baseDifficulty: 1500,
      difficultyFac: 1.06,
      rewardFac: 1.14,
      rankGain: 44,
      rankLoss: 4,
      hpLoss: 5,
      weights: {
        hacking: 0.1,
        strength: 0.1,
        defense: 0.1,
        dexterity: 0.3,
        agility: 0.3,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.8,
      },
      isStealth: true,
      isKill: true,
      growthFunction: () => getRandomIntInclusive(1, 20) / 10,
    }),
  };
}

export function loadOperationsData(data: unknown, operations: Record<BladeburnerOperationName, Operation>) {
  // loading data as "unknown" and typechecking it down is probably not necessary
  // but this will prevent crashes even with malformed savedata
  if (data == null || typeof data !== "object" || Array.isArray(data)) {
    return;
  }
  assertLoadingType<Record<BladeburnerOperationName, unknown>>(data);
  for (const operationName of Object.values(BladeburnerOperationName)) {
    const loadedOperation = data[operationName];
    if (!(loadedOperation instanceof Operation)) continue;
    operations[operationName].loadData(loadedOperation);
  }
}
