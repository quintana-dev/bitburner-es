// Metadata used to construct all Hash Upgrades
import React from "react";
import { HashUpgradeParams } from "../HashUpgrade";
import { formatInt } from "../../ui/formatNumber";
import { Money } from "../../ui/React/Money";
import { HashUpgradeEnum } from "../Enums";

export const HashUpgradesMetadata: HashUpgradeParams[] = [
  {
    cost: 4,
    costPerLevel: 4,
    desc: (
      <>
        Vende hashes por <Money money={1e6} />
      </>
    ),
    name: HashUpgradeEnum.SellForMoney,
    effectText: (level: number): JSX.Element | null => (
      <>
        Vendidos por <Money money={1e6 * level} />
      </>
    ),
    value: 1e6,
  },
  {
    costPerLevel: 100,
    desc: (
      <>
        Vende hashes por <Money money={1e9} /> en fondos de la corporación
      </>
    ),
    name: HashUpgradeEnum.SellForCorporationFunds,
    effectText: (level: number): JSX.Element | null => (
      <>
        Vendidos por <Money money={1e9 * level} /> en fondos de la corporación.
      </>
    ),
    value: 1e9,
  },
  {
    costPerLevel: 50,
    desc:
      "Usa hashes para reducir la seguridad mínima de un solo servidor en un 2 %. " +
      "Ten en cuenta que la seguridad mínima de un servidor no puede bajar de 1. Este efecto persiste " +
      "hasta que instales aumentos (ya que los servidores se restablecen en ese momento).",
    hasTargetServer: true,
    name: HashUpgradeEnum.ReduceMinimumSecurity,
    value: 0.98,
  },
  {
    costPerLevel: 50,
    desc: (
      <>
        Usa hashes para aumentar la cantidad máxima de dinero de un solo servidor en un 2 %. Este efecto persiste
        hasta que instales aumentos (ya que los servidores se restablecen en ese momento). Ten en cuenta que el dinero
        máximo de un servidor tiene un límite suave por encima de <Money money={10e12} />
      </>
    ),
    hasTargetServer: true,
    name: HashUpgradeEnum.IncreaseMaximumMoney,
    value: 1.02,
  },
  {
    costPerLevel: 50,
    desc:
      "Usa hashes para mejorar la experiencia obtenida al estudiar en una universidad en un 20 %. " +
      "Este efecto persiste hasta que instales aumentos.",
    name: HashUpgradeEnum.ImproveStudying,
    effectText: (level: number): JSX.Element | null => <>Mejora el estudio en {level * 20}%</>,
    value: 20, // Improves studying by value%
  },
  {
    costPerLevel: 50,
    desc:
      "Usa hashes para mejorar la experiencia obtenida al entrenar en el gimnasio en un 20 %. Este efecto " +
      "persiste hasta que instales aumentos.",
    name: HashUpgradeEnum.ImproveGymTraining,
    effectText: (level: number): JSX.Element | null => <>Mejora el entrenamiento en {level * 20}%</>,
    value: 20, // Improves training by value%
  },
  {
    costPerLevel: 200,
    desc: "Canjea hashes por 1k de investigación científica en todas las divisiones de tu corporación",
    name: HashUpgradeEnum.ExchangeForCorporationResearch,
    effectText: (level: number): JSX.Element | null => (
      <>Se adquirieron un total de {formatInt(level * 1000)} de investigación científica en tus divisiones.</>
    ),
    value: 1000,
  },
  {
    costPerLevel: 250,
    desc: "Canjea hashes por 100 de rango de Bladeburner",
    name: HashUpgradeEnum.ExchangeForBladeburnerRank,
    effectText: (level: number): JSX.Element | null => (
      <>Se adquirió un total de {formatInt(100 * level)} de rango de Bladeburner</>
    ),
    value: 100,
  },
  {
    costPerLevel: 250,
    desc: "Canjea hashes por 10 puntos de habilidad de Bladeburner",
    name: HashUpgradeEnum.ExchangeForBladeburnerSP,
    effectText: (level: number): JSX.Element | null => (
      <>Se adquirió un total de {formatInt(10 * level)} puntos de habilidad de Bladeburner</>
    ),
    value: 10,
  },
  {
    costPerLevel: 25,
    desc: "Genera un contrato de programación aleatorio en algún lugar de la red",
    name: HashUpgradeEnum.GenerateCodingContract,
    effectText: (level: number): JSX.Element | null => <>Se generaron {level} contratos.</>,
    value: 1,
  },
  {
    costPerLevel: 200,
    desc: "Usa hashes para aumentar el favor con una empresa en 5. Este efecto persiste hasta que entres en un nuevo BitNode.",
    hasTargetCompany: true,
    name: HashUpgradeEnum.CompanyFavor,
    value: 5,
  },
];
