import { BladeburnerContractName } from "@enums";
import { Contract } from "../Actions/Contract";
import { getRandomIntInclusive } from "../../utils/helpers/getRandomIntInclusive";
import { assertLoadingType } from "../../utils/TypeAssertion";

export function createContracts(): Record<BladeburnerContractName, Contract> {
  return {
    [BladeburnerContractName.Tracking]: new Contract({
      name: BladeburnerContractName.Tracking,
      desc:
        "Identifica y localiza Synthoids. Este contrato implica SOLO reconocimiento y recopilación de información. NO " +
        "entables combate. El sigilo es de suma importancia.\n" +
        "Completar este contrato con éxito mejorará ligeramente la estimación de población de Synthoids de tu ciudad actual.",
      successScaling:
        "Se ve afectado significativamente por Destreza y Agilidad. Bono menor por estadísticas de combate y Carisma. No le afecta la habilidad de Hackeo.",
      baseDifficulty: 125,
      difficultyFac: 1.02,
      rewardFac: 1.041,
      rankGain: 0.3,
      hpLoss: 0.5,
      weights: {
        hacking: 0,
        strength: 0.05,
        defense: 0.05,
        dexterity: 0.35,
        agility: 0.35,
        charisma: 0.1,
        intelligence: 0.05,
      },
      decays: {
        hacking: 0,
        strength: 0.91,
        defense: 0.91,
        dexterity: 0.91,
        agility: 0.91,
        charisma: 0.9,
        intelligence: 1,
      },
      isStealth: true,
      growthFunction: () => getRandomIntInclusive(5, 75) / 10,
      minCount: 25,
    }),
    [BladeburnerContractName.BountyHunter]: new Contract({
      name: BladeburnerContractName.BountyHunter,
      desc:
        "Persigue y captura Synthoids fugitivos. A estos Synthoids se les busca con vida.\n" +
        "Completar este contrato con éxito disminuirá la población de Synthoids de tu ciudad actual y aumentará su nivel de caos.",
      successScaling:
        "Se ve afectado significativamente por Destreza y Agilidad. Bono menor por estadísticas de combate y Carisma. No le afecta la habilidad de Hackeo.",
      baseDifficulty: 250,
      difficultyFac: 1.04,
      rewardFac: 1.085,
      rankGain: 0.9,
      hpLoss: 1,
      weights: {
        hacking: 0,
        strength: 0.15,
        defense: 0.15,
        dexterity: 0.25,
        agility: 0.25,
        charisma: 0.1,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0,
        strength: 0.91,
        defense: 0.91,
        dexterity: 0.91,
        agility: 0.91,
        charisma: 0.8,
        intelligence: 0.9,
      },
      isKill: true,
      growthFunction: () => getRandomIntInclusive(5, 75) / 10,
      minCount: 5,
    }),
    [BladeburnerContractName.Retirement]: new Contract({
      name: BladeburnerContractName.Retirement,
      desc:
        "Persigue y retira (elimina) Synthoids renegados.\n" +
        "Completar este contrato con éxito disminuirá la población de Synthoids de tu ciudad actual y aumentará su nivel de caos.",
      successScaling: "Se ve afectado por estadísticas de combate. Bono menor por Carisma. No le afecta la habilidad de Hackeo.",
      baseDifficulty: 200,
      difficultyFac: 1.03,
      rewardFac: 1.065,
      rankGain: 0.6,
      hpLoss: 1,
      weights: {
        hacking: 0,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0.1,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0,
        strength: 0.91,
        defense: 0.91,
        dexterity: 0.91,
        agility: 0.91,
        charisma: 0.8,
        intelligence: 0.9,
      },
      isKill: true,
      growthFunction: () => getRandomIntInclusive(5, 75) / 10,
      minCount: 5,
    }),
  };
}

export function loadContractsData(data: unknown, contracts: Record<BladeburnerContractName, Contract>) {
  // loading data as "unknown" and typechecking it down is probably not necessary
  // but this will prevent crashes even with malformed savedata
  if (data == null || typeof data !== "object" || Array.isArray(data)) {
    return;
  }
  assertLoadingType<Record<BladeburnerContractName, unknown>>(data);
  for (const contractName of Object.values(BladeburnerContractName)) {
    const loadedContract = data[contractName];
    if (!(loadedContract instanceof Contract)) continue;
    contracts[contractName].loadData(loadedContract);
  }
}
